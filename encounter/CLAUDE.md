# Arbeiten in `encounter/`

Regeln, Felder und Markierungen der Sammlung stehen in [`README.md`](README.md). Diese Datei sagt nur, wie Claude hier arbeitet.

- **Lesen:** nicht alle Dateien laden. Erst die Tabelle in `README.md`, dann nur die Datei der Region, in der die Gruppe ist (Position: `00-Kampagnenstatus.md`), dazu `Staedte-allgemein.md`, wenn sie in einer Stadt ist.
- **Vorschlagen:** nur Begegnungen ohne `Gespielt:`. Vorher prüfen, welche Spuren die Gruppe zuletzt hinterlassen hat (`CAMPAIGN_MEMORY.md`, Encounter-Design); eine Begegnung mit passender *Anknüpfung* geht vor.
- **Schreiben:** neue Begegnungen nur auf Ansage des DM, in der Region und unter dem Typ, wohin sie gehören. Neue Region: neue Datei mit demselben Kopf wie die anderen, Zeile in der Tabelle von `README.md`. Die Zahl der Begegnungen dort nachführen. Bei sozialen Begegnungen zuerst die Stimmen aus `../27-Sprechweisen.md` wählen, dann die Schnipsel schreiben.
- **Feld „Gruppe“:** Spielwerte live aus Foundry (`get-character`, Abrufweg in `README.md` des Repos). Bei Zaubern auf `prepared` achten und nicht vorbereitete mit ° markieren; innate, at-will und über Items gewirkte Zauber brauchen keine Vorbereitung.
- **Namen:** aus `../namen/`; vorher in `encounter/` greppen, ob der Name schon in einer anderen Begegnung steht.
- **Sprache:** Deutsch. Englisch nur für Regelbegriffe, Skills, Spells, Conditions und Kreaturennamen, wie in Foundry.
- **Live-Modus:** am Spielabend hier nichts ändern; was gespielt wurde, kommt in die Live-Notizen und wird beim Session-Commit mit `Gespielt: <Session>` markiert.
