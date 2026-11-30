#!/usr/bin/env python3
"""Kunlik hisobotni botga QISQA va ANIQ qilib yuboradi (egasi 2026-11-30: uzun emas, qisqa va aniq).
Natija ko'pi bilan 7 qator, har qatorda bitta fakt va raqam. Video ro'yxati, kanal ro'yxati va tahlil
botga YOZILMAYDI (tahlil faqat history.md da).

Ishlatish: python3 report.py report.json   (namuna: python3 report.py --preview --print)
report.json (hamma maydon ixtiyoriy, bo'shi yozilmaydi):
{"date":"30-noyabr",
 "instagram":{"Horror":[["NOM",45.2],...],...},   # faqat SONI olinadi
 "instagram_plan":12,
 "mode":"queue",                  # standart: videolar ertaga navbat bilan chiqadi
 "posted_today":"12/12",          # bugun Instagram'ga chiqqani
 "followers":2345, "followers_delta":120,
 "top":"JUMBOQ — 188k ko'rish",   # kechagi/bugungi eng yaxshi video, bitta qisqa ibora
 "replies":45,                    # bugun izohlarga javoblar soni
 "queue_warn":"...", "not_done":["..."], "problems":["..."]}   # qisqa, har biri 1 ibora
"""
import json,sys,os,urllib.request,urllib.parse
MAXLEN=60   # bitta muammo/ish iborasining eng ko'p uzunligi
def short(s,n=MAXLEN):
    s=" ".join(str(s).split())
    return s if len(s)<=n else s[:n-1].rstrip()+"…"
def num(x):
    try: return f"{int(x):,}".replace(","," ")
    except Exception: return str(x)
def build(r):
    ig=r.get("instagram",{});n=sum(len(v) for v in ig.values()) if isinstance(ig,dict) else int(ig or 0)
    plan=r.get("instagram_plan",12)
    if r.get("mode","queue")=="queue":
        head=(f"✅ {n}/{plan} video tayyor — ertaga 05:00–16:00" if n>=plan else
              (f"⚠️ {n}/{plan} video tayyor — ertaga 05:00–16:00" if n>0 else "❌ Ertangi video tayyor emas"))
    else:
        head=f"✅ {n}/{plan} yuklandi" if n>=plan else (f"⚠️ {n}/{plan} yuklandi" if n>0 else "❌ Yuklanmadi")
    warn=([r["queue_warn"]] if r.get("queue_warn") else [])+list(r.get("not_done",[]))+list(r.get("problems",[]))
    if warn and head.startswith("✅"): head="⚠️"+head[1:]
    out=[head]
    if r.get("date"): out.append(f"📅 {r['date']}")
    if r.get("posted_today"): out.append(f"📤 Bugun chiqdi: {r['posted_today']}")
    if r.get("followers") is not None:
        d=r.get("followers_delta")
        out.append(f"👥 Obunachilar: {num(r['followers'])}"+(f" ({'+' if d>=0 else ''}{d})" if isinstance(d,(int,float)) else ""))
    if r.get("top"): out.append(f"🏆 Eng yaxshi: {short(r['top'],50)}")
    if r.get("replies") is not None: out.append(f"💬 Izohlarga javob: {r['replies']} ta")
    if warn: out.append("⚠️ "+"; ".join(short(w) for w in warn[:2])+(f" (+{len(warn)-2})" if len(warn)>2 else ""))
    return "\n".join(out)
def send(text):
    tok=os.environ["TELEGRAM_BOT_TOKEN"];chat=os.environ["TELEGRAM_CHAT_ID"]
    data=urllib.parse.urlencode({"chat_id":chat,"text":text[:3800]}).encode()
    r=json.load(urllib.request.urlopen(urllib.request.Request(f"https://api.telegram.org/bot{tok}/sendMessage",data=data),timeout=60))
    if not r.get("ok"): raise SystemExit("sendMessage xato: "+str(r))
    return 1
if __name__=="__main__":
    if sys.argv[1]=="--preview":
        r={"date":"30-noyabr","instagram_plan":12,"instagram":{"Jumboq":[["A",31]]*3,"Horror":[["B",33]]*4,"Boshqa":[["C",32]]*5},
           "posted_today":"12/12","followers":2345,"followers_delta":120,"top":"JUMBOQ — 188k ko'rish","replies":45,"problems":[]}
    else: r=json.load(open(sys.argv[1]))
    print(build(r) if "--print" in sys.argv else f"yuborildi: {send(build(r))} xabar")
