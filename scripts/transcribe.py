"""Extract local English word timings and refine leading pauses conservatively."""
import os, sys, json, math
import numpy as np
from faster_whisper import WhisperModel
from faster_whisper.audio import decode_audio
model=WhisperModel(os.environ['WHISPER_MODEL'],device='cpu',compute_type='int8',local_files_only=True)
audio=decode_audio(sys.argv[1],sampling_rate=16000)
segments,_=model.transcribe(audio,word_timestamps=True,vad_filter=True)
words=[dict(w=w.word.strip(),s=round(w.start,3),e=round(w.end,3)) for s in segments for w in s.words or [] if w.word.strip()]
# Align a long, quiet prefix only when a clear rise occurs inside the word.
for word in words:
 start,end=word['s'],word['e']
 clip=audio[round(start*16000):round(end*16000)]
 if len(clip)<6400:continue
 frames=clip[:len(clip)//320*320].reshape(-1,320)
 rms=np.sqrt(np.mean(frames**2,axis=1))
 peak=float(rms.max())
 hits=np.flatnonzero(rms>peak*.16)
 if peak<.008 or not len(hits):continue
 first=int(hits[0])
 if first>=10 and first+5<len(rms) and np.max(rms[:first-1])<peak*.085 and np.mean(rms[first:first+4])>peak*.22:
  word['raw_start']=start
  word['s']=round(start+(first-1)*.02,3)
print(json.dumps(words))
