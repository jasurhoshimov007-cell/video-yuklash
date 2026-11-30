# python3 speed.py vNN K [cut=i,j]  -> voice.wav tempo K (atempo), timing.json vaqtlari /K; cut: shu gaplarni ovoz va timingdan olib tashlaydi
import json,sys,subprocess,wave,numpy as np
v=sys.argv[1];K=float(sys.argv[2]);cut=[int(x) for x in sys.argv[3].split('=')[1].split(',')] if len(sys.argv)>3 else []
t=json.load(open(f'{v}/timing.json'));w=wave.open(f'{v}/voice.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16)
if cut:
    L=t['lines'];keep=[];segs=[];prev=0.0
    for i,l in enumerate(L):
        if i in cut: continue
        keep.append(l)
    # ovozdan kesish: gap i ning [t0-0.05, keyingi gap t0-0.05)
    rm=[]
    for i in cut:
        a=L[i]['t0']-.05;b=(L[i+1]['t0']-.05) if i+1<len(L) else len(x)/sr;rm.append((a,b))
    rm.sort();out=[];pos=0
    for a,b in rm: out.append(x[int(pos*sr):int(a*sr)]);pos=b
    out.append(x[int(pos*sr):]);x=np.concatenate(out)
    def sh(tt):
        s=0
        for a,b in rm:
            if tt>=b: s+=b-a
        return tt-s
    for l in keep:
        l['t0']=sh(l['t0']);l['t1']=sh(l['t1'])
        for wd in l['words']: wd['t0']=sh(wd['t0']);wd['t1']=sh(wd['t1'])
    t['lines']=keep
with wave.open(f'{v}/voice.wav','wb') as o: o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes(x.astype(np.int16).tobytes())
if K!=1:
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{v}/voice.wav','-filter:a',f'atempo={K}',f'{v}/voice_s.wav'],check=True)
    subprocess.run(['mv',f'{v}/voice_s.wav',f'{v}/voice.wav'],check=True)
    for l in t['lines']:
        l['t0']/=K;l['t1']/=K
        for wd in l['words']: wd['t0']/=K;wd['t1']/=K
w=wave.open(f'{v}/voice.wav');t['dur']=w.getnframes()/w.getframerate()
json.dump(t,open(f'{v}/timing.json','w'),ensure_ascii=False)
print(v,'dur',round(t['dur'],2),'oxirgi gap',round(t['lines'][-1]['t1'],2),'gaplar',len(t['lines']))
