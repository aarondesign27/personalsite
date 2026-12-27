#!/usr/bin/env bash
# Local preview: serves this folder at http://localhost:4173
cd "$(dirname "$0")"
PORT="${1:-4173}"
echo "Mila Stone preview running at http://localhost:$PORT  (Ctrl+C to stop)"
exec python3 -m http.server "$PORT" --bind 127.0.0.1
