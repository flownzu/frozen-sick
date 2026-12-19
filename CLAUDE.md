# Arbeitsanweisung für Claude

Dieses Repository ist die Wissensbasis einer laufenden D&D-Kampagne (Frozen Sick / Projekt VESTRIS, Exandria). Es enthält keinen Code.

## Kontext laden – nach Aufgabe, nicht pauschal

Es gibt kein Pflichtlesen bei jeder Anfrage. Lade, was die Aufgabe braucht. Die Zuordnung steht in `CAMPAIGN_WORKFLOW.md` Abschnitt 3, „Kontext nach Aufgabe“. Die Kernquellen:

1. [`CAMPAIGN_WORKFLOW.md`](CAMPAIGN_WORKFLOW.md) – die verbindliche Arbeitsanweisung; der zuständige Abschnitt wird gelesen, bevor etwas persistiert wird
2. [`CAMPAIGN_MEMORY.md`](CAMPAIGN_MEMORY.md) – dauerhafte kreative Präferenzen des DM; vor jedem kreativen Text
3. [`00-Kampagnenstatus.md`](00-Kampagnenstatus.md) – der aktuelle operative HEAD; sobald der aktuelle Stand eine Rolle spielt
4. [`CURRENT_WORK.md`](CURRENT_WORK.md) – der aktive Planungsstrang; bei Planung

Den vollen Bootstrap gibt es zu Beginn einer Planungssession (`/bootstrap`, `/session-prep`); Reihenfolge und Umfang stehen in `CAMPAIGN_WORKFLOW.md` Abschnitt 3 (vom Workflow selbst zunächst nur die Abschnitte 1–6). Fachquellen nur laden, wenn sie gebraucht werden, nicht das ganze Repository.

`CAMPAIGN_WORKFLOW.md` hat Vorrang vor allem, was hier steht. Diese Datei ist nur der Einstieg.

## Slash-Commands

Die wiederkehrenden Rituale des Workflows liegen in `.claude/commands/`:

| Command | Wofür |
|---|---|
| `/bootstrap` | Kontext laden, Stand zusammenfassen |
| `/session-prep` | interaktive Session-Planung |
| `/session-build` | spielbares Session-Dokument bauen |
| `/session-commit` | gespielte Session aus Live-Notizen mergen |
| `/nachtragen` | gespielte Session mündlich erzählen und mergen |
| `/commit` | eine bestätigte Einzelinformation setzen |
| `/spieler-recap` | vorlesbaren Recap für den Tisch erzeugen |
| `/live` | Co-DM während des Spielabends |
| `/spielerwissen` | was die Gruppe zu einem Thema weiß, und was nicht |
| `/npc` | einen NPC im Rahmen seines Dossiers sprechen lassen |
| `/name` | schnell einen Namen für einen improvisierten NPC aus `namen/` bauen (Haiku) |
| `/encounter` | Encounter gegen das XP-Budget bauen |
| `/was-wenn` | Konsequenzen ableiten, ohne etwas festzulegen |
| `/widerspruch` | Wissensbasis auf Inkonsistenzen prüfen |
| `/idee` | eine lose Idee als Ticket aufs Ideen-Board (GitHub Issues) legen |
| `/ideen` | Ideen-Board nach Labels filtern |

Diese Tabelle ist die einzige Liste der Commands. Die Commands sind Einstiegspunkte, keine eigene Regelquelle: Sie verweisen auf ihren Workflow-Abschnitt und wiederholen keine Schrittlisten daraus. Stößt der DM denselben Ablauf in eigenen Worten an („Committe die Session“), gilt er unverändert.

## Die wichtigsten Regeln in Kurzform

- **Planung ist nicht automatisch Kanon.** Session-Prep und `CURRENT_WORK.md` sind `NOT CANON`, bis der DM sie ausdrücklich committet.
- **Epistemische Typen trennen:** CANON, DM TRUTH, SOFT CANON, DESIGN / PROPOSAL, IDEA, OPEN QUESTION. Im Zweifel schwächer typisieren, nie stärker. Eine offene Frage wird nicht durch Plausibilität beantwortet.
- **Zuständigkeiten respektieren:** Jedes Dokument hat eine eigene Source-of-Truth-Verantwortung (Tabelle „Authority by Domain“ im Workflow). Keine Information in zwei Dokumente duplizieren.
- **Nur auf Freigabe persistieren.** Ein fachlicher Commit erfolgt bei eindeutiger Ansage („Committe das“, „Das ist gesetzt“, „Übernimm das“) oder wenn der DM konkret an einem Eintrag arbeitet und endgültige Änderungen vorgibt.
- **Nach dem Spiel nur den bestätigten Verlauf übernehmen.** Ungespielte Prep wird niemals nachträglich als geschehen deklariert.
- **`sessions/` ist keine Kanonquelle.** Gespielter Stand steht in `02-Recap.md`, `00-Kampagnenstatus.md` und den Dossiers. Ein Treffer in einem Session-Dokument kann ungespielte Prep sein; erst Lifecycle und Szenen-Kennzeichnung `(NICHT GESPIELT)` prüfen.
- **Session-Dokumente nur für die nächste Session.** Vorgriffe auf spätere Sessions gehören als „Vorgemerkt: …“ in `CURRENT_WORK.md`.
- **Lose Ideen gehören aufs Ideen-Board** (GitHub Issues, `CAMPAIGN_WORKFLOW.md` Abschnitt 16). Ein Ticket ist immer `IDEA` oder `DESIGN / PROPOSAL`, nie Kanon, und kopiert keine Dossier-Fakten.
- **Zeitstand:** Divergenzpunkt ist der Kriegsausbruch zwischen Empire und Dynasty (kanonisch 3. Fessuran 835 PD). Davor gilt veröffentlichter Kanon als Soft Canon, danach eigene Continuity. Die Mighty Nein existieren nicht, auch nicht ihre Mitglieder einzeln. Details: `CAMPAIGN_WORKFLOW.md` Abschnitt 12.
- **Sprache:** Die Wissensbasis ist auf Deutsch. Neue Inhalte ebenfalls auf Deutsch schreiben.
- **Spielwerte der SC** (Zauber, Features, Inventar, Stats) kommen live aus Foundry über `foundry-mcp` (`get-character`). Abrufweg und Rückfall auf D&D Beyond stehen in `README.md`, Abschnitt „Spielwerte der SC“.
- **Während des Spiels wird nichts committet.** Im Live-Modus (Abschnitt 14) gehen Tischnotizen ausschließlich in die Live-Notizen des aktiven Session-Dokuments.

## Git

Es wird direkt auf `main` gearbeitet, committet und nach `origin/main` gepusht. Keine Feature-Branches, keine Pull Requests. Das gilt auch dann, wenn eine Cloud-Session einen eigenen Arbeitsbranch vorgibt.

Jeder fachliche Commit wird auch als Git-Commit festgeschrieben. Die Commit-Message benennt, was geändert wurde und warum, z. B. `Session-Commit: Esseks Besuch – Recap + HEAD aktualisiert`.

Planungsänderungen an `CURRENT_WORK.md` werden während eines laufenden Planungsgesprächs nur in der Datei gesammelt, nicht nach jedem Delta committet. Ein gemeinsamer Git-Commit folgt, wenn der Planungsstrang vorerst abgeschlossen ist oder der DM es sagt.

Ein Git-Commit allein macht eine Information nicht zu Kanon – die Regeln oben gelten unverändert.

## Stil

`CAMPAIGN_MEMORY.md` ist verbindlich für den Schreibstil. Vor allem:

- Konkrete Fakten und Kausalketten statt bedeutungsschwerer Prosa.
- Keine Meta-Kommentare darüber, warum etwas dramaturgisch „stark“ sei.
- Operative DM-Information und Vorlesetext klar getrennt halten; Szenenbeschreibungen dürfen immersiv und sinnlich sein.
- Bei relevanten NPCs mehrere konkrete, situationsabhängige Gesprächsschnipsel direkt in der Szene anbieten.

## Herkunft

Diese Wissensbasis lag bis zum 07.10.2026 als Google Docs in Drive und wurde mit ChatGPT bearbeitet. Die Migration war ein reiner Formatwechsel: Dateinamen und Markdown-Struktur sind neu, Architektur und Verantwortlichkeiten der Dokumente sind unverändert.

Drive ist ein eingefrorenes Archiv und keine Quelle. Die verbindliche Regel dazu steht in `CAMPAIGN_WORKFLOW.md` Abschnitt 11.

Nicht migriert: das Spielerhandout „Liora – VESTRIS Forschungsakte“. Siehe [`sessions/HANDOUT-Liora-VESTRIS-Forschungsakte.md`](sessions/HANDOUT-Liora-VESTRIS-Forschungsakte.md) für den Verweis und die Kurzfassung.
