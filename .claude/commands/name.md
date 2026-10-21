---
description: Schnell einen Namen für einen improvisierten NPC aus den Namenslisten bauen
argument-hint: "<Kultur/Volk, Geschlecht, Alter, Beschreibung>"
model: haiku
context: fork
agent: namensgeber
allowed-tools: Bash(head:*)
---

Gesucht: ein Name für diesen NPC: $ARGUMENTS

Alle Namenslisten stehen unten, jede mit ihrem Dateinamen.

**Liste wählen.** Nimm die Liste, die zur Beschreibung passt. Passt keine eindeutig, nimm die naheliegendste. Bei gemischter Herkunft (z. B. Halb-Ork im Empire) gelten die Klangregeln beider Listen.

**Bauen.** Nimm Namen aus der Liste oder bilde neue nach ihren Klangregeln. Alter, Stand, Beruf und Wesen bestimmen, ob Familienname, Hausname, Titel oder Spitzname dazugehören.

**Antwort.** Nur das:

1. **Name** – ein Halbsatz zur Wahl
2. **Name** – …
3. **Name** – …

Improvisiert – beim Session-Commit aus `<Dateiname wie unten>` streichen.

---

!`head -n 200 namen/*.md`
