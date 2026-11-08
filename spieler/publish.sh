#!/usr/bin/env bash
# Builds the player chronicle and uploads it to the Pi (CAMPAIGN_WORKFLOW.md section 17).
# Normally the GitHub Action does this on every push to main; this script is the manual fallback.
# SSH_TARGET overrides the target (default: the Pi in the home network).
set -euo pipefail
cd "$(dirname "$0")"
SSH_TARGET="${SSH_TARGET:-root@192.168.178.63}"

[ -n "${SKIP_BUILD:-}" ] || bash build.sh

tar -C site -cf - . | ssh ${SSH_OPTS:-} "$SSH_TARGET" '
  set -e
  rm -rf /srv/chronik.new && mkdir -p /srv/chronik.new
  tar -C /srv/chronik.new -xf -
  chmod -R u=rwX,go=rX /srv/chronik.new
  rm -rf /srv/chronik.old
  if [ -d /srv/chronik ]; then mv /srv/chronik /srv/chronik.old; fi
  mv /srv/chronik.new /srv/chronik
'
rm -rf site
echo "Published: https://dnd.flownzu.com/chronik/"
