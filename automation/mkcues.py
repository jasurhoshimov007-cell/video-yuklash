import json,sys,math
t=json.load(open('timing.json'));S=t['segs'];D=t['duration']
cut=lambda k:0 if k<=0 else (S[k-1][1]+S[k][0])/2
def TK(x):
    k=math.floor(x);f=x-k
    return cut(k) if f<1e-6 else S[k][0]+(S[k][1]-S[k][0])*f
rows=[l.split() for l in open('cues.txt') if l.strip()]
bed=rows[0][1];cues=[]
for r in rows[1:]:
    k=r[0];tm=float(k[1:]) if k[0]=='L' else float(k)
    tm=TK(tm) if k[0]=='L' else tm
    if len(r)>3: tm+=float(r[3])
    c=[round(max(0,tm),2),r[1]]+([float(r[2])] if len(r)>2 and r[2]!='-' else [])
    cues.append(c)
json.dump({"duration":D,"bed":bed,"cues":cues},open('cues.json','w'))
lines=[l.rstrip('\n') for l in open('lines.txt',encoding='utf-8') if l.strip()]
lines=[l.split('|',1)[1] if '|' in l and l.split('|',1)[0].replace('.','',1).isdigit() else l for l in lines]
open('lines.js','w').write('const LINES='+json.dumps(lines,ensure_ascii=False)+';\n')
