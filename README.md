# Brand Admin Schemes

![Brand Admin Schemes plugin banner](assets-github/banner-github-1280x640.png)

**Your colors. Your WordPress.** Turn a few brand colors into a familiar WordPress admin, a welcoming login screen, and browser tabs you can tell apart. Use WordPress / Site Editor, Elementor, Oxygen Classic, Breakdance, Oxygen 6+, Divi 5, Core Framework, Bricks Builder, Automatic.css, or your own palette. Explore the mood and brand strength, preview, then save. No CSS homework.

**Version:** 1.3.0 · **Requires:** WordPress 6.4+ / PHP 8.1+ · **License:** GPL v2 or later

[Website](https://deckerwebplugins.com/en/plugins/brand-admin-schemes/) · [Download](https://github.com/deckerweb/brand-admin-schemes/releases/latest) · [User guide](https://github.com/deckerweb/brand-admin-schemes/wiki/English) · [Deutsch](README-de.md)

## Contents

- [At a glance](#at-a-glance)
- [Video walkthrough](#video-walkthrough)
- [Installation and first scheme](#installation-and-first-scheme)
- [Brand colors and admin schemes](#brand-colors-and-admin-schemes)
- [Contextual browser tab icons](#contextual-browser-tab-icons)
- [Login and toolbar](#login-and-toolbar)
- [Import, export, and Gutenberg](#import-export-and-gutenberg)
- [Updates and documentation](#updates-and-documentation)
- [FAQ](#faq)
- [Multisite and integrations](#multisite-and-integrations)
- [Branding workflows](#branding-workflows)
- [Changelog](#changelog)
- [About](#about)

<a name="at-a-glance"></a>

## At a glance

- **Make the admin yours:** four moods, a brand strength slider, hover and keyboard previews, and up to 30 named schemes.
- **Use an existing palette:** WordPress / Site Editor, Elementor, Oxygen Classic, Core Framework, Bricks, and ACSS; manual colors always work.
- **Welcome your client:** responsive login layouts, a logo or small banner, a background photo or nine smooth gradients, editable text, and an optional quote.
- **Recognize every browser tab:** separate favicons for the website, admin, and recognized builder editor.
- **Spot the environment:** compact Local, Development, Staging, and Live badges on the frontend and backend toolbar, with matching colors and optional favicon markers.
- **Work across projects:** JSON settings, agency ZIP packages with supported login images, source-color comparison, Undo, and unsaved-change reminders.
- **Keep WordPress familiar:** optional default schemes, frontend toolbar colors, Gutenberg palette entries, bundled German translations, and regular WordPress updates.

## Video walkthrough

[![Watch the Brand Admin Schemes tour on YouTube](https://raw.githubusercontent.com/deckerweb/brand-admin-schemes/main/assets-github/video-preview.svg)](https://www.youtube.com/watch?v=rgSSJfTdxaw)

[Watch the tour on YouTube](https://www.youtube.com/watch?v=rgSSJfTdxaw) (English).

## See it in action

![Choose brand colors from a WordPress palette](https://raw.githubusercontent.com/deckerweb/brand-admin-schemes/main/docs/screenshots/settings-colors-en.png)

Choose a source palette, review the colors, and save your own admin scheme.

<a name="installation-and-first-scheme"></a>

## Installation and first scheme

1. Download the **plugin ZIP** from [GitHub Releases](https://github.com/deckerweb/brand-admin-schemes/releases/latest).
2. Upload it via **Plugins → Add New → Upload Plugin** and activate it.
3. Open **Settings → Brand Admin Schemes**, choose a palette, and adjust the mood and brand strength.
4. Hover or focus a scheme card to preview it. Select your favorite, optionally name it, and save using the sticky toolbar.
5. Use **Reload page** to see the saved result throughout the current admin screen.

Everything is managed on one settings page. Login styling and generated tab icons are optional; enable and save them when you are ready.

<a name="brand-colors-and-admin-schemes"></a>

## Brand colors and admin schemes

Map colors to **Primary, Secondary, Tertiary, and Accent**. Three colors are enough: the plugin can derive Tertiary. The mood and slider create suitable tones for menus, the toolbar, buttons, and links. You can keep personal user choices, offer a default, or apply the active scheme to everyone.

Saved colors remain available if their provider is removed. When source colors change, compare the old and new palette before saving an update. The sample contrast check helps you review readability.

<a name="contextual-browser-tab-icons"></a>

## Contextual browser tab icons

By default, contextual favicons are restricted to signed-in users with `bas_view_context_icons`, granted once to the Administrator role. A role editor can grant viewing access to other roles or users without granting plugin-settings access. Choose **Everyone, including visitors** and save to restore unrestricted display. In restricted mode, visitors retain the official WordPress Site Icon. Under **Use & export**, each generated design can be downloaded as SVG or 512 × 512 PNG, saved as a PNG media attachment, or adopted as the official WordPress Site Icon. Media actions are immediate and separate from the settings draft. Adopting a Site Icon requires confirmation, omits its environment marker, and switches the saved frontend favicon mode to the WordPress Site Icon. Other drafts stay unsaved; existing images remain in the Media Library. SVG downloads do not enable SVG uploads.

See at a glance whether a browser tab contains the **public website**, **WordPress admin**, or **builder editor**. Create a favicon from a short abbreviation or an outline symbol, with palette colors or your own colors. Presets recognize Bricks, Elementor, and Oxygen editor contexts where supported.

You may retain the existing WordPress Site Icon on the frontend. Optional environment letters make Local, Development, Staging, and Live tabs easier to distinguish. The feature changes the browser-tab icon, not the Site Icon stored in WordPress.

<a name="login-and-toolbar"></a>

## Login and toolbar

![Saved login design in brand colors](https://raw.githubusercontent.com/deckerweb/brand-admin-schemes/main/docs/screenshots/login-form-en.png)

The login design follows your active palette. Choose a split or centered layout, then add an optional photo, logo, or small banner. The Site Icon, website title, and tagline provide useful defaults. Nine gradient choices and an optional quote complete the visual panel. Check Desktop, Tablet, and Mobile previews before saving.

The frontend toolbar can use a palette color adjusted to your chosen mood. A compact environment badge appears on frontend and backend toolbars. Detection includes WordPress environment settings, Local app `.local` sites, and localhost addresses; manual selection and custom status colors are available.

<a name="import-export-and-gutenberg"></a>

## Import, export, and Gutenberg

Move settings and saved schemes as **JSON**, or include supported local login images in an **agency ZIP**. Review imported settings and save to apply them. ZIP imports add bundled images to the Media Library immediately and require PHP ZipArchive. SVG images are excluded from these packages.

Optionally add the four named brand colors to Gutenberg alongside the theme palette. Existing content keeps its colors.

<a name="updates-and-documentation"></a>

## Updates and documentation

Updates come directly from the [DECKERWEB plugin repository on GitHub](https://github.com/deckerweb/brand-admin-schemes/releases) and appear in the **regular WordPress plugin update system**. Update from the Plugins or Updates screen as usual; no additional updater plugin is needed.

The [English wiki guide](https://github.com/deckerweb/brand-admin-schemes/wiki/English) and [German wiki guide](https://github.com/deckerweb/brand-admin-schemes/wiki/Deutsch) cover every setting, palette sources, login images, tab icons, and common questions. The settings footer links to the guide in your language and opens the recent local history with a link to the complete changelog. German is included and follows the WordPress site or user language.

<a name="faq"></a>

## Settings tabs

Use **Colors & schemes** for palette sources, color mapping, atmosphere and saved schemes. **Admin & toolbar** controls user defaults, toolbar colors and environment visibility. **Login** has its own layout, media, text and color settings beside the preview. **Browser tabs** groups favicons. **Templates & history** includes reusable website/network templates, import/export and restore actions. Tab changes retain the draft; **Save all changes** applies every tab.

Breakdance 3+, Oxygen 6+ and Divi 5 supply saved literal solid colors. Unsupported transparency, gradients, responsive or dynamic references are omitted. Sources appear only when readable colors exist. Provider settings are never changed. Divi currently reads the active Divi 5 theme, including child themes; the standalone Divi Builder plugin is not part of this adapter.

[Explore all five settings tabs](https://github.com/deckerweb/brand-admin-schemes/wiki/Settings-English) — Screenshots and practical steps for every tab, including draft recovery, review and network templates.

## FAQ

**Which color providers can I use?** WordPress / Site Editor, Elementor Free, Oxygen Classic, Breakdance, Oxygen 6+, Divi 5, Bricks, Core Framework, Automatic.css, or manual colors. A provider appears only when usable colors are available. The source palette is read without being changed; saved BAS colors remain available without it.

**Can I reuse branding on another website?** Export a portable template or an agency ZIP. Portable templates omit images, website text, initials and forced user defaults. Choose local images on the destination. An agency import adds images immediately; its settings still require review and saving.

**What happens if another editor saves first?** Your stale save is rejected. Export your draft before reloading and compare it with the latest settings. The environment badge defaults to administrators only; its separate setting also allows signed-in toolbar users or turns it off.

**How does the history work?** Up to ten previous settings snapshots are stored on this website. You can restore entries from your own account and storage scope. Restoration also restores your prior personal color and replaces an unsaved draft; the current state becomes a new history entry.

**Can the network distribute branding automatically?** Optionally use a network starter template once for newly created websites. Existing branding is never overwritten. There is no continuing inheritance or synchronization. The management integration is optional.

**Does BAS replace the WordPress Site Icon?** The frontend keeps it by default. Only the separate, explicitly confirmed Use as official Site Icon action replaces it. Media actions take effect immediately and are independent of saving the editor draft.

**What happens when I uninstall BAS?** Branding, images and personal colors are retained. Temporary Undo and write locks are removed. The optional workflow cleanup setting removes only this website’s stored templates and history; it is off by default. Network starter templates are retained.

[More answers by topic](https://github.com/deckerweb/brand-admin-schemes/wiki/FAQ-English)


## Guided setup

Optional guided setup walks through colors, atmosphere, login and tab icons, then review and save. It shares the existing draft, can be reopened, and leaves current settings unchanged until an explicit save.

## Site Health

A compact, read-only section in Tools → Site Health reports the selected scheme, palette source, user default mode, optional styling and resolved environment. No status tests, file checks or external requests are performed.

## Multisite and integrations

Activate on an individual site or across the network. Each site owns its schemes, login settings, toolbar, browser-tab icons, and media. Personal color choices also stay separate per site. New subsites receive the administrator tab-icon permission automatically; existing sites receive it on their first authorized visit. Deliberately revoked permissions stay revoked. Configure branding in each site’s admin.

BAS works independently. Optional management integrations can read standard WordPress site options, listen to the documented change hook, or link to website branding. Network starter templates can be previewed on individual websites and explicitly saved. The deckerweb Plugin Library 1.3.0 is embedded; Updater 2.4.0 continues to deliver BAS updates through WordPress.

<a name="changelog"></a>


[Data and uninstall](docs/DATA.md) · [Security](SECURITY.md) · [Compatibility](docs/MULTISITE.md)


<a name="branding-workflows"></a>

## Branding workflows

Use the color dialog for brand, login, environment and favicon colors. Locked roles retain exact brand colors. Duplicate or rename schemes, reset one section, compare saved/draft previews and review imports before saving. Portable templates exclude local images and site-specific text. Recent changes retain up to ten snapshots; restoring replaces the draft and affects your personal color on this website.

## Native and builder palettes

WordPress / Site Editor offers separate theme, custom global and WordPress default palettes. Elementor reads system and custom global colors from the active kit; Elementor Free is sufficient. Oxygen Classic 4.x reads its named global color sets, including set zero. Only active providers with readable colors appear. No palette is written back to its owner.

Solid HEX and comma-separated RGB colors are normalized to HEX. Translucent values, CSS variables and expressions are omitted. BAS-generated Gutenberg entries are excluded from the WordPress source to avoid reading its own output. Saved schemes remain available when a provider or palette disappears; choose a source and save explicitly to update them.

## Environment badge visibility

Under Installation environment, choose Administrators only (default, also after an update), All signed-in users with a toolbar, or Off. The choice applies to both frontend and backend. PHP/debug details remain administrator-only. The favicon environment marker has its own unchanged setting.

## Changelog

Seven recent versions; the Wiki and local full history retain all documented entries.

### 1.3.0

2026-12-12

- **New:** Read color variables and palettes from Breakdance, Oxygen 6+ and Divi 5.
- **New:** View the saved WordPress login in a read-only dialog, alongside the link to open it in a new tab.
- **New:** Preview sign-in, password recovery and example error states without submitting a login form.
- **New:** Recover a valid unsaved draft from the current browser tab after reloading, with explicit review and protection against newer saved settings.
- **New:** Review a concise change summary before saving and reset individual values in the draft.
- **New:** Explain unsupported source colors and offer a private version and provider diagnostic report to copy.
- **New:** Review updates to a previously adopted network template without automatically changing local branding.
- **Improved:** Five themed settings tabs keep login design separate and preserve one shared draft, save and undo workflow.
- **Improved:** German translations also ship as PHP translation catalogs.
- **Improved:** Plugin details, newsletter and footer links follow the current administration language.
- **Improved:** Keep a compact Login editor beside the sticky device preview, with saved-page actions in its toolbar and expandable help.
- **Improved:** Remember personal login groups per website and show attachment filenames, dimensions and Media Library links.
- **Improved:** Center login image positions in one action and identify changed fields with text as well as color.
- **Improved:** Summarize template adoption while preserving local images, website text, labels and audience rules.
- **Fixed:** Center login notices, privacy links and language selection when centered content is selected. Form controls retain left alignment.
- **Fixed:** Keep contrast adjustment buttons readable, including on narrow screens.
- **Misc:** Successfully tested with WordPress 7.2.

### 1.2.0

2026-11-10

- **New:** Show the environment badge to administrators by default, with options for all signed-in toolbar users or no one.
- **New:** Read WordPress theme and custom global palettes, Elementor global colors, and Oxygen Classic color sets as optional branding sources.
- **Improved:** Open the product website in the current interface language and keep admin notices outside the page heading.
- **Fixed:** Keep saved brand colors when the selected source palette is no longer available.
- **Fixed:** Keep late admin notices outside the plugin heading without hiding their messages.
- **Fixed:** Preserve newer branding settings when adopting a Site Icon during another save.
- **Fixed:** Initialize context-icon permissions only when the plugin is active in the new website’s network.
- **Misc:** Includes deckerweb Plugin Library 1.3.0 and deckerweb Updater 2.4.0.

### 1.1.1

2026-10-22

- **Fixed:** Keep BAS updates on the bundled updater when another plugin loads an older updater first.
- **Misc:** Includes deckerweb Updater 2.2.1; retains deckerweb Plugin Library 1.1.0.

### 1.1.0

2026-10-21

- **Improved:** Load saved admin colors and contextual builder-tab icons through WordPress asset APIs.
- **Fixed:** Keep closed documentation dialogs hidden and preserve native closing and documentation links when scripts conflict.
- **Misc:** Includes deckerweb Plugin Library 1.1.0 and deckerweb Updater 2.2.0. Requires PHP 8.1 or later; WordPress 6.4 remains supported.

### 1.0.0

2026-10-06

- **New:** Choose every editable color in a shared dialog with HEX input, swatches and keyboard support.
- **New:** Lock brand colors, review contrast adjustments and compare saved branding with your draft.
- **New:** Save portable branding templates and restore up to ten recent settings snapshots.
- **New:** Optionally seed new Multisite websites from a network starter template; existing branding stays independent.
- **New:** Access website branding through optional management integrations.
- **Improved:** Name portable exports independently of schemes and preview network starter templates on individual websites before saving. Network templates remain managed by network administrators.
- **Improved:** Duplicate, rename or remove schemes, reset individual sections and review imported changes before applying them.
- **Improved:** Batch live previews and reuse provider reads within a request.
- **Fixed:** Display the saved Multisite starter template with its name and status, show save confirmation, and offer confirmed removal without changing existing website branding.
- **Fixed:** Reject stale editor saves and validate update packages during both individual and bulk updates.
- **Misc:** Retains the embedded plugin catalog and GitHub updates.
- **Misc:** Includes deckerweb Plugin Library 0.6.0 and deckerweb Updater 2.1.0.

### 0.18.0

2026-10-05

- **New:** Optional four-step guided setup.
- **New:** Eight-field informational report in Tools → Site Health, without extra tests or external requests.
- **Improved:** Tab icons support audience selection, viewing permission, downloads, PNG media actions and official Site Icon adoption.
- **Improved:** Adds network activation, per-site personal colors, profile/AJAX/Undo isolation and new-subsite permission provisioning.
- **Improved:** Ships informal and formal German, shared documentation sources, a dated local changelog and localized GitHub banners.
- **Fixed:** Keeps network-profile AJAX color changes global and rejects Undo snapshots from another storage scope.
- **Fixed:** Checks upload permission and available Multisite space for agency images and PNG icons.
- **Fixed:** Keeps save actions and long translated choices within narrow admin screens.
- **Fixed:** Preserves named scheme colors during validation and protects later personal color changes from Undo.
- **Misc:** Includes deckerweb Plugin Library 0.5.0; preserves Updater V2.
- **Misc:** Documents security reporting and data ownership; uninstall clears temporary Undo and updater cache while preserving branding, media and user choices.

### 0.16.3

2026-09-30

- **Improved:** Shows the plugin icon in WordPress update offers and localized English/German banners in plugin details.
- **Improved:** Links footer documentation directly to the localized Wiki and opens the complete bundled changelog in an accessible local dialog.
- **Fixed:** Restores missing update artwork, including already cached update offers after this version is installed.
- **Misc:** Uses the shared DECKERWEB GitHub Updater V2 with plugin-scoped package identity and requirements checks.

## About

Built by [**David Decker – DECKERWEB**](https://deckerwebplugins.com/) to make client sites feel familiar on both sides of the login screen. Ideas behind the plugin grew from snippets used since 2022.

The scheme styles the WordPress admin shell; third-party CSS can affect individual elements. Gutenberg content and builder canvases keep their own design. SVG login images require Safe SVG and administrator confirmation. More details are in the wiki.

Have an idea or found an issue? [Let us know on GitHub](https://github.com/deckerweb/brand-admin-schemes/issues).

© 2022–2026 David Decker – DECKERWEB · [GPL v2 or later](LICENSE)

[Newsletter](https://deckerwebplugins.com/newsletter/?source=brand-admin-schemes&platform=github&lang=en)
