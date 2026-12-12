# Branding workflows

[Deutsch](https://github.com/deckerweb/brand-admin-schemes/wiki/Workflows-Deutsch)

![Network starter template](https://raw.githubusercontent.com/deckerweb/brand-admin-schemes/main/docs/screenshots/network-template-en.png)

A named network template is available on subsites for review before saving.

[Explore all five settings tabs](https://github.com/deckerweb/brand-admin-schemes/wiki/Settings-English)

## How does the new color dialog work?

![WordPress color dialog](https://raw.githubusercontent.com/deckerweb/brand-admin-schemes/main/docs/screenshots/color-picker-en.png)

Click Choose color beside an editable HEX field. Preview a color visually or enter its HEX value. Done closes the dialog; save all changes to apply branding. Locked roles must be unlocked before editing.

## Can I reuse branding on another website?

Export a portable template or an agency ZIP. Portable templates omit images, website text, initials and forced user defaults. Choose local images on the destination. An agency import adds images immediately; its settings still require review and saving.

## What happens if another editor saves first?

Your stale save is rejected. Export your draft before reloading and compare it with the latest settings.

## How does the history work?

Up to ten previous settings snapshots are stored on this website. You can restore entries from your own account and storage scope. Restoration also restores your prior personal color and replaces an unsaved draft; the current state becomes a new history entry.

## Can the network distribute branding automatically?

Optionally use a network starter template once for newly created websites. Existing branding is never overwritten. There is no continuing inheritance or synchronization. The management integration is optional.

## Does BAS replace the WordPress Site Icon?

The frontend keeps it by default. Only the separate, explicitly confirmed Use as official Site Icon action replaces it. Media actions take effect immediately and are independent of saving the editor draft.

## What happens when I uninstall BAS?

Branding, images and personal colors are retained. Temporary Undo and write locks are removed. The optional workflow cleanup setting removes only this website’s stored templates and history; it is off by default. Network starter templates are retained.

## Can I use the network starter template on an existing website?

Yes. Under Branding templates, select the entry marked Network, preview the changes, apply them to the draft and save explicitly. Automatic use for new websites may remain disabled. The separately named portable export retains its template name. Delete network templates only in network settings.

## How do draft and saved login previews differ?

The inline device preview shows the current draft. Desktop uses a 1440 px composition, tablet 768 px and mobile 390 px, scaled to fit without changing their proportions. Tablet and mobile stack the image above the form. The Login tab uses the available admin width; other tabs retain their compact layout.

Use **View saved** to inspect the actual saved WordPress page. The embedded page is read-only: scripts, forms and navigation are disabled. It does not save the draft or sign you out. Save explicitly before reviewing changes there. **New tab ↗** remains available if another plugin or server blocks embedding.

On wide screens, the device preview stays visible below the save bar while you scroll through the settings. Its scale also fits the remaining window height. Narrow screens retain the normal page flow so that the preview does not cover the controls.

Device selectors, View saved and New tab share the sticky preview toolbar. Icon controls have named tooltips. Short labels, inline slider values and compact image rows keep the editing column concise; information controls expand optional help. SVG requirements remain visible. Reset login stays separate in the editing column and requires confirmation before changing the draft.

## How does tab draft recovery work?

BAS keeps a bounded backup of valid settings in sessionStorage for the current browser tab, website and account. It is not a server autosave. Recovery is offered for up to 24 hours and requires review and confirmation. A changed server revision blocks restoring the old draft; export or discard remains available. The live revision is checked again before recovery, and saving still uses the normal concurrency guard. Invalid color input is not backed up. Browser storage may be disabled or cleared; save or export important work. Successful save, Undo or history restoration removes the tab backup. Browser session restoration can retain tab storage until its age is checked again. Normal browser reloads attempt a final tab backup. Confirming the BAS reload/discard action discards the current draft. A pending network selection can be kept independent explicitly; this changes its reference only after saving.

## What do the new editor helpers change?

The login device preview can show sign-in, password recovery or a clearly marked example error. These are illustrative layouts, not working authentication forms; use View saved for the actual saved WordPress page. Reset-value buttons restore the shipped default in the draft; Center image sets both focal coordinates to 50%. Changed labels identify draft differences without relying on color alone. Review changes lists up to 120 changed values without saving. The three login group states are personal per website, stored as user preferences, and do not change branding. Image details use WordPress attachment permissions and open the local Media Library.

## How are template updates handled in Multisite?

After an explicit network-template adoption is saved, BAS records its content fingerprint for that website. New websites provisioned from a network template are tracked too. Existing installations are not retrospectively guessed. A changed fingerprint adds a quiet review action under Templates & history; nothing is copied automatically. Local images, website text, favicon initials and audience/default rules remain local during portable-template review. The comparison and adoption summary precede draft changes; Save all changes is still required. A network template changed after review must be reviewed again before saving. Undo and history restore the matching provenance. Removing the network template retains website branding. No site enumeration, cron or background synchronization is added.

## What is included in diagnostics and what is stored?

The optional report contains BAS, WordPress, PHP and bundled-component versions plus recognized provider versions/status. It omits site URLs, account names, credentials, palette names, filenames and branding text. Copying is explicit and has a selectable-text fallback. Color-source explanations report aggregate rejection reasons where available; no recorded rejection does not prove that every source value was supported. Core Framework and legacy adapters retain their documented format limits. No telemetry or remote diagnostic upload is added. Personal group preferences and saved template provenance are retained as settings by default. The existing template/history cleanup choice also removes template provenance; it does not delete media or branding.
