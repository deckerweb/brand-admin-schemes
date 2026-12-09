# Branding workflows

[Deutsch](https://github.com/deckerweb/brand-admin-schemes/wiki/Workflows-Deutsch)

![Network starter template](https://raw.githubusercontent.com/deckerweb/brand-admin-schemes/main/docs/screenshots/network-template-en.png)

A named network template is available on subsites for review before saving.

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
