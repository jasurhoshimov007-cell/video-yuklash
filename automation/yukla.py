import json,os,sys,subprocess,tempfile,urllib.request as U,datetime as T
# Soatlik Instagram yuklovchi yordamchisi. Toshkent = UTC+5 (yozgi vaqt yo'q).
# Vazifa HH:58 da ishga tushadi: +30 daqiqa bilan eng yaqin soatga yaxlitlanadi (04:58 -> slot 5).
# Repoga HECH NARSA yozmaydi. Navbat va javoblar ro'yxati qaysi tarmoqda bo'lsa ham topiladi (eng yangisi).
now=T.datetime.now(T.timezone(T.timedelta(hours=5)))+T.timedelta(minutes=30)
D=os.environ.get("YUKLA_DATE",now.strftime("%Y-%m-%d")); H=int(os.environ.get("YUKLA_HOUR",now.hour))
REPO="https://github.com/jasurhoshimov007-cell/video-yuklash"; ME="jasur.ai_"
_G=None
def repo():
    global _G
    if _G: return _G
    _G=tempfile.mkdtemp(); g=lambda *a,**k: subprocess.run(["git","-C",_G,*a],capture_output=True,text=True,**k)
    g("init","-q"); g("remote","add","origin",REPO)
    g("fetch","-q","--depth","1","--filter=blob:none","origin","+refs/heads/*:refs/remotes/origin/*",check=True)
    return _G
def newest(path):
    # path bor tarmoqlar ichidan oxirgi commit sanasi eng yangisi
    g=repo(); refs=subprocess.run(["git","-C",g,"for-each-ref","--sort=-committerdate","--format=%(refname)","refs/remotes/origin"],capture_output=True,text=True).stdout.split()
    for r in refs:
        x=subprocess.run(["git","-C",g,"show",f"{r}:{path}"],capture_output=True,text=True)
        if x.returncode==0: return r.split("origin/",1)[1],x.stdout
    return None,None
def queue():
    p=os.environ.get("YUKLA_QUEUE")
    if p: return json.load(open(p)) if os.path.exists(p) else None
    br,txt=newest(f"automation/queue/{D}.json")
    if not txt: return None
    q=json.loads(txt); q["_branch"]=br; return q
def item():
    q=queue()
    if q is None: return None,None
    return q,next((i for i in q.get("items",[]) if int(i.get("slot",-1))==H),None)
def tg(method,params):
    tok=os.environ["TELEGRAM_BOT_TOKEN"]
    if os.environ.get("YUKLA_DRY"): print("DRY",method,json.dumps(params,ensure_ascii=False)); return True
    r=U.Request(f"https://api.telegram.org/bot{tok}/{method}",data=json.dumps(params).encode(),headers={"Content-Type":"application/json"})
    try: res=json.load(U.urlopen(r,timeout=60))
    except Exception as e: res={"ok":False,"error":str(e)}
    print("OK" if res.get("ok") else "XATO "+str(res)[:300]); return bool(res.get("ok"))
def url_ok(u):
    try: return U.urlopen(U.Request(u,method="HEAD"),timeout=30).status==200
    except Exception: return False
cmd=sys.argv[1] if len(sys.argv)>1 else "item"
if cmd=="item":
    q,it=item()
    if q is None: print(f"NAVBAT_YOQ {D} soat={H}"); sys.exit(0)
    if it is None: print(f"SLOT_YOQ {D} soat={H}"); sys.exit(0)
    out={"date":D,"hour":H,"total":len(q.get("items",[])),"branch":q.get("_branch"),"url_ok":url_ok(it["video_url"]),**it}
    print(json.dumps(out,ensure_ascii=False,indent=1))
elif cmd=="tg":
    q,it=item(); t=(it or {}).get("tg_after")
    if not t: print("TG_YOQ"); sys.exit(0)
    sys.exit(0 if tg(t["method"],t["params"]) else 1)
elif cmd=="pick":
    # pick <get_data natijasi .json> [N]: shu soat ulushidagi eng yangi javobsiz izohlar.
    # Har izoh id%12 bo'yicha bitta soatga tegishli (05..16): bir izohga kun ichida 2 marta javob ketmaydi.
    rows=json.load(open(sys.argv[2])); rows=rows.get("data",rows) if isinstance(rows,dict) else rows
    N=int(sys.argv[3]) if len(sys.argv)>3 else 15
    _,txt=newest("automation/replied_comments.txt"); done={l.strip() for l in (txt or "").splitlines() if l.strip()}
    done|={r.get("comment_parent_id") for r in rows if r.get("comment_parent_id") and r.get("comment_username")==ME}
    top=[r for r in rows if not r.get("comment_parent_id") and r.get("comment_username")!=ME
         and r.get("comment_id") and r["comment_id"] not in done and int(r["comment_id"])%12==(H-5)%12]
    top.sort(key=lambda r:r.get("comment_timestamp") or "",reverse=True)
    print(f"JAVOBSIZ {len(top)} ta (shu soat ulushi), bu safar {min(N,len(top))} ta:")
    for r in top[:N]: print(json.dumps({k:r.get(k) for k in ("comment_id","comment_username","comment_text","media_id")},ensure_ascii=False))
elif cmd=="done":
    # done <media get_data .json> <obunachilar> [--ok SLOT]: kun yakuni xabari (SLOT 16 da, yuklashdan keyin)
    q=queue(); items=(q or {}).get("items",[])
    rows=json.load(open(sys.argv[2])); rows=rows.get("data",rows) if isinstance(rows,dict) else rows
    fol=f"{int(sys.argv[3]):,}".replace(","," ") if sys.argv[3].isdigit() else sys.argv[3]
    ok={int(sys.argv[sys.argv.index("--ok")+1])} if "--ok" in sys.argv else set()
    l1=lambda c:(c or "").strip().splitlines()[0].strip() if (c or "").strip() else ""
    caps={l1(r.get("media_caption")) for r in rows}
    up=[i for i in items if int(i["slot"]) in ok or l1(i.get("caption")) in caps]
    miss=[i for i in items if i not in up]
    OY=["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"]
    y,m,d=D.split("-"); sana=f"{int(d)}-{OY[int(m)-1]} {y}"
    if items and not miss: txt=f"✅ Hammasi yuklandi! {len(up)}/{len(items)} video Instagram'da\n📅 {sana}\n👥 Obunachilar: {fol}"
    else: txt=f"⚠️ {len(up)}/{len(items)} video yuklandi\n📅 {sana}\n👥 Obunachilar: {fol}"+("\n🚫 Yuklanmadi: "+", ".join(f"{int(i['slot']):02d}:00 {i['name']}" for i in miss) if miss else "")
    print(txt); sys.exit(0 if tg("sendMessage",{"chat_id":os.environ["TELEGRAM_CHAT_ID"],"text":txt}) else 1)
elif cmd=="alert":
    sys.exit(0 if tg("sendMessage",{"chat_id":os.environ["TELEGRAM_CHAT_ID"],"text":" ".join(sys.argv[2:])}) else 1)
