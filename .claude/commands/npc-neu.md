---
description: Einen neuen NPC würfeln und in die Kampagne einpassen, mit Aussehen, Geheimnis, Stimme und Zitaten
argument-hint: [Ort, Beruf, Volk … oder „drei Hafenarbeiter, die sich kennen“]
---

Erfinde einen neuen NPC. Der NPC-Generator (MCP `npc-generator`, Werkzeug `npc_wuerfeln`) liefert die grobe Figur, du passt sie in die Kampagne ein. Vorgaben: $ARGUMENTS

1. **Rahmen klären.** Ohne Ort gilt der aktuelle Ort der Gruppe aus `00-Kampagnenstatus.md`. Leite daraus ab: `umgebung`, `glaubensraum` (`empire` im Dwendalian Empire, `dynastie` in der Kryn Dynasty, sonst `frei`) und ein `volk`, das dort lebt, falls ich keins nenne. Grundarten von NPCs, die in der Szene schon vorkommen, gehören unter `vermeide_grundarten`.
2. **Würfeln.** Alles Übrige überlässt du dem Generator. Was nicht zusammenpasst, würfelst du mit demselben `seed` über `neu` nach.
3. **Einpassen.**
   - **Name** aus der passenden Liste unter `namen/`; vorher im Repo suchen, ob er schon vergeben ist.
   - **Ort und Zeit:** Lebensumstände, Glaube und Anliegen auf den Ort und den Zeitstand beziehen. Krieg und Fraktionen nur, wenn es zur Figur passt.
   - **Kontakte:** Namen geben, wo sie gebraucht werden. Wo ein bestehender NPC passt, schlag ihn vor, statt jemanden zu erfinden.
   - **Geheimnis:** darf an die Kampagne anknüpfen, aber keine offene Frage beantworten und nichts Neues über bestehende Figuren festlegen.
4. **Zeigen.** Name, Volk, Alter und Beruf; das Aussehen in zwei bis drei Sätzen zum Vorlesen (Stil: `CAMPAIGN_MEMORY.md`); dann Anliegen, Wesen, Stimme, Kontakte und das Geheimnis als DM-Information. Dazu in einer Zeile, was du ergänzt oder geändert hast, und der `seed`.
5. **Zitate.** Drei bis vier Sätze in der Stimme der Figur (`27-Sprechweisen.md`), je mit Situation: Begrüßung, auf das Anliegen angesprochen, unter Druck. Kein Zitat verrät das Geheimnis.

**Grenzen.** Alles ist `IDEA`. Keine Datei ändern, bis ich sage, wohin die Figur soll. Im Live-Modus fasst du dich kurz: Name, ein Satz Aussehen, Anliegen, Stimme, zwei Zitate; benutzte Figuren kommen als improvisiert in die Live-Notizen. Ist der Generator nicht erreichbar, sag es und bau die Figur mit der Stimme aus `27-Sprechweisen.md`.
