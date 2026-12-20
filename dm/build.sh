#!/usr/bin/env bash
# Builds the DM view into dm/site/ (dm/README.md). Never published by the GitHub Action.
set -euo pipefail
cd "$(dirname "$0")"
python build.py
cd _build
zensical build
rm -rf ../site
mv site ../site
