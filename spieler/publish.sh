#!/usr/bin/env bash
# Builds the player chronicle and uploads it to the Pi (CAMPAIGN_WORKFLOW.md section 17).
set -euo pipefail
cd "$(dirname "$0")"

# Leak check: no epistemic types, no meta notes.
# Links out of docs/ (into the knowledge base) make the --strict build fail.
if grep -rnE 'DM TRUTH|DM-Wahrheit|OPEN QUESTION|PROPOSAL|SOFT CANON|NICHT GESPIELT|NOT CANON|Session-Prep' docs; then
  echo "Aborted: check the matches above." >&2
  exit 1
fi

python autolink.py
# Zensical reads mkdocs.yml directly (pip install zensical).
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
echo "Published: https://dnd.flownzu.com/chronik/"
