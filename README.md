# Frozen Sick – Kampagnen-README

> Ehemals `04 – Frozen Sick – README`. Stabile Kurzprämisse und Dokumentnavigation – keine aktuelle Plot- oder Planungswahrheit.

## Was ist diese Kampagne?

Diese Kampagne setzt das Abenteuer Frozen Sick in Exandria fort. Aus der lokalen Seuche Frigid Woe ist eine langfristige politische und metaphysische Kampagne entstanden, in deren Zentrum Projekt VESTRIS, die Cerberus Assembly, die Kryn Dynasty und die persönlichen Verbindungen der Spielercharaktere stehen.

## Kernprämisse

Die Cerberus Assembly hat Rhigorrha crystallis nicht nur als Krankheit, sondern als metaphysisch reagiblen Sporenkomplex erkannt. Projekt VESTRIS versucht daraus eine selektiv aktivierbare Waffe zu entwickeln. Die Endstufe Divine Echo zielt darauf, nicht bloß Körper zu treffen, sondern die Verbindung zwischen Sterblichen und göttlicher Macht zu stören.

## Der Hauptkonflikt

Der Konflikt ist kein einfaches „Empire gegen Dynasty“. Beide Seiten besitzen Interessen, Geheimnisse und Akteure, die Wahrheit kontrollieren oder instrumentalisieren wollen. Die Spielercharaktere bewegen sich zwischen politischer Intrige, metaphysischer Mystery und persönlichen Konsequenzen.

## Zentrale Themen

- Erinnerung vs. Vergessen
- Glaube vs. Kontrolle
- Instrumentalisierung vs. Autonomie
- Wahrheit vs. politische Macht
- Freiheit vs. Sicherheit

## Spielsystem

**D&D 5e, Regelstand 2024** (Player’s Handbook 2024, Dungeon Master’s Guide 2024, Monster Manual 2025). Gilt ab der Session „Die Audienz und die Phasenkapsel“ (Umstieg beschlossen am 08.11.2026). Bei Regelfragen, Zaubern, Conditions, Stat Blocks und Encounter-Budgets gilt die 2024er Fassung. Neue Stat Blocks und Eigenbauten folgen dem 2024er Format.

SC-Bögen stellen die Spieler selbst um. Ein Bogen, der ganz oder teilweise im 2014er Stand bleibt (Species, Background, Subklasse, einzelne Features), ist am Tisch zulässig: Dann gelten die Features so, wie sie auf dem Bogen stehen, die allgemeinen Regeln aber nach 2024.

Das aktuelle Gruppenlevel gehört als Runtime-Stand nach `00-Kampagnenstatus.md`, nicht hierher.

Die DCs in der bestehenden Session-Prep sind eine gewachsene Hausbasis. Sie sind nicht am Regelwerk nachgerechnet und dürfen abweichen; maßgeblich ist, was am Tisch funktioniert.

## Spielwerte der SC (Foundry)

Die Spielwerte der SC (Stats, Klasse, Zauber, Features, Inventar, Ressourcen) werden live aus Foundry abgerufen, über `foundry-mcp`: `list-characters` für die Actors, `get-character` für Werte, Zauber und Gegenstände, `get-character-entity` für Details zu einem einzelnen Zauber, Feature oder Gegenstand. Sie werden nicht ins Repository kopiert. Seit 19.12.2026 ist Foundry dafür die Quelle (DM); D&D Beyond wird nicht mehr gebraucht.

Der Foundry-Actor ist maßgeblich für Spielwerte. Für Herkunft, Plot und Beziehungen bleibt das SC-Dossier maßgeblich. Weicht der Actor vom Dossier ab, wird das gemeldet, nicht stillschweigend angeglichen.

### Rückfall: D&D Beyond

Nur falls Foundry nicht erreichbar ist. Die Bögen sind öffentlich; die Foundry-Actors wurden ursprünglich von dort importiert und können vom Bogen abweichen.

| SC | Spieler (DDB) | Bogen |
|---|---|---|
| Nym Lueltar | Crash1337 | [118694866](https://www.dndbeyond.com/characters/118694866) |
| Alia | Salwinja | [119073484](https://www.dndbeyond.com/characters/119073484) |
| Faith | Opuculus | [118695739](https://www.dndbeyond.com/characters/118695739) |
| Liora | Sarah31435 | [157851571](https://www.dndbeyond.com/characters/157851571) |
| Teclis Aenerion | Counvirter | [145089950](https://www.dndbeyond.com/characters/145089950) |
| Ryxxar | Christophulus | [118985531](https://www.dndbeyond.com/characters/118985531) |
| ~~Kharne~~ (kein SC mehr seit 22.11.2026) | Christophulus | [144978380](https://www.dndbeyond.com/characters/144978380) |

Abruf als JSON ohne Login: `https://character-service.dndbeyond.com/character/v5/character/<ID>`. Werte wie AC, Saves und Zauber stehen dort nicht fertig berechnet, sondern als Basiswerte plus `modifiers`; Endwerte müssen daraus abgeleitet werden.

## Foundry VTT

Online wird in Foundry VTT gespielt: Welt `frozen-sick` unter `https://dnd.flownzu.com` (Foundry 14, dnd5e 6). Claude hat über den MCP-Server `foundry-mcp` lesenden und schreibenden Zugriff: Actors, NPCs, Journals, Szenen, Tokens, Kompendien, Playlists und Würfelanfragen.

Der Zugriff besteht, solange die Welt läuft. Ein dauerhaft laufender Client auf dem Server, angemeldet mit einem Assistant-GM-Konto, hält die Verbindung; der DM muss dafür nicht eingeloggt sein. Der Zugriff ist in Claude Code nur für dieses Projekt eingerichtet.

Für Aufgaben im Browser (Setup-Seite, Module installieren, als GM einloggen) stehen die Passwörter in den Umgebungsvariablen `FOUNDRY_ADMIN_PASSWORD` und `FOUNDRY_GM_PASSWORD`. Passwörter werden nie im Chat oder im Repo abgelegt.

- Foundry ist ein Spielwerkzeug, keine Quelle. Was in Foundry steht, ist kein Kanon; für Figuren und Plot bleiben die Dossiers maßgeblich. Ausnahme sind die Spielwerte der SC, für die der Foundry-Actor maßgeblich ist (Abschnitt „Spielwerte der SC“).
- In Foundry wird nur auf Anweisung des DM geschrieben. Lesen ist jederzeit erlaubt.
- Werte, die nur für Foundry angelegt werden (z. B. ein Statblock für einen improvisierten NPC), werden in der Foundry-Biografie als Vorschlag gekennzeichnet und nicht ins Dossier übernommen, solange der DM sie nicht festlegt.

## Kanon-Baseline

Frozen Sick spielt in Exandria. Bestehender Exandria- und Critical-Role-Kanon ist die bevorzugte Ausgangsbasis für NPCs, Orte, Fraktionen und Weltwissen, solange unser eigener Kampagnenkanon ihn nicht bewusst überschreibt. Divergenzpunkt ist der Kriegsausbruch zwischen Empire und Dynasty (kanonisch 3. Fessuran 835 PD). Davor gilt veröffentlichter Kanon als Soft Canon, danach eine eigene Continuity; die Mighty Nein existieren in dieser Timeline nicht. Orte, Fraktionen, Religion, Geschichte und Artefakte sind als Soft Canon in der Wissensbasis hinterlegt. Externe Recherche folgt den Regeln in `CAMPAIGN_WORKFLOW.md`.

## Wissensbasis – wohin gehört was?

| Inhalt | Datei |
|---|---|
| Aktueller Kampagnenzustand / HEAD | [`00-Kampagnenstatus.md`](00-Kampagnenstatus.md) |
| Laufende Planung | [`CURRENT_WORK.md`](CURRENT_WORK.md) |
| Lose Ideen | Ideen-Board: [GitHub Issues](https://github.com/flownzu/frozen-sick/issues), Project „Frozen Sick Planung“ (Workflow Abschnitt 16) |
| Langfristige Roadmap, Fronten und Endgame | [`01-Kampagnen-Masterplan.md`](01-Kampagnen-Masterplan.md) |
| Tatsächlich gespielte Historie | [`02-Recap.md`](02-Recap.md) |
| Projektlogik und DM-Wahrheit zu VESTRIS | [`10-Projekt-VESTRIS-Dossier.md`](10-Projekt-VESTRIS-Dossier.md) |
| Spielercharaktere | `12`–`18` SC-Dossiers |
| Folker Lighttrapper | [`19-Folker-Lighttrapper-Backstory.md`](19-Folker-Lighttrapper-Backstory.md) |
| Kampagnenrelevante NPCs | [`npcs/`](npcs/), Übersicht [`20-NPCs.md`](20-NPCs.md) |
| Fraktionen und Institutionen | [`fraktionen/`](fraktionen/), Übersicht [`21-Fraktionen.md`](21-Fraktionen.md) |
| Orte | [`orte/`](orte/), Übersicht [`22-Orte.md`](22-Orte.md) |
| Götter und Glaube | [`religion/`](religion/), Übersicht [`23-Religion.md`](23-Religion.md) |
| Weltgeschichte vor dem Divergenzpunkt | [`geschichte/`](geschichte/), Übersicht [`24-Geschichte.md`](24-Geschichte.md) |
| Artefakte | [`artefakte/`](artefakte/), Übersicht [`25-Artefakte.md`](25-Artefakte.md) |
| Namenslisten für improvisierte NPCs | [`namen/`](namen/), Übersicht [`26-Namen.md`](26-Namen.md) |
| Baukasten für NPC-Stimmen | [`27-Sprechweisen.md`](27-Sprechweisen.md) |
| Begegnungen ohne Termin, nach Region | [`encounter/`](encounter/README.md) |
| NPC-Generator (MCP-Server auf dem Pi) | [`werkzeuge/npc-generator/`](werkzeuge/npc-generator/README.md) |
| Skripte für animiertes Wasser auf Foundry-Karten | [`werkzeuge/wasser-animation/`](werkzeuge/wasser-animation/README.md) |
| Dungeondraft-Karten (bearbeitbar) | lokal unter `Dokumente/battlemap-mcp/`, Kopie auf dem Pi unter `/root/foundrydata/Data/worlds/frozen-sick/assets/maps/quellen-dungeondraft/`; nach Änderungen neu kopieren |
| Spielbare Session-Prep | [`sessions/`](sessions/) |
| Arbeitsregeln | [`CAMPAIGN_WORKFLOW.md`](CAMPAIGN_WORKFLOW.md) |
| Dauerhafte kreative DM-Präferenzen | [`CAMPAIGN_MEMORY.md`](CAMPAIGN_MEMORY.md) |

Dieses README ist bewusst stabil und knapp. Es ist kein Ort für aktuellen Plotstand, offene Planung oder detaillierte Figurenwahrheit.

## Obsidian

Das Repository lässt sich direkt als Obsidian-Vault öffnen. Der Vault ist der Git-Clone selbst, keine Kopie davon.

1. `git clone https://github.com/flownzu/frozen-sick.git`
2. In Obsidian „Ordner als Vault öffnen“ und den geklonten Ordner wählen.
3. Unter Einstellungen → Dateien & Links: **Wikilinks verwenden aus**, **Neues Link-Format: Relativer Pfad zur Datei**, **Interne Links automatisch aktualisieren an**.
4. Synchronisation über das Community-Plugin **Obsidian Git** (Auto-Pull beim Öffnen, Commit und Push im Intervall) oder von Hand: vor dem Bearbeiten `git pull`, danach committen und pushen.

Der Ordner `.obsidian/` mit Einstellungen und Workspace ist per `.gitignore` ausgeschlossen. Die Linkregeln der Wissensbasis stehen in `CAMPAIGN_WORKFLOW.md`, Abschnitt 13 „Verlinkung“.
