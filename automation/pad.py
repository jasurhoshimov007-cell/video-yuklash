# 2026-12-01: python3 pad.py vNN i S  -> i-gapdan keyin S soniya jimlik qo'shadi (jumboqda "o'ylash" pauzasi, 30 s minimum uchun TTS'siz)
import json,sys,wave,numpy as np
v=sys.argv[1];i=int(sys.argv[2]);S=float(sys.argv[3])
t=json.load(open(f'{v}/timing.json'));w=wave.open(f'{v}/voice.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16)
L=t['lines'];cut=(L[i]['t1']+L[i+1]['t0'])/2;k=int(cut*sr)
x=np.concatenate([x[:k],np.zeros(int(S*sr),np.int16),x[k:]])
for l in L[i+1:]:
    l['t0']+=S;l['t1']+=S
    for wd in l['words']: wd['t0']+=S;wd['t1']+=S
with wave.open(f'{v}/voice.wav','wb') as o: o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes(x.tobytes())
t['dur']=len(x)/sr;json.dump(t,open(f'{v}/timing.json','w'),ensure_ascii=False);print(v,'pad',S,'dur',round(t['dur'],2))
