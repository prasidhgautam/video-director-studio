#!/usr/bin/env bash
set -eo pipefail
cd "$(dirname "$0")"
source ./activate.sh
[[ -x "$FASTER_PYTHON" && -d studio/node_modules ]] || { echo 'Run bash setup.sh first.'; exit 1; }
exec "$STUDIO_NODE" studio/server.cjs "$@"
