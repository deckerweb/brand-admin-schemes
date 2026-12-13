# Markenfarben im Admin · Brand Admin Schemes

![Plugin-Banner von Brand Admin Schemes](assets-github/banner-github-de-1280x640.png)

**Deine Farben. Dein WordPress.** Wenige Markenfarben genügen für einen vertrauten WordPress-Admin, einen schönen Login und Browser-Tabs, die du sofort auseinanderhalten kannst. Verwende WordPress / Website-Editor, Elementor Free, Oxygen Classic, Breakdance, Oxygen 6+, Divi 5, Core Framework, Bricks Builder, Automatic.css oder deine eigene Palette. Atmosphäre und Markennähe ausprobieren, Vorschau prüfen, speichern. Kein eigenes CSS nötig.

**Version:** 1.3.0 · **Voraussetzungen:** WordPress 6.4+ / PHP 8.1+ · **Lizenz:** GPL v2 oder höher

[Website](https://deckerwebplugins.com/de/plugins/brand-admin-schemes/) · [Download](https://github.com/deckerweb/brand-admin-schemes/releases/latest) · [Anleitung](https://github.com/deckerweb/brand-admin-schemes/wiki/Deutsch) · [English](README.md)

## Inhaltsverzeichnis

- [Auf einen Blick](#auf-einen-blick)
- [Video-Rundgang](#video-rundgang)
- [Installation und erstes Schema](#installation-und-erstes-schema)
- [Markenfarben und Adminschemas](#markenfarben-und-adminschemas)
- [Favicons für Browser-Tabs](#favicons-fuer-browser-tabs)
- [Login und Toolbar](#login-und-toolbar)
- [Import, Export und Gutenberg](#import-export-und-gutenberg)
- [Updates und Dokumentation](#updates-und-dokumentation)
- [Häufige Fragen](#haeufige-fragen)
- [Multisite und Integrationen](#multisite-und-integrationen)
- [Branding-Abläufe](#branding-ablaeufe)
- [Changelog](#changelog)
- [Über das Plugin](#über-das-plugin)

<a name="auf-einen-blick"></a>

## Auf einen Blick

- **Den Admin vertraut gestalten:** vier Atmosphären, ein Regler für die Markennähe, Vorschau per Hover und Tastatur sowie bis zu 30 benannte Schemas.
- **Vorhandene Farben nutzen:** Paletten aus WordPress / Website-Editor, Elementor Free, Oxygen Classic, Breakdance, Oxygen 6+, Divi 5, Core Framework, Bricks und ACSS; eigene Farben funktionieren immer.
- **Kunden willkommen heißen:** responsive Login-Layouts, Logo oder kleines Banner, Hintergrundfoto oder neun sanfte Verläufe, eigene Texte und ein optionales Zitat.
- **Browser-Tabs sofort erkennen:** unterschiedliche Favicons für Website, Admin und erkannten Builder-Editor.
- **Die Umgebung im Blick behalten:** kompakte Badges für Lokal, Entwicklung, Staging und Live in der Frontend- und Backend-Toolbar, mit passenden Farben und optionalen Favicon-Markern.
- **Projekte leichter betreuen:** JSON-Einstellungen, Agentur-ZIP mit unterstützten Login-Bildern, Vergleich geänderter Quellfarben, Rücknahme und Hinweise auf ungespeicherte Änderungen.
- **WordPress vertraut bedienen:** optionale Standardschemas, Frontend-Toolbarfarben, Gutenberg-Palette, mitgelieferte deutsche Übersetzungen und reguläre WordPress-Updates.

## Video-Rundgang

[![Den Rundgang durch Brand Admin Schemes auf YouTube ansehen](https://raw.githubusercontent.com/deckerweb/brand-admin-schemes/main/assets-github/video-preview.svg)](https://www.youtube.com/watch?v=rgSSJfTdxaw)

[Video auf YouTube ansehen](https://www.youtube.com/watch?v=rgSSJfTdxaw) (Englisch).

## So sieht es aus

![Markenfarben aus einer WordPress-Palette auswählen](https://raw.githubusercontent.com/deckerweb/brand-admin-schemes/main/docs/screenshots/settings-colors-de.png)

Wähle eine Farbquelle, prüfe die Farben und speichere Dein eigenes Admin-Schema.

<a name="installation-und-erstes-schema"></a>

## Installation und erstes Schema

1. Lade das **Plugin-ZIP** aus den [GitHub-Releases](https://github.com/deckerweb/brand-admin-schemes/releases/latest).
2. Installiere es über **Plugins → Plugin hinzufügen → Plugin hochladen** und aktiviere es.
3. Öffne **Einstellungen → Markenfarben im Admin**, wähle eine Palette und stelle Atmosphäre und Markennähe ein.
4. Prüfe eine Schemakarte per Hover oder Tastaturfokus. Wähle deinen Favoriten, vergib optional einen Namen und speichere über die fixierte Leiste oben.
5. Mit **Seite neu laden** siehst du das gespeicherte Ergebnis vollständig im aktuellen Adminbildschirm.

Alles wird auf einer Einstellungsseite verwaltet. Login-Gestaltung und generierte Tab-Icons sind optional; aktiviere und speichere sie bei Bedarf.

<a name="markenfarben-und-adminschemas"></a>

## Markenfarben und Adminschemas

Ordne Farben den Rollen **Primary, Secondary, Tertiary und Akzent** zu. Drei Farben genügen: Tertiary kann das Plugin ableiten. Atmosphäre und Regler erzeugen passende Töne für Menüs, Toolbar, Buttons und Links. Persönliche Benutzerfarben lassen sich beibehalten, ein Standard anbieten oder das aktive Schema für alle festlegen.

Gespeicherte Farben bleiben erhalten, wenn der Provider später fehlt. Bei Änderungen an der Quelle kannst du alte und neue Farben vergleichen, bevor du ein aktualisiertes Schema speicherst. Die Kontrastprüfung der Beispiele hilft beim Einschätzen der Lesbarkeit.

<a name="favicons-fuer-browser-tabs"></a>

## Favicons für Browser-Tabs

Erkenne sofort, ob ein Browser-Tab die **öffentliche Website**, den **WordPress-Admin** oder den **Builder-Editor** zeigt. Erstelle Favicons aus einem kurzen Kürzel oder einem Umrisssymbol, mit Schemafarben oder eigenen Farben. Vorgaben erkennen unterstützte Editorkontexte von Bricks, Elementor und Oxygen.

Im Frontend darf das vorhandene WordPress-Website-Icon erhalten bleiben. Optionale Umgebungsbuchstaben unterscheiden Lokal, Entwicklung, Staging und Live. Die Funktion verändert das Icon im Browser-Tab; der in WordPress gespeicherte Website-Icon-Eintrag bleibt bestehen.

<a name="login-und-toolbar"></a>

## Login und Toolbar

![Gespeicherte Login-Gestaltung in Markenfarben](https://raw.githubusercontent.com/deckerweb/brand-admin-schemes/main/docs/screenshots/login-form-de.png)

Die Login-Gestaltung folgt deiner aktiven Palette. Wähle ein geteiltes oder zentriertes Layout und ergänze optional Foto, Logo oder kleines Banner. Website-Icon, Websitetitel und Slogan liefern sinnvolle Vorgaben. Neun Verläufe und eine optionale Zitatbox gestalten die Bildfläche. Prüfe Desktop, Tablet und Mobil vor dem Speichern.

Die Frontend-Toolbar kann eine passend zur Atmosphäre berechnete Schemafarbe verwenden. Ein kompaktes Umgebungsbadge erscheint in Frontend und Backend. Die Erkennung berücksichtigt WordPress-Umgebungen, Local-App-Websites mit `.local` und localhost-Adressen; manuelle Auswahl und eigene Statusfarben sind möglich.

<a name="import-export-und-gutenberg"></a>

## Import, Export und Gutenberg

Übertrage Einstellungen und gespeicherte Schemas als **JSON** oder unterstützte lokale Login-Bilder zusätzlich in einem **Agentur-ZIP**. Prüfe importierte Einstellungen und speichere zum Anwenden. ZIP-Importe legen enthaltene Bilder sofort in der Mediathek an und benötigen PHP ZipArchive. SVG-Dateien sind von diesen Paketen ausgeschlossen.

Auf Wunsch stehen die vier benannten Markenfarben neben der Theme-Palette in Gutenberg bereit. Vorhandene Inhalte behalten ihre Farben.

<a name="updates-und-dokumentation"></a>

## Updates und Dokumentation

Updates kommen direkt aus dem [DECKERWEB-Plugin-Repository auf GitHub](https://github.com/deckerweb/brand-admin-schemes/releases) und erscheinen im **regulären WordPress-Updatesystem**. Aktualisiere wie gewohnt über Plugins oder Aktualisierungen; ein zusätzliches Updater-Plugin ist nicht nötig.

Die [deutsche Wiki-Anleitung](https://github.com/deckerweb/brand-admin-schemes/wiki/Deutsch) und die [englische Wiki-Anleitung](https://github.com/deckerweb/brand-admin-schemes/wiki/English) erklären alle Einstellungen, Farbquellen, Login-Bilder, Tab-Icons und häufige Fragen. Der Footer der Einstellungsseite verlinkt die Anleitung in deiner Sprache und öffnet den jüngsten lokalen Verlauf mit einem Link zur vollständigen Historie. Deutsch ist enthalten und folgt der WordPress-Website- oder Benutzersprache.

<a name="haeufige-fragen"></a>

## Einstellungs-Tabs

**Farben & Schemas** enthält Farbquellen, Farbzuordnung, Atmosphäre und gespeicherte Schemas. **Admin & Toolbar** steuert Benutzervorgaben, Toolbar-Farben und Umgebungsanzeige. **Login** bündelt Layout, Medien, Texte und Farben neben der Vorschau. **Browser-Tabs** enthält die Favicons. **Vorlagen & Verlauf** bündelt Website-/Netzwerkvorlagen, Import/Export und Wiederherstellung. Tabwechsel erhalten den Entwurf; **Alle Änderungen speichern** übernimmt alle Tabs.

Breakdance 3+, Oxygen 6+ und Divi 5 liefern gespeicherte, deckende Einzelfarben. Transparenz, Verläufe sowie responsive oder dynamische Referenzen bleiben ausgeschlossen. Quellen erscheinen nur mit lesbaren Farben; Einstellungen der Provider werden nicht verändert. Divi liest derzeit das aktive Divi-5-Theme einschließlich Child-Themes; das separate Divi-Builder-Plugin ist nicht Bestandteil dieses Adapters.

[Alle fünf Einstellungs-Tabs kennenlernen](https://github.com/deckerweb/brand-admin-schemes/wiki/Settings-Deutsch) — Screenshots und praktische Schritte für jeden Tab, einschließlich Entwurfswiederherstellung, Änderungsprüfung und Netzwerkvorlagen.

## Häufige Fragen

**Welche Farbquellen kann ich verwenden?** WordPress / Site Editor, Elementor Free, Oxygen Classic, Breakdance, Oxygen 6+, Divi 5, Bricks, Core Framework, Automatic.css oder eigene Farben. Eine Quelle erscheint nur mit auslesbaren Farben. Die Quellpalette wird nicht verändert; gespeicherte BAS-Farben bleiben auch ohne sie verfügbar.

**Kann ich Branding auf einer anderen Website verwenden?** Eine portable Vorlage oder ein Agentur-ZIP exportieren. Portable Vorlagen schließen Bilder, Website-Texte, Kürzel und erzwungene Benutzervorgaben aus. Bilder auf der Zielwebsite auswählen. Beim Agenturimport werden Bilder sofort hinzugefügt; Einstellungen anschließend prüfen und speichern.

**Was passiert, wenn ein anderer Editor zuerst speichert?** Die veraltete Speicherung wird abgewiesen. Deinen Entwurf vor dem Neuladen exportieren und mit dem aktuellen Stand vergleichen. Die Umgebungsanzeige ist standardmäßig auf Administratoren beschränkt; ihre eigene Einstellung erlaubt auch angemeldete Toolbar-Benutzer oder schaltet sie aus.

**Wie funktioniert der Verlauf?** Auf dieser Website bleiben bis zu zehn frühere Einstellungsstände erhalten. Du kannst Einträge deines Kontos und Speicherbereichs wiederherstellen. Dabei wird auch deine vorherige persönliche Farbe übernommen und ein ungespeicherter Entwurf ersetzt; der aktuelle Stand wird zum neuen Verlaufseintrag.

**Kann das Netzwerk Branding automatisch verteilen?** Eine optionale Netzwerk-Startvorlage wird einmalig auf neu angelegte Websites angewendet. Vorhandenes Branding wird nie überschrieben. Es gibt keine laufende Vererbung oder Synchronisierung. Die Verwaltungsanbindung ist optional.

**Ersetzt BAS das WordPress-Website-Icon?** Im Frontend bleibt es standardmäßig erhalten. Nur die separate, ausdrücklich bestätigte Aktion Als offizielles Website-Icon verwenden ersetzt es. Medienaktionen wirken sofort und sind vom Speichern des Editorentwurfs unabhängig.

**Was passiert bei der Deinstallation?** Branding, Bilder und persönliche Farben bleiben erhalten. Temporäres Undo und Schreibsperren werden entfernt. Die optionale Bereinigung entfernt nur gespeicherte Vorlagen und Verlauf dieser Website; sie ist standardmäßig aus. Netzwerk-Startvorlagen bleiben erhalten.

[Alle Fragen nach Themen](https://github.com/deckerweb/brand-admin-schemes/wiki/FAQ-Deutsch)


## Geführte Einrichtung

Die optionale geführte Einrichtung führt durch Farben, Atmosphäre, Login und Tab-Icons sowie Prüfung und Speichern. Sie verwendet den vorhandenen Entwurf, lässt sich erneut öffnen und übernimmt Änderungen erst beim ausdrücklichen Speichern.

## Website-Zustand

Ein kompakter, rein informativer Bereich unter Werkzeuge → Website-Zustand zeigt die Schema-Auswahl, Palettenquelle, den Standardmodus für Benutzer, optionale Gestaltung und die erkannte Umgebung. Es erfolgen keine Status-Tests, Dateiprüfungen oder externen Abfragen.

## Multisite und Integrationen

Einzeln oder netzwerkweit aktivierbar. Jede Website verwaltet ihre eigenen Schemen, Login-Einstellungen, Toolbar, Browser-Tab-Icons und Medien. Auch die persönliche Farbauswahl bleibt je Website getrennt. Neue Unterwebsites erhalten die Administrator-Berechtigung für Tab-Icons automatisch; bestehende Websites beim ersten berechtigten Aufruf. Bewusst entzogene Rechte werden nicht wieder vergeben. Einstellungen findest du im Admin der jeweiligen Website.

BAS funktioniert eigenständig. Optionale Verwaltungsanbindungen können reguläre WordPress-Site-Optionen lesen, auf den dokumentierten Änderungshook reagieren oder die Website-Einstellungen verlinken. Netzwerk-Startvorlagen lassen sich auf jeder Website prüfen und ausdrücklich übernehmen. Die deckerweb Plugin Library 1.3.0 ist eingebettet; BAS-Updates liefert weiterhin der Updater 2.4.0 über WordPress.

<a name="changelog"></a>


[Daten und Deinstallation](docs/DATA-de.md) · [Sicherheit](SECURITY-de.md) · [Kompatibilität](docs/MULTISITE-de.md)


<a name="branding-ablaeufe"></a>

## Branding-Abläufe

Den Farbdialog für Marken-, Login-, Umgebungs- und Favicon-Farben verwenden. Gesperrte Rollen behalten exakte Markenfarben. Schemas duplizieren oder umbenennen, einen Abschnitt zurücksetzen, gespeicherten Stand und Entwurf vergleichen und Importe vor dem Speichern prüfen. Portable Vorlagen schließen lokale Bilder und Website-Texte aus. Der Verlauf behält bis zu zehn Einstellungsstände; Wiederherstellen ersetzt den Entwurf und betrifft die persönliche Farbe auf dieser Website.

## Native Paletten und Builder-Farben

WordPress / Website-Editor bietet getrennte Paletten für Theme-Farben, eigene globale Farben und WordPress-Standardfarben. Elementor liest Systemfarben und eigene globale Farben aus dem aktiven Kit; Elementor Free genügt. Oxygen Classic 4.x liest seine benannten globalen Farbsets einschließlich Set null. Nur aktive Provider mit lesbaren Farben erscheinen. Die Originalpaletten werden nicht verändert.

Deckende HEX- und kommagetrennte RGB-Farben werden in HEX umgewandelt. Teiltransparente Werte, CSS-Variablen und Ausdrücke entfallen. Von BAS ergänzte Gutenberg-Farben werden beim WordPress-Provider ausgeschlossen. Gespeicherte Schemas bleiben bei fehlendem Provider oder fehlender Palette erhalten; eine neue Quelle auswählen und bewusst speichern, um sie zu aktualisieren.

## Sichtbarkeit der Umgebungsanzeige

![Sichtbarkeit der Umgebungsanzeige wählen](https://raw.githubusercontent.com/deckerweb/brand-admin-schemes/main/docs/screenshots/environment-de.png)

Unter Installationsumgebung stehen Nur Administratoren (Standard, auch nach einem Update), Alle angemeldeten Benutzer mit Toolbar und Aus zur Wahl. Die Auswahl gilt im Frontend und Backend. PHP-/Debug-Details bleiben Administratoren vorbehalten. Der Umgebungsmarker auf Favicons hat weiterhin seine eigene Einstellung.

## Changelog

Sieben jüngste Versionen; Wiki und lokaler vollständiger Verlauf erhalten alle dokumentierten Einträge.

### 1.3.0

2026-12-12

- **Neu:** Farbvariablen und Paletten aus Breakdance, Oxygen 6+ und Divi 5 lesen.
- **Neu:** Gespeicherten WordPress-Login zusätzlich zum neuen Browser-Tab in einem nicht bedienbaren Vorschaudialog ansehen.
- **Neu:** Anmeldung, Passwortwiederherstellung und Beispielfehler ohne Absenden eines Loginformulars in der Vorschau ansehen.
- **Neu:** Gültigen ungespeicherten Entwurf aus dem aktuellen Browser-Tab nach Neuladen ausdrücklich prüfen und wiederherstellen; neuere gespeicherte Einstellungen bleiben geschützt.
- **Neu:** Kompakte Änderungsübersicht vor dem Speichern prüfen und einzelne Werte im Entwurf zurücksetzen.
- **Neu:** Nicht unterstützte Quellfarben erklären und einen datensparsamen Versions-/Providerbericht zum Kopieren anbieten.
- **Neu:** Änderungen an einer zuvor übernommenen Netzwerkvorlage prüfen, ohne lokales Branding automatisch zu verändern.
- **Verbessert:** Fünf thematische Einstellungs-Tabs mit eigenem Login-Bereich und gemeinsamem Entwurf, Speichern und Rückgängig.
- **Verbessert:** Deutsche Übersetzungen zusätzlich als PHP-Sprachkataloge.
- **Verbessert:** Plugin-Details, Newsletter und Footer-Links folgen der aktiven Admin-Sprache.
- **Verbessert:** Kompakter Login-Bearbeitungsbereich neben der haftenden Gerätevorschau, mit Aktionen für den gespeicherten Stand in der Vorschauleiste und aufklappbaren Hilfen.
- **Verbessert:** Persönliche Login-Gruppen je Website merken sowie Dateinamen, Abmessungen und Mediatheklinks anzeigen.
- **Verbessert:** Login-Bildposition mit einer Aktion mittig setzen und geänderte Felder mit Text und Farbe kennzeichnen.
- **Verbessert:** Vorlagenübernahme zusammenfassen und dabei lokale Bilder, Website-Texte, Kürzel und Sichtbarkeitseinstellungen erhalten.
- **Behoben:** Login-Hinweise, Datenschutzlink und Sprachauswahl bei zentrierter Ausrichtung mittig darstellen; Formularfelder bleiben linksbündig.
- **Behoben:** Kontrast-Aktionen auch auf schmalen Bildschirmen lesbar darstellen.
- **Sonstiges:** Erfolgreich mit WordPress 7.2 getestet.

### 1.2.0

2026-11-10

- **Neu:** Umgebungsanzeige standardmäßig nur für Administratoren anzeigen; wahlweise für alle angemeldeten Toolbar-Benutzer oder ausschalten.
- **Neu:** WordPress-Theme- und eigene globale Paletten, globale Elementor-Farben und Oxygen-Classic-Farbsets als optionale Branding-Quellen einlesen.
- **Verbessert:** Produktwebsite in der aktiven Oberflächensprache öffnen und Admin-Hinweise außerhalb des Seitenkopfs anzeigen.
- **Behoben:** Gespeicherte Markenfarben erhalten, wenn die gewählte Quellpalette nicht mehr verfügbar ist.
- **Behoben:** Nachträgliche Admin-Hinweise außerhalb des Plugin-Kopfs halten, ohne ihre Meldungen auszublenden.
- **Behoben:** Neuere Branding-Einstellungen bei gleichzeitiger Speicherung und Übernahme eines Website-Icons erhalten.
- **Behoben:** Kontext-Icon-Rechte nur bei aktiver Netzwerkintegration im Netzwerk der neuen Website einrichten.
- **Sonstiges:** Enthält deckerweb Plugin Library 1.3.0 und deckerweb Updater 2.4.0.

### 1.1.1

2026-10-22

- **Behoben:** BAS-Updates verwenden den mitgelieferten Updater auch dann, wenn ein anderes Plugin zuerst einen älteren Updater lädt.
- **Sonstiges:** Enthält deckerweb Updater 2.2.1; deckerweb Plugin Library 1.1.0 bleibt erhalten.

### 1.1.0

2026-10-21

- **Verbessert:** Gespeicherte Adminfarben und kontextabhängige Builder-Tab-Icons über die WordPress-Asset-APIs laden.
- **Behoben:** Geschlossene Dokumentationsdialoge verborgen halten und natives Schließen sowie Dokumentationslinks bei Skriptkonflikten erhalten.
- **Sonstiges:** Enthält deckerweb Plugin Library 1.1.0 und deckerweb Updater 2.2.0. Benötigt PHP 8.1 oder höher; WordPress 6.4 bleibt unterstützt.

### 1.0.0

2026-10-06

- **Neu:** Alle bearbeitbaren Farben im gemeinsamen Dialog mit HEX-Eingabe, Farbvorschau und Tastaturbedienung auswählen.
- **Neu:** Markenfarben sperren, Kontrastanpassungen prüfen und gespeichertes Branding mit dem Entwurf vergleichen.
- **Neu:** Portable Branding-Vorlagen speichern und bis zu zehn jüngste Einstellungsstände wiederherstellen.
- **Neu:** Neue Multisite-Websites optional mit einer Netzwerk-Startvorlage einrichten; vorhandenes Branding bleibt unabhängig.
- **Neu:** Website-Branding über optionale Verwaltungsintegrationen öffnen.
- **Verbessert:** Portable Exporte unabhängig vom Schema benennen und Netzwerk-Startvorlagen auf einzelnen Websites vor dem Speichern prüfen. Netzwerkvorlagen bleiben durch Netzwerkadministratoren verwaltet.
- **Verbessert:** Schemas duplizieren, umbenennen oder entfernen, einzelne Abschnitte zurücksetzen und Importänderungen vor der Übernahme prüfen.
- **Verbessert:** Live-Vorschauen bündeln und Provider-Daten innerhalb eines Seitenaufrufs wiederverwenden.
- **Behoben:** Gespeicherte Multisite-Startvorlage mit Name und Status anzeigen, Speicherung bestätigen und bestätigtes Entfernen ohne Änderung bestehenden Website-Brandings anbieten.
- **Behoben:** Veraltete Editor-Speicherungen abweisen und Updatepakete bei Einzel- und Sammelupdates prüfen.
- **Sonstiges:** Behält den eingebetteten Plugin-Katalog und GitHub-Updates bei.
- **Sonstiges:** Enthält deckerweb Plugin Library 0.6.0 und deckerweb Updater 2.1.0.

### 0.18.0

2026-10-05

- **Neu:** Optionale geführte Einrichtung mit vier Schritten.
- **Neu:** Informativer Bericht mit acht Feldern unter Werkzeuge → Website-Zustand, ohne zusätzliche Tests oder externe Aufrufe.
- **Verbessert:** Tab-Icons bieten Sichtbarkeitsauswahl, Anzeige-Berechtigung, Downloads, PNG-Mediathek-Aktionen und Übernahme als offizielles Website-Icon.
- **Verbessert:** Ergänzt Netzwerkaktivierung, persönliche Farbauswahl je Website, Profil-/AJAX-/Undo-Isolation und neue Unterwebsites.
- **Verbessert:** Liefert Deutsch mit Du und Sie, gemeinsame Dokumentationsquellen, einen datierten lokalen Änderungsverlauf und lokalisierte GitHub-Banner.
- **Behoben:** Speichert AJAX-Farbänderungen im Netzwerk-Profil global und weist Undo-Snapshots aus einem anderen Speicherbereich ab.
- **Behoben:** Prüft Upload-Rechte und freien Multisite-Speicher für Agenturbilder und PNG-Icons.
- **Behoben:** Hält Speicheraktionen und lange übersetzte Auswahlfelder innerhalb schmaler Adminbildschirme.
- **Behoben:** Erhält benannte Schemafarben bei der Validierung und schützt spätere persönliche Farbänderungen vor Undo.
- **Sonstiges:** Enthält deckerweb Plugin Library 0.5.0; Updater V2 bleibt erhalten.
- **Sonstiges:** Dokumentiert Sicherheitsmeldungen und Datenhaltung; die Deinstallation bereinigt temporäres Undo und den Updater-Cache und erhält Branding, Medien und Benutzerauswahl.

### 0.16.3

2026-09-30

- **Verbessert:** Zeigt das Plugin-Icon in WordPress-Updateangeboten und englische beziehungsweise deutsche Banner in den Plugindetails.
- **Verbessert:** Verlinkt die Footer-Dokumentation direkt ins sprachabhängige Wiki und öffnet den vollständigen mitgelieferten Änderungsverlauf in einem zugänglichen lokalen Dialog.
- **Behoben:** Ergänzt fehlende Updategrafiken, auch bei bereits gespeicherten Updateangeboten nach Installation dieser Version.
- **Sonstiges:** Verwendet den gemeinsamen DECKERWEB GitHub-Updater V2 mit pluginspezifischer Prüfung von Paketidentität und Voraussetzungen.

## Über das Plugin

Entwickelt von [**David Decker – DECKERWEB**](https://deckerwebplugins.com/), damit Kunden ihre Marke auf beiden Seiten des Logins wiedererkennen. Einige Ideen wurden seit 2022 in eigenen Snippets eingesetzt.

Das Schema gestaltet den WordPress-Adminrahmen; fremdes CSS kann einzelne Elemente beeinflussen. Gutenberg-Inhalte und Builder-Arbeitsflächen behalten ihr eigenes Design. SVG-Loginbilder benötigen Safe SVG und eine Administratorbestätigung. Mehr dazu im Wiki.

Eine Idee oder einen Fehler gefunden? [Melde dich auf GitHub](https://github.com/deckerweb/brand-admin-schemes/issues).

© 2022–2026 David Decker – DECKERWEB · [GPL v2 oder höher](LICENSE)

## Berechtigungen für Tab-Icons

Standardmäßig sehen nur angemeldete Benutzer mit `bas_view_context_icons` die kontextabhängigen Favicons; die Administratorrolle erhält diese Berechtigung einmalig. Über einen Rollen-Editor kannst du anderen Rollen oder Benutzern die Anzeige erlauben, ohne Zugriff auf Plugin-Einstellungen zu geben. Wähle **Alle, einschließlich Besucher** und speichere, um die Anzeige für alle freizugeben. Bei eingeschränkter Anzeige behalten Besucher das offizielle WordPress-Website-Icon. Unter **Verwenden und exportieren** kannst du jede erzeugte Gestaltung als SVG oder PNG mit 512 × 512 Pixeln herunterladen, als PNG in der Mediathek speichern oder als offizielles WordPress-Website-Icon übernehmen. Mediathek-Aktionen wirken sofort, unabhängig vom Einstellungsentwurf. Die Übernahme als Website-Icon erfordert eine Bestätigung, lässt den Umgebungsmarker weg und stellt den gespeicherten Frontend-Favicon-Modus auf das WordPress-Website-Icon um. Andere Entwürfe bleiben ungespeichert; bisherige Bilder bleiben in der Mediathek. SVG-Downloads erlauben keine SVG-Uploads.

[Newsletter](https://deckerwebplugins.com/newsletter/?source=brand-admin-schemes&platform=github&lang=de)
