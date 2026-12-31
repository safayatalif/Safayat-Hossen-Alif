import json,re,base64,sys,numpy as np
from shapely.geometry import Polygon
from shapely.ops import unary_union
sys.path.insert(0,'.')
import bake as B
pose=sys.argv[1]; ONE,BASE=(108,360) if pose=='stand' else (100,352)
def pr(V,head=False):
    P=V*np.array([.92]*3)+np.array([0,1.22,0]) if head else V
    P=P*ONE; k=1500/(1500-P[:,2]); return np.stack([180+P[:,0]*k, 300+((BASE-P[:,1])-300)*k],1)
def sil(job,head=False,front=None,tol=.55):
    col,f,lo,hi,w,c=job; V,N,F=B.simple(f,lo,hi,w*3 if f is B.hair else w,c,hid=(lambda p:B.face(p)-.05) if head and f is B.hair else None); q=pr(V,head); T=[]; R=1.6 if f is B.hair else .15
    for t in F:
        if front is not None and V[t,2].mean()<front and V[t,1].mean()<.72: continue
        a=Polygon(q[t]); 
        if a.area>1e-4: T.append(a.buffer(.05))
    u=unary_union(T).buffer(R).buffer(-2*R).buffer(R); gs=[u] if u.geom_type=='Polygon' else list(u.geoms); out=[]
    for g in gs:
        if g.area<6: continue
        p=np.array(g.simplify(tol).exterior.coords)[:-1]; n=len(p); m=(p+np.roll(p,-1,0))/2
        s=f"M{m[-1][0]:.0f} {m[-1][1]:.0f}"+''.join(f"Q{p[i][0]:.0f} {p[i][1]:.0f} {m[i][0]:.0f} {m[i][1]:.0f}" for i in range(n))+"Z"; out.append(s)
    return ''.join(out)
h=B.FILES['base']['head']; b=B.FILES['base']['body']; r={}
for k,j in zip(['face','hair','beard','stache','brow','maw','teeth'],h): r[k]=sil(j,True,-.12 if k=='hair' else None,tol=.4 if k in('stache','brow','maw','teeth') else 1 if k=='hair' else .7)
r['collar']=sil(b[1],front=.02); r['placket']=sil(b[2]); r['limbL']=sil(b[5]); r['hemL']=sil(b[6],front=.03); 
for k,j in zip(['shirt','limbR','hemR','strap','steel','dial'] if pose=='stand' else ['shirt','elbow','hemR'],B.FILES[pose]['body']): r[k]=sil(j,front=.03 if k=='hemR' and pose=='stand' else .12 if k=='hemR' else None)
if pose=='wave':
    for k,j in zip(['fore','strap','steel','dial'],B.FILES['wave']['arm']): r[k]=sil(j)
E_=lambda x,y,z:pr(np.array([[x,y,z]]),True)[0].round(1).tolist()
r['eyeL']=E_(-.345,.03,.97); r['eyeR']=E_(.345,.03,.97); r['nose']=E_(0,-.22,1.1); r['necktop']=pr(np.array([[-.34,.3,0],[.34,.3,0],[0,-.55,.5],[-.23,0,.4],[.23,0,.4]])).round(1).tolist(); r['elb']=pr(np.array([B.ELBOW[:3]])).round(1).tolist()
json.dump(r,open(f'flat-{pose}.json','w'))
print({k:len(str(v)) for k,v in r.items()},r['eyeL'],r['eyeR'],r['nose'],r['necktop'],r['elb'])
