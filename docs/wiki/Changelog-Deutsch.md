# Changelog

[English](https://github.com/deckerweb/brand-admin-schemes/wiki/Changelog-English) · [Deutsch](https://github.com/deckerweb/brand-admin-schemes/wiki/Changelog-Deutsch)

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

### 0.16.2

2026-09-30

- **Verbessert:** Überarbeitet alle vier Readmes mit verständlichen Funktionsübersichten, sieben kurzen FAQs und den letzten fünf Versionseinträgen.
- **Verbessert:** Ergänzt ein deutsches GitHub-Banner und erweitert das zweisprachige Wiki um 49 thematisch gegliederte FAQ-Antworten je Sprache und vollständige Änderungsverläufe.
- **Verbessert:** Ergänzt geprüfte Sprungmarken, stellt Browser-Tab-Favicons bei den Hauptfunktionen vor und erklärt GitHub-Updates über das reguläre WordPress-Updatesystem.
- **Sonstiges:** Liefert die aktualisierte englische und deutsche Dokumentation mit diesem Release aus.

### 0.16.1

2026-09-29

- **Verbessert:** Footer-Layout von Daily Scripture übernommen, Dokumentationslink neben dem Changelog ergänzt und einen übersetzten Markenslogan eingefügt.
- **Sonstiges:** DECKERWEB-Copyright in Plugin und Dokumentation auf 2022–2026 gesetzt.

### 0.16.0

Veröffentlichungsdatum nicht dokumentiert

- **Neu:** Kompakter Einstellungsfooter mit lokaler Dokumentation und Changelog-Dialogen.
- **Verbessert:** Inhaltlich abgestimmte englische und deutsche Markdown- und Text-Readmes.
- **Verbessert:** Einträge je Version nach Neu, Verbessert, Behoben und Sonstiges sortiert.
- **Behoben:** HTML der Frontend-Toolbar-Checkbox korrigiert, fehlende deutsche Fehlermeldungen ergänzt und drei fehlende JavaScript-Übersetzungskennungen registriert.
- **Sonstiges:** Lizenzdatei, Release-Notizen und Regeln für das Repository-Paket ergänzt.

### 0.15.1

Veröffentlichungsdatum nicht dokumentiert

- **Verbessert:** Kurze Pluginbeschreibung und GitHub-Dokumentation auf den gesamten Funktionsumfang aktualisiert.
- **Sonstiges:** Zwei weitere Bannerentwürfe und zwei passende Iconentwürfe als SVG und PNG ergänzt.

### 0.15.0

Veröffentlichungsdatum nicht dokumentiert

- **Neu:** Anzeige ungespeicherter Änderungen und Warnung vor dem Verwerfen beim Neuladen oder Verlassen.
- **Neu:** Optionale Umgebungsbuchstaben auf generierten Favicons für Lokal, Entwicklung, Staging und Live.
- **Neu:** Kontrastprüfung neben den Schemakarten mit Farbempfehlungen bei Beispielwerten unter 4,5:1.
- **Neu:** Agentur-ZIP für Einstellungen und unterstützte lokale Rasterbilder mit Import zur Prüfung. Bilder werden sofort zur Mediathek hinzugefügt; SVG bleibt ausgeschlossen. ZipArchive erforderlich.
- **Neu:** Optionale Gutenberg-Palette mit vier Markenrollen neben vorhandenen Themefarben.

### 0.14.2

Veröffentlichungsdatum nicht dokumentiert

- **Behoben:** Einstellungslink „Farbschema“ auf der WordPress-Plugins-Seite ins Deutsche übersetzt.

### 0.14.1

Veröffentlichungsdatum nicht dokumentiert

- **Neu:** Kompakte Sprunglinks und Vorschauhilfe neben den Atmosphärenkarten ergänzt.
- **Verbessert:** Texte verdeutlichen Website-, Admin- und Builder-Favicons in Browser-Tabs.
- **Verbessert:** Fixierten Speicherbutton erklärt und Import/Export mit Hinweis auf im JSON nicht enthaltene Bilder in einem eigenen Bereich zusammengefasst.

### 0.14.0

Veröffentlichungsdatum nicht dokumentiert

- **Neu:** Kontextabhängige Favicons für Website, WordPress-Admin und erkannte Bricks-, Elementor- oder Oxygen-Editoransichten. Bei bestehenden Installationen zunächst ausgeschaltet.
- **Neu:** SVG-Icon-Generator für drei Kontexte mit Kürzeln, Umrisssymbolen, abgeleiteten oder eigenen Farben und Live-Vorschauen. Frontend kann das WordPress-Website-Icon behalten.
- **Sonstiges:** Sichere, generierte SVG-Daten-URIs statt eingefügtem SVG-Markup oder Änderungen am Website-Icon-Medieneintrag.

### 0.13.0

Veröffentlichungsdatum nicht dokumentiert

- **Neu:** Breites Kundenbanner als Alternative zu Logo oder Website-Icon, maximal so breit wie das Loginformular.
- **Neu:** Optionale kurze Zitatbox mit Quellenangabe auf der Bild- oder Verlaufsfläche.
- **Verbessert:** Acht weichere Schemapaletten-Verläufe und eine stabile Überraschungsvariante als Live-Farbvorschauen. Bestehende Verlaufsnamen bleiben erhalten.

### 0.12.3

Veröffentlichungsdatum nicht dokumentiert

- **Neu:** Linksbündige oder zentrierte Ausrichtung der Login-Inhalte; Standard linksbündig. Formularfelder bleiben gut erfassbar.
- **Verbessert:** SVG-Icons für Ausrichtungsoptionen und Desktop-, Tablet- und Mobilvorschau.

### 0.12.2

Veröffentlichungsdatum nicht dokumentiert

- **Behoben:** Lange Logintitel ausgewogener umgebrochen; kurze Rechtsformzusätze bleiben beim vorherigen Wort, lange Einzelwörter erzeugen keinen horizontalen Überlauf.
- **Behoben:** Dasselbe Titelverhalten auf die Einstellungsvorschau angewendet.

### 0.12.1

Veröffentlichungsdatum nicht dokumentiert

- **Behoben:** Schemahintergrund bleibt auch unter Formular und Datenschutzlink auf hohen oder scrollbaren Bildschirmen durchgehend.
- **Behoben:** WordPress-Sprachauswahl positioniert, ohne eine zusätzliche Desktop-Grid-Zeile zu erzeugen.

### 0.12.0

Veröffentlichungsdatum nicht dokumentiert

- **Neu:** Websitetitel, Slogan und Website-Icon automatisch verwendet, mit unabhängigen Textänderungen und Sichtbarkeitsschaltern; Theme-Logo als Fallback.
- **Neu:** Drei schemabasierte Verläufe und eine stabile Überraschungsvariante ergänzt.
- **Neu:** Bestätigte SVG-Logoauswahl nur für Administratoren mit aktivem Safe SVG; keine unbearbeiteten SVG-Uploads.
- **Verbessert:** Hintergrund der Formularseite aus dem Schema abgeleitet und manuell überschreibbar gemacht; Akzentbutton auf volle Breite gesetzt und Abstände verbessert.

### 0.11.0

Veröffentlichungsdatum nicht dokumentiert

- **Neu:** Responsive Login-Gestaltung mit geteilten und zentrierten Layouts, Kundenlogo, Hintergrundbild, Fokus- und Überlagerungsreglern sowie Willkommenstext.
- **Neu:** Schemabasierte oder eigene Loginfarben und Desktop-/Tablet-/Mobilvorschauen bei Beibehaltung der WordPress-Formulare.
- **Verbessert:** Logineinstellungen in Import/Export aufgenommen; bestehende Installationen behalten bis zur Aktivierung das bisherige Erscheinungsbild.

### 0.10.0

Veröffentlichungsdatum nicht dokumentiert

- **Neu:** Vier semantische Umgebungsfarben, die sich der Toolbar anpassen und einen angrenzenden Kontrast von 3:1 anstreben.
- **Neu:** Optionale eigene Statusfarben mit sofortiger Vorschau und übertragbaren JSON-Einstellungen.
- **Verbessert:** Badge-Icon und Textfarbe für helle Hintergründe angepasst.

### 0.9.2

Veröffentlichungsdatum nicht dokumentiert

- **Behoben:** Einstellungstitel, Untertitel, Ladetext und fixierter Header als „Markenfarben im Admin“ übersetzt. Englischer Plugin- und Repositoryname bleiben bestehen.

### 0.9.1

Veröffentlichungsdatum nicht dokumentiert

- **Neu:** Administrator-Untermenü mit PHP-Version und WP_DEBUG-Status ergänzt.
- **Behoben:** Umgebungsfarbe füllt jetzt den vollständigen Toolbarbereich.

### 0.9.0

Veröffentlichungsdatum nicht dokumentiert

- **Neu:** Kompaktes Umgebungsbadge mit vier eigenen SVG-Icons für Frontend- und Backend-Toolbar.
- **Neu:** Manuelle Umgebungsanzeige und Live-Vorschau sowie Plugin-Icon in der Einstellungsüberschrift.
- **Neu:** WordPress-Umgebung zuerst geprüft; bei unkonfiguriertem Produktionsstandard lokale und Staging-/Entwicklungsadressen erkannt, einschließlich .local, 127/8 und IPv6-Loopback.

### 0.8.0

Veröffentlichungsdatum nicht dokumentiert

- **Verbessert:** Frontend-Toolbarfarben an gespeicherte Atmosphäre und Markennähe angepasst, mit Farbtonvorschau; vorhandene Schemas erhalten dies beim erneuten Speichern.
- **Verbessert:** Farbvorschauen neben gewählten Core-Framework-, Bricks- und ACSS-Rollenfarben.
- **Sonstiges:** Internen Core-Framework-Palettenleser in coreframework_colors() umbenannt, gespeicherte Quellenkennungen beibehalten.
- **Sonstiges:** PHP-Formatierung und Inline-Dokumentation verbessert.

### 0.7.0

Veröffentlichungsdatum nicht dokumentiert

- **Sonstiges:** GitHub-Release-Updater in eine wiederverwendbare, versionierte V1-Klasse für DECKERWEB-Plugins ausgelagert.

### 0.6.0

Veröffentlichungsdatum nicht dokumentiert

- **Neu:** WordPress-Updateintegration für öffentliche GitHub-Releases, einschließlich Releasedetails und Quellcode-ZIP-Fallback.

### 0.5.1

Veröffentlichungsdatum nicht dokumentiert

- **Verbessert:** Mehr Abstand oberhalb des letzten Vorschau- und Übernahmebereichs.

### 0.5.0

Veröffentlichungsdatum nicht dokumentiert

- **Neu:** Kontrastindikatoren, Vergleich geänderter Quellfarben und Rücknahme des letzten Speicherns.
- **Behoben:** Doppelte PHP-Methoden aus dem Prototyp 0.4.0 entfernt. Version 0.4.0 nicht installieren.

### 0.4.0

Veröffentlichungsdatum nicht dokumentiert

- **Neu:** Einstellungslink „Farbschema“ und deutsche Übersetzungen ergänzt. Dieser Prototyp wurde durch Version 0.5.0 und spätere ersetzt.

### 0.3.1 und frühere Prototypen

Veröffentlichungsdatum nicht dokumentiert

- **Neu:** Führt Stimmungsvorschläge, Markenintensitätsregler, Vorschau per Maus und Tastatur, benannte Schemen, JSON-Übertragung, Frontend-Toolbar-Farben, Quellpaletten und Standardvorgaben ein.
