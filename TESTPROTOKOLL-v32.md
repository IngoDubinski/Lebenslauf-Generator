# Testprotokoll – Lebenslauf-Generator v32

## Geprüfte Korrekturen
- Verschachtelte Betreffpräfixe werden mehrfach entfernt, bevor Berufsbezeichnung und Betreff erzeugt werden.
- Die Datumszeile des Anschreibens entfernt „am“ zentral in `buildLetterHtml`; dies gilt für alle Anschreiben-Layouts.
- Die Datumsdarstellung des Lebenslaufs bleibt unverändert.
- Der formelle Einstieg bei Ausbildungsbewerbungen nennt die Ausschreibung und – falls angegeben – die Plattform.
- Der Ausbildungsbeginn wird z. B. aus „zum Ausbildungsbeginn im August 2027“ zu „Ich kann die Ausbildung im August 2027 beginnen.“
- Der Schlusssatz unterscheidet zwischen Ausbildungs- und regulären Stellenbewerbungen.
- Bei Ausbildungsbewerbungen wird keine Gehaltsvorstellung in den Brieftext übernommen.

## Automatisierte Stichproben
| Eingabe | Erwartetes Ergebnis |
|---|---|
| `Bewerbung um einen Ausbildungsplatz als Bewerbung um eine Ausbildung zur Kauffrau für Büromanagement` | `Kauffrau für Büromanagement` |
| `Bewerbung um eine Ausbildung zur Kauffrau für Büromanagement` | `Kauffrau für Büromanagement` |
| `Ausbildung zum Kaufmann für Büromanagement` | `Kaufmann für Büromanagement` |
| `Ausbildungsplatz als Pflegefachfrau` | `Pflegefachfrau` |
| `Bewerbung als Verkäuferin` | `Verkäuferin` |

Zusätzlich wurden der erwartete Betreff, ein Beispielanschreiben mit Ausbildungsbeginn August 2027 sowie die Datumsformatierung geprüft.

## Technische Prüfung
- JavaScript-Syntaxprüfung der Hauptanwendung mit Node.js: bestanden.
- Stichprobentests der Präfixbereinigung und Textgenerierung: bestanden.
- Die visuelle Kontrolle der PDF-Ausgabe sowie ein vollständiger Browser-/Mobilgerätetest stehen noch aus.
