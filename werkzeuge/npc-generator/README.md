# NPC-Generator

Würfelt grobe Figuren: Volk, Alter, Beruf, Aussehen, Kleidung, Wesen, Kontakte, Anliegen, Geheimnis, Glaube und Sprechweise.

Der Generator kennt die Kampagne absichtlich nicht. Er vergibt keine Namen, nennt keine Orte und nimmt keinen Bezug auf den Krieg oder auf Fraktionen. Das ergänzen DM und Claude danach mit `/npc-neu`. Deshalb muss er nach einer Session nicht aktualisiert werden. Jede Figur ist `IDEA`, bis der DM sie übernimmt.

Er läuft als MCP-Server `npc-generator` auf dem Pi (`/opt/npc-generator`, über SSH gestartet, kein Dauerdienst).

## Werkzeuge

- `npc_wuerfeln`: alle Angaben freiwillig (`umgebung`, `beruf`, `volk`, `geschlecht`, `alter`, `stand`, `glaubensraum`, `grundart`, `vermeide_grundarten`, `anzahl`, `gruppe`). Mit `gruppe` haben die Figuren Beziehungen untereinander. Mit demselben `seed` kommt dieselbe Figur wieder; `neu: {"geheimnis": 1}` würfelt nur dieses Feld neu.
- `npc_optionen`: bekannte Umgebungen, Völker, Berufe und Grundarten.

**Glaube:** Die Gottheit passt zum Beruf. Weil Glaube auch vom Ort abhängt, gibt es `glaubensraum`: `empire` lässt nur die sechs dort erlaubten Gottheiten zu, `dynastie` den Luxon. Ohne Angabe kommt der Luxon nie vor.

Ohne MCP: `node server.mjs --cli '{"umgebung":"hafen","anzahl":3,"gruppe":true}'`

## Ändern

Neue Berufe, Geheimnisse oder Merkmale kommen in `tabellen.mjs`. `stimmen.mjs` ist eine einmalige Kopie der Tabellen aus [`27-Sprechweisen.md`](../../27-Sprechweisen.md). Danach prüft `bash werkzeuge/npc-generator/deploy.sh` einige Tausend Figuren und kopiert den Stand auf den Pi.

Eintragen in Claude (einmal je Konfiguration, im Ordner des Repos, in PowerShell):

`claude mcp add npc-generator -- ssh -T -o BatchMode=yes -o ServerAliveInterval=30 root@192.168.178.63 node /opt/npc-generator/server.mjs`

Aufbau angeregt durch [Eigengrau's Essential Establishment Generator](https://github.com/ryceg/Eigengrau-s-Essential-Establishment-Generator) (MIT); Code und Tabellen sind eigene.
