# DM-Ansicht

Die ganze Wissensbasis als Website, nur für den DM: <https://dnd.flownzu.com/dm/>, erreichbar nur aus dem Heimnetz und dem Tailnet. Regeln: `CAMPAIGN_WORKFLOW.md`, Abschnitt 18.

- `build.py` – kopiert die Markdown-Dateien nach `_build/docs/`, erzeugt Dashboard, Sessionübersicht, Ordnerübersichten und Ideen-Board (über `gh`), schreibt die Navigation in die Konfiguration
- `mkdocs.base.yml` – Zensical-Konfiguration ohne Navigation
- `assets/` – Aussehen (`dm.css`) und Hervorhebung der epistemischen Typen (`dm.js`); die Schriften kommen beim Build aus `spieler/docs/assets/fonts/`
- `build.sh` – baut nach `site/`
- `publish.sh` – baut und lädt per SSH nach `/srv/dm` auf dem Pi; normalerweise erledigt das `.github/workflows/dm.yml` bei jedem Push auf `main`

`_build/` und `site/` sind Build-Ergebnisse und nicht im Repository.
