"""python3 flat.py stand && python3 flat.py wave && python3 paths.py ../../src/components/toon-paths.ts"""
import json,sys
s=json.load(open('flat-stand.json'));w=json.load(open('flat-wave.json'))
o="/** The outlines of the solid cartoon (lib/gl/toon.ts), as flat shapes for the drawing that stands there first. Made by scripts/cartoon/paths.py. */\n"
def dump(n,d): return f"export const {n} = {{\n"+''.join(f"  {k}: \"{v}\",\n" for k,v in d.items())+"} as const;\n"
pick=lambda d,ks:{k:d[k] for k in ks}
o+=dump('BOTH',pick(s,['face','hair','beard','stache','brow','maw','teeth','collar','placket','limbL','hemL']))
o+=dump('STAND',{**pick(s,['shirt']),'limb':s['limbR'],'hem':s['hemR'],**pick(s,['strap','steel','dial'])})
o+=dump('WAVE',{**pick(w,['shirt']),'limb':w['elbow'],'hem':w['hemR'],**pick(w,['fore','strap','steel','dial'])})
open(sys.argv[1],'w').write(o)
