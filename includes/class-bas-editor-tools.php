<?php
/**
 * Private editor preferences, bounded diagnostics and network template provenance.
 *
 * @package BrandAdminSchemes
 * Copyright © 2022–2026 David Decker – DECKERWEB.
 * SPDX-License-Identifier: GPL-2.0-or-later
 */
namespace Deckerweb\BrandAdminSchemes;
defined( 'ABSPATH' ) || exit;

/** Keep editor conveniences separate from website branding and personal colors. */
final class EditorTools {
	public const ORIGIN = 'bas_template_origin';

	/** Register the authenticated, website-scoped editor utility endpoint. @return void */
	public static function register(): void {
		add_action( 'wp_ajax_bas_editor_tools', [ __CLASS__, 'ajax' ] );
	}

	/** Resolve the actual website network, also after switch_to_blog(). @return int Network identifier. */
	public static function network_id(): int {
		$site = is_multisite() ? get_site( get_current_blog_id() ) : null;
		return $site ? (int) $site->network_id : get_current_network_id();
	}

	/** Read only supported personal group preferences for this website. @return array Editor bootstrap metadata. */
	public static function bootstrap(): array {
		$groups = get_user_meta( get_current_user_id(), 'bas_editor_groups_' . get_current_blog_id(), true );
		return [ 'scope' => self::network_id() . ':' . get_current_blog_id() . ':' . get_current_user_id(), 'build' => 'qol-1', 'groups' => self::groups( $groups ) ];
	}

	/** Whitelist the three login group names and strict boolean values.
	 * @param mixed $raw Candidate personal preferences.
	 * @return array<string,bool> Safe group state.
	 */
	private static function groups( $raw ): array {
		$out = [];
		foreach ( [ 'login-images', 'login-texts', 'login-colors' ] as $key ) {
			if ( is_array( $raw ) && isset( $raw[$key] ) && is_bool( $raw[$key] ) ) { $out[$key] = $raw[$key]; }
		}
		return $out;
	}

	/** Handle bounded personal preferences or a deliberately requested read-only report. @return void */
	public static function ajax(): void {
		check_ajax_referer( 'bas_nonce' );
		if ( ! current_user_can( 'manage_options' ) || is_network_admin() ) { wp_send_json_error( __( 'Forbidden', 'brand-admin-schemes' ), 403 ); }
		$operation = is_string( $_POST['operation'] ?? null ) ? sanitize_key( wp_unslash( $_POST['operation'] ) ) : '';
		if ( 'groups' === $operation ) {
			$payload = is_string( $_POST['settings'] ?? null ) ? sanitize_text_field( wp_unslash( $_POST['settings'] ) ) : '';
			if ( strlen( $payload ) > 1000 ) { wp_send_json_error( __( 'Invalid preferences.', 'brand-admin-schemes' ), 400 ); }
			$raw = json_decode( $payload, true );
			if ( ! is_array( $raw ) ) { wp_send_json_error( __( 'Invalid preferences.', 'brand-admin-schemes' ), 400 ); }
			$groups = self::groups( $raw );
			update_user_meta( get_current_user_id(), 'bas_editor_groups_' . get_current_blog_id(), $groups );
			wp_send_json_success( $groups );
		}
		if ( 'diagnostics' === $operation ) { wp_send_json_success( self::diagnostics() ); }
		wp_send_json_error( __( 'Unknown action.', 'brand-admin-schemes' ), 400 );
	}

	/** Return allowlisted versions and availability, without URLs, identities, paths or branding. @return array Safe support data. */
	public static function diagnostics(): array {
		$versions = [];
		foreach ( [ 'bricks' => 'BRICKS_VERSION', 'elementor' => 'ELEMENTOR_VERSION', 'oxygen-classic' => 'CT_VERSION', 'breakdance' => '__BREAKDANCE_VERSION', 'acss' => 'ACSS_VERSION' ] as $name => $constant ) {
			if ( defined( $constant ) && is_scalar( constant( $constant ) ) ) { $versions[$name] = preg_match( '/^[0-9][a-zA-Z0-9.+_-]{0,39}$/D', (string) constant( $constant ) ) ? (string) constant( $constant ) : 'unknown'; }
		}
		if ( defined( 'BREAKDANCE_MODE' ) && 'oxygen' === BREAKDANCE_MODE && isset( $versions['breakdance'] ) ) { $versions['oxygen-6'] = $versions['breakdance']; unset( $versions['breakdance'] ); }
		$active = [];
		if ( function_exists( 'get_plugins' ) ) {
			$local = get_option( 'active_plugins', [] );
			$network = get_network_option( self::network_id(), 'active_sitewide_plugins', [] );
			$names = [ 'Elementor' => 'elementor', 'Elementor Pro' => 'elementor-pro', 'Core Framework' => 'core', 'Automatic.css' => 'acss', 'Automatic CSS' => 'acss', 'Oxygen Classic' => 'oxygen-classic', 'Breakdance' => 'breakdance' ];
			foreach ( get_plugins() as $file => $headers ) {
				$id = $names[$headers['Name'] ?? ''] ?? '';
				if ( 'Oxygen' === ( $headers['Name'] ?? '' ) ) {
					if ( defined( 'CT_PLUGIN_MAIN_FILE' ) && $file === plugin_basename( CT_PLUGIN_MAIN_FILE ) ) { $id = 'oxygen-classic'; }
					elseif ( defined( '__BREAKDANCE_PLUGIN_FILE__' ) && defined( 'BREAKDANCE_MODE' ) && 'oxygen' === BREAKDANCE_MODE && $file === plugin_basename( __BREAKDANCE_PLUGIN_FILE__ ) ) { $id = 'oxygen-6'; }
				}
				if ( '' === $id ) { continue; }
				$versions[$id] = preg_match( '/^[0-9][a-zA-Z0-9.+_-]{0,39}$/D', $headers['Version'] ?? '' ) ? $headers['Version'] : 'unknown';
				$active[$id] = in_array( $file, is_array( $local ) ? $local : [], true ) || isset( $network[$file] );
			}
		}
		$theme = wp_get_theme( get_template() );
		if ( in_array( $theme->get( 'Name' ), [ 'Divi', 'Bricks' ], true ) ) {
			$name = 'Divi' === $theme->get( 'Name' ) ? 'divi' : 'bricks';
			$version = (string) $theme->get( 'Version' );
			$versions[$name] = preg_match( '/^[0-9][a-zA-Z0-9.+_-]{0,39}$/D', $version ) ? $version : 'unknown';
			$active[$name] = true;
		}
				$available = \BAS_Plugin::source_availability();
		$updater = require BAS_PLUGIN_DIR . 'includes/deckerweb-github-release-updater-v2.php';
		return [ 'bas' => \BAS_Plugin::VERSION, 'wordpress' => get_bloginfo( 'version' ), 'php' => PHP_VERSION, 'library' => require BAS_PLUGIN_DIR . 'includes/deckerweb-plugin-library/version.php', 'updater' => $updater::IMPLEMENTATION_VERSION, 'multisite' => is_multisite(), 'network_active' => is_multisite() && isset( get_network_option( self::network_id(), 'active_sitewide_plugins', [] )[plugin_basename( BAS_PLUGIN_FILE )] ), 'provider_versions' => $versions, 'provider_active' => $active, 'readable_providers' => $available ];
	}

	/** Fingerprint portable template contents and its name; timestamps alone do not create an update.
	 * @param array $template Stored network template.
	 * @return string Stable content version or empty when no valid template exists.
	 */
	public static function fingerprint( array $template ): string {
		$settings = \BAS_Plugin::template_settings( $template['settings'] ?? null );
		return null === $settings ? '' : hash( 'sha256', wp_json_encode( [ $template['name'] ?? $settings['name'], Workflow::portable( $settings ) ] ) );
	}

	/** Validate an explicit template attribution before the branding save commits.
	 * @param string $token Current content fingerprint, detach, or empty for unchanged provenance.
	 * @return array|\WP_Error|null Valid attribution, empty removal, error, or no change.
	 */
	public static function prepare_origin( string $token ) {
		if ( '' === $token ) { return null; }
		if ( 'detach' === $token ) { return []; }
		$template = is_multisite() ? get_network_option( self::network_id(), 'bas_network_template', [] ) : [];
		$hash = is_array( $template ) ? self::fingerprint( $template ) : '';
		if ( ! preg_match( '/^[a-f0-9]{64}$/D', $token ) || '' === $hash || ! hash_equals( $hash, $token ) ) { return new \WP_Error( 'bas_stale_template', __( 'The network template changed. Review it again before saving.', 'brand-admin-schemes' ) ); }
		return [ 'network' => self::network_id(), 'fingerprint' => $hash, 'name' => substr( sanitize_text_field( $template['name'] ?? '' ), 0, 80 ) ];
	}

	/** Store or restore website-owned provenance, without ever applying template settings.
	 * @param mixed $origin Current or historical metadata; null removes invalid/absent provenance.
	 * @return void
	 */
	public static function restore_origin( $origin ): void {
		if ( is_multisite() && is_array( $origin ) && (int) ( $origin['network'] ?? 0 ) === self::network_id() && is_string( $origin['fingerprint'] ?? null ) && preg_match( '/^[a-f0-9]{64}$/D', $origin['fingerprint'] ) ) {
			update_option( self::ORIGIN, [ 'network' => self::network_id(), 'fingerprint' => $origin['fingerprint'], 'name' => substr( sanitize_text_field( $origin['name'] ?? '' ), 0, 80 ) ], false );
		} else { delete_option( self::ORIGIN ); }
	}
}
