# voice.wav ga gap bo'yicha balandlik dinamikasi (hook +3, hikoya -4..-2, twistdan oldin -6, twist +3) — qc LRA>=3 uchun
import json,wave,numpy as np,sys,os,shutil
for v in sys.argv[1:]:
    if not os.path.exists(f'{v}/voice_orig.wav'): shutil.copy(f'{v}/voice.wav',f'{v}/voice_orig.wav')
    L=json.load(open(f'{v}/timing.json'))['lines'];G=[3,-5,-5,0,-4,-3,-3,-7,3,0,0]
    w=wave.open(f'{v}/voice_orig.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)
    g=np.ones(len(x))
    for i,l in enumerate(L): g[int(max(0,l['t0']-.1)*sr):int((l['t1']+.1)*sr)]=10**(G[min(i,len(G)-1)]/20)
    k=int(.08*sr);g=np.convolve(g,np.ones(k)/k,'same');y=np.clip(x*g,-32767,32767)
    o=wave.open(f'{v}/voice.wav','wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes(y.astype(np.int16).tobytes());print(v,'dyn ok')
