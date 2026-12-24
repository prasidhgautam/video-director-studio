#!/usr/bin/env bash
set -eo pipefail
cd "$(dirname "$0")"
source ./activate.sh
./director doctor
mkdir -p checks
for file in studio/*.js studio/*.cjs studio/*.mjs tests/*.cjs; do node --check "$file"; done
node tests/skills.cjs
node studio/check3d.mjs
for tool in vendor/ffmpeg/scripts/[a-z]*.py; do ./director media "$(basename "$tool" .py)" --help >/dev/null; done
./director media probe "Studio samples/Balloon flight.mp4" >/dev/null
node tests/release.cjs
node tests/presets.cjs
node studio/manuals.cjs --check
