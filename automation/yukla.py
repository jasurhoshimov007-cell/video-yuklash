import json,os,sys,glob,time,subprocess,tempfile,urllib.request as U,datetime as T
# Soatlik Instagram yuklovchi yordamchisi. Toshkent = UTC+5 (yozgi vaqt yo'q).
# Vazifa HH:58 da ishga tushadi: +30 daqiqa bilan eng yaqin soatga yaxlitlanadi (04:58 -> slot 5).
now=T.datetime.now(T.timezone(T.timedelta(hours=5)))+T.timedelta(minutes=30)
D=os.environ.get("YUKLA_DATE",now.strftime("%Y-%m-%d")); H=int(os.environ.get("YUKLA_HOUR",now.hour))
REPO="https://github.com/jasurhoshimov007-cell/video-yuklash"; BR="ccr-be4dfb80-ltms6l"; ME="jasur.ai_"
RC=os.path.join(os.path.dirname(os.path.abspath(__file__)),"rc")  # faqat javob ro'yxatlari (sparse)
def queue():
    p=os.environ.get("YUKLA_QUEUE")
    if p: return json.load(open(p)) if os.path.exists(p) else None
    d=tempfile.mkdtemp()
    subprocess.run(["git","clone","-q","--depth","1","--filter=blob:none","--no-checkout","-b",BR,REPO,d],check=True)
    r=subprocess.run(["git","-C",d,"show",f"HEAD:automation/queue/{D}.json"],capture_output=True,text=True)
    return json.loads(r.stdout) if r.returncode==0 else None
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
def rc():
    if os.path.isdir(RC): subprocess.run(["git","-C",RC,"pull","-q","--rebase"]); return
    subprocess.run(["git","clone","-q","--depth","50","--filter=blob:none","--sparse","-b",BR,REPO,RC],check=True)
    subprocess.run(["git","-C",RC,"sparse-checkout","set","--no-cone","/automation/replied_comments.txt","/automation/replied/"],check=True)
def replied():
    rc(); ids=set()
    for p in [os.path.join(RC,"automation","replied_comments.txt")]+glob.glob(os.path.join(RC,"automation","replied","*.txt")):
        ids|={l.strip() for l in open(p) if l.strip()}
    return ids
cmd=sys.argv[1] if len(sys.argv)>1 else "item"
if cmd=="item":
    q,it=item()
    if q is None: print(f"NAVBAT_YOQ {D} soat={H}"); sys.exit(0)
    if it is None: print(f"SLOT_YOQ {D} soat={H}"); sys.exit(0)
    out={"date":D,"hour":H,"total":len(q.get("items",[])),"url_ok":url_ok(it["video_url"]),**it}
    print(json.dumps(out,ensure_ascii=False,indent=1))
elif cmd=="tg":
    q,it=item(); t=(it or {}).get("tg_after")
    if not t: print("TG_YOQ"); sys.exit(0)
    sys.exit(0 if tg(t["method"],t["params"]) else 1)
elif cmd=="pick":   # pick <get_data natijasi .json> [N]: eng yangi javobsiz izohlar
    rows=json.load(open(sys.argv[2])); rows=rows.get("data",rows) if isinstance(rows,dict) else rows
    N=int(sys.argv[3]) if len(sys.argv)>3 else 15; done=replied()
    done|={r.get("comment_parent_id") for r in rows if r.get("comment_parent_id") and r.get("comment_username")==ME}
    top=[r for r in rows if not r.get("comment_parent_id") and r.get("comment_username")!=ME and r.get("comment_id") not in done]
    top.sort(key=lambda r:r.get("comment_timestamp") or "",reverse=True)
    print(f"JAVOBSIZ {len(top)} ta, bu safar {min(N,len(top))} ta:")
    for r in top[:N]: print(json.dumps({k:r.get(k) for k in ("comment_id","comment_username","comment_text","media_id")},ensure_ascii=False))
elif cmd=="save":   # save <id fayli>: javob berilgan/yashirilgan id'larni repoga yozadi
    ids={l.strip() for l in open(sys.argv[2]) if l.strip()}
    if not ids: print("BOSH"); sys.exit(0)
    rc(); d=os.path.join(RC,"automation","replied"); os.makedirs(d,exist_ok=True); f=os.path.join(d,f"{D}_{H:02d}.txt")
    if os.path.exists(f): ids|={l.strip() for l in open(f) if l.strip()}
    open(f,"w").write("\n".join(sorted(ids))+"\n")
    subprocess.run(["git","-C",RC,"add","-A"],check=True)
    subprocess.run(["git","-C",RC,"commit","-qm",f"izoh javoblari {D} {H:02d}:00 ({len(ids)} ta)"],check=True)
    if os.environ.get("YUKLA_DRY"): print("DRY commit",f); sys.exit(0)
    for i in range(4):
        subprocess.run(["git","-C",RC,"pull","-q","--rebase"])
        if subprocess.run(["git","-C",RC,"push","-q","origin",f"HEAD:{BR}"]).returncode==0: print("SAQLANDI",len(ids)); sys.exit(0)
        time.sleep(5*(i+1))
    print("PUSH_XATO"); sys.exit(1)
elif cmd=="alert":
    sys.exit(0 if tg("sendMessage",{"chat_id":os.environ["TELEGRAM_CHAT_ID"],"text":" ".join(sys.argv[2:])}) else 1)
