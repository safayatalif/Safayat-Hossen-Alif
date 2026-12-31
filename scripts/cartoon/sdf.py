import numpy as np
from skimage.measure import marching_cubes
L=lambda *a:np.sqrt(sum(x*x for x in a)+1e-12)
def smin(a,b,k):
    if k<=0:return np.minimum(a,b)
    h=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h)
smax=lambda a,b,k:-smin(-a,-b,k)
def ell(p,c,r):
    x,y,z=[p[i]-c[i] for i in range(3)]
    k0=L(x/r[0],y/r[1],z/r[2]);k1=L(x/r[0]**2,y/r[1]**2,z/r[2]**2);return k0*(k0-1)/k1
def cone(p,a,b,r1,r2):
    a=np.array(a,float);b=np.array(b,float);d=b-a;l2=max(d@d,1e-9)
    t=np.clip(sum((p[i]-a[i])*d[i] for i in range(3))/l2,0,1)
    return L(*[p[i]-a[i]-d[i]*t for i in range(3)])-(r1+(r2-r1)*t)
def curve(pts,n=9):
    "catmull rom through rows"
    P=np.array(pts,float);P=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);out=[]
    m=len(pts)-1
    for i in range(m):
        for t in np.linspace(0,1,n,endpoint=False):
            a,b,c,d=P[i:i+4];out.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    out.append(P[-2]);return np.array(out)
def chain(p,pts,k=.0,n=7,flat=None):
    q=curve(pts,n);d=None
    for a,b in zip(q,q[1:]):
        e=cone(p,a[:3],b[:3],a[3],b[3]);d=e if d is None else (smin(d,e,k) if k else np.minimum(d,e))
    return d
def rot(p,ax,ang,c=(0,0,0)):
    q=[p[i]-c[i] for i in range(3)];s,co=np.sin(ang),np.cos(ang);i,j=[(1,2),(2,0),(0,1)][ax]
    r=list(q);r[i]=co*q[i]+s*q[j];r[j]=-s*q[i]+co*q[j];return [r[k]+c[k] for k in range(3)]
def interp(xs,ys):
    from scipy.interpolate import PchipInterpolator
    return PchipInterpolator(xs,ys,extrapolate=True)
def mesh(f,lo,hi,cell=.025,es=.6):
    n=[max(4,int(np.ceil((h-l)/cell))+1) for l,h in zip(lo,hi)]
    ax=[np.linspace(l,h,m) for l,h,m in zip(lo,hi,n)]
    g=np.meshgrid(*ax,indexing='ij');v=f(g).astype('f4')
    if v.min()>0 or v.max()<0: raise Exception('empty mesh')
    V,F,_,_=marching_cubes(v,0,spacing=[a[1]-a[0] for a in ax]);V=V+np.array(lo)
    e=cell*es;N=np.stack([f([V[:,j]+(e if j==i else 0) for j in range(3)])-f([V[:,j]-(e if j==i else 0) for j in range(3)]) for i in range(3)],1)
    N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
    a,b,c=V[F[:,0]],V[F[:,1]],V[F[:,2]]
    if (np.einsum('ij,ij->i',np.cross(b-a,c-a),N[F[:,0]])<0).mean()>.5:F=F[:,::-1]
    return V,N,F
