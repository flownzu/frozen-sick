---
description: Gespielte Session mündlich erzählen und in Recap, HEAD und Dossiers nachtragen
argument-hint: "[optional: welche Session, oder 'alle offenen']"
---

Ich erzähle dir, was am Tisch passiert ist. Du trägst es nach `CAMPAIGN_WORKFLOW.md` Abschnitt 9 nach.

Betrifft: $ARGUMENTS

Dieser Weg ist für Sessions, bei denen du nicht dabei warst — es gibt also keine Live-Notizen, nur meine Erinnerung. Das ändert nichts an den Regeln aus Abschnitt 9, nur an der Quelle.

## Schritt 1 – Orientierung, bevor du fragst

Lies `00-Kampagnenstatus.md`, `CURRENT_WORK.md` und die Lifecycle-Blöcke in `sessions/`. Stelle fest:

- Was ist der letzte committete Stand?
- Welche Session-Dokumente stehen auf `PREP` oder `PLAYED`?
- Liegen mehrere Sessions zurück? Dann eine nach der anderen, chronologisch, nicht alles vermischt.

Sag mir in zwei Zeilen, wo du den letzten gesicherten Stand siehst und welche Lücke du vermutest. Falls du dich verschätzt, korrigiere ich.

## Schritt 2 – Gezielt abfragen, nicht offen fragen

Frag **nicht** „erzähl mal, was passiert ist". Führe mich durch die Struktur, die der Recap braucht, und frag in kleinen Portionen:

1. **Einstieg und Ablauf.** Wo ging es los, welche Szenen wurden gespielt, in welcher Reihenfolge?
2. **Was aus der Prep passierte — und was nicht.** Nenn mir die vorbereiteten Szenen aus dem Session-Dokument einzeln und frag ab, was davon stattfand.
3. **Entscheidungen der Gruppe.** Was haben die Charaktere konkret getan, nicht was sie erwogen haben.
4. **Was die Spieler jetzt wissen.** Welche Information ist am Tisch tatsächlich gefallen?
5. **Was ich als DM festgelegt habe.** Neue DM-Wahrheiten, ausdrücklich getrennt vom Spielerwissen.
6. **Improvisiertes.** Namen, Orte, NPCs, Details, die spontan entstanden sind.
7. **Fronten und Clocks.** Was hat sich bewegt, was wurde ausgelöst?
8. **Persönliche Fäden.** Wen hat es getroffen, und wie?
9. **Wo die Session endete.** Der Fortsetzungspunkt.

Bei Lücken nachfragen, nicht füllen. Wenn ich sage „weiß ich nicht mehr", wird das `OPEN QUESTION`, nicht deine Rekonstruktion.

## Schritt 3 – Zusammenfassen und bestätigen lassen

Zeig mir die extrahierte Liste, getrennt nach CANON, Spielerwissen, DM TRUTH, improvisiert und offen. Lass sie bestätigen, bevor du eine Datei anfasst. Bei langen Sessions abschnittsweise.

## Schritt 4 – Schreiben

Dann exakt wie Abschnitt 9: `02-Recap.md` ergänzen, `00-Kampagnenstatus.md` auf den neuen HEAD, betroffene Dossiers aktualisieren, `01-Kampagnen-Masterplan.md` nur bei Strukturänderung, Spotlight-Verlauf fortschreiben, Lifecycle des Session-Dokuments auf `COMMITTED`, `CURRENT_WORK.md` auf den nächsten Strang. Danach die offenen Tickets des Ideen-Boards mit Bezug zur Session prüfen und mir verwendete oder hinfällige zum Schließen vorschlagen (Abschnitt 16).

Frag dabei ausdrücklich, wer diesmal ein Spotlight hatte — aus einem mündlichen Bericht geht das selten von selbst hervor.

Gibt es für die erzählte Session **kein** Dokument unter `sessions/`, wird keines nachträglich gebaut. Der Recap-Eintrag trägt dann den Verlauf allein; vermerke im Commit, dass ohne Prep gespielt wurde.

## Harte Grenzen

- Keine Übergänge, Motive oder Dialoge erfinden, um den Recap rund zu machen. Lücken bleiben Lücken.
- Was ich als Vermutung erzähle, wird nicht zu DM TRUTH. Frag im Zweifel: „gesetzt oder offen?"
- Ungespielte Prep wird nicht zu Kanon. Halte ausdrücklich fest, was nicht passiert ist.
- Improvisiertes als improvisiert kennzeichnen, damit später erkennbar bleibt, was bewusst entschieden wurde.
- Wenn meine Erzählung dem bestehenden HEAD widerspricht, zeig mir den Widerspruch, statt ihn aufzulösen. Gespielter Kanon schlägt frühere Planung — aber nur, wenn ich das bestätige.

Zum Schluss ein Git-Commit pro nachgetragener Session, Message mit dem Session-Titel. Danach in wenigen Zeilen: was sich geändert hat, welche Fäden offen sind, und ob `CURRENT_WORK.md` einen neuen Arbeitsstrang braucht.

Danach die Spieler-Chronik (Abschnitt 17): neuen Recap-Abschnitt und Lexikon-Änderungen in Spielerfassung vorschlagen, nach meiner Freigabe schreiben, prüfen, committen und pushen; die GitHub Action veröffentlicht die Chronik.
