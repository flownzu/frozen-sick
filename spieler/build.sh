#!/usr/bin/env bash
# Checks and builds the player chronicle into site/ (CAMPAIGN_WORKFLOW.md section 17).
# Used by publish.sh and by the GitHub Action .github/workflows/chronik.yml.
set -euo pipefail
cd "$(dirname "$0")"

# Leak check: no epistemic types, no meta notes.
# Links out of docs/ (into the knowledge base) make the --strict build fail.
if grep -rnE 'DM TRUTH|DM-Wahrheit|OPEN QUESTION|PROPOSAL|SOFT CANON|NICHT GESPIELT|NOT CANON|Session-Prep' docs; then
  echo "Aborted: check the matches above." >&2
  exit 1
fi

python autolink.py
# Zensical reads mkdocs.yml directly (pip install -r requirements.txt).
rm -rf site
zensical build --strict
