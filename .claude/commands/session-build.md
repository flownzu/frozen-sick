---
description: Aus der bestätigten Planung ein spielbares Session-Dokument bauen
argument-hint: "[Titel der Session]"
---

Baue aus dem aktuellen Planungsstand ein spielbares Session-Dokument. Verbindlich sind `CAMPAIGN_WORKFLOW.md` Abschnitt 7 (Inhalt, „Der Abschnitt ‚Ablauf‘“, Dateiname, Lifecycle) und Abschnitt 13 („Verlinkung“, „Format für das Seitenpanel“). Lies beide, bevor du schreibst, und nimm `sessions/_TEMPLATE.md` als Struktur.

Titel, falls angegeben: $ARGUMENTS

**Vor dem Build – Phase E (Abschnitt 6).** Kläre die Fragen aus Phase E mit mir, dazu pro Szene Foundry-Szene, Playlist und Dunkelheit für die `Foundry:`-Zeile. Was ich offen lasse, fehlt in der Zeile. Prüfe Hürden gegen die vorbereiteten Zauber und Features der aktiven SC (`CAMPAIGN_MEMORY.md`, Encounter-Design).

**Beim Build.**

- Nur aus HEAD, relevanten Dossiers und bestätigter Planung, nicht aus unbestätigten Ideen dieses Gesprächs.
- Nur für die nächste Session (Abschnitt 7, „Nur die nächste Session“).
- Prep-Grenzen markieren: was bewusst offen bleibt und wo eine Planungspause nötig wird.

**Ownership-Handoff.** Danach `CURRENT_WORK.md` nach Abschnitt 5 auf `Active Build: sessions/<Datei>.md` plus sessionübergreifende Fragen reduzieren.

Zum Schluss ein Git-Commit, dessen Message den Build benennt.
