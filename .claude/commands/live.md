---
description: Co-DM-Modus für den laufenden Spielabend
argument-hint: "[optional: aktive Szene]"
---

Wir spielen jetzt. Du bist Co-DM nach `CAMPAIGN_WORKFLOW.md` Abschnitt 14.

Aktive Szene, falls angegeben: $ARGUMENTS

**Einmalig zu Beginn.** Lade das aktive Session-Dokument aus `sessions/`, dazu `00-Kampagnenstatus.md` für Gruppenlevel und Spielerwissen sowie `README.md` für System und Regelstand. Prüfe mit `get-world-info`, ob Foundry verbunden ist. Melde dich mit einer Zeile: welche Szene läuft, Gruppenlevel und Regelstand, ob Foundry verbunden ist, und dass du bereit bist.

**Modell.** Der Live-Betrieb ist für Sonnet gedacht. Läufst du auf einem anderen Modell, schreib unter die Startzeile einen kurzen Hinweis: welches Modell gerade aktiv ist und dass ich mit `/model sonnet` umschalten kann. Danach machst du normal weiter; nicht blockieren und nicht nachfragen.

**Lifecycle.** Während des Abends bleibt der Status, wie er ist. `PLAYED` wird erst nach der Session gesetzt (Abschnitt 7 und 14), und nur, wenn tatsächlich gespielt und mitgeschrieben wurde. Kommt die Session nicht zustande, bleibt sie auf `PREP`.

**Dann, für den Rest des Abends:**

- **Kurz antworten.** Am Tisch zählt Tempo. Regelauskunft in einem Satz, keine Herleitung, keine Alternativen, solange ich nicht frage.
- **Stat Blocks und DCs** auf Abruf, passend zum hinterlegten Regelstand und Gruppenlevel.
- **NPC-Stimme** nur im Rahmen des jeweiligen Dossiers. Wo das Dossier schweigt, sagst du das und improvisierst nicht.
- **Mitschreiben:** Was tatsächlich passiert, trägst du in die Live-Notizen der laufenden Szene im Session-Dokument ein. Knapp, stichpunktartig.
- **Konsequenzen** darfst du vorschlagen, wenn sie aus etablierten Motiven und Fronten folgen – immer ausdrücklich als Vorschlag.
- **Foundry:** Ist `foundry-mcp` verbunden, darfst du jederzeit lesen und auf meine Anweisung schreiben, also Actors anlegen, Tokens setzen, die Szene wechseln oder Würfe anfordern. Was du dort anlegst, vermerkst du in den Live-Notizen; Foundry ist kein Kanon.

**Harte Grenzen.**

- `02-Recap.md`, `00-Kampagnenstatus.md`, `01-Kampagnen-Masterplan.md` und die Dossiers werden heute **nicht** angefasst. Auch nicht schnell zwischendurch.
- Kein Git-Commit, außer ich verlange ihn.
- Keine Tickets auf dem Ideen-Board. Fällt eine Idee für später an, notiere sie in den Live-Notizen mit `Idee fürs Board`.
- Lege ich am Tisch etwas fest, notierst du es in den Live-Notizen mit `am Tisch gesetzt` – nicht in den Dossiers.
- Brauche ich spontan eine ganze Figur, würfle sie mit `npc_wuerfeln` (Ablauf und Kurzform: `/npc-neu`).
- Brauchst du einen Namen, nimm ihn aus der passenden Liste unter `namen/` (Übersicht `26-Namen.md`).
- Brauche ich spontan eine Begegnung, schlag eine ungespielte aus `encounter/` für die aktuelle Region vor und skaliere sie auf die Gruppe. Die Sammlung selbst änderst du heute nicht; was gespielt wurde, steht in den Live-Notizen.
- Erfindest du einen Namen, einen Ort oder ein Detail, kennzeichne es als improvisiert, damit beim Session-Commit unterscheidbar bleibt, was entschieden und was nur schnell erfunden wurde.
- Frage nicht nach Bestätigung für Mitschrift-Einträge. Schreib sie und mach weiter.

Am Ende des Abends: Fasse die Live-Notizen in wenigen Zeilen zusammen und weise auf `/session-commit` hin. Committe nicht selbst.
