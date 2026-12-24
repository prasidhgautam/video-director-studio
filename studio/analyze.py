import sys,json,cv2 as cv,numpy as np
from collections import Counter
cap=cv.VideoCapture(sys.argv[1])
fps=cap.get(cv.CAP_PROP_FPS) or 30
stride=max(1,int(fps/4),int(cap.get(cv.CAP_PROP_FRAME_COUNT)/1200))
prev=None
motion=[];bands=[];brightness=[];palette=Counter();density=[]
i=0
while cap.grab():
 i+=1
 if (i-1)%stride: continue
 ok,im=cap.retrieve()
 if not ok: break
 frame=cv.resize(im,(144,144),interpolation=cv.INTER_AREA)
 gray=cv.cvtColor(frame,cv.COLOR_BGR2GRAY)
 colors=(frame[::6,::6,::-1]//32)*32+16
 palette.update(map(tuple,colors.reshape(-1,3)))
 brightness.append(gray.std())
 edges=cv.Canny(gray,90,170)
 density.append(edges.mean()/255)
 bands.append([x.mean() for x in np.split(edges,3)])
 if prev is not None:
  pts=cv.goodFeaturesToTrack(prev,80,.01,5)
  if pts is not None and len(pts)>5:
   new,found,_=cv.calcOpticalFlowPyrLK(prev,gray,pts,None)
   mask=found.ravel()==1
   if mask.sum()>5:
    mat,_=cv.estimateAffinePartial2D(pts[mask],new[mask])
    if mat is not None:
     scale=np.hypot(*mat[:,0])
     if .85<scale<1.15: motion.append([*np.abs(mat[:,2]),abs(scale-1)*100])
 prev=gray
if not bands: raise ValueError('Reference could not be read')
m=np.median(motion,0) if motion else [0]*3
print(json.dumps(dict(colors=['#%02x%02x%02x'%rgb for rgb,n in palette.most_common(5)],
 contrast=round(np.mean(brightness)),detail=['upper','middle','lower'][np.argmax(np.mean(bands,0))],
 movement=['horizontal','vertical','zoom'][np.argmax(m)] if max(m)>1 else 'steady',
 density=round(100*np.mean(density)),samples=len(bands))))
