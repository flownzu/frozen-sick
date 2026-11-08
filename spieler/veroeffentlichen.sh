#!/usr/bin/env bash
# Baut die Spieler-Chronik und lädt sie auf den Pi (CAMPAIGN_WORKFLOW.md Abschnitt 17).
set -euo pipefail
cd "$(dirname "$0")"

# Leck-Prüfung: keine epistemischen Typen, keine Meta-Vermerke.
# Links aus docs/ hinaus (in die Wissensbasis) lässt der Build mit --strict scheitern.
if grep -rnE 'DM TRUTH|DM-Wahrheit|OPEN QUESTION|PROPOSAL|SOFT CANON|NICHT GESPIELT|NOT CANON|Session-Prep' docs; then
  echo "Abbruch: Treffer oben prüfen." >&2
  exit 1
fi

python verlinken.py
# Zensical liest mkdocs.yml direkt (pip install zensical).
rm -rf site
zensical build --strict

tar -C site -cf - . | ssh root@192.168.178.63 '
  set -e
  rm -rf /srv/chronik.new && mkdir -p /srv/chronik.new
  tar -C /srv/chronik.new -xf -
  rm -rf /srv/chronik.old
  if [ -d /srv/chronik ]; then mv /srv/chronik /srv/chronik.old; fi
  mv /srv/chronik.new /srv/chronik
'
rm -rf site
echo "Veröffentlicht: https://dnd.flownzu.com/chronik/"
