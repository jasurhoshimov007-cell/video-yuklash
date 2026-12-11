# fixb.py vNN "i:a-b" ... : faqat ko'rsatilgan gaplar chegarasini o'zgartiradi, so'ng fixtiming.redo
import json,sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import fixtiming
v=sys.argv[1];t=json.load(open(f'{v}/timing.json'));B=[[l['t0'],l['t1']] for l in t['lines']]
for a in sys.argv[2:]:
    i,r=a.split(':');x,y=r.split('-');B[int(i)]=[float(x),float(y)]
fixtiming.redo(v,B)
for i,(l,b) in enumerate(zip(t['lines'],B)): print(i,b,round((b[1]-b[0])/len(l['text'].split()),2),l['text'][:40])
