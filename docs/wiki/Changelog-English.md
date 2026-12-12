# Changelog

[English](https://github.com/deckerweb/brand-admin-schemes/wiki/Changelog-English) · [Deutsch](https://github.com/deckerweb/brand-admin-schemes/wiki/Changelog-Deutsch)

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

### 0.16.2

2026-09-30

- **Improved:** Refreshes all four readmes with clear feature summaries, seven short FAQs, and the latest five version entries.
- **Improved:** Adds a German GitHub banner and expands the bilingual Wiki with 49 themed FAQ answers per language and complete changelogs.
- **Improved:** Adds checked contents links, presents browser-tab favicons alongside the main features, and explains GitHub updates through the regular WordPress update system.
- **Misc:** Packages the updated English and German documentation with this release.

### 0.16.1

2026-09-29

- **Improved:** Adopts the Daily Scripture footer layout, adds a documentation link beside the changelog, and includes a translated brand slogan.
- **Misc:** Sets the DECKERWEB copyright range to 2022–2026 throughout the plugin and documentation.

### 0.16.0

Release date not recorded

- **New:** Adds a compact settings footer with local documentation and changelog dialogs.
- **Improved:** Includes matching English and German Markdown and WordPress-style text readmes.
- **Improved:** Groups each release by New, Improved, Fixed, and Misc, in that order.
- **Fixed:** Corrects the frontend-toolbar checkbox markup, translates missing German error messages, and registers three missing JavaScript translation labels.
- **Misc:** Adds a license file, release notes and repository packaging rules.

### 0.15.1

Release date not recorded

- **Improved:** Refreshes the short plugin description and GitHub documentation for the full feature set.
- **Misc:** Adds two banner concepts and two matching icon concepts as SVG and PNG design alternatives.

### 0.15.0

Release date not recorded

- **New:** Marks unsaved editor changes and asks before a reload or navigation would discard them.
- **New:** Adds optional environment letters to generated browser favicons for Local, Development, Staging and Live.
- **New:** Adds a contrast audit near the scheme cards with suggested text or background colors when a sample falls below 4.5:1.
- **New:** Exports a ZIP agency package with settings and supported local raster images, and imports it for review. Imported images are added to the Media Library immediately. SVG assets remain outside the bundle. Requires PHP ZipArchive.
- **New:** Adds optional Gutenberg palette entries for the four brand roles while preserving existing theme colors.

### 0.14.2

Release date not recorded

- **Fixed:** Translates the “Color scheme” settings link on the WordPress Plugins screen into German.

### 0.14.1

Release date not recorded

- **New:** Adds compact section jump links and moves scheme hover instructions beside the mood cards.
- **Improved:** Clarifies that contextual icons are favicons shown in browser tabs, and names each website, admin and builder tab explicitly.
- **Improved:** Clarifies the fixed save action and gives import/export its own section with a note that media files are not packaged in JSON.

### 0.14.0

Release date not recorded

- **New:** Introduces contextual browser tab icons for the frontend, WordPress admin and detected Bricks, Elementor or Oxygen editor shell. Existing installations keep their icons until enabled.
- **New:** Adds a three-context SVG icon creator with initials, simple geometric outlines, derived colors, explicit color choices, and live previews. The frontend may retain the WordPress Site Icon.
- **Misc:** Uses safe, generated SVG data URIs rather than accepting pasted SVG markup or changing the WordPress Site Icon attachment.

### 0.13.0

Release date not recorded

- **New:** Choose a wide customer banner in place of the logo or Site Icon; its displayed width stays within the login form.
- **New:** Optionally add a short, readable quote and attribution to the photo or gradient panel.
- **Improved:** Select from eight softer, palette-derived gradients or one stable per-site surprise, shown as live color swatches. Existing gradient names remain available with smoother transitions.

### 0.12.3

Release date not recorded

- **New:** Adds a left or centered alignment for the login content, with left alignment as the default. Form fields remain easy to scan.
- **Improved:** Adds SVG icons to the alignment controls and desktop, tablet, and mobile preview buttons.

### 0.12.2

Release date not recorded

- **Fixed:** Balances long login titles, keeps common short organization suffixes with the preceding word, and wraps unusually long words without horizontal overflow.
- **Fixed:** Applies the same title behavior to the settings preview.

### 0.12.1

Release date not recorded

- **Fixed:** Keeps the palette-derived login background continuous below the form and privacy link on tall or scrolling screens.
- **Fixed:** Positions the WordPress language selector without adding a desktop grid row.

### 0.12.0

Release date not recorded

- **New:** Uses the WordPress site title, tagline, and Site Icon automatically, with independent text overrides and visibility switches; the theme logo remains a fallback.
- **New:** Added three palette-generated gradients and a stable per-site surprise option for the visual panel.
- **New:** Allows confirmed administrator selection of SVG logos only when Safe SVG is active; does not enable unsanitized SVG uploads.
- **Improved:** Derived the form-side page color from the scheme, with a manual override, and made the Accent-colored login button full width with more space around it.

### 0.11.0

Release date not recorded

- **New:** Introduced responsive login design with split and centered layouts, customer logo, optional background image, focal-point and overlay controls, and a welcome message.
- **New:** Added palette-based or custom login colors and live desktop/tablet/mobile previews, while retaining the WordPress login forms.
- **Improved:** Included login settings in import/export; existing installations keep the current login appearance until enabled.

### 0.10.0

Release date not recorded

- **New:** Added four semantic environment colors that adapt to the visible toolbar and maintain an adjacent contrast target of 3:1.
- **New:** Added optional per-status custom colors with immediate previews and portable JSON settings.
- **Improved:** Adjusted badge icon and text colors for light badge backgrounds.

### 0.9.2

Release date not recorded

- **Fixed:** Localized the settings page title, subtitle, editor loading text, and sticky header in German as “Markenfarben im Admin.” The English plugin and repository name stay the same.

### 0.9.1

Release date not recorded

- **New:** Added an administrator-only submenu showing PHP version and `WP_DEBUG` state.
- **Fixed:** Filled the complete toolbar slot with the environment color.

### 0.9.0

Release date not recorded

- **New:** Added a compact environment badge with four original SVG icons to the frontend and backend admin bar.
- **New:** Added manual environment display and live status preview on the settings page, plus the plugin icon in its heading.
- **New:** Recognizes WordPress environment types first, then local and staging/development address hints when WordPress uses its unconfigured production default; includes `.local`, 127/8 and IPv6 loopback.

### 0.8.0

Release date not recorded

- **Improved:** Adjusts each selectable frontend toolbar color to the saved mood and brand strength, with a live tone preview. Existing schemes gain the adjustment when saved again.
- **Improved:** Shows color swatches beside selected Core Framework, Bricks, and ACSS role colors.
- **Misc:** Renames the internal Core Framework palette reader to `coreframework_colors()` while preserving saved source identifiers.
- **Misc:** Improves PHP layout and inline documentation.

### 0.7.0

Release date not recorded

- **Misc:** Extracted the GitHub Release updater into a reusable, versioned V1 class for DECKERWEB plugins.

### 0.6.0

Release date not recorded

- **New:** Added WordPress update integration for public GitHub Releases, including release details and source ZIP fallback.

### 0.5.1

Release date not recorded

- **Improved:** Gave the final Preview and apply section more breathing room.

### 0.5.0

Release date not recorded

- **New:** Added contrast indicators, source palette change review, and one-step Undo.
- **Fixed:** Fixed duplicate PHP methods accidentally introduced in the 0.4.0 prototype. Do not install 0.4.0.

### 0.4.0

Release date not recorded

- **New:** Added the Color scheme action on the Plugins screen and bundled German translations. This prototype build is superseded by 0.5.0 and later.

### 0.3.1 and earlier prototypes

Release date not recorded

- **New:** Introduced mood proposals, the brand strength slider, hover/focus preview, named schemes, JSON portability, frontend toolbar color, source palettes, and default controls.
