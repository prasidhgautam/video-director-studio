import os, argparse, subprocess as sp, shutil, sys, json, math, tempfile, array, hashlib
from pathlib import Path
from workflows import ROOT,SKILL,WORKFLOWS,route
def call(*args,cwd=None):
 return sp.check_output(list(map(str,args)),cwd=cwd)
def probe(path):
 data=json.loads(call('ffprobe','-v','error','-show_streams','-show_format','-of','json',path))
 v=next(s for s in data['streams'] if s['codec_type']=='video')
 return dict(duration=float(data['format']['duration']),width=v['width'],height=v['height'],audio=any(s['codec_type']=='audio' for s in data['streams']))
def digest(p):
 with p.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def write(p,data):p.write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n')
def prepare(a):
 source=a.source.resolve(strict=True)
 info=probe(source)
 d=a.job.resolve()
 d.mkdir(parents=True,exist_ok=False)
 media=d/'preview.mp4'
 if a.keep:
  for seg in a.keep.split(','):
   x,y=map(float,seg.split('-'))
   if not 0<=x<y<=info['duration']+0.001:sys.exit('Invalid source interval')
  from portable import assemble
  assemble(source,a.keep,d/'cut.mp4',info['audio'])
 src=d/'cut.mp4' if a.keep else source
 call('ffmpeg','-v','error','-nostdin','-i',src,'-map','0:v:0','-map','0:a:0?','-vf','scale=trunc(iw/2)*2:trunc(ih/2)*2,setsar=1','-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-movflags','+faststart',media)
 meta=probe(media)
 dur=meta['duration']
 words=[]; wave=[]
 if meta['audio']:
  if a.transcribe:
   if not Path(os.environ['WHISPER_MODEL'],'model.bin').is_file():sys.exit('Run bash setup-speech.sh or disable transcription.')
   words=json.loads(call(os.environ['FASTER_PYTHON'],SKILL/'scripts/transcribe.py',media))
   transcript=d/'transcripts'; transcript.mkdir()
   write(transcript/'words.json',words)
  samples=array.array('h',call('ffmpeg','-v','error','-i',media,'-ac','1','-ar','800','-f','s16le','-'))
  step=max(1,math.ceil(len(samples)/480))
  wave=[max(map(abs,samples[i:i+step])) for i in range(0,len(samples),step)]
 runs=[]
 for w in words:
  if not runs or len(runs[-1])>=5 or len(' '.join(t['w'] for t in runs[-1]+[w]))>30 or w['s']-runs[-1][-1]['e']>.55:runs.append([])
  runs[-1].append(w)
 cues=[]
 for group in runs:
  start=max(group[0]['s'],cues[-1]['end'] if cues else 0)
  end=min(dur,group[-1]['e'])
  if end>start:cues.append(dict(start=start,end=end,text=' '.join(w['w'] for w in group),zoom=False,y=72))
 if not cues:cues=[dict(start=0,end=dur,text='',zoom=False,y=72)]
 plan=dict(media=digest(media),source=str(source),keep=a.keep,brief=a.brief,workflows=route(a.brief),**meta,cues=cues)
 write(d/'plan.json',plan)
 data=json.dumps([plan,wave],ensure_ascii=False).replace('<','\\u003c')
 (d/'review.html').write_text((SKILL/'assets/review.html').read_text().replace('/*DATA*/',data))
 print(d/'review.html')
def render(a):
 os.environ.setdefault("XDG_CACHE_HOME",str(ROOT/".tools/cache"))
 d=a.job.resolve(); video=d/'preview.mp4'
 plan=json.loads((a.plan or d/'plan.json').read_text())
 meta=probe(video)
 if digest(video)!=plan['media']:sys.exit('Plan belongs to different footage')
 filters=[];last=0
 out=(a.out or d/'final.mp4').resolve()
 if out.exists():sys.exit('Choose a fresh output path')
 with tempfile.TemporaryDirectory(dir=d) as tmp:
  for i,c in enumerate(plan['cues']):
   s,e,y=map(float,[c['start'],c['end'],c['y']])
   if not isinstance(c["zoom"],bool) or not isinstance(c["text"],str):sys.exit("Invalid cue data")
   if not (last<=s<e<=meta['duration']+.001 and 10<=y<=90):sys.exit('Invalid cue '+str(i+1))
   last=e
   active=f"gte(t,{s})*lt(t,{e})"
   if c['zoom']:
    # Crop and enlarge a split, then overlay it for just this interval.
    filters.append(f"split[base{i}][detail{i}];[detail{i}]crop=trunc(iw*.45)*2:trunc(ih*.45)*2,scale={meta['width']}:{meta['height']}[big{i}];[base{i}][big{i}]overlay=enable='{active}'")
   if c['text'].strip():
    f=Path(tmp)/f'cue{i}.txt'; f.write_text(c['text'])
    size=max(10,int(min(meta['height']*.062,meta['width']*.052,meta['width']*1.42/max(map(len,c['text'].splitlines())))))
    filters.append(f"drawtext=font=Helvetica:textfile={f.name}:expansion=none:fontsize={size}:fontcolor=white:box=1:boxcolor=black@0.72:boxborderw=6:x=(w-text_w)/2:y=h*{y/100}-text_h/2:enable='{active}'")
  target=Path(tmp)/'render.mp4'
  call('ffmpeg','-v','error','-nostdin','-i',video,'-vf',','.join(filters) or 'null','-c:v','libx264','-crf','17','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',target,cwd=tmp)
  result=probe(target)
  if abs(meta['duration']-result['duration'])>.12 or any(meta[k]!=result[k] for k in ('audio','width','height')):sys.exit('Output mismatch')
  call('ffmpeg','-v','error','-xerror','-i',target,'-f','null','-')
  with target.open('rb') as r,out.open('xb') as w:shutil.copyfileobj(r,w)
  print(out,result)
def doctor():
 import cv2, opentimelineio, pypdfium2, PIL
 for cmd in ['ffmpeg','ffprobe','node']:
  if not shutil.which(cmd):sys.exit('Missing '+cmd)
 if b'libx264' not in call('ffmpeg','-hide_banner','-encoders'):sys.exit('FFmpeg needs libx264')
 call('node','-e',"require('./studio/node_modules/@napi-rs/canvas').createCanvas(16,16);if(require('./studio/presets').catalog.length!==225)process.exit(1)",cwd=ROOT)
 call('node','studio/manuals.cjs','--check',cwd=ROOT)
 if not (ROOT/'studio/lab-bundle.js').is_file():sys.exit('Run node studio/build.cjs')
 print('Local renderer, 73 skill manuals and 225 presets available')
 for name,(keywords,_) in WORKFLOWS.items():
  if name not in route(keywords):sys.exit('Unreachable workflow '+name)
 print(len(WORKFLOWS),'built-in workflows verified')
p=argparse.ArgumentParser()
sub=p.add_subparsers(dest='cmd',required=True)
for n in ['doctor','list']:sub.add_parser(n)
q=sub.add_parser('route');q.add_argument('brief')
q=sub.add_parser('prepare');q.add_argument('source',type=Path);q.add_argument('job',type=Path);q.add_argument('--keep');q.add_argument('--transcribe',action='store_true');q.add_argument('--brief',default='')
q=sub.add_parser('render');q.add_argument('job',type=Path);q.add_argument('--plan',type=Path);q.add_argument('--out',type=Path)
a=p.parse_args()
if a.cmd=='doctor':doctor()
elif a.cmd=='list':
 for k,(_,text) in WORKFLOWS.items():print(k,text)
elif a.cmd=='route':
 for n in route(a.brief):print(n,WORKFLOWS[n][1])
 query=set(a.brief.lower().replace('-',' ').split())
 for skill in json.loads((ROOT/'references/skills.json').read_text()):
  name=skill['id']
  keywords=set((name+' '+skill['title']).lower().replace('-',' ').split())-{'a','3d','video','the','and','animation','motion'}
  if query.intersection(keywords) or name in a.brief.lower():print(name,ROOT/'skills'/name/'SKILL.md')
elif a.cmd=='prepare':prepare(a)
elif a.cmd=='render':render(a)
