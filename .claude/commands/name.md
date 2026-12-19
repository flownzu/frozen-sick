---
description: Schnell einen Namen für einen improvisierten NPC aus den Namenslisten bauen
argument-hint: "<Kultur/Volk, Geschlecht, Alter, Beschreibung>"
model: haiku
context: fork
agent: namensgeber
allowed-tools: Bash(grep:*), Read
---

Gesucht: ein Name für diesen NPC: $ARGUMENTS

Unten steht das Verzeichnis der Namenslisten: Datei und wofür sie gilt.

**Liste wählen und lesen.** Wähle die Datei, die zur Beschreibung passt, und lies sie mit Read (Pfad relativ zum Repo, z. B. `namen/Elfen.md`). Bei gemischter Herkunft (z. B. Halb-Ork im Empire, Halbelf an der Küste) lies beide Listen. Lies keine weiteren Dateien.

**Bauen.** Nimm Namen aus der gelesenen Liste. Neue Namen nur, wenn die Liste nichts Passendes hat, dann streng nach ihren Klangregeln. Alter, Stand, Beruf und Wesen bestimmen, ob Familienname, Hausname, Klan, Titel oder Beiname dazugehören.

**Antwort.** Nur das:

1. **Name** – ein Halbsatz zur Wahl
2. **Name** – …
3. **Name** – …

Improvisiert – beim Session-Commit aus `<gelesene Datei>` streichen.

---

!`grep -m1 -H "Gilt für" namen/*.md`
