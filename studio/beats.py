"""Find prominent attacks in the supplied audio. No generated sound."""
import subprocess,numpy as np,sys,json
raw=subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-ac','1','-ar','4000','-f','s16le','-'])
samples=np.frombuffer(raw,dtype='<i2').astype(float)
frames=samples[:len(samples)//80*80].reshape(-1,80)
when=[]
if len(frames)>12:
 a=np.log1p(np.abs(np.fft.rfft(frames*np.hanning(80),axis=1)))
 flux=np.maximum(np.diff(a,axis=0),0).mean(axis=1)
 cutoff=max(.18,np.percentile(flux,85))
 for i in np.where(flux>cutoff)[0]:
  if flux[i]==np.max(flux[max(0,i-7):i+8]):when.append(round(float(i+1)/50,3))
wave=[int(np.abs(x).max()) for x in np.array_split(samples,max(1,len(samples)//200)) if len(x)]
peak=max([1]+wave)
print(json.dumps(dict(beats=when,wave=[round(v/peak,3) for v in wave])))
