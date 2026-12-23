# Frozen Sick – Encounter-Sammlung

## Zweck

Vorrat an Begegnungen ohne festen Termin, nach Region und Typ geordnet. Der DM setzt sie je nach Aufenthaltsort der Gruppe ein. Vom DM am 19.12.2026 beschlossen; am selben Tag von einer Datei (`27-Encounter.md`) in eine Datei je Region aufgeteilt.

- **Alles hier ist `IDEA`.** Eine Begegnung wird erst Teil der Kampagne, wenn sie gespielt ist; dann gilt sie über `02-Recap.md`, nicht über diese Sammlung.
- **Keine festen Spielwerte.** Jede physische Begegnung nennt passende Kreaturentypen und Stellschrauben, aber keine Anzahl und keine CR. Gebaut wird erst beim Einsetzen, mit `/encounter` gegen das aktuelle XP-Budget der Gruppe.
- **Lösungswege über Zauber und Features** sind Beispiele. Beim Einsetzen gegen die vorbereiteten Zauber der aktiven SC prüfen (`CAMPAIGN_MEMORY.md`, Hürden gegen die Fähigkeiten der Gruppe); was ein SC damit lösen kann, ist ein legitimer Weg. Wo bereits gegen die Gruppe geprüft wurde, steht das Feld **Gruppe (Stand <Datum>)**; nach Stufenaufstiegen neu prüfen. Ein **°** hinter einem Zauber heißt: am Stichtag nicht vorbereitet. Faith, Teclis und Ryxxar können ihn nach einer langen Rast vorbereiten; kommt die Begegnung ohne Vorwarnung, steht er nicht zur Verfügung. Teclis wirkt Ritualzauber aus seinem Buch auch unvorbereitet, dann mit 10 Minuten Wirkzeit.
- **Jede Begegnung erzählt etwas** (`CAMPAIGN_MEMORY.md`, Encounter-Design). Das Feld *Anknüpfung* sagt, woran sie hängen kann. Vor dem Einsetzen prüfen, ob eine Spur der Gruppe sie besser begründet.
- **Clock:** In [Nicodranas](../orte/Nicodranas.md) gilt die Clock „Lose Enden“ aus `CURRENT_WORK.md`. Begegnungen, bei denen die Gruppe dort auffallen kann, sind mit *Clock* markiert.
- **Gespielt:** nicht löschen, sondern mit `Gespielt: <Session>` markieren, damit sie nicht zweimal vorgeschlagen wird.
- Fakten über Orte, Fraktionen und Kreaturen stehen in den Dossiers. Die Sammlung verlinkt sie und kopiert sie nicht.
- **Namen** in Schnipseln stammen, wo möglich, aus den Listen unter [`namen/`](../namen/) und sind Vorschläge. Wird einer am Tisch vergeben, gilt die Regel aus [`26-Namen.md`](../26-Namen.md).

**Gliederung:** eine Datei je Region (Tabelle unten) → Typ (*Sozial*, *Physisch*, selten *Vorzeichen*) → Begegnung. Eine neue Region bekommt eine eigene Datei und eine Zeile in der Tabelle; die Zahl der Begegnungen dort mitführen.

**Felder je Begegnung:** **Bild** · **Ablauf** (Auslöser, was passiert, Proben) · **Schnipsel** (bei sozialen Begegnungen: Sätze für den Tisch) · **Skalierung** (bei physischen) · **Gruppe** · **Anknüpfung** · **Herkunft**.

- **Bild** ist Vorlesetext (DM, 20.12.2026): im Präsens, an die Gruppe gerichtet („ihr“), mit Aufbau und Übergang. Er beginnt dort, wo die Gruppe ankommt oder etwas bemerkt, gibt Ort, Licht, Geräusche und Gerüche, entwickelt die Lage und endet genau dort, wo die Gruppe handeln muss: jemand spricht sie an, etwas geschieht, eine Entscheidung steht an. Kein Satz mitten aus der Begegnung, keine DM-Information, keine Namen, die die Gruppe nicht kennen kann, keine Links (`CAMPAIGN_WORKFLOW.md` Abschnitt 13). Vorzeichen dürfen kürzer sein. Stil von **Bild** und **Schnipsel**: `CAMPAIGN_MEMORY.md`, „Vorlesetexte und NPC-Zitate“.
- **Schnipsel** beginnt mit einer Zeile *Stimmen:*, die jeder Figur eine Sprechweise aus [`27-Sprechweisen.md`](../27-Sprechweisen.md) gibt. Damit lässt sich die Figur am Tisch weiterspielen.
- **Anknüpfung** hat feste Unterpunkte (DM, 20.12.2026), jeweils nur, wenn es etwas dazu gibt:
  - **Hängt an:** der konkrete Faden der Kampagne, verlinkt, mit einem Satz, warum. Gibt es keinen, steht dort „Kein Faden, Stimmungsbegegnung“ und wofür sie trotzdem taugt.
  - **Führt zu:** was die Begegnung öffnen kann (NPC, Ort, Folgebegegnung), verlinkt; andere Begegnungen mit Titel in „…“, aus anderen Regionen mit Datei.
  - **Clock:** wann in Nicodranas ein Segment von „Lose Enden“ fällt.
  - **Nicht gesetzt:** welche Namen, Fakten oder Deutungen nur Vorschläge sind und was der DM vor dem Einsetzen festlegen muss.

## Regionen

Eine Datei je Region. Die allgemeinen Stadtbegegnungen passen in jede größere Stadt; wie sie sich nach Machtbereich (Empire, Dynasty, Concord) ändern, steht am Anfang ihrer Datei. Was nur in einem Machtbereich spielt, steht in der Datei der Region.

| Region | Begegnungen | Typen |
|---|---|---|
| [Städte (allgemein)](Staedte-allgemein.md) | 15 | Sozial, Physisch |
| [Dwendalian Empire](Empire.md) | 18 | Sozial, Physisch, Vorzeichen |
| [Provinzen des Empire](Empire-Provinz.md) | 16 | Sozial, Physisch, Vorzeichen |
| [Nicodranas](Nicodranas.md) | 25 | Sozial, Physisch, Vorzeichen |
| [Menagerie Coast und Concord-Städte](Menagerie-Coast.md) | 15 | Sozial, Physisch |
| [Auf See](Auf-See.md) | 9 | Sozial, Physisch |
| [Inseln der Menagerie Coast](Inseln.md) | 16 | Sozial, Physisch, Vorzeichen |
| [Eiselcross](Eiselcross.md) | 15 | Sozial, Physisch, Vorzeichen |
| [Greying Wildlands](Greying-Wildlands.md) | 18 | Sozial, Physisch, Vorzeichen |
| [Uthodurn](Uthodurn.md) | 15 | Sozial, Physisch, Vorzeichen |
| [Kryn Dynasty](Kryn-Dynasty.md) | 15 | Sozial, Physisch, Vorzeichen |
| [Xhorhas](Xhorhas.md) | 20 | Sozial, Physisch, Vorzeichen |
| [Blightshore](Blightshore.md) | 12 | Sozial, Physisch, Vorzeichen |
