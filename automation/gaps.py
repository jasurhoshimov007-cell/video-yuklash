# 2026-12-07: python3 gaps.py vNN -> voice.wav dagi jimliklar (s) ro'yxati; prep.py gap bo'linishi xato bo'lsa fixtiming.redo uchun chegaralarni shundan oling
import wave,numpy as np,sys
w=wave.open(sys.argv[1]+'/voice.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
fr=int(sr*.01);n=len(x)//fr;e=np.sqrt((x[:n*fr].reshape(n,fr)**2).mean(1));s=e<0.02
out=[];i=0
while i<n:
  if s[i]:
    j=i
    while j<n and s[j]:j+=1
    if j-i>=15: out.append((round(i/100,2),round(j/100,2)))
    i=j
  else:i+=1
print(out)
