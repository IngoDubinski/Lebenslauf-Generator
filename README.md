# Lebenslauf-Generator

Ein kostenloser, lokal arbeitender Generator für Lebensläufe und Anschreiben – mit Schwerpunkt auf **Bewerbungen um Ausbildungsplätze in Deutschland**.

**Live:** https://ingodubinski.github.io/Lebenslauf-Generator/

## Schwerpunkte
- Muster für Ausbildungsbewerbungen im **IHK-Bereich** (z. B. Kaufmann/-frau für Büromanagement)
- Muster für Ausbildungsbewerbungen im **HWK-Handwerk** (z. B. Anlagenmechaniker/-in für Sanitär-, Heizungs- und Klimatechnik)
- Lebenslauf-Beispiele für Schülerinnen und Schüler, Schulabgänger und Berufseinsteiger
- Anschreiben mit Fokus auf Schulabschluss, Praktika, Betriebserkundungen, Interessen und Motivation
- Oberfläche und Dokumente auf **Deutsch oder Englisch**
- Absenderort standardmäßig und fest: **Dresden**
- Zahlreiche frei anpassbare Layouts, Farben und Schriften
- PDF-Export, automatische lokale Speicherung und Datensicherung
- Als Progressive Web App installierbar und offline nutzbar

## Datenschutz
Alle persönlichen Angaben, Fotos und Unterschriften werden ausschließlich lokal im Browser auf dem eigenen Gerät verarbeitet. Die Anwendung überträgt diese persönlichen Daten nicht an einen Server. Es gibt keinen Account und keine Analyse- oder Trackingdienste. PDFs werden ebenfalls lokal erstellt.

Auf jeder Ansicht und in den exportierten Dokumenten erscheint der Hinweis zur lokalen Verarbeitung. Der Footer lautet „made with ❤️ in Klotzsche“.

Wichtig: Bei gemeinsam genutzten Geräten nach dem Erstellen der Bewerbung die Daten sichern und anschließend bei Bedarf aus dem Browser löschen.

## Verwendung
Die Website direkt öffnen oder die `index.html` lokal im Browser starten. Für die Veröffentlichung genügt GitHub Pages:
1. Repository → **Settings → Pages**
2. **Deploy from a branch**
3. Branch `main`, Ordner `/ (root)`
4. Speichern

## Hinweise zu den Vorlagen
Die IHK- und HWK-Beispiele sind Muster zur Orientierung. Berufsbezeichnungen, Ausbildungsdauer, Voraussetzungen und Ansprechpartner müssen anhand der konkreten Ausbildungsanzeige geprüft werden. Bewerbungsfoto, Geburtsdatum, Staatsangehörigkeit und Familienstand sind keine Pflichtangaben und können weggelassen werden.

Die Anschreiben werden regelbasiert aus den eingegebenen Angaben erstellt, nicht durch KI. Bitte jeden Text vor dem Versand prüfen und individuell an den Betrieb und die konkrete Ausbildungsstelle anpassen.

## Technik
- Eine einzelne HTML-Datei mit CSS und JavaScript
- Keine Frameworks, keine Build-Schritte und keine externen Laufzeitbibliotheken
- Browser-Speicher (`localStorage`) für Entwürfe
- PDF-Erstellung direkt auf dem Gerät
- Service Worker und Web-App-Manifest für Offline-Nutzung

## Versionshistorie
### Version 30
- Bewerbungsfoto im Zuschnitt-Editor von **60 bis 300 %** skalierbar.
- Zoom-out zeigt das Foto zentriert mit neutralem Rand.

### Version 31
- Anschreibentexte für Ausbildungsbewerbungen sprachlich aktualisiert.
- Der Ton „Modern & persönlich“ wirkt auch bei Ausbildungsbewerbungen.
- Schulabschluss und Verfügbarkeit werden verständlicher formuliert.
- Gehaltsvorstellungen werden bei Ausbildungsbewerbungen nicht in den Brieftext übernommen.
- Das DIN-orientierte Layout ist eine Orientierung und keine zertifizierte oder vollständige Normumsetzung.

### Version 32
- Korrektur: „am“ wird bereits bei der zentralen Erzeugung der Datumszeile entfernt – auch im DIN-Anschreiben und in der Unterschriftszeile.
- Mehrfach ineinander kopierte Bewerbungs-/Ausbildungspräfixe werden aus der Stellenbezeichnung entfernt.
- Die Datumszeile im Anschreiben lautet in allen Layouts **„Dresden, TT.MM.JJJJ“** – ohne „am“.
- Der formelle Einstieg für Ausbildungsbewerbungen nennt die gefundene Ausschreibung und – falls angegeben – die Plattform.
- Der Ausbildungsbeginn wird natürlich formuliert, z. B. „Ich kann die Ausbildung im August 2027 beginnen.“
- Der moderne Schlusssatz unterscheidet zwischen Ausbildungs- und regulären Stellenbewerbungen.

## Lizenz
MIT License.

---
Technische Ausgangsbasis: [Lebenslauf-Ersteller von Brickey8171](https://github.com/Brickey8171/Lebenslauf), MIT-lizenziert und für deutsche Ausbildungsbewerbungen angepasst.


### Version 33 – DIN-5008-Briefeditor
- Eigenständiger DIN-5008-Briefeditor als Nebenprojekt im Hauptmenü.
- DIN-Form A und B mit Adressfenster, Rücksendezeile, Faltmarken und Lochmarke.
- Druck-/PDF-Ausgabe und mehrseitige Briefe aus dem übernommenen Generator.
- Gemeinsamer Profilimport/-export mit Praxisberater-Tools: `profil.name`, `profil.schule`, `profil.strasse`, `profil.plz`, `profil.ort`, `profil.telefon`, `profil.email`.
- Bestehende `beTextbausteine` und unbekannte Profilfelder bleiben beim Export erhalten.
- Beispiel für das gemeinsame JSON-Profil: `praxisberater-profil-beispiel.json`.
- Quelle: [DIN 5008 Generator von Linying Li](https://github.com/LinyingL/din5008-generator), MIT-lizenziert. Lizenztext liegt unter `LICENSES/DIN5008-MIT.txt`.

Hinweis: Im Druckdialog 100 % Skalierung und deaktivierte Kopf-/Fußzeilen verwenden. Maßhaltigkeit mit dem konkreten Drucker und Umschlag prüfen; dies ist keine DIN-Zertifizierung.


### Version 35 – Briefkopf und Word-Export
- Absenderblock in den freien Briefkopfbereich oben links verlegt; rechts bleibt der Datums-/Informationsbereich.
- Absenderdaten weiterhin als kompakte Rücksendeangabe im Adressfenster.
- Unterstreichung der Rücksendeangabe entfernt.
- Export als echtes, editierbares DOCX (OOXML), ohne externe Bibliotheken. Betreff, Anrede, Absätze und Anlagen werden übernommen.
- DOCX ist die bearbeitbare Word-Fassung; für maßhaltige Falz-/Lochmarken und Fensterumschlag bleibt die Druck-/PDF-Ausgabe maßgeblich.


### Version 36
- DIN-5008-Briefeditor: Absender- und Kontaktdaten rechts oben angeordnet; Rücksendezeile und Empfängeranschrift bleiben links im Anschriftenfeld. Logo bei Bedarf links oben.
- DOCX-Kopfzeile: Absender- und Kontaktdaten rechtsbündig.


### Version 37
- Druckansicht ohne Quellen-/Lizenzhinweis.
- Empfängeranschrift beginnt 5 mm innerhalb des Anschriftenfelds auf der 25-mm-Fluchtlinie.
- Datum im rechten Informationsbereich tiefer gesetzt (Form B 68 mm, Form A 50 mm).
- Fußzeile kompakter gesetzt, damit sie vollständig auf Seite 1 bleibt.
