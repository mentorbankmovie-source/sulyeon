import cv2,numpy as np,sys
cap=cv2.VideoCapture('k1.mp4'); frames=[]
while True:
    ok,f=cap.read()
    if not ok: break
    frames.append(f)
logo=cv2.imread('logo.png',cv2.IMREAD_UNCHANGED)
if logo.shape[2]==4:
    a=logo[:,:,3:4]/255.; logo=(logo[:,:,:3]*a+255*(1-a)).astype(np.uint8)
print(logo.shape, logo[0,0])
tr=[]
for f in frames:
    g=cv2.cvtColor(f,cv2.COLOR_BGR2GRAY)
    m=np.zeros_like(g); m[30:330,700:1010]=(g[30:330,700:1010]>232).astype(np.uint8)
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
    nl,lab,st,cen=cv2.connectedComponentsWithStats(m)
    if nl<2: tr.append(None); continue
    i=1+np.argmax(st[1:,4]); 
    if st[i,4]<1500: tr.append(None); continue
    mk=(lab==i); ys,xs=np.nonzero(mk); pts=np.stack([xs,ys],1).astype(float); c=pts.mean(0)
    ev,evec=np.linalg.eigh(np.cov((pts-c).T)); v=evec[:,1]
    if v[1]>0: v=-v   # long axis pointing up
    u=np.array([-v[1],v[0]]);  # short axis pointing right
    if u[0]<0: u=-u
    w=np.ptp((pts-c)@u); h=np.ptp((pts-c)@v)
    tr.append((c[0],c[1],u[0],u[1],w,h,st[i,4]))
# smooth
idx=[i for i,t in enumerate(tr) if t]; print('frames with phone',idx[0],idx[-1],len(idx))
A=np.array([tr[i] for i in idx]); S=A.copy()
k=np.array([1,2,3,2,1.]);k/=k.sum()
for j in range(6):
    p=np.pad(A[:,j],2,mode='edge'); S[:,j]=np.convolve(p,k,'valid')
print(A[::12].round(1))
lh,lw=logo.shape[:2]
out=cv2.VideoWriter('k1logo.avi',cv2.VideoWriter_fourcc(*'FFV1'),24,(1280,720))
full_w=np.median(A[-40:,4]); big=A[:,6]>10000; mu=np.median(A[big,2:4],0)
for n,f in enumerate(frames):
    if tr[n]:
        cx,cy,ux,uy,w,h,area=S[idx.index(n)]
        op=float(np.clip((area-6000)/5000,0,1))
        if area<11000: ux,uy=mu
        un=np.array([ux,uy]); un/=np.linalg.norm(un); vn=np.array([-un[1],un[0]])  # down
        W=0.80*max(w,0.9*full_w) if h>1.5*w else 0.80*full_w
        H=W*lh/lw
        src=np.float32([[0,0],[lw,0],[0,lh]])
        c=np.array([cx,cy])
        dst=np.float32([c-un*W/2-vn*H/2, c+un*W/2-vn*H/2, c-un*W/2+vn*H/2])
        M=cv2.getAffineTransform(src,dst)
        wl=cv2.warpAffine(logo,M,(1280,720),flags=cv2.INTER_AREA,borderValue=(255,255,255)).astype(np.float32)/255.
        wl=cv2.GaussianBlur(wl,(0,0),0.7)
        wl=0.10+0.90*wl; wl=1-(1-wl)*op   # lift blacks a little: glowing screen
        g=cv2.cvtColor(f,cv2.COLOR_BGR2GRAY)
        mk=(g>215).astype(np.float32); mk=cv2.erode(mk,np.ones((3,3),np.uint8)); mk=cv2.GaussianBlur(mk,(0,0),1.2)[:,:,None]
        ff=f.astype(np.float32)
        f=(ff*(1-mk)+ff*wl*mk).clip(0,255).astype(np.uint8)
    out.write(f)
out.release()
