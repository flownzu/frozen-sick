---
description: Gespielte Session in Recap, HEAD und Dossiers mergen
---

Führe den Session-Commit nach `CAMPAIGN_WORKFLOW.md` Abschnitt 9 aus.

**Erst extrahieren, dann schreiben.** Sammle aus den Post-Session-Notizen des aktiven Session-Dokuments und aus unserem Gespräch ausschließlich das, was tatsächlich am Tisch passiert ist. Zeige mir diese Liste und lass sie bestätigen, bevor du Dateien änderst. Frage bei allem nach, was unklar bleibt – rate nicht.

**Dann in dieser Reihenfolge:**

1. `02-Recap.md` um den gespielten Abschnitt ergänzen, im Stil der bestehenden Einträge (Kurzfassung, Wichtige Szenen, Neue Erkenntnisse, Folgen zu diesem Zeitpunkt).
2. `00-Kampagnenstatus.md` auf den neuen HEAD bringen, einschließlich aktueller Front-/Clock-Stände, Spielerwissen und persönlicher Fäden.
3. Dauerhafte Veränderungen in den betroffenen SC-/NPC-/Fraktions-/Orts-/VESTRIS-/Lighttrapper-Dossiers aktualisieren. Ein neu relevanter NPC, Ort oder eine neue Fraktion bekommt ein eigenes Dossier und einen Eintrag in der Übersicht. Neue Erwähnungen nach Abschnitt 13 „Verlinkung“ verlinken.
4. `01-Kampagnen-Masterplan.md` nur ändern, wenn sich Definition, Struktur, Aktlogik oder langfristige Planung verändert hat. Mutable Runtime-Stände gehören nicht dorthin.
5. Lifecycle des Session-Dokuments auf `COMMITTED` setzen und den Post-Session-Abschnitt mit dem bestätigten Verlauf füllen.
6. Den **Spotlight-Verlauf** in `00-Kampagnenstatus.md` fortschreiben: Wer hatte diesmal eine Szene oder Entscheidung von Gewicht? Nur echte Spotlights eintragen, nicht jede Wortmeldung.
7. `CURRENT_WORK.md` auf den nächsten aktiven Planungsstrang umstellen oder leeren.
8. Ideen-Board (Abschnitt 16): offene Tickets mit Bezug zur Session gegen den neuen Stand prüfen. Verwendete (*completed*) und hinfällige (*not planned*) schlägst du mir zum Schließen vor, verletzte Voraussetzungen benennst du. Notizen mit `Idee fürs Board` legst du nach Bestätigung als Ticket an.

**Harte Grenzen.**

- Ungespielte Prep wird niemals nachträglich als geschehen deklariert. Halte ausdrücklich fest, was aus der Prep *nicht* passiert ist.
- Eine Information aus dem Spiel wird nur dort eingetragen, wo sie nach der Zielrouting-Tabelle hingehört – keine Duplikate.
- Was im Spiel bloß angedeutet oder vermutet wurde, bleibt `OPEN QUESTION` und wird nicht zu DM TRUTH aufgewertet.
- Spielerwissen und DM-Wahrheit getrennt eintragen.

Schreibe zum Schluss einen Git-Commit, dessen Message die Session benennt, z. B. `Session-Commit: <Titel> – Recap + HEAD aktualisiert`. Fasse mir danach in wenigen Zeilen zusammen, welche Dateien sich geändert haben und welche Fäden jetzt offen sind.

Danach die Spieler-Chronik (Abschnitt 17): Schlag mir den neuen Recap-Abschnitt in Spielerfassung und die Lexikon-Änderungen vor, nenne dabei, was du gegenüber `02` weggelassen hast. Nach meiner Freigabe schreiben, prüfen, committen und pushen; die GitHub Action veröffentlicht die Chronik.
