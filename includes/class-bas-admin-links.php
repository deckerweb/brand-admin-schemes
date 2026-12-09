<?php
/** Localized plugin metadata and shared admin-footer destinations.
 * @package BrandAdminSchemes
 */
namespace Deckerweb\BrandAdminSchemes;
defined( 'ABSPATH' ) || exit;

/** Keep plugin-row and footer destinations consistent with the loaded admin language. */
final class AdminLinks {
	/** Register metadata after normal WordPress and updater links.
	 * @return void
	 */
	public static function register(): void {
		add_filter( 'plugin_row_meta', [ self::class, 'metadata' ], 30, 2 );
		add_filter( 'plugins_api', [ self::class, 'information' ], 30, 3 );
	}

	/** Keep details readable from bundled information when release metadata is unavailable.
	 * @param mixed $response Existing updater or Core information response.
	 * @param string $action Plugin API operation.
	 * @param mixed $args Plugin API request arguments.
	 * @return mixed Existing information or a local, non-downloadable details object.
	 */
	public static function information( $response, string $action, $args ) {
		if ( 'plugin_information' !== $action || ! is_object( $args ) || 'brand-admin-schemes' !== ( $args->slug ?? '' ) || ( is_object( $response ) && ! is_wp_error( $response ) ) ) { return $response; }
		$artwork = ( new GitHubUpdates() )->artwork();
		return (object) [
			'name' => 'Brand Admin Schemes', 'slug' => 'brand-admin-schemes', 'version' => \BAS_Plugin::VERSION,
			'author' => 'David Decker – DECKERWEB', 'author_profile' => 'https://deckerwebplugins.com/' . self::language() . '/',
			'homepage' => 'https://deckerwebplugins.com/' . self::language() . '/plugins/brand-admin-schemes/',
			'requires' => '6.4', 'requires_php' => '8.1', 'download_link' => '', 'external' => true,
			'icons' => $artwork['icons'], 'banners' => $artwork['banners'],
			'sections' => [ 'description' => '<p>' . esc_html__( 'Brand colors for your WordPress admin, login, toolbar and browser tabs.', 'brand-admin-schemes' ) . '</p>', 'changelog' => Changelog::content() ],
		];
	}

	/** Return the supported language of the current administrator.
	 * @return string German or English language identifier.
	 */
	public static function language(): string {
		return 1 === preg_match( '/^de(?:_|$)/i', determine_locale() ) ? 'de' : 'en';
	}

	/** Build the voluntary newsletter link; no subscription or remote call occurs here.
	 * @return string Localized newsletter destination.
	 */
	public static function newsletter(): string {
		$lang = self::language();
		return add_query_arg( [ 'source' => 'brand-admin-schemes', 'platform' => 'website', 'lang' => $lang ], 'https://deckerwebplugins.com/' . $lang . '/newsletter/' );
	}

	/** Add one native details entry and the voluntary newsletter link to BAS alone.
	 * @param array $links Existing plugin metadata links.
	 * @param string $file Plugin basename for this row.
	 * @return array Updated links, preserving unrelated metadata and plugin rows.
	 */
	public static function metadata( array $links, string $file ): array {
		if ( plugin_basename( BAS_PLUGIN_FILE ) !== $file ) { return $links; }
		$website = 'https://deckerwebplugins.com/' . self::language() . '/plugins/brand-admin-schemes/';
		$details = '<a href="' . esc_url( $website ) . '">' . esc_html__( 'View details', 'brand-admin-schemes' ) . '</a>';
		if ( current_user_can( 'install_plugins' ) ) {
			add_thickbox();
			$url = add_query_arg( [ 'tab' => 'plugin-information', 'plugin' => 'brand-admin-schemes', 'TB_iframe' => 'true', 'width' => 600, 'height' => 550 ], network_admin_url( 'plugin-install.php' ) );
			$details = '<a class="thickbox open-plugin-details-modal" data-title="Brand Admin Schemes" href="' . esc_url( $url ) . '">' . esc_html__( 'View details', 'brand-admin-schemes' ) . '</a>';
		}
		$found = false;
		foreach ( $links as $key => $link ) {
			if ( str_contains( $link, 'open-plugin-details-modal' ) || str_contains( $link, '/plugins/brand-admin-schemes/' ) ) {
				if ( $found ) { unset( $links[$key] ); } else { $links[$key] = $details; $found = true; }
			}
		}
		if ( ! $found ) { $links[] = $details; }
		$links[] = '<a href="' . esc_url( self::newsletter() ) . '">' . esc_html__( 'Newsletter', 'brand-admin-schemes' ) . '</a>';
		return $links;
	}
}
AdminLinks::register();
