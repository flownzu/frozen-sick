# Offene Werkzeug-Themen

Nur Tooling, keine Kampagneninhalte. Kampagnenfragen gehören in `CURRENT_WORK.md`.

## D&D Beyond anbinden

Der DM betreibt einen eigenen Proxy auf die Character Services, der die Authentifizierung über seinen Cobalt-Cookie abwickelt.

- **Host:** `dnd.flownzu.com`
- **Software:** [mrprimate/ddb-proxy](https://github.com/mrprimate/ddb-proxy)
- **Aufruf (aus dem Quellcode):** `POST /proxy/character`, JSON-Body `{"characterId": "<id>", "cobalt": "<cookie>"}`. Der Proxy hält den Cookie **nicht** selbst, er erwartet ihn pro Request.
- **Testcharakter:** `145089950`

Stand 08.10.2026:

> Die sechs SC-Bögen sind öffentlich und lassen sich ohne Cookie direkt über `character-service.dndbeyond.com` abrufen. Der Proxy wird nur gebraucht, falls Bögen privat werden. Die Punkte unten sind deshalb nicht mehr blockierend.

- [ ] **Netzwerk:** Die Cloud-Umgebung blockt `dnd.flownzu.com` (Policy-Denial, HTTP 403 am Gateway). Host in den Environment-Einstellungen unter Network access → Allowed domains freigeben.
- [ ] **Cookie:** Entweder serverseitig im Proxy hinterlegen (Env-Variable als Fallback, wenn der Body kein `cobalt` enthält) – dann muss Claude ihn nie sehen. Oder als Environment-Secret bereitstellen.
- [ ] **Absicherung:** Injiziert der Proxy den Cookie serverseitig, ist er ohne weiteren Schutz ein offenes Relay auf den DDB-Account. Dann einen Shared-Secret-Header verlangen.
- [ ] Antwortformat: durchgereichtes DDB-JSON oder eigenes Schema?
- [ ] Welche Felder gebraucht werden — AC, HP, Saves, Skills, Zauberplätze, Ressourcen reichen für `/live` und `/encounter`

Hinweis: Der Cobalt-Cookie ist ein Account-Credential. Er gehört nicht ins Repository — weder in eine Datei noch in eine Commit-Message. Wenn der Proxy ihn serverseitig hält, braucht Claude ihn gar nicht.

## Erledigt

- Charakter-IDs der sechs SC → `README.md`, Abschnitt „Charakterbögen“; Abruf live, kein Cache im Repo

- Spieldaten hinterlegt: D&D 5e 2014, Gruppenlevel 6 → `README.md` und `00-Kampagnenstatus.md`

- Regelstand auf D&D 5e 2024 umgestellt (08.11.2026) → `README.md`, `/encounter`
