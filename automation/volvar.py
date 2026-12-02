# voice.wav -> voice_dyn.wav: gap bo'yicha balandlik (hook +3, hikoya -4..-1, twistdan oldin -6, twist +3) — LRA>=3 uchun
import json,wave,numpy as np,sys
v=sys.argv[1];t=json.load(open(f'{v}/timing.json'));S=t['segs']
G=[3,-5,-5,-4,-3,-2,-2,-7,3,0,0]
w=wave.open(f'{v}/voice.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)
g=np.ones(len(x))
for i,(a,b) in enumerate(S):
    g[int(max(0,a-.1)*sr):int((b+.1)*sr)]=10**(G[min(i,len(G)-1)]/20)
k=int(.08*sr);g=np.convolve(g,np.ones(k)/k,'same');y=np.clip(x*g,-32767,32767)
o=wave.open(f'{v}/voice_dyn.wav','wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes(y.astype(np.int16).tobytes())
