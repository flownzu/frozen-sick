---
description: Schnell einen Namen für einen improvisierten NPC aus den Namenslisten bauen
argument-hint: "<Kultur/Volk, Geschlecht, Alter, Beschreibung>"
model: haiku
context: fork
allowed-tools: Read, Glob, Grep
---

Gesucht: ein Name für diesen NPC: $ARGUMENTS

**Quelle.** Lies `26-Namen.md` und daraus die eine Liste unter `namen/`, die zur Beschreibung passt. Passt keine Kultur eindeutig, nimm die naheliegendste und sag in einem Halbsatz, warum. Bei gemischter Herkunft (z. B. Halb-Ork im Empire) gelten die Klangregeln beider Listen, wie sie dort stehen.

**Bauen.** Nimm Namen aus der Liste oder bilde neue nach den Regeln im Abschnitt „Klang“ derselben Liste. Beschreibung nutzen: Alter, Stand, Beruf und Wesen bestimmen, ob ein Familienname, ein Hausname, ein Titel oder ein Bei- oder Spitzname dazugehört. Ein alter Gelehrter der Kryn bekommt eher Haus und Anrede, ein Goblin-Laufbursche einen Spitznamen.

**Nicht verwenden.** Namen mit einem Dossier unter `npcs/` und Figuren der Mighty Nein.

**Antwort.** Nur das hier, ohne Einleitung:

1. **Name** – ein Halbsatz zur Wahl (welche Liste, welcher Bestandteil)
2. **Name** – …
3. **Name** – …

Danach eine Zeile: `Improvisiert – beim Session-Commit aus namen/<Datei> streichen.`

Schreib in keine Datei.
