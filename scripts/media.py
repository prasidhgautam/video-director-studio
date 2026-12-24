"""Expose only the bundled media commands, without a shell."""
from pathlib import Path
import os, sys
root=Path(__file__).resolve().parents[1]/'vendor/ffmpeg/scripts'
tools={p.stem:p for p in root.glob('*.py') if not p.name.startswith('_')}
if len(sys.argv)==1 or sys.argv[1]=='--help':
 print('Usage: ./director media TOOL --help')
 print(' '.join(sorted(tools)))
elif sys.argv[1] in tools:
 os.execv(sys.executable,[sys.executable,str(tools[sys.argv[1]]),*sys.argv[2:]])
else:sys.exit('Unknown media tool')
