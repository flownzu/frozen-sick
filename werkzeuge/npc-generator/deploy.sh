#!/usr/bin/env bash
# Liest Namen und Sprechweisen neu ein, prüft den Generator und kopiert ihn auf den Pi.
# Nötig nach Änderungen an namen/, 27-Sprechweisen.md oder diesem Ordner, und nach einem Session-Commit mit neuen Namen.
set -euo pipefail
cd "$(dirname "$0")"
SSH_TARGET="${SSH_TARGET:-root@192.168.178.63}"
node daten-bauen.mjs
node pruefen.mjs
tar -cf - generator.mjs server.mjs tabellen.mjs daten.json | ssh -o BatchMode=yes "$SSH_TARGET" 'mkdir -p /opt/npc-generator && tar -xf - -C /opt/npc-generator --no-same-owner && node /opt/npc-generator/server.mjs --cli "{}" >/dev/null'
echo "Kopiert nach $SSH_TARGET:/opt/npc-generator"
