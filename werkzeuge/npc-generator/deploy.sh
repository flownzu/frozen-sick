#!/usr/bin/env bash
# Prüft den Generator und kopiert ihn auf den Pi. Nur nötig, wenn sich in diesem Ordner etwas ändert.
set -euo pipefail
cd "$(dirname "$0")"
SSH_TARGET="${SSH_TARGET:-root@192.168.178.63}"
node pruefen.mjs
tar -cf - generator.mjs server.mjs tabellen.mjs stimmen.mjs | ssh -o BatchMode=yes "$SSH_TARGET" 'mkdir -p /opt/npc-generator && rm -f /opt/npc-generator/daten.json && tar -xf - -C /opt/npc-generator --no-same-owner && node /opt/npc-generator/server.mjs --cli "{}" >/dev/null'
echo "Kopiert nach $SSH_TARGET:/opt/npc-generator"
