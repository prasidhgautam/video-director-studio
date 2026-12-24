"""Offline foreground estimate for a centred object on a contrasting background."""
import cv2,numpy as np,sys
im=cv2.imread(sys.argv[1])
h,w=im.shape[:2]
r=min(1,640/max(w,h))
small=cv2.resize(im,None,fx=r,fy=r)
H,W=small.shape[:2]
mask=np.zeros((H,W),np.uint8)
cv2.grabCut(small,mask,(max(1,W//24),max(1,H//24),W-max(2,W//12),H-max(2,H//12)),None,None,4,cv2.GC_INIT_WITH_RECT)
alpha=np.where((mask==1)|(mask==3),255,0).astype('uint8')
if alpha.mean()<1: raise ValueError('No clear foreground found. Try a different image.')
alpha=cv2.resize(cv2.GaussianBlur(alpha,(3,3),.8),(w,h))
assert cv2.imwrite(sys.argv[2],np.dstack([im,alpha]))
