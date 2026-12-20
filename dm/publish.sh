#!/usr/bin/env bash
# Builds the DM view and uploads it to the Pi (/srv/dm), served at https://dnd.flownzu.com/dm/
# only to the home network and the tailnet (Caddy remote_ip). Normally the GitHub Action (dm.yml)
# does this on every push to main; this script is the manual fallback (home network or tailnet).
# SSH_TARGET overrides the target (default: the Pi in the home network).
set -euo pipefail
cd "$(dirname "$0")"
SSH_TARGET="${SSH_TARGET:-root@192.168.178.63}"

[ -n "${SKIP_BUILD:-}" ] || bash build.sh

# /usr/local/bin/deploy-site on the Pi swaps the upload into /srv/dm.
tar -C site -cf - . | ssh ${SSH_OPTS:-} "$SSH_TARGET" deploy-site dm
rm -rf site _build
echo "Published: https://dnd.flownzu.com/dm/ (nur Heimnetz und Tailnet)"
