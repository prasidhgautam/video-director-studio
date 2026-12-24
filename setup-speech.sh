#!/usr/bin/env bash
set -eo pipefail
cd "$(dirname "$0")"
source ./activate.sh
"$FASTER_PYTHON" -m pip install faster-whisper
"$FASTER_PYTHON" -c 'import os; from faster_whisper.utils import download_model; download_model("tiny.en",output_dir=os.environ["WHISPER_MODEL"])'
