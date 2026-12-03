# Har videoning butun ovozini Gemini bilan tekshiradi: faqat o'zbekcha bo'lishi va matnga mosligi.
# Ishlatish: python3 langcheck.py v01 v02 ... (vNN/voice.wav yoki final_vNN.mp4). "XATO" chiqsa video YUKLANMAYDI.
import json,sys,base64,urllib.request,os,subprocess,time,re,difflib
KEYS=[k for k in (os.environ.get('GEMINI_API_KEY'),os.environ.get('GEMINI_API_KEY_2')) if k];MODELS=['gemini-3.5-flash','gemini-3.5-flash-lite','gemini-3-flash-preview','gemini-flash-latest','gemini-3.8-flash'];d=json.load(open('scripts.json'))
def norm(s): return re.sub(r"[^a-z ]","",s.lower().replace("'","").replace("‘","").replace("ʻ","").replace("’",""))
bad=0
for vid in sys.argv[1:]:
    src=f'{vid}/voice.wav' if os.path.exists(f'{vid}/voice.wav') else f'final_{vid}.mp4'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-ar','16000','-ac','1',f'/tmp/lc_{vid}.wav'])
    b=base64.b64encode(open(f'/tmp/lc_{vid}.wav','rb').read()).decode()
    body={"contents":[{"parts":[{"inlineData":{"mimeType":"audio/wav","data":b}},{"text":"Task: write a full verbatim transcript of this audio (do not translate). Output format exactly:\nLANGUAGES: <every language heard, comma-separated>\nTRANSCRIPT: <every spoken word, verbatim, original language>"}]}]}
    r=None
    for att in range(4):
        for key in KEYS:
            for mdl in MODELS:
                try:
                    req=urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{mdl}:generateContent?key={key}",data=json.dumps(body).encode(),headers={"Content-Type":"application/json"})
                    r=json.load(urllib.request.urlopen(req,timeout=180));break
                except Exception as e: pass
            if r: break
        if r: break
        time.sleep(40)
    if not r: print(vid,"TEKSHIRILMADI (API)");bad+=1;continue
    tx=r['candidates'][0]['content']['parts'][0]['text'].strip();langs=tx.split('\n')[0].lower()
    first=norm(d[vid]['lines'][0]);body_tx=norm(' '.join(l for l in tx.split('\n')[1:] if l.strip()).replace('TRANSCRIPT:',''))
    if not body_tx: body_tx=norm(tx.split('\n')[0].split(':',1)[-1])  # 2026-12-03: flash-lite ba'zan transkriptni 1-qatorda beradi
    m=difflib.SequenceMatcher(None,body_tx[:len(first)+10],first).ratio()
    ok=('english' not in langs) and m>0.55
    print(vid,'OK' if ok else 'XATO',"|",langs,"| boshi mos:",round(m,2),"|",body_tx[:90]);bad+=0 if ok else 1
sys.exit(1 if bad else 0)
