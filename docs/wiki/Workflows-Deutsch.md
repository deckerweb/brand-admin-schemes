# Branding-Abläufe

[English](https://github.com/deckerweb/brand-admin-schemes/wiki/Workflows-English)

![Branding-Startvorlage im Netzwerk](https://raw.githubusercontent.com/deckerweb/brand-admin-schemes/main/docs/screenshots/network-template-de.png)

Eine benannte Netzwerkvorlage steht auf Unterwebsites zur Prüfung vor dem Speichern bereit.

[Alle fünf Einstellungs-Tabs kennenlernen](https://github.com/deckerweb/brand-admin-schemes/wiki/Settings-Deutsch)

## Wie funktioniert der neue Farbdialog?

![WordPress-Farbwähler](https://raw.githubusercontent.com/deckerweb/brand-admin-schemes/main/docs/screenshots/color-picker-de.png)

Neben einem bearbeitbaren HEX-Feld auf Farbe auswählen klicken. Eine Farbe visuell prüfen oder ihren HEX-Wert eingeben. Fertig schließt den Dialog; mit Alle Änderungen speichern das Branding übernehmen. Gesperrte Rollen vor dem Bearbeiten entsperren.

## Kann ich Branding auf einer anderen Website verwenden?

Eine portable Vorlage oder ein Agentur-ZIP exportieren. Portable Vorlagen schließen Bilder, Website-Texte, Kürzel und erzwungene Benutzervorgaben aus. Bilder auf der Zielwebsite auswählen. Beim Agenturimport werden Bilder sofort hinzugefügt; Einstellungen anschließend prüfen und speichern.

## Was passiert, wenn ein anderer Editor zuerst speichert?

Die veraltete Speicherung wird abgewiesen. Deinen Entwurf vor dem Neuladen exportieren und mit dem aktuellen Stand vergleichen.

## Wie funktioniert der Verlauf?

Auf dieser Website bleiben bis zu zehn frühere Einstellungsstände erhalten. Du kannst Einträge deines Kontos und Speicherbereichs wiederherstellen. Dabei wird auch deine vorherige persönliche Farbe übernommen und ein ungespeicherter Entwurf ersetzt; der aktuelle Stand wird zum neuen Verlaufseintrag.

## Kann das Netzwerk Branding automatisch verteilen?

Eine optionale Netzwerk-Startvorlage wird einmalig auf neu angelegte Websites angewendet. Vorhandenes Branding wird nie überschrieben. Es gibt keine laufende Vererbung oder Synchronisierung. Die Verwaltungsanbindung ist optional.

## Ersetzt BAS das WordPress-Website-Icon?

Im Frontend bleibt es standardmäßig erhalten. Nur die separate, ausdrücklich bestätigte Aktion Als offizielles Website-Icon verwenden ersetzt es. Medienaktionen wirken sofort und sind vom Speichern des Editorentwurfs unabhängig.

## Was passiert bei der Deinstallation?

Branding, Bilder und persönliche Farben bleiben erhalten. Temporäres Undo und Schreibsperren werden entfernt. Die optionale Bereinigung entfernt nur gespeicherte Vorlagen und Verlauf dieser Website; sie ist standardmäßig aus. Netzwerk-Startvorlagen bleiben erhalten.

## Kann ich die Netzwerk-Startvorlage auf einer bestehenden Website verwenden?

Ja. Unter Branding-Vorlagen den Eintrag mit Netzwerk-Kennzeichnung auswählen, Änderungen prüfen, in den Entwurf übernehmen und ausdrücklich speichern. Die automatische Anwendung für neue Websites kann deaktiviert bleiben. Der separat benannte portable Export behält seinen Vorlagennamen. Netzwerkvorlagen nur in den Netzwerkeinstellungen löschen.

## Wie unterscheiden sich Entwurfs- und gespeicherte Login-Vorschau?

Die eingebettete Gerätevorschau zeigt den aktuellen Entwurf. Desktop verwendet eine 1440 px breite Darstellung, Tablet 768 px und Mobil 390 px; beim Einpassen bleiben die Proportionen erhalten. Tablet und Mobil zeigen das Bild über dem Formular. Der Login-Tab nutzt die verfügbare Admin-Breite; andere Tabs bleiben kompakt.

**Gespeichert ansehen** zeigt die tatsächliche gespeicherte WordPress-Seite. Diese Vorschau ist nicht bedienbar: Skripte, Formulare und Navigation sind gesperrt. Sie speichert den Entwurf nicht und meldet niemanden ab. Änderungen werden dort erst nach ausdrücklichem Speichern sichtbar. **Neuer Tab ↗** bleibt verfügbar, falls ein anderes Plugin oder der Server die Einbettung blockiert.

Auf breiten Bildschirmen bleibt die Gerätevorschau beim Scrollen unter der Speicherleiste sichtbar. Ihre Größe passt sich auch an die verbleibende Fensterhöhe an. Schmale Bildschirme behalten den normalen Seitenfluss, damit die Vorschau keine Bedienelemente verdeckt.

Gerätewahl, „Gespeichert ansehen“ und „Neuer Tab“ stehen gemeinsam in der haftenden Vorschauleiste. Symbolschalter haben beschriftete Tooltips. Kurze Feldnamen, Reglerwerte in derselben Zeile und kompakte Bildzeilen verkürzen den Bearbeitungsbereich; Info-Schalter öffnen zusätzliche Hilfen. SVG-Voraussetzungen bleiben sichtbar. „Login zurücksetzen“ steht getrennt links und verlangt eine Bestätigung, bevor der Entwurf verändert wird.

## Wie funktioniert die Entwurfswiederherstellung im Tab?

BAS sichert gültige Einstellungen begrenzt im sessionStorage des aktuellen Browser-Tabs, getrennt nach Website und Konto. Dies ist keine automatische Serverspeicherung. Bis zu 24 Stunden alte Sicherungen lassen sich ausdrücklich prüfen und bestätigen. Hat sich die Serverrevision geändert, bleibt nur Exportieren oder Verwerfen. Vor Wiederherstellung wird der Serverstand erneut geprüft; beim Speichern gilt weiterhin der normale Parallelzugriffsschutz. Ungültige Farbeingaben werden nicht gesichert. Browser-Speicher kann gesperrt oder gelöscht sein; wichtige Arbeit ausdrücklich speichern oder exportieren. Erfolgreiches Speichern, Undo oder eine Verlaufswiederherstellung entfernt die Tab-Sicherung. Eine Browser-Sitzungswiederherstellung kann Tab-Daten bis zur nächsten Altersprüfung erhalten. Ein normales Browser-Neuladen versucht eine abschließende Tab-Sicherung. Die bestätigte BAS-Aktion zum Neuladen und Verwerfen verwirft den aktuellen Entwurf. Eine vorgemerkte Netzwerkauswahl lässt sich ausdrücklich unabhängig halten; ihre Referenz ändert sich erst beim Speichern.

## Was verändern die neuen Bearbeitungshilfen?

Die Gerätevorschau zeigt wahlweise Anmeldung, Passwortwiederherstellung oder einen ausdrücklich gekennzeichneten Beispielfehler. Dies sind Layoutbeispiele ohne funktionierende Anmeldeformulare; „Gespeichert ansehen“ zeigt die tatsächliche gespeicherte WordPress-Seite. Einzelne Rücksetzknöpfe stellen im Entwurf den Plugin-Standard wieder her; „Bild mittig ausrichten“ setzt beide Bildkoordinaten auf 50%. „Geändert“-Kennzeichnungen zeigen Abweichungen auch ohne Farberkennung. „Änderungen prüfen“ listet bis zu 120 geänderte Werte ohne Speicherung. Die drei Login-Gruppen werden als persönliche Ansichtsoption je Website gespeichert und verändern kein Branding. Bildinformationen beachten die WordPress-Mediathekberechtigungen.

## Wie werden Vorlagenänderungen in Multisite behandelt?

Nach einer ausdrücklich gespeicherten Netzwerkvorlagenübernahme merkt BAS deren Inhaltsfingerabdruck für diese Website. Neue Websites mit automatisch angewandter Startvorlage werden ebenfalls erfasst. Bei Altinstallationen wird keine Herkunft nachträglich erraten. Ein geänderter Fingerabdruck bietet unter „Vorlagen & Verlauf“ eine zurückhaltende Prüfaktion; es wird nichts automatisch kopiert. Lokale Bilder, Website-Texte, Favicon-Kürzel und Sichtbarkeits-/Standardvorgaben bleiben bei portablen Vorlagen lokal. Vergleich und Übernahmezusammenfassung stehen vor der Entwurfsänderung; „Alle Änderungen speichern“ bleibt erforderlich. Ändert sich die Netzwerkvorlage nach der Prüfung, muss sie vor dem Speichern erneut geprüft werden. Undo und Verlauf stellen die passende Herkunft wieder her. Löschen der Netzwerkvorlage erhält das Website-Branding. Keine Website-Aufzählung, Cron-Aufgabe oder Hintergrundsynchronisierung.

## Was enthalten Diagnose und gespeicherte Zusatzdaten?

Der optionale Bericht enthält Versionen von BAS, WordPress, PHP und eingebetteten Komponenten sowie erkannte Provider-Versionen und Status. Website-URLs, Kontonamen, Zugangsdaten, Palettennamen, Dateinamen und Branding-Texte fehlen. Kopieren erfolgt ausdrücklich, ersatzweise lässt sich der Text markieren. Quellfarben-Erklärungen nennen zusammengefasste Ausschlussgründe, soweit erfasst; keine erfasste Ablehnung beweist nicht, dass jeder Quellwert unterstützt wurde. Core Framework und ältere Adapter behalten ihre dokumentierten Formatgrenzen. Keine Telemetrie oder externe Diagnoseübertragung. Persönliche Gruppen und gespeicherte Vorlagenherkunft bleiben standardmäßig als Einstellungen erhalten. Die vorhandene Löschwahl für Vorlagen/Verlauf entfernt auch die Vorlagenherkunft, aber keine Bilder oder Branding-Einstellungen.
