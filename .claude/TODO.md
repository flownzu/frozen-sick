# Offene Werkzeug-Themen

Nur Tooling, keine Kampagneninhalte. Kampagnenfragen gehören in `CURRENT_WORK.md`.

## D&D Beyond anbinden

Der DM betreibt einen eigenen Proxy auf die Character Services, der die Authentifizierung über seinen Cobalt-Cookie abwickelt.

- **Host:** `dnd.flownzu.com`
- **Pfad:** vermutlich `/proxy` — vom DM noch zu bestätigen
- **Dahinter:** D&D Beyond Character Service, üblicherweise `character-service.dndbeyond.com/character/v5/character/{id}`

Zu klären:

- [ ] Exakter Pfad und Aufrufform des Proxys
- [ ] Charakter-IDs der sechs SC
- [ ] Antwortformat: durchgereichtes DDB-JSON oder eigenes Schema?
- [ ] Welche Felder gebraucht werden — AC, HP, Saves, Skills, Zauberplätze, Ressourcen reichen für `/live` und `/encounter`
- [ ] Ablage: Cache unter `chars/` im Repo, oder bei jedem Bedarf live abrufen?

Hinweis: Der Cobalt-Cookie ist ein Account-Credential. Er gehört nicht ins Repository — weder in eine Datei noch in eine Commit-Message. Wenn der Proxy ihn serverseitig hält, braucht Claude ihn gar nicht.

## Erledigt

- Spieldaten hinterlegt: D&D 5e 2014, Gruppenlevel 6 → `README.md` und `00-Kampagnenstatus.md`
