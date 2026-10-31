---
description: Wissensbasis auf Inkonsistenzen prüfen, ohne sie aufzulösen
argument-hint: "[optional: Bereich, z. B. 'Essek' oder 'nur Links']"
---

Prüfe die Wissensbasis auf Widersprüche. Eingrenzung, falls angegeben: $ARGUMENTS

**Wonach du suchst.** Diese Fehlerklassen sind in dieser Wissensbasis real aufgetreten:

1. **Gespieltes nur in der Staging-Datei.** Etwas steht in `CURRENT_WORK.md` oder einem Session-Dokument als geschehen, fehlt aber in `00-Kampagnenstatus.md` und `02-Recap.md`. Nach Abschnitt 3 darf Staging den HEAD nicht stillschweigend ergänzen.
2. **DM-Wahrheit im Spielerwissen.** Etwas aus „DM-WAHRHEIT" taucht in „SPIELERWISSEN" auf oder umgekehrt.
3. **Duplikate über Dokumentgrenzen.** Dieselbe Aussage in zwei Dateien, wo nach Zielrouting nur eine zuständig ist. Prüfe besonders Status gegen Dossiers und `CLAUDE.md` gegen `CAMPAIGN_WORKFLOW.md`.
4. **Dossier widerspricht HEAD.** Ein SC-/NPC-/Fraktions-/Ortsdossier behauptet einen Zustand, den `00-Kampagnenstatus.md` anders führt.
5. **Lifecycle-Inkonsistenzen.** Ein Dokument auf `PREP` wird als letzte committete Session geführt; ein `COMMITTED`-Dokument hat leere Post-Session-Felder; `CURRENT_WORK.md` verweist auf einen Build, der nicht existiert.
6. **Tote Verweise.** Markdown-Links auf nicht existierende Dateien, Verweise auf Workflow-Abschnitte mit falscher Nummer, Command-Tabellen die nicht zu `.claude/commands/` passen, Dossiers unter `npcs/`, `fraktionen/` oder `orte/` ohne Eintrag in ihrer Übersicht `20`–`22` und umgekehrt.
7. **Typisierungsdrift.** Etwas, das als `DESIGN / PROPOSAL` oder `OPEN QUESTION` eingeführt wurde, wird an anderer Stelle als gesetzt behandelt.
8. **Linkregeln verletzt.** Wikilinks, Links auf Überschriften-Anker oder Links in Überschriften und Vorlesetext (Abschnitt 13, „Verlinkung“).
9. **Ideen-Board veraltet.** Ein offenes Ticket (GitHub Issues, Abschnitt 16) setzt etwas voraus, das `00-Kampagnenstatus.md` oder `02-Recap.md` widerspricht; ein Ticket auf `status:in-planung`, dessen Inhalt in `CURRENT_WORK.md` fehlt; eine Idee, die zugleich im Ticket und in einer Datei ausgeschrieben steht.

Für mechanische Prüfungen (Links, Abschnittsnummern, Command-Tabellen, Lifecycle-Felder) nutze `grep` und kleine Shell-Schleifen statt alles zu lesen. Für inhaltliche Widersprüche musst lesen — dann gezielt, nicht das ganze Repo.

**Form der Antwort.** Pro Befund eine Zeile:

`<Datei:Zeile>` · **Klasse** · was widersprüchlich ist · Vorschlag zur Auflösung

Sortiert nach Schwere: zuerst was Kanon verfälscht, dann Duplikate, dann Kosmetik. Gefunden nichts? Dann sag das, ohne Befunde zu erfinden.

**Grenzen.**

- **Nichts auflösen.** Du zeigst Widersprüche und schlägst vor; die Entscheidung ist meine. Einzige Ausnahme sind rein mechanische Fehler ohne inhaltliche Folge — tote Links, falsche Abschnittsnummern, Tippfehler in Dateinamen. Die darfst du direkt korrigieren und nennst sie dann als „korrigiert".
- Eine Lücke ist kein Widerspruch. Bewusst offene Fragen sind korrekt und werden nicht gemeldet.
- Kein Git-Commit, außer du hast mechanische Fehler korrigiert — dann einer mit klarer Message.
