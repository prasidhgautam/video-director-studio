#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
for tool in ffmpeg ffprobe node npm; do
 command -v "$tool" >/dev/null || { echo "Missing $tool" >&2; exit 1; }
done
node -e 'if(parseInt(process.versions.node)<22) throw Error("Use Node 22 or newer")'
if [[ ! -x .venv/bin/python ]]; then "${PYTHON:-python3.11}" -m venv .venv; fi
.venv/bin/python -m pip install --only-binary=:all: -r requirements.txt
npm ci --prefix studio --ignore-scripts --no-audit --no-fund
node studio/build.cjs
./director doctor
