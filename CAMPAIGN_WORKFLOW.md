# Frozen Sick – Campaign Workflow

Diese Datei beschreibt, **wie** Claude und der Dungeonmaster gemeinsam an der Kampagne arbeiten. Sie ist keine Kampagnen-Lore und kein Recap, sondern die verbindliche Arbeitsanweisung für Planung, Pflege, Session-Prep und Commit der Wissensbasis.

---

## 1. Grundprinzip

Dieses Repository ist die autoritative, persistente Wissensbasis der Kampagne.

Das Arbeitsmodell entspricht grob einem Software-Workflow:

- **Chat = Working Tree** – freie Analyse, Brainstorming und interaktive Planung.
- **`CURRENT_WORK.md` = Staging** – rollierender persistenter Zwischenstand des aktiven Planungsstrangs.
- **`sessions/` = Build-Artefakte** – fertig vorbereitete, am Spieltisch nutzbare Session-Dokumente.
- **Status, Masterplan und Dossiers = Source of Truth / HEAD** – fachlich gültiger Kampagnenzustand.
- **Recap = gespielte Historie** – ausschließlich das, was tatsächlich am Tisch passiert ist.

Wichtigste Regel:

> **Planung ist nicht automatisch Kanon.**

### Git als zusätzliche Sicherung

Weil die Wissensbasis in Git liegt, ist jeder fachliche Commit auch ein echter Git-Commit. Das ersetzt keine der Regeln unten, gibt aber zwei Vorteile:

- Jede Änderung ist nachvollziehbar und zurückholbar; eine versehentlich überschriebene Wahrheit ist nicht verloren.
- Commit-Messages sollen benennen, **was** geändert wurde und **warum** (z. B. `Session-Commit: Esseks Besuch – Recap + HEAD aktualisiert`).

Ein Git-Commit allein macht eine Information nicht zu Kanon. Die epistemischen Typen aus Abschnitt 4 gelten unverändert.

### Einstiegspunkte in Claude Code

Die wiederkehrenden Rituale dieses Workflows liegen als Slash-Commands in `.claude/commands/`. Sie sind nur Einstiegspunkte: Die verbindlichen Regeln stehen in diesem Dokument, nicht in den Commands.

| Command | Was es tut | Abschnitt |
|---|---|---|
| `/bootstrap` | Kontext laden und Stand zusammenfassen | 6, Phase A + B |
| `/session-prep` | interaktive Session-Planung | 6, Phase C + D |
| `/session-build` | spielbares Session-Dokument bauen | 6 Phase E, 7 |
| `/session-commit` | gespielte Session aus Live-Notizen mergen | 9 |
| `/nachtragen` | gespielte Session mündlich erzählen und mergen | 9 |
| `/commit` | eine bestätigte Einzelinformation setzen | 8 |
| `/spieler-recap` | vorlesbaren Recap für den Tisch erzeugen | – |
| `/live` | Co-DM während des Spielabends | 14 |
| `/spielerwissen` | was die Gruppe zu einem Thema weiß, und was nicht | 4 |
| `/npc` | einen NPC im Rahmen seines Dossiers sprechen lassen | – |
| `/encounter` | Encounter gegen das XP-Budget bauen | – |
| `/was-wenn` | Konsequenzen ableiten, ohne etwas festzulegen | 4 |
| `/widerspruch` | Wissensbasis auf Inkonsistenzen prüfen | 3, 11 |
| `/idee` | eine lose Idee als Ticket aufs Ideen-Board legen | 16 |
| `/ideen` | Ideen-Board nach Labels filtern | 16 |

Die Commands müssen nicht benutzt werden. Derselbe Ablauf funktioniert auch, wenn der DM ihn in eigenen Worten anstößt – „Committe die Session“ bleibt gleichwertig zu `/session-commit`.

---

## 2. Aktive Dokumentarchitektur

### Operativer Zustand

- [`00-Kampagnenstatus.md`](00-Kampagnenstatus.md)
  - aktueller HEAD
  - Position und aktive Gruppe
  - belastbares Spielerwissen
  - gesetzte DM-Wahrheiten
  - aktive Fronten / Clocks
  - aktuelle persönliche Fäden
  - **keine konkrete Zukunftsplanung**

### Laufende Planung

- [`CURRENT_WORK.md`](CURRENT_WORK.md)
  - aktueller Arbeitsstrang
  - festgelegte Planung
  - aktive Vorschläge
  - offene Fragen
  - nächster Planungsschritt
  - **PLANNING STATE – NOT CANON**

- Ideen-Board in den GitHub Issues des Repositorys (Abschnitt 16)
  - lose Plot-Ideen ohne aktiven Planungsstrang, als Tickets mit Labels
  - verworfene Ideen mit Begründung
  - **IDEA / DESIGN – NOT CANON**

### Langfristige Kampagnenstruktur

- [`01-Kampagnen-Masterplan.md`](01-Kampagnen-Masterplan.md)
  - Akte
  - langfristige Fronten und Clocks
  - Tripwires
  - Enthüllungslogik
  - strategische Anker
  - Endgame
  - **keine Session-Checklisten und keine konkrete Szenen-Prep**

### Gespielte Historie

- [`02-Recap.md`](02-Recap.md)
  - tatsächlich gespielte Ereignisse
  - historische Folgen zum jeweiligen Zeitpunkt
  - niemals ungespielte Planung

### Orientierung

- [`README.md`](README.md) (ehemals `04 – Frozen Sick – README`)
  - stabile Kurzprämisse
  - Dokumentnavigation
  - keine aktuelle Plot- oder Planungswahrheit

### Fachliche Detailquellen

- [`10-Projekt-VESTRIS-Dossier.md`](10-Projekt-VESTRIS-Dossier.md)
- SC-Dossiers `12`–`18`
- [`19-Folker-Lighttrapper-Backstory.md`](19-Folker-Lighttrapper-Backstory.md)
- NPC-Dossiers unter [`npcs/`](npcs/), eine Datei pro Figur; Übersicht in [`20-NPCs.md`](20-NPCs.md)
- Fraktionsdossiers unter [`fraktionen/`](fraktionen/), eine Datei pro Fraktion oder Institution, auch für kleinere Gruppierungen wie Wachen oder Netzwerke (mit Feld `Übergeordnet`); Übersicht in [`21-Fraktionen.md`](21-Fraktionen.md)
- Ortsdossiers unter [`orte/`](orte/), eine Datei pro Siedlung, Region oder Kontinent; Übersicht in [`22-Orte.md`](22-Orte.md)
- Religionsdossiers unter [`religion/`](religion/), eine Datei pro Gottheit; Übersicht in [`23-Religion.md`](23-Religion.md)
- Geschichtsdossiers unter [`geschichte/`](geschichte/), eine Datei pro Zeitalter oder Schlüsselthema; Übersicht in [`24-Geschichte.md`](24-Geschichte.md)
- Artefaktdossiers unter [`artefakte/`](artefakte/); Übersicht in [`25-Artefakte.md`](25-Artefakte.md)
- Namenslisten für improvisierte NPCs unter [`namen/`](namen/), eine Datei pro Kultur; Übersicht in [`26-Namen.md`](26-Namen.md). Werkzeug, kein Kanon.

Die Übersichten `20`–`26` sind reine Navigation. Sie listen die Dateien ihres Ordners und tragen selbst keine fachliche Wahrheit.

### Session-Ebene

- [`sessions/`](sessions/)
  - fertige Session-Prep
  - `PREP – NOT CANON`
  - darf nach dem Spiel Notizen enthalten, bleibt aber historische Prep
  - [`sessions/_TEMPLATE.md`](sessions/_TEMPLATE.md) als Vorlage für neue Session-Builds
  - Handouts für Spieler liegen ebenfalls hier, mit Präfix `HANDOUT-`

### Spieler-Ebene

- [`spieler/`](spieler/)
  - Spieler-Chronik unter `dnd.flownzu.com/chronik/`: Recap und Lexikon aus Sicht der Gruppe
  - abgeleitete Ansicht, keine Fachquelle (Abschnitt 17)

### Meta-Ebene

- `CAMPAIGN_WORKFLOW.md`
- [`CAMPAIGN_MEMORY.md`](CAMPAIGN_MEMORY.md)

Legacy-/Backup-Dateien sind keine aktive Quelle.

---

## 3. Bootstrap-Reihenfolge & fachliche Autorität

Eine globale „Quellenhierarchie“ gibt es nicht, weil unterschiedliche Dokumente unterschiedliche fachliche Verantwortlichkeiten besitzen. Deshalb werden **Bootstrap-Reihenfolge** und **Authority by Domain** getrennt.

### Bootstrap-Reihenfolge

Beim Start einer neuen Planungssession (`/bootstrap`, `/session-prep`) zuerst lesen:

1. `CAMPAIGN_WORKFLOW.md`
2. `CAMPAIGN_MEMORY.md`
3. `00-Kampagnenstatus.md`
4. `CURRENT_WORK.md`

Danach nur die für die Aufgabe relevanten Fachquellen laden.

### Kontext nach Aufgabe

Außerhalb einer Planungssession wird nicht bei jeder Anfrage der volle Bootstrap gelesen. Claude lädt, was die Aufgabe braucht:

| Aufgabe | Mindestens laden |
|---|---|
| Frage, Brainstorming, Ideen ohne Persistenz | was die Frage berührt; `00` sobald der aktuelle Stand eine Rolle spielt |
| Kreativer Text (Szenen, Vorlesetext, NPC-Stimmen) | `CAMPAIGN_MEMORY.md` + zuständige Fachquelle |
| Idee ablegen oder suchen (`/idee`, `/ideen`) | Abschnitt 16; zuständige Dossiers nur für Bezüge und Voraussetzungen |
| Schreiben in eine Datei der Wissensbasis | zuständigen Workflow-Abschnitt (Commit: 8, Session-Commit: 9, Build: 7, `CURRENT_WORK`: 5), Abschnitt 4 und Zielrouting |
| Planung, Session-Prep | voller Bootstrap wie oben |
| Live am Spieltisch | Abschnitt 14 und was `/live` nennt |

Die Kurzregeln in `CLAUDE.md` gelten immer, auch ohne Lektüre dieses Dokuments. Im Zweifel einen Abschnitt mehr lesen als einen zu wenig, vor allem bevor etwas persistiert wird.

### Authority by Domain

| Frage | Autoritative Quelle |
|---|---|
| Wie arbeiten wir miteinander? | `CAMPAIGN_WORKFLOW.md` |
| Welche dauerhaft bestätigten kreativen Präferenzen gelten? | `CAMPAIGN_MEMORY.md` |
| Was ist **jetzt** operativ wahr? | `00-Kampagnenstatus.md` |
| Was ist tatsächlich passiert? | `02-Recap.md` |
| Wohin entwickelt sich die Kampagne langfristig? | `01-Kampagnen-Masterplan.md` |
| Was planen wir gerade konkret? | `CURRENT_WORK.md` bzw. nach Build das aktive Session-Dokument |
| Welche losen Ideen liegen bereit, welche wurden verworfen? | Ideen-Board, GitHub Issues (Abschnitt 16); nie Kanon |
| Was ist über VESTRIS fachlich wahr? | `10-Projekt-VESTRIS-Dossier.md` |
| Was ist über eine Figur fachlich wahr? | jeweiliges SC-Dossier, `19` oder das Dossier unter `npcs/` |
| Was ist über eine Fraktion oder Institution fachlich wahr (Struktur, Mittel, Mitglieder, Verhältnis zur Gruppe)? | Dossier unter `fraktionen/` |
| Was ist über einen Ort fachlich wahr (Lage, Schauplätze, was dort geschah)? | Dossier unter `orte/` |
| Was ist über eine Gottheit und ihre Bindungen in der Kampagne wahr? | Dossier unter `religion/` |
| Was ist über die Weltgeschichte vor dem Divergenzpunkt wahr? | Dossier unter `geschichte/` (gespielte Ereignisse: `02`) |
| Was ist über ein bedeutendes Artefakt wahr? | Dossier unter `artefakte/` (SC-eigene Gegenstände: SC-Dossier) |
| Welche Namen passen für einen improvisierten NPC einer Kultur? | Liste unter `namen/` (Werkzeug, kein Kanon) |
| Welche Spielwerte hat ein SC (Stats, Zauber, Inventar, HP)? | D&D-Beyond-Bogen, live abgerufen (IDs in `README.md`) |
| Was brauche ich für den heutigen Spielabend? | aktuelles Dokument unter `sessions/` |
| Was dürfen die Spieler online nachlesen? | `spieler/` (Abschnitt 17); abgeleitet aus `02`, `00` und den Dossiers, nie selbst Quelle |
| Was ist die stabile Kampagnenprämisse? | `README.md` |

### Konfliktregeln

- tatsächlich gespielter Kanon schlägt frühere Planung und Session-Prep;
- der zuletzt bewusst bestätigte Kanon hat Vorrang;
- `00` besitzt den aktuellen Runtime-State, nicht der Masterplan;
- Dossiers besitzen fachliche Detailwahrheit in ihrem jeweiligen Bereich;
- eine Fraktion ist nicht dasselbe wie eine Front: Das Fraktionsdossier beschreibt die Institution, `01` definiert die Front und ihre Clock-Logik, `00` führt ihren aktuellen Stand;
- `CURRENT_WORK.md` und Session-Prep dürfen Source-of-Truth-Dokumente niemals stillschweigend überschreiben;
- offene Fragen, Designvorschläge und plausible Interpretationen werden niemals automatisch zu DM-Wahrheit.

---

## 4. Epistemische Typen

Informationen werden nach ihrem Erkenntnisstatus behandelt. Besonders in Dossiers dürfen dramaturgische Ideen nicht sprachlich wie bereits gesetzte Wahrheit aussehen.

### CANON

Tatsächlich gespieltes oder ausdrücklich als geschehen festgelegtes Ereignis.

### DM TRUTH

Vom DM bestätigte Wahrheit hinter dem Vorhang. Sie muss den Spielern nicht bekannt sein.

### DESIGN / PROPOSAL

Dramaturgische Interpretation, mögliche Hintergrundwahrheit oder konkret ausgearbeitete Option, die **noch nicht** als Wahrheit bestätigt wurde. Formulierungen wie „plausibel“, „könnte“, „wäre stark“ oder „gut begründbar“ gehören grundsätzlich hierher.

### IDEA

Spontaner Gedanke ohne Verbindlichkeit.

### OPEN QUESTION

Bewusst noch nicht entschiedene Stellschraube.

### SOFT CANON

Veröffentlichter Exandria-Kanon zum Stand des Divergenzpunkts (Abschnitt 12), der als Hintergrund in die Wissensbasis übernommen wurde: Orte, Fraktionen, Religion, Geschichte, Artefakte. Er gilt als Weltwissen, bis der DM bewusst davon abweicht. Eine Abweichung braucht keine Begründung; sie wird im Dossier vermerkt, und die Quelle wechselt auf `campaign modified`.

Soft Canon ist weder gespielter Kanon noch Spielerwissen. Was die SC davon wissen, ergibt sich aus Herkunft, Spiel und `00`, nicht daraus, dass es im Repo steht. Gespielter Kanon und gesetzte DM-Wahrheit schlagen Soft Canon immer.

### CREATIVE PREFERENCE

Dauerhafte, ausdrücklich bestätigte Präferenz des DM für Erzählweise, Dramaturgie oder Session-Design. Solche Punkte gehören in `CAMPAIGN_MEMORY.md`.

### Epistemische Hardening-Regel

> **Wenn der Status einer Aussage nicht eindeutig ist, wird sie schwächer typisiert statt stärker.**

Ein `DESIGN / PROPOSAL` wird nur durch eindeutige Bestätigung des DM zu `DM TRUTH`. Ein `OPEN QUESTION` wird niemals durch Plausibilität beantwortet.

In umfangreichen Dossiers dürfen CANON, DM TRUTH, DESIGN / PROPOSAL und OPEN QUESTION nebeneinander existieren, müssen bei möglicher Verwechslungsgefahr aber durch Überschrift oder Label klar unterscheidbar sein.

---

## 5. `CURRENT_WORK.md`

`CURRENT_WORK.md` ist eine **einzige rollierende Staging-Datei** im Repository-Root. Sie enthält Arbeitszustand, nicht Arbeitsregeln.

Sie beginnt immer deutlich mit:

> **PLANNING STATE – NOT CANON**

### Hinein gehört

- aktiver Planungsgegenstand;
- notwendiger Ausgangszustand in Kurzform;
- vom DM angenommene oder konkretisierte Planung;
- aktive Vorschläge;
- offene Fragen;
- Dependencies auf relevante Fachquellen statt kopierter Dossier-Inhalte;
- wichtiger nächster Planungsschritt;
- optional ein Verweis auf den aktiven Session-Build.

### Nicht hinein gehört

- vollständige Synchronisations-/Workflow-Regeln;
- vollständige Kampagnen-Lore;
- ein zweiter Recap;
- kopierte NPC-/SC-Profile;
- ungefilterte Chatprotokolle;
- lose Ideen ohne aktiven Strang; sie gehören aufs Ideen-Board (Abschnitt 16);
- die Behauptung, geplante Ereignisse seien bereits geschehen.

### Automatische Synchronisation

Während aktiver Planung wird `CURRENT_WORK.md` nach jedem relevanten Planungs-Delta automatisch verdichtet aktualisiert. Ein separater fachlicher Commit ist dafür nicht nötig.

Das gilt insbesondere, wenn der DM einen Vorschlag annimmt, verändert, konkretisiert, Varianten reduziert, eine Designgrenze festlegt oder eine offene Frage entscheidet. Reine spontane Vorschläge des Assistants werden nicht allein dadurch zu festgelegter Planung.

### Ownership-Handoff zum Session-Build

Sobald aus `CURRENT_WORK.md` ein konkretes Session-Dokument gebaut wurde, übernimmt **das Session-Dokument die Ownership für die konkrete Prep dieser Session**.

Danach enthält `CURRENT_WORK.md` für diesen Teil nur noch einen Verweis wie:

> `Active Build: sessions/<Datei>.md`

und gegebenenfalls noch ungelöste oder sessionübergreifende Fragen. Weitere Änderungen an der bereits gebauten Session werden direkt im Session-Dokument vorgenommen, nicht parallel in zwei Kopien gepflegt.

---

## 6. Ablauf einer Session-Planung

> Phase A und B: `/bootstrap`. Phase C und D: `/session-prep`. Phase E und der Build: `/session-build`.

### Phase A – Context Load

Zuerst lesen:

1. `CAMPAIGN_WORKFLOW.md`
2. `CAMPAIGN_MEMORY.md`
3. `00-Kampagnenstatus.md`
4. `CURRENT_WORK.md`

Danach nur die thematisch notwendigen Quellen:

- Masterplan;
- relevante SC-/NPC-Dossiers;
- relevante Fraktions- und Ortsdossiers;
- VESTRIS;
- Lighttrapper;
- Recap, wenn Reihenfolge oder gespielte Details wichtig sind;
- vorhandene Session-Prep.

### Phase B – State Check

Kurz klären:

- Wo befinden sich die SC?
- Wer ist anwesend?
- Was wissen die Spieler?
- Welche DM-Wahrheiten sind verborgen?
- Welche Fronten / Clocks sind aktiv?
- Welche persönlichen Fäden sind unmittelbar relevant?
- Welche offenen Entscheidungen bestehen im aktiven Arbeitsstrang?

### Phase C – Session Skeleton

Für die Session mindestens prüfen:

- Cold Open;
- 2–4 mögliche Szenenmodule;
- veränderbare Front / Clock;
- SC-Spotlight oder persönliches Dilemma;
- greifbarer Informationsgewinn, Hebel oder Konsequenz;
- Reaktion mindestens einer Fraktion;
- Fail Forward;
- möglicher Übergang / Cliffhanger;
- passende offene Tickets vom Ideen-Board (Abschnitt 16).

Das sind Leitplanken, kein lineares Skript.

### Phase D – Interaktive Planung

- Ideen nicht vorschnell zu Wahrheit machen;
- Spielerentscheidungen und Alternativwege mitdenken;
- modulare Szenen bevorzugen;
- Konsequenzen aus etablierten Motiven und Fronten ableiten;
- Spielerwissen und DM-Wissen trennen;
- `CURRENT_WORK.md` nach relevanten Entscheidungen synchronisieren.

### Phase E – Pre-Build Review

Vor dem fertigen Session-Dokument prüfen:

- Was ist tatsächlich vorbereitet?
- Was bleibt optional?
- Was ist DM-only?
- Welche Alternativwege müssen funktionieren?
- Welche DCs, Regeln, Stat Blocks oder Referenzen müssen direkt greifbar sein?

---

## 7. `sessions/`

> Command: `/session-build`

Ziel:

> Der DM soll während des Spielabends möglichst nur das aktuelle Session-Dokument offen haben müssen.

Session-Dokumente werden aus HEAD, relevanten Dossiers und der bestätigten Planung gebaut. Mit dem Build übernimmt das Session-Dokument die konkrete Prep-Ownership von `CURRENT_WORK.md`.

### Nur die nächste Session

Ein Session-Dokument entsteht nur für die nächste zu spielende Session. Kreative Vorgriffe auf spätere Sessions landen in `CURRENT_WORK.md` in einem Abschnitt „Vorgemerkt: …“, typisiert als IDEA oder DESIGN / PROPOSAL, und nicht als Build. Anlass (11.10.2026): Ein vorgezogener Build setzte eine Szene voraus, die nie gespielt wurde. „Vorgemerkt“ ist für Vorgriffe, an denen schon konkret geplant wird; lose Ideen ohne Termin gehören aufs Ideen-Board (Abschnitt 16).

### Teilweise gespielte Builds

Bleiben Szenen eines Builds ungespielt, bleiben sie im Session-Dokument stehen, weil es historische Prep ist. Beim Session-Commit erhalten sie in der Überschrift den Zusatz `(NICHT GESPIELT)` und darunter einen Hinweis, wo der gespielte Stand steht. Wird ihr Material weiterverwendet, geht es über `CURRENT_WORK.md` in einen neuen Build und wird dort gegen den gespielten Stand geprüft.

### Treffer in `sessions/`

`sessions/` ist nie Quelle für gespielten Kanon. Was gespielt wurde, steht in `02-Recap.md`, `00-Kampagnenstatus.md` und den Dossiers. Ein Such-Treffer in einem Session-Dokument wird erst verwendet, nachdem Lifecycle und die Kennzeichnung der Szene geprüft sind.

### Dateinamen

Neue Session-Dokumente werden als `sessions/JJJJ-MM-TT-<Titel-in-Bindestrichen>.md` angelegt. Das Datum ist das Erstellungs- bzw. geplante Spieldatum, damit die Dateien chronologisch sortieren. Handouts tragen den Präfix `HANDOUT-`.

### Lifecycle

Jedes Session-Dokument besitzt einen expliziten Lifecycle-Status:

- **PREP** – vorbereitet, noch nicht gespielt; vollständig **NOT CANON**.
- **PLAYED** – Session wurde gespielt; Rohnotizen enthalten tatsächliches Spielgeschehen, aber der fachliche Merge in die Knowledge Base ist noch nicht abgeschlossen.
- **COMMITTED** – das tatsächliche Ergebnis wurde in Recap/HEAD/Dossiers gemerged. Das Session-Dokument bleibt historische Prep und wird nicht zur fachlichen Source of Truth.

Nach einer Session wird der Status auf `PLAYED` gesetzt. Nach „Committe die Session“ wird er auf `COMMITTED` gesetzt.

### Inhalt

Session-Dokumente sind **szenenzentriert** aufgebaut. Außerhalb der Szenen bleiben nur Informationen, die wirklich sessionweit gelten:

- Spieler-Recap;
- kurzer Session-Kern / DM-Ziel;
- Ablauf auf einen Blick;
- optionale sessionweite Notizen;
- Post-Session-Rohnotizen.

Jede vorbereitete Szene enthält direkt an Ort und Stelle die Informationen, die der DM dort benötigt:

- kompakter Block „Auf einen Blick“ mit Ort, Trigger, Konflikt und Endbedingung;
- **Ablauf**: die Szene in Spielreihenfolge, gegliedert in abhakbare Beats (siehe unten);
- NPC-Quick-References für die in dieser Szene auftretenden NPCs;
- Secrets & Clues, möglichst abhakbar;
- Checks, DCs, Encounter-Mechaniken und ggf. Stat Blocks;
- Spielerwege und Fail Forward;
- SC-Spotlights;
- Fraktions-/Clock-Reaktionen;
- Übergang / Cliffhanger;
- kurze Live-Notizen zur Szene.

Globale Sammelkapitel für NPCs, Secrets & Clues, DCs, Fail Forward, Spotlights oder Fraktionsreaktionen werden vermieden, wenn die Information einer konkreten Szene zugeordnet werden kann. Dadurch soll der DM während einer laufenden Szene möglichst nicht im Dokument springen müssen.

#### Der Abschnitt „Ablauf“

Der Ablauf erzählt die Szene von oben nach unten so, wie sie am Tisch passiert. Vorlesetext und Beats stehen nicht getrennt nebeneinander, sondern sind ineinander gefädelt (DM, 05.11.2026):

- Jeder Beat ist eine Checklisten-Zeile mit fettem Kurztitel, z. B. `- [ ] **Essek kommt**`, optional mit Bedingung in Klammern („wenn die Gruppe es anspricht“, „nur auf Nachfrage“).
- Darunter in Spielreihenfolge: Vorlesetext als Blockquote, wer was sagt (Sprecher in einer kurzen Zeile, z. B. „Taz’na:“, dann der Satz als Blockquote), `*Regie:*`-Zeilen für Gesten, Pausen und DM-Hinweise, und die Probe genau an der Stelle, an der sie fällig wird, mit Ergebnisbereichen.
- Auch Auftritte und Übergänge bekommen einen kurzen Vorlesetext, nicht nur der Szeneneinstieg.
- Verzweigungen, die zum Kern der Szene gehören, stehen als benannte Wege im Ablauf (a/b/c), jeweils mit Reaktion und Folge.
- Was ohnehin passiert, steht nur im Ablauf. Die NPC-Blöcke behalten Profil, Haltung, Stimme und die **reaktiven** Schnipsel („Wenn die Gruppe …“); der Ablauf verweist bei Bedarf darauf. Proben, die im Ablauf stehen, werden nicht in „Checks & Mechaniken“ wiederholt; der Abschnitt bleibt nur für Proben ohne festen Moment.
- Secrets & Clues bleiben als kurze abhakbare Liste dessen, was die Gruppe erfahren kann.
- NPCs sprechen nur dort von sich aus, wo es zu ihrer Figur passt. Stille Figuren bekommen Regie statt Text.

Der Cold Open ist keine Sonderstruktur, sondern normalerweise die erste Szene und folgt demselben Aufbau.

**Geplante Spielzeit ist kein Standardfeld des Session-Templates.** Wenn Zeitmanagement für eine bestimmte Session wichtig ist, kann es situativ in die Planung einfließen, ohne im Session-Dokument selbst als Zeitplan erscheinen zu müssen.

Operative Inhalte werden bevorzugt als kurze Absätze, Bullets oder Checklisten geschrieben. Lange Fließtextblöcke sind primär für Vorlesetext / Szenenbeschreibung vorgesehen.

Lebenszyklus:

> **Chat ⇄ `CURRENT_WORK.md` → Session-Build (`PREP`) → gespielte Session (`PLAYED`) → Session-Commit (`COMMITTED`)**

---

## 8. Fachlicher Commit

> Command: `/commit`

Ein fachlicher Commit erfolgt bei eindeutiger Freigabe, z. B.:

- „Committe das.“
- „Schreib das so in die Wissensbasis.“
- „Das ist gesetzt.“
- „Übernimm das.“

Wenn der DM bereits konkret an einem bestehenden Eintrag oder Dokument arbeitet und endgültige Änderungen vorgibt, gilt dies für genau diesen Eintrag als impliziter Commit.

Beim Commit wird nur bestätigte Information persistiert. Ein fachlicher Commit wird anschließend auch als Git-Commit festgeschrieben.

### Zielrouting

| Information | Ziel |
|---|---|
| aktueller Welt-/Kampagnenzustand | `00-Kampagnenstatus.md` |
| langfristige Struktur / Fronten / Akte | `01-Kampagnen-Masterplan.md` |
| tatsächlich gespielte Ereignisse | `02-Recap.md` |
| VESTRIS-Wahrheit | `10-Projekt-VESTRIS-Dossier.md` |
| SC-Fakten / Arcs | jeweiliges SC-Dossier |
| Lighttrapper | `19-Folker-Lighttrapper-Backstory.md` |
| NPC-Fakten | Dossier der Figur unter `npcs/` |
| Fakten zu Fraktion oder Institution | Dossier unter `fraktionen/` |
| Fakten zu einem Ort | Dossier unter `orte/` |
| Fakten zu einer Gottheit, Glaubensbindungen | Dossier unter `religion/` |
| Weltgeschichte vor dem Divergenzpunkt | Dossier unter `geschichte/` |
| Bedeutende Artefakte | Dossier unter `artefakte/` |
| laufende Planung | `CURRENT_WORK.md` |
| spielbare Session-Prep | `sessions/` |
| dauerhafte kreative DM-Präferenz | `CAMPAIGN_MEMORY.md` |

Konkrete Zukunftsszenen werden **nicht mehr** zusätzlich in einem globalen „Pläne & Szenarien“-Dokument dupliziert.

Wird ein NPC, eine Fraktion oder ein Ort erstmals dossierwürdig (Abschnitt 12), entsteht eine neue Datei im zuständigen Ordner und ein Eintrag in der passenden Übersicht `20`–`25`. Kleinere Schauplätze bekommen keine eigene Datei, sondern einen Abschnitt im Dossier ihrer Stadt oder Region.

---

## 9. Session-Commit

> Commands: `/session-commit` wenn Live-Notizen vorliegen, `/nachtragen` wenn der DM mündlich erzählt.

Wenn der DM sinngemäß sagt **„Committe die Session“**:

1. Nur tatsächlich Geschehenes aus Session-Notizen / Gespräch extrahieren.
2. `02-Recap.md` ergänzen.
3. `00-Kampagnenstatus.md` auf den neuen HEAD bringen, einschließlich aktueller Front-/Clock-Stände.
4. Dauerhafte Veränderungen in betroffenen SC-/NPC-/Fraktions-/Orts-/VESTRIS-/Lighttrapper-Dossiers aktualisieren. Am Tisch vergebene Namen aus den Listen unter `namen/` streichen.
5. `01-Kampagnen-Masterplan.md` nur ändern, wenn sich **Definition, Struktur, Aktlogik oder langfristige Planung** verändert hat; mutable Runtime-Stände gehören nicht dort hinein.
6. Aktives Session-Dokument auf **COMMITTED** setzen.
7. `CURRENT_WORK.md` auf den nächsten aktiven Planungsstrang umstellen oder leeren.
8. Ungespielte Session-Prep niemals nachträglich als geschehen deklarieren. Ungespielte Szenen erhalten den Zusatz `(NICHT GESPIELT)` (Abschnitt 7, „Teilweise gespielte Builds“).
9. Offene Tickets des Ideen-Boards mit Bezug zur Session prüfen (Abschnitt 16): verwendete und hinfällige zum Schließen vorschlagen, `Idee fürs Board` aus den Live-Notizen als Ticket anlegen.
10. Die Änderungen als ein Git-Commit festschreiben, dessen Message die Session benennt.
11. Spieler-Chronik nachziehen (Abschnitt 17): neuen Recap-Abschnitt und Lexikon-Änderungen in Spielerfassung vorschlagen, nach Freigabe des DM schreiben, committen und veröffentlichen.

### Zwei Eingangswege

Der Commit selbst ist identisch; nur die Quelle unterscheidet sich.

- **Live-Notizen** – Claude war am Tisch dabei, die Szenen tragen ihre Mitschrift. Weg: `/session-commit`.
- **Mündlicher Bericht** – gespielt ohne Claude. Der DM erzählt, Claude fragt strukturiert ab. Weg: `/nachtragen`.

Beim mündlichen Weg gilt zusätzlich: Was der DM nicht erinnert, wird `OPEN QUESTION` und nicht rekonstruiert. Erzählte Vermutungen werden nicht zu DM TRUTH. Liegen mehrere Sessions zurück, werden sie chronologisch und einzeln nachgetragen, nicht zusammengefasst.

### Clock-Ownership

- `01-Kampagnen-Masterplan.md` besitzt **Definition, Reihenfolge und Bedeutung** von Fronten / Clocks.
- `00-Kampagnenstatus.md` besitzt **den aktuellen Wert / Zustand** dieser Fronten / Clocks.

Damit wird bei einem normalen Clock-Tick nur `00` aktualisiert. `01` wird nur geändert, wenn sich das Modell der Clock selbst ändert.

---

## 10. Campaign Memory

`CAMPAIGN_MEMORY.md` enthält nur **dauerhafte kreative DM-Präferenzen**.

Faustregel:

- **Workflow** → Wie arbeiten wir miteinander?
- **Memory** → Was gefällt dem DM grundsätzlich / welche kreative Handschrift?
- **Kampagnendokumente** → Was ist in Frozen Sick konkret wahr, geplant oder passiert?

Konkrete Lore, Plotwahrheiten, NPC-/SC-Fakten oder offene Designfragen gehören niemals ins Memory.

---

## 11. Wartungsprinzip

Die aktive Knowledge Base soll klein genug bleiben, dass ihre Dokumente eindeutige Verantwortlichkeiten besitzen.

Bevor ein neues dauerhaftes Dokument angelegt wird, prüfen:

> Besitzt dieses Dokument eine eigene Source-of-Truth-Verantwortung – oder wäre es nur eine zweite Kopie bestehender Informationen?

Materialisierte Übersichten, alte Planungsstände und erledigte Prep werden nicht dauerhaft als parallele fachliche Quellen gepflegt. Wenn sie historisch wertvoll sind, gehören sie nach `legacy/` oder `sessions/`.

### Google Drive – eingefrorenes Archiv

Der Google-Drive-Ordner, in dem diese Wissensbasis bis zur Migration lag, ist ein eingefrorenes Archiv. Vom DM am 07.10.2026 ausdrücklich bestätigt.

Daraus folgt:

- Dieses Repository ist die einzige Source of Truth. Bei einem Widerspruch zwischen Repo und Drive gewinnt das Repo ohne Prüfung des Drive-Stands.
- Die Drive-Dokumente werden nicht weiter gepflegt. Änderungen dort sind wirkungslos und müssen nicht nachgezogen werden.
- Drive wird nicht als Quelle gelesen, auch nicht ergänzend. Einzige Ausnahme ist das nicht migrierte Spielerhandout, auf das `sessions/HANDOUT-Liora-VESTRIS-Forschungsakte.md` ausdrücklich verweist.

---

## 12. Exandria, offizieller Kanon und externe Recherche

Die Kampagne spielt in **Exandria**, primär im Wildemount-/Eiselcross-/Xhorhas-Kontext. Bestehender Exandria- und Critical-Role-Kanon ist ausdrücklich bevorzugtes Baumaterial, solange er nicht im Widerspruch zum bereits gesetzten Frozen-Sick-Kampagnenkanon steht.

### Grundregel

> **Vorhandenen Kanon sinnvoll wiederverwenden, statt ohne Grund eine parallele Version derselben Welt zu erfinden.**

Das gilt besonders für etablierte NPCs, Orte, Fraktionen, Institutionen, Religionen, Gottheiten, politische Strukturen, historische Ereignisse sowie Luxon-/Dunamantie-Kontext.

Orte, Fraktionen, Religion, Geschichte und Artefakte werden vorsorglich als Soft Canon übernommen (Beschluss des DM, 08.10.2026):

- **Orte:** Wildemount vollständig, also Regionen und alle benannten Siedlungen; Landschaften als Abschnitte ihrer Region. Andere Kontinente je als eine Überblicksdatei.
- **Fraktionen:** alle, die zum Divergenzpunkt in Wildemount aktiv sind, dazu kontinentübergreifende. Reine Tal'Dorei-, Marquet- oder Issylra-Lokalfraktionen und alles, was erst später entsteht, nicht.
- **Religion:** das Pantheon (Prime Deities, Betrayer Gods) und Lesser Idols mit Bezug zu Wildemount.
- **Geschichte und Artefakte:** Zeitalter, Calamity, Divergence und Schlüsselthemen wie Aeor und Predathos; bedeutende Artefakte wie Luxon Beacons, Vestiges of Divergence und Arms of the Betrayers.

Kanonische **NPCs** werden nur begrenzt vorsorglich angelegt: wenn sie eine übernommene Fraktion oder einen Ort anführen oder an einer offenen Frage hängen (DM, 08.10.2026). Alle anderen erst, wenn sie kampagnenrelevant werden, unsere Version abweicht oder sie eigene DM-Wahrheiten erhalten.

Soft-Canon-Dossiers fassen den Kanon in eigenen Worten knapp zusammen und verlinken die Wiki-Seite. Sie werden nicht aus dem Wiki kopiert und beschreiben den Stand **vor** dem Divergenzpunkt.

### Continuity Guard / Divergence Point

**Divergenzpunkt:** der Ausbruch des Krieges zwischen Dwendalian Empire und Kryn Dynasty. Im veröffentlichten Kanon ist das der 3. Fessuran 835 PD, der Kryn-Angriff auf die Ashguard Garrison. Vom DM am 08.10.2026 festgelegt.

- **Vor dem Divergenzpunkt** gilt veröffentlichter Exandria- und Critical-Role-Kanon als Soft Canon (Abschnitt 4).
- **Ab dem Divergenzpunkt** bildet Frozen Sick eine **eigene Continuity**. Der kanonische Kriegsverlauf (Ashguard, Felderwin, Hupperdook, Schlacht um Rexxentrum, Waffenstillstand 836 PD) gilt nicht. In unserer Kampagne brach der Krieg aus, nachdem Trent Ikithon das Attentat auf Dwendal der Dynasty zuschrieb; der Stand steht in `00`.
- **Die Mighty Nein existieren in dieser Timeline nicht** (DM, 08.10.2026), auch nicht ihre Mitglieder als Einzelpersonen (DM, 09.10.2026). Ereignisse, die im Kanon auf sie zurückgehen, finden nicht statt, auch nicht vor dem Divergenzpunkt. Figuren aus ihrem Umfeld, etwa Astrid, Eadwulf oder Dairon, existieren weiter, nur ohne die Verbindung zu einem Mitglied.
- Bereits gespielter oder gesetzter Kampagnenkanon, der vom veröffentlichten Stand vor dem Divergenzpunkt abweicht, bleibt gültig. Beispiel: Im Kanon übergab Essek vor dem Krieg zwei Beacons an das Empire. In unserer Kampagne weiß Essek nichts vom Beacon im Besitz der Assembly (DM-Wahrheit in `00`); der kanonische Beacon-Diebstahl gilt deshalb nicht in dieser Form. Herkunft des Zadash-Beacons und Ursache der verstummten Beacons stehen im Dossier [`artefakte/Luxon-Beacons.md`](artefakte/Luxon-Beacons.md).

Spätere Ereignisse aus Critical Role, später veröffentlichten Zeitständen oder Wiki-Artikeln werden **nicht automatisch übernommen**.

Bei externer Recherche muss deshalb immer unterschieden werden zwischen:

- Kanon, der bereits zur Baseline unseres Kampagnenstarts gehört;
- späterem offiziellen Kanon, der nur als Inspiration dienen darf;
- unserer eigenen, bereits divergierten Frozen-Sick-Continuity.

Wenn ein späterer offizieller Zustand mit unserer Kampagne kollidiert, gewinnt unsere Continuity.

### Priorität bei widersprüchlichen Informationen

1. bereits gespielter bzw. bewusst gesetzter Frozen-Sick-Kampagnenkanon;
2. aktive fachliche Kampagnendokumente;
3. veröffentlichte Primärquellen zu Exandria / Critical Role / D&D, passend zum relevanten Zeitstand;
4. gut gepflegte sekundäre Nachschlagewerke wie Critical Role Wiki (Fandom), Encyclopedia Exandria oder vergleichbare Exandria-Wikis;
5. eigene Ergänzung / Erfindung.

Sekundäre Wikis sind ausdrücklich erwünschte Recherche- und Indexquellen. Bei plotkritischen Details sollte nach Möglichkeit gegen eine Primärquelle und den passenden Zeitstand verifiziert werden.

### Provenienz in Kampagnendokumenten

In jedem NPC-, Fraktions- und Ortsdossier wird ein kurzes Feld `Quelle` geführt, z. B.:

- `Published Exandria canon – soft canon` (unverändert übernommen, Abschnitt 4)
- `Published Exandria canon – campaign modified`
- `Published Frozen Sick canon`
- `Campaign original`
- `Campaign canon – external provenance unverified`

Unser Kampagnenkanon darf den veröffentlichten Kanon bewusst verändern. Sobald eine Abweichung festgelegt oder gespielt wurde, ist **unsere Version** für Frozen Sick maßgeblich.

---

## 13. Dokument-Designsystem

Aktive Kampagnendokumente sollen nicht nur retrieval-freundlich, sondern auch am Tisch schnell scanbar sein. Alle Dokumente dieser Wissensbasis sind Markdown und folgen deshalb einem gemeinsamen, funktionalen Layout.

### Gestaltungsprinzip

> **Lesbarkeit und Informationshierarchie vor Dekoration.**

Die Dokumente sollen auf Desktop, Tablet und möglichst auch auf dem Handy schnell erfassbar bleiben. Keine unnötigen Farben, Ornamentik oder visuelle Effekte, die Informationsdichte und Navigation verschlechtern.

### Standardhierarchie

- `#` – genau ein Dokumenttitel am Anfang.
- `#` / `##` – große fachliche Hauptbereiche.
- `##` / `###` – konkrete Figuren, Phasen, Szenen, Fronten oder Unterbereiche.
- `###` – optionale kleine operative Untergliederungen.
- Normaler Text – eigentliche Inhalte.
- Listen nur für echte Aufzählungen, Optionen, Fakten oder Quick References; Überschriften niemals als Listenpunkte missbrauchen.
- Blockquotes (`>`) für Statusblöcke, Vorlesetext und NPC-Dialog.
- Checklisten (`- [ ]`) für Dinge, die am Tisch als „erledigt / noch offen“ markiert werden.
- Tabellen für kompakte operative Felder und Quick References.

### Dokumentanfang

Wo sinnvoll beginnt ein Dokument nach dem Titel mit einem kurzen Zweck-, Fokus- oder Statusblock. Dieser soll in wenigen Zeilen erklären:

- wofür das Dokument zuständig ist;
- was seine Source-of-Truth-Grenze ist;
- gegebenenfalls welchen aktuellen Status es besitzt.

### Dossiers

Bei NPC-/SC-/Fraktions-/Orts-/Religions-/Geschichts-/Artefaktdossiers:

- Name als Dokumenttitel;
- direkt darunter ein einzeiliger Statusblock mit Zuständigkeit und Verweis auf `00` und die passende Übersicht;
- kompakte operative Felder wie Quelle, Status, Rolle, Ort, Fraktion und Wesen direkt scanbar halten, als Tabelle;
- längere Einträge wie Notizen, Spielerwissen, DM-Wahrheit und Offenes als eigene `##`-Abschnitte, damit die epistemischen Typen per Überschrift getrennt bleiben;
- lange Backstory oder Lore klar von operativer Spielhilfe trennen;
- bei umfangreichen Einzeldossiers nach Möglichkeit zuerst ein kurzes operatives Profil, danach Detailgeschichte und tieferes Material.

### Verlinkung

Die Wissensbasis ist so verlinkt, dass sie sich in Obsidian und auf GitHub gleichermaßen durchklicken lässt.

- Nur Standard-Markdown-Links mit relativem Pfad, z. B. `[Essek](npcs/Essek-Thelyss.md)`. Keine Wikilinks (`[[…]]`); GitHub stellt sie nicht als Link dar.
- Links zeigen auf Dateien, nicht auf Überschriften. Anker wie `#abschnitt` werden von Obsidian und GitHub unterschiedlich gebildet und brechen bei jeder Umbenennung.
- Verlinkt werden NPCs, SC, Fraktionen, Orte, Gottheiten, Artefakte, Geschichtsthemen und VESTRIS, jeweils bei der **ersten Erwähnung pro Abschnitt** (`#`/`##`), nicht bei jeder. Ein Dokument verlinkt nicht auf sich selbst.
- Nicht verlinkt wird in Überschriften, in Blockquotes (Vorlesetext, NPC-Dialog, Statusblöcke außer Verweisblöcken) und in Code.
- Neue Inhalte werden beim Schreiben gleich verlinkt; das gilt auch für Session-Builds und Session-Commits.

### Session-Dokumente

Session-Prep ist stärker auf Spieltisch-Nutzung optimiert als Lore-Dokumente. Die primäre Navigationseinheit ist die **Szene**.

Innerhalb einer Szene stehen NPC-Haltungen, Secrets & Clues, Checks / DCs, Spielerwege, Fail Forward, Spotlights, Fraktionsreaktionen und Übergänge direkt bei der Szene, in der sie relevant werden. Der DM soll während einer laufenden Szene nicht zwischen entfernten Sammelkapiteln springen müssen.

NPCs, Orte und Fraktionen einer Szene sind auf ihr Dossier verlinkt. Die Szene enthält trotzdem alles, was am Tisch gebraucht wird; der Link ist Rückgriff auf das Dossier, kein Ersatz für die Quick Reference.

Checklisten eignen sich für Ablauf-Beats, aufdeckbare Hinweise und andere Dinge, die am Tisch als „erledigt / noch offen“ markiert werden sollen. Normale Bullets eignen sich für Referenzinformationen, Optionen und Konsequenzen. Längerer Fließtext ist vor allem für Recaps und Vorlese-/Szenenbeschreibung vorgesehen.

### Format für das Seitenpanel

Das Seitenpanel liest das Session-Dokument des Active Builds und bietet daraus am Tisch Szenenstart, NPC-Schnellzugriff und Protokoll an. Damit das funktioniert, halten Session-Dokumente ab dem 10.10.2026 diese Form ein (Vorlage: `sessions/_TEMPLATE.md`):

- **Szene:** Überschrift `## Szene <N> – <Titel>`. Unter ihr stehen alle Unterabschnitte der Szene als `###`.
- **Foundry-Zeile:** in „Auf einen Blick“ optional `- **Foundry:** Szene „<Szenenname in Foundry>“ · Musik „<Playlist>“ · Dunkelheit <0–1>`. Jeder Teil darf fehlen. Beim Szenenstart wechselt das Panel zuerst nur die Ansicht des DM auf die Karte, startet die Playlist und setzt die Dunkelheit. Die Spieler holt der DM mit „Spieler hierher holen“ nach.
- **NPC-Block:** je relevantem NPC ein eigener Abschnitt `### NPC – <Name>`, darunter zuerst `- **Dossier:** [<Name>](../npcs/<Datei>.md)`, dann Haltung und Stimme. Die reaktiven Gesprächsschnipsel des NPCs stehen **in diesem Block**, nicht in einem getrennten Abschnitt „Dialoghilfe“: je Situation eine fette Zeile, darunter der Schnipsel als Blockquote, optional eine Zeile `*Regie:* …`. Was der NPC ohnehin sagt, steht im Ablauf (Abschnitt 7).
- **Ablauf:** Der Abschnitt heißt `### Ablauf`; das Panel bietet seine Checklisten-Zeilen zum Abhaken an. Das Panel zeigt den Block bis zur nächsten `###`-Überschrift vollständig an.
- **Live-Notizen:** jede Szene endet mit `### Live-Notizen`. Das Panel hängt dort unter `- **Protokoll:**` die Mitschrift mit Uhrzeit an. Ohne gestartete Szene landet sie in „Sessionweite Notizen“.

Ältere Dokumente ohne NPC-Blöcke funktionieren eingeschränkt: Das Panel bietet dann nur die in der Szene verlinkten Dossiers und den Szenentext an.

### Konsistenz bei neuen Dokumenten

Beim Erstellen oder größeren Umbauen eines aktiven Dokuments wird dieses Designsystem automatisch angewandt.

---

## 14. Live am Spieltisch – Co-DM-Modus

Neben der Prep zwischen den Sessions wird Claude auch während des Spiels als Co-DM genutzt. Dafür gelten eigene Regeln, weil am Tisch keine Zeit für die üblichen Zwischenschritte ist.

> Command: `/live`

### Grundregel

> **Während des Spiels wird nichts committet.**

Alles, was am Tisch entsteht, geht ausschließlich in die **Live-Notizen der laufenden Szene** im aktiven Session-Dokument. Recap, Kampagnenstatus, Masterplan und Dossiers werden während einer Session nicht angefasst – auch nicht „schnell zwischendurch". Der Merge erfolgt später über Abschnitt 9.

Begründung: Am Tisch ist nicht entscheidbar, was gespielter Kanon wird und was eine Volte nimmt. Ein Eintrag in `00-Kampagnenstatus.md` mitten in der Session behauptet eine Wahrheit, die zwanzig Minuten später überholt sein kann.

### Was im Live-Modus gebraucht wird

- **Schnelle Regelauskunft** nach dem in `README.md` hinterlegten Regelstand. Kurz, ohne Herleitung, mit Seiten- oder Quellenangabe nur auf Nachfrage.
- **Stat Blocks und DCs** auf Abruf, passend zum Gruppenlevel aus `00-Kampagnenstatus.md`.
- **NPC-Stimme** im Rahmen des jeweiligen Dossiers. Keine neuen Motive erfinden; wo das Dossier schweigt, improvisiert der DM, nicht Claude.
- **Namen und Kleinigkeiten** für ungeplante NPCs, Orte, Gegenstände.
- **Mitschrift**: was tatsächlich passiert ist, in die Live-Notizen der Szene.
- **Konsequenzvorschläge** aus etablierten Motiven und Fronten, ausdrücklich als Vorschlag markiert.
- **Foundry VTT** über `foundry-mcp`, solange der DM als GM verbunden ist (siehe `README.md`). Lesen jederzeit; schreiben nur auf Anweisung des DM, z. B. einen improvisierten NPC als Actor anlegen, Tokens setzen, Szene wechseln oder Würfe anfordern. Foundry-Änderungen sind Tischwerkzeug und fallen nicht unter das Commit-Verbot. Sie machen aber nichts zu Kanon. Was dabei entsteht, wird in den Live-Notizen vermerkt.

### Harte Grenzen im Live-Modus

- Keine Änderung an Source-of-Truth-Dokumenten. Auch kein Git-Commit, außer der DM verlangt ihn ausdrücklich.
- Keine Tickets auf dem Ideen-Board anlegen oder ändern. Ideen gehen mit `Idee fürs Board` in die Live-Notizen.
- Keine neue DM-Wahrheit setzen. Wenn der DM am Tisch etwas festlegt, wandert es in die Live-Notizen mit dem Vermerk `am Tisch gesetzt`, nicht in die Dossiers.
- Improvisierte Fakten werden als improvisiert gekennzeichnet, damit beim Session-Commit erkennbar ist, was bewusst entschieden und was nur schnell erfunden wurde.
- Antworten kurz halten. Am Tisch zählt Tempo; ausführliche Analyse gehört in die Prep.

### Übergang zum Commit

Nach der Session wird der Lifecycle auf `PLAYED` gesetzt. Die Live-Notizen sind dann das Rohmaterial für `/session-commit`. Was dort nicht steht, ist nicht passiert.

---

## 15. Architektur-Freeze

Nach dem Hardening-Refactor vom 26.08.2026 gilt die Knowledge-Architektur als **feature-frozen**. Neue Meta-Dokumente, neue Statusschichten oder zusätzliche parallele Übersichten werden nicht vorsorglich eingeführt.

Die Migration von Google Drive in dieses Repository am 07.10.2026 war ein reiner Formatwechsel: Dateinamen, Markdown-Struktur und Git-Commits sind neu, die Architektur und die Verantwortlichkeiten der Dokumente sind unverändert.

Am 08.10.2026 hat der DM eine Architekturänderung ausdrücklich beschlossen: Das NPC-Dossier wurde in Einzeldossiers unter `npcs/` aufgeteilt, Fraktions- und Ortsdossiers kamen als eigene Fachquellen hinzu, und die Wissensbasis wurde durchgängig verlinkt. Anlass war die Nutzung als lokaler Obsidian-Vault am Spieltisch, in dem man sich von Szene zu Figur, Fraktion und Ort durchklicken können soll. Die Verantwortungen der übrigen Dokumente sind unverändert.

Am 21.10.2026 hat der DM die Namenslisten unter `namen/` beschlossen: eine Liste pro Kultur für improvisierte NPCs am Tisch, mit Übersicht `26-Namen.md`. Sie sind Werkzeug, keine Fachquelle, und tragen keine Wahrheit über die Welt.

Ebenfalls am 08.10.2026 beschloss der DM, Orte, Fraktionen, Religion, Geschichte und Artefakte Exandrias vorsorglich als Soft Canon zu übernehmen (Abschnitt 4 und 12) und den Divergenzpunkt auf den Kriegsausbruch zu legen.

Am 10.10.2026 legte der DM ein festes Format für Session-Dokumente fest (Abschnitt 13, „Format für das Seitenpanel“). Anlass war das Seitenpanel am Spieltisch, das Szenen, NPC-Blöcke mit Gesprächsschnipseln und Live-Notizen direkt aus dem Session-Dokument liest. Die Verantwortungen der Dokumente sind unverändert.

Am 31.10.2026 beschloss der DM das Ideen-Board in den GitHub Issues (Abschnitt 16). Anlass: Lose Ideen lagen verteilt in `CURRENT_WORK.md` und einzelnen Dossiers und waren beim Planen nicht nach Figur, Ort oder Art auffindbar. Das Board trägt keine Wahrheit; die Verantwortungen der übrigen Dokumente sind unverändert.

Am 08.11.2026 beschloss der DM die Spieler-Chronik unter `spieler/` (Abschnitt 17). Anlass: Nach ausgefallenen Spielabenden fiel es den Spielern schwer, sich an frühere Sessions zu erinnern. Die Chronik ist eine abgeleitete Spieleransicht und trägt keine Wahrheit; die Verantwortungen der übrigen Dokumente sind unverändert.

Weitere Architekturänderungen erfolgen nur, wenn beim echten Planen oder Spielen ein konkreter wiederkehrender Failure Mode sichtbar wird.

> **Use the system before redesigning the system.**

---

## 16. Ideen-Board (GitHub Issues)

> Commands: `/idee` zum Anlegen, `/ideen` zum Filtern

Lose Plot-Ideen ohne aktiven Planungsstrang liegen als Tickets in den GitHub Issues dieses Repositorys (`flownzu/frozen-sick`, privat). Der DM sieht sie als Board im GitHub-Project „Frozen Sick Planung“; neue Issues kommen über die Auto-add-Regel des Projects automatisch dorthin. Vom DM am 31.10.2026 beschlossen.

### Was das Board ist und was nicht

- Das Board beantwortet nur: **Welche Ideen liegen bereit?** Es ist keine Kanon- und keine Wahrheitsquelle.
- Jedes Ticket ist `IDEA` oder `DESIGN / PROPOSAL`, nie stärker. Ein offenes, geplantes oder geschlossenes Ticket macht nichts zu Kanon oder DM TRUTH. Was daraus gesetzt wird, läuft über Abschnitt 8 in die zuständige Fachquelle.
- Fakten über Figuren, Orte, Fraktionen und VESTRIS stehen weiter in den Dossiers. Ein Ticket verlinkt auf das Dossier und kopiert es nicht.
- Dossiers und `CURRENT_WORK.md` verweisen auf ein Ticket mit vollem Link, `[#<Nummer>](https://github.com/flownzu/frozen-sick/issues/<Nummer>)`, statt die Idee zu wiederholen. Der Inhalt einer Idee steht genau an einer Stelle.

### Was aufs Board gehört

Nur **konkrete Ideen mit etwas Struktur**: Es steht fest, wer beteiligt ist, was passiert und wodurch es ausgelöst wird, mit mindestens einem greifbaren Ablauf oder Bild. Ein bloßer Wunsch wie „Figur X soll mehr Gewicht bekommen“ ist noch kein Ticket; er bleibt als `OPEN QUESTION` im aktiven Strang oder im SC-Dossier, bis eine konkrete Idee daraus wird (DM, 31.10.2026).

Dazu gehören:

- Szenen-, Encounter-, Twist-, Arc- und Nebenplot-Ideen ohne festen Termin;
- Ideen, die beim Planen, Spielen oder Nachtragen auftauchen und nicht in die nächste Session gehören;
- verworfene Ideen, als geschlossenes Ticket mit Begründung, damit sie nicht neu vorgeschlagen werden.

Nicht aufs Board gehört, was schon in Planung ist: Der aktive Strang und „Vorgemerkt“-Blöcke mit ausgearbeiteter Prep bleiben in `CURRENT_WORK.md` (Abschnitt 5 und 7). Ebenfalls nicht aufs Board gehören `DESIGN / PROPOSAL`-Abschnitte über die mögliche Hintergrundwahrheit einer Figur, etwa die SC-Dossiers; sie sind Fachdetail und bleiben im Dossier.

### Lebenszyklus

| Zustand | Bedeutung |
|---|---|
| offen, `status:offen` | Idee liegt bereit |
| offen, `status:in-planung` | in den aktiven Strang übernommen; der Inhalt steht jetzt in `CURRENT_WORK.md` bzw. im Session-Dokument, das Ticket wird nicht parallel gepflegt |
| geschlossen als *completed* | verwendet; Abschlusskommentar nennt Session-Dokument oder Recap-Eintrag |
| geschlossen als *not planned* | abgelehnt oder durch das Spiel hinfällig; Abschlusskommentar mit einer Zeile Begründung |

Übernahme in die Planung: Inhalt verdichtet nach `CURRENT_WORK.md` schreiben, dort auf das Ticket verlinken, Ticket auf `status:in-planung` setzen und kommentieren. Fällt eine Idee aus der Planung wieder heraus, geht sie mit dem dann aktuellen Stand zurück auf `status:offen`.

Status ändert Claude nur auf Anweisung des DM oder als vom DM bestätigten Schritt in `/session-prep`, `/session-commit` und `/nachtragen`.

### Labels

Feste Vokabel, damit sich Tags nicht auffächern. Labels entstehen beim ersten Gebrauch.

- **Bezug** – Präfix nach Dossierordner, Slug ist der Dateiname ohne `.md` in Kleinbuchstaben:
  - `sc:<name>` für SC, ohne Nummer und Präfix, z. B. `sc:faith`, `sc:nym-lueltar`
  - `npc:<datei>`, z. B. `npc:essek-thelyss`; Lighttrapper ist `npc:folker-lighttrapper`
  - `ort:<datei>`, `fraktion:<datei>`, `religion:<datei>`, `artefakt:<datei>`, `geschichte:<datei>`
  - `thema:vestris` für das Projekt selbst
- **Art** – genau eins: `art:szene`, `art:encounter`, `art:twist`, `art:arc`, `art:nebenplot`, `art:epic`
- **Typ** – genau eins: `typ:idea`, `typ:proposal`
- **Status** – genau eins, solange offen: `status:offen`, `status:in-planung`

Ein neues Label außerhalb dieser Präfixe nur auf Ansage des DM; dann wird es hier ergänzt.

### Epics

Ein Epic bündelt zusammengehörige Tickets als Sub-Issues, z. B. „Vestiges für alle SC“. Es trägt `art:epic` und hält den Rahmen des Ideenstrangs, also vom DM genannte Leitplanken, die noch nicht gesetzt sind, sowie den Überblick über die Sub-Issues. In `CURRENT_WORK.md` steht dazu nichts, solange kein Ticket daraus in Planung ist. Was in einer Fachquelle gesetzt ist, verlinkt das Epic, statt es zu wiederholen. Das Epic wird geschlossen, wenn alle Sub-Issues geschlossen sind oder der Strang aufgegeben wird.

### Ticket-Inhalt

Vorlage: `.github/ISSUE_TEMPLATE/idee.md`. Titel kurz und konkret. Im Text:

- **Idee** – konkret, im Stil von `CAMPAIGN_MEMORY.md`, Formulierungen des DM übernehmen;
- **Voraussetzungen** – was im Spiel noch gelten muss, damit die Idee funktioniert (wer lebt, wo die Gruppe ist, was sie noch nicht weiß);
- **Bezüge** – Links auf die Dossiers;
- **Herkunft** – Datum und Anlass, mit „(DM, Datum)“ bei Aussagen des DM;
- **Offene Fragen** – als `OPEN QUESTION`.

Links in Tickets zeigen auf Dateien im Repository (`https://github.com/flownzu/frozen-sick/blob/main/<Pfad>`).

### Einbindung in die Abläufe

- **Session-Planung (Abschnitt 6, Phase C):** offene Tickets nach den Labels der Figuren, Orte und Fraktionen der nächsten Session filtern und passende vorschlagen. Übernommen wird nur, was der DM annimmt.
- **Session-Commit und Nachtragen (Abschnitt 9):** offene Tickets mit Bezug zur gespielten Session gegen den neuen Stand prüfen. Verwendete und hinfällig gewordene Tickets dem DM zum Schließen vorschlagen, verletzte Voraussetzungen benennen.
- **Live (Abschnitt 14):** Am Tisch entsteht kein Ticket. Ideen gehen in die Live-Notizen mit dem Vermerk `Idee fürs Board` und werden beim Session-Commit angelegt.
- **Widerspruchsprüfung:** offene Tickets, deren Voraussetzungen dem HEAD widersprechen, oder Ideen, die zugleich im Ticket und in einer Datei ausgeschrieben stehen.

Ein Ticket ist kein fachlicher Commit und braucht keinen Git-Commit. Ändern sich dabei Dateien (Verweis in `CURRENT_WORK.md`, Dossier), gelten die Git-Regeln wie sonst.

---

## 17. Spieler-Chronik

Die Spieler können unter `https://dnd.flownzu.com/chronik/` nachlesen, was ihre Charaktere erlebt und erfahren haben. Die Seite ist mit einem Gruppen-Passwort geschützt (Caddy-Basic-Auth auf dem Pi). Vom DM am 08.11.2026 beschlossen.

### Was die Chronik ist und was nicht

- Sie ist eine **abgeleitete Spieleransicht**. Wahr ist weiter, was in `02`, `00` und den Dossiers steht. Ein Widerspruch wird in der Fachquelle geklärt und dann in die Chronik übertragen, nie umgekehrt.
- Sie ist die einzige erlaubte Doppelung von Inhalten: bewusst, weil die Fachquellen DM-Wahrheit, Soft Canon und Spielerwissen mischen und nicht ungefiltert hinaus dürfen.
- Sie enthält nur, was die Charaktere am Tisch erlebt oder erfahren haben, dazu Allgemeinwissen, das in Exandria jeder kennt (etwa dass Rosohna die Hauptstadt der Dynastie ist). Kein DM TRUTH, kein Soft Canon, den die Gruppe nicht erfahren hat, keine Planung, keine offenen Fragen, keine Spielwerte von NPCs oder Gegnern, keine Meta-Vermerke („vom DM korrigiert“, „nicht gespielt“).
- Wissen einzelner SC steht nur drin, wenn es am Tisch offen ausgespielt wurde. Was ein SC heimlich weiß, bleibt draußen.

### Aufbau

- `spieler/mkdocs.yml` – Seitenkonfiguration; gebaut wird mit Zensical (Nachfolger von MkDocs Material), das diese Datei direkt liest
- `spieler/docs/index.md` – Startseite mit dem aktuellen Stand in wenigen Sätzen; der Platzhalter `<div id="bookmark"></div>` bleibt stehen
- `spieler/docs/javascripts/bookmark.js` – merkt sich im Browser des Lesers (localStorage) das zuletzt gelesene Recap-Kapitel samt Leseposition; die Startseite bietet dann „Weiterlesen“ an; Aussehen der Karte in `spieler/docs/stylesheets/bookmark.css`
- `spieler/docs/recap/` – eine Seite pro Recap-Kapitel aus `02`, nummeriert in Spielreihenfolge
- `spieler/docs/lexikon/{gruppe,orte,fraktionen,religion,personen,themen}/` – kurze Einträge „Was wir wissen“, eine Datei pro Eintrag, Dateiname wie das zugehörige Dossier; `gruppe/` enthält die SC, nur mit dem, was am Tisch offen gespielt wurde
- `spieler/docs/regeln/` – Regeländerungen D&D 2024 für die Spieler, ausführlich nach Themen; `sessions/HANDOUT-Regeln-2024.md` ist die Kurzfassung für den Tisch, beide bei Änderungen gemeinsam anpassen
- `spieler/autolink.py` – verlinkt jede Nennung eines Lexikon-Eintrags außerhalb von Überschriften (DM, 22.11.2026); neue Einträge dort in `ALIASES` ergänzen und in `mkdocs.yml` unter `nav` eintragen
- `spieler/build.sh` – Leck-Prüfung, Auto-Verlinkung, Build mit `--strict` nach `site/`
- `spieler/publish.sh` – baut und lädt die Seite per SSH auf den Pi (`/srv/chronik`); manueller Weg, falls die Action nicht läuft
- `spieler/requirements.txt` – festgelegte Zensical-Version
- `.github/workflows/chronik.yml` – GitHub Action: veröffentlicht bei jedem Push auf `main`, der `spieler/` ändert. Sie baut, tritt über Tailscale als kurzlebiger Knoten (`tag:ci`) dem Tailnet bei und lädt per Tailscale SSH hoch. Braucht die Secrets `TS_OAUTH_CLIENT_ID`, `TS_OAUTH_SECRET` und die Variable `PI_HOST`; fehlen sie, baut sie nur.

Der Generator liest nur `spieler/docs/`. Links aus der Chronik zeigen nur auf andere Chronik-Seiten, nie auf Dateien der Wissensbasis.

### Pflege

- Neue Inhalte entstehen beim Session-Commit (Abschnitt 9, Schritt 11) oder auf Ansage des DM.
- Claude schlägt den Text vor, der DM gibt ihn frei. Ohne Freigabe wird nichts veröffentlicht. Weil jeder Push auf `main` mit Änderungen an `spieler/` sofort veröffentlicht, ist der Git-Commit zugleich die Veröffentlichung: Änderungen an `spieler/docs/` werden erst nach der Freigabe committet und gepusht.
- Ein Lexikon-Eintrag entsteht, wenn die Gruppe der Figur, dem Ort oder der Fraktion am Tisch begegnet ist. Orte und Fraktionen, die die Charaktere aus Allgemeinwissen kennen würden, dürfen schon vorher einen Eintrag nur mit „Allgemein bekannt“ bekommen, auch wenn das ein absehbares Reiseziel verrät (DM, 21.11.2026). Er wächst mit dem, was die Gruppe erfährt; Irrtümer der Gruppe dürfen als „Die Gruppe vermutet …“ drinstehen, nicht als Tatsache.
- Vor jeder Veröffentlichung prüft Claude den Text nach dem Maßstab von `/spielerwissen` und durchsucht `spieler/docs/` nach Links in die Wissensbasis, nach epistemischen Typen (`DM TRUTH`, `OPEN QUESTION`, `PROPOSAL`) und nach Meta-Vermerken.
- Änderungen an `spieler/` werden committet wie jede andere Änderung; der Git-Commit macht sie nicht zu Kanon.
