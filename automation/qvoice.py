# lines.txt (Sardor edge-tts) -> voice.wav + prep.py-formatidagi timing.json (lines/words)
import json,sys,subprocess,os
v=sys.argv[1];N='/home/user/video-yuklash/.claude/skills/reels-qoidalar/namuna'
subprocess.run(['python3',f'{N}/make_voice.py','lines.txt','--rate='+os.environ.get('QR','+6%'),'--pitch=+0Hz','--tail','0.4'],cwd=v,check=True,capture_output=True)
t=json.load(open(f'{v}/timing.json'));L=[]
lines=json.load(open('scripts.json'))[v]['lines']
for (a,b),txt in zip(t['segs'],lines):
    ws=txt.split();wl=[len(w)+1.5 for w in ws];tot=sum(wl);c=a;W=[]
    for w,l in zip(ws,wl): d=(b-a)*l/tot;W.append({"w":w,"t0":round(c,3),"t1":round(c+d,3)});c+=d
    L.append({"text":txt,"t0":a,"t1":b,"words":W})
json.dump({"dur":t['duration'],"lines":L},open(f'{v}/timing.json','w'),ensure_ascii=False)
print(v,t['duration'])
