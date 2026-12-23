# NPC-Generator

Würfelt NPCs, die zu Ort und Beruf passen: Name, Aussehen, Kleidung, Wesen, Kontakte, Anliegen, Geheimnis und Sprechweise. Werkzeug, kein Kanon: Jedes Ergebnis ist `IDEA`, bis der DM es übernimmt.

Der Generator läuft als MCP-Server `npc-generator` auf dem Pi (`/opt/npc-generator`, über SSH gestartet, kein Dauerdienst). Am einfachsten geht es mit `/npc-neu`.

## Woher die Daten kommen

- **Namen** aus [`namen/`](../../namen/). Was in Dossiers, Encountern, Sessions oder im Recap schon vorkommt, fällt automatisch heraus.
- **Sprechweisen** aus [`27-Sprechweisen.md`](../../27-Sprechweisen.md). In einem Aufruf hat jede Figur eine andere Grundart.
- **Alles andere** aus `tabellen.mjs`: Regionen mit Völkern und Gottheiten, Berufe, Aussehen, Kleidung, Geheimnisse. Neue Einträge einfach in die passende Liste schreiben.

## Werkzeuge

- `npc_wuerfeln`: alle Angaben freiwillig (`ort`, `beruf`, `volk`, `geschlecht`, `alter`, `stand`, `name`, `grundart`, `vermeide_grundarten`, `anzahl`, `gruppe`). Mit `gruppe` kennen sich die Figuren. Mit demselben `seed` kommt dieselbe Figur wieder; `neu: {"geheimnis": 1}` würfelt nur dieses Feld neu.
- `npc_optionen`: bekannte Orte, Völker, Berufe und Grundarten.

Ohne MCP: `node server.mjs --cli '{"ort":"Nicodranas","anzahl":3,"gruppe":true}'` (vorher einmal `node daten-bauen.mjs`).

## Aktualisieren

`bash werkzeuge/npc-generator/deploy.sh` liest Namen und Sprechweisen neu ein, prüft einige Tausend Figuren und kopiert den Stand auf den Pi. Nötig nach Änderungen an `namen/`, `27-Sprechweisen.md` oder diesem Ordner und nach einem Session-Commit mit neuen Namen.

Eintragen in Claude (einmal je Konfiguration, im Ordner des Repos):

`claude mcp add npc-generator -- ssh -T -o BatchMode=yes -o ServerAliveInterval=30 root@192.168.178.63 node /opt/npc-generator/server.mjs`

Aufbau angeregt durch [Eigengrau's Essential Establishment Generator](https://github.com/ryceg/Eigengrau-s-Essential-Establishment-Generator) (MIT); Code und Tabellen sind eigene.
