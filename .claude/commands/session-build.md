---
description: Aus der bestätigten Planung ein spielbares Session-Dokument bauen
argument-hint: "[Titel der Session]"
---

Baue aus dem aktuellen Planungsstand ein spielbares Session-Dokument nach `CAMPAIGN_WORKFLOW.md` Abschnitt 7.

Titel, falls angegeben: $ARGUMENTS

**Vor dem Build – Phase E, Pre-Build Review.** Kläre mit mir:

- Was ist tatsächlich vorbereitet, was bleibt optional?
- Was ist DM-only?
- Welche Alternativwege müssen funktionieren?
- Welche DCs, Regeln, Stat Blocks oder Referenzen müssen direkt greifbar sein?

**Build.**

- Lege die Datei als `sessions/JJJJ-MM-TT-<Titel-in-Bindestrichen>.md` an. Datum ist das geplante Spieldatum.
- Nutze `sessions/_TEMPLATE.md` als Struktur.
- Lifecycle-Block oben: `PREP – NOT CANON`.
- Baue aus HEAD, den relevanten Dossiers und der bestätigten Planung – nicht aus unbestätigten Ideen dieses Gesprächs.
- Szenenzentriert: NPC-Haltungen, Secrets & Clues, Checks / DCs, Spielerwege, Fail Forward, Spotlights, Fraktionsreaktionen und Übergänge stehen direkt bei der Szene, in der sie gebraucht werden. Keine globalen Sammelkapitel, wenn die Information zu einer Szene gehört.
- Jede Szene hat einen Abschnitt `### Ablauf` nach `CAMPAIGN_WORKFLOW.md` Abschnitt 7 „Der Abschnitt ‚Ablauf‘“: abhakbare Beats mit fettem Kurztitel, darunter in Spielreihenfolge Vorlesetext, wer was sagt, Regie und die dort fällige Probe. Kein getrennter Vorlesetext-Abschnitt neben einer Beat-Liste.
- Aufdeckbare Hinweise als Checklisten (`- [ ]`), Vorlesetext und NPC-Dialog als Blockquote.
- Bei relevanten NPCs mehrere konkrete, situationsabhängige Gesprächsschnipsel – hier darf die Prep ausführlich sein. Was der NPC ohnehin sagt, steht im Ablauf; die reaktiven Schnipsel im NPC-Block.
- Format für das Seitenpanel nach `CAMPAIGN_WORKFLOW.md` Abschnitt 13 „Format für das Seitenpanel“: je relevantem NPC ein Block `### NPC – <Name>` mit `- **Dossier:** [<Name>](../npcs/<Datei>.md)` als erster Zeile; die Gesprächsschnipsel des NPCs stehen in diesem Block (fette Situationszeile, Blockquote, optional `*Regie:*`), nicht in einem getrennten Abschnitt „Dialoghilfe“.
- Frage beim Pre-Build Review nach Foundry-Szene, Playlist und Dunkelheit pro Szene und trage sie als `- **Foundry:** …`-Zeile in „Auf einen Blick“ ein. Was der DM offen lässt, fehlt in der Zeile.
- NPCs, Orte und Fraktionen nach `CAMPAIGN_WORKFLOW.md` Abschnitt 13 „Verlinkung“ auf ihr Dossier verlinken. Nicht in Vorlesetext und NPC-Dialog.
- Markiere klar, was Prep-Grenze ist: was bewusst offen bleibt und an welcher Stelle eine Planungspause nötig wird, statt zu improvisieren.

**Ownership-Handoff.** Nach dem Build übernimmt das Session-Dokument die Prep-Ownership. Reduziere `CURRENT_WORK.md` für diesen Teil auf einen Verweis `Active Build: sessions/<Datei>.md` plus Lifecycle und noch ungelöste sessionübergreifende Fragen. Pflege die Session danach nicht parallel in zwei Dateien.

Schreibe zum Schluss einen Git-Commit, dessen Message den Build benennt.
