#!/usr/bin/env bash
# Builds the DM view and uploads it to the Pi (/srv/dm), served at https://dnd.flownzu.com/dm/
# only to the home network and the tailnet (Caddy remote_ip). Run from the home network or the tailnet.
# SSH_TARGET overrides the target (default: the Pi in the home network).
set -euo pipefail
cd "$(dirname "$0")"
SSH_TARGET="${SSH_TARGET:-root@192.168.178.63}"

[ -n "${SKIP_BUILD:-}" ] || bash build.sh

tar -C site -cf - . | ssh ${SSH_OPTS:-} "$SSH_TARGET" '
  set -e
  rm -rf /srv/dm.new && mkdir -p /srv/dm.new
  tar -C /srv/dm.new -xf -
  chmod -R u=rwX,go=rX /srv/dm.new
  rm -rf /srv/dm.old
  if [ -d /srv/dm ]; then mv /srv/dm /srv/dm.old; fi
  mv /srv/dm.new /srv/dm
'
rm -rf site _build
echo "Published: https://dnd.flownzu.com/dm/ (nur Heimnetz und Tailnet)"
