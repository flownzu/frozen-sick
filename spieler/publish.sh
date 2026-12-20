#!/usr/bin/env bash
# Builds the player chronicle and uploads it to the Pi (CAMPAIGN_WORKFLOW.md section 17).
# Normally the GitHub Action does this on every push to main; this script is the manual fallback.
# SSH_TARGET overrides the target (default: the Pi in the home network).
set -euo pipefail
cd "$(dirname "$0")"
SSH_TARGET="${SSH_TARGET:-root@192.168.178.63}"

[ -n "${SKIP_BUILD:-}" ] || bash build.sh

# /usr/local/bin/deploy-site on the Pi swaps the upload into /srv/chronik.
tar -C site -cf - . | ssh ${SSH_OPTS:-} "$SSH_TARGET" deploy-site chronik
rm -rf site
echo "Published: https://dnd.flownzu.com/chronik/"
