import json,sys,subprocess
SHA=sys.argv[1];D='2026-12-02';P='d02_'
U=lambda f:f"https://raw.githubusercontent.com/jasurhoshimov007-cell/video-yuklash/{SHA}/media/{P}{f}"
BTN={"inline_keyboard":[[{"text":"🎬 Video buyurtma qilish (faqat buyurtma uchun)","url":"https://t.me/Jjjjjasssu"}]]}
dur=lambda v:round(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'final_{v}.mp4']).decode()),1)
TG8={"method":"sendPhoto","params":{"chat_id":"@aicreator_n1","photo":U("tg_v08.jpg"),"caption":
"📱 03:33 — DAVOMI\n\nYo‘lakdan yana ovoz keldi: «O‘g‘lim, telefonni ko‘tar».\n\nMen telefonga emas, eshik tirqishiga qaradim. Yo‘lakda dadamning shippagi turardi — lekin ichida oyoq yo‘q edi.\n\nTelefon yana jiringladi. Ekranda: «Dadam». Qo‘ng‘iroqni ko‘tarmadim, faqat xabar yozdim: «Haqiqiy dadam bo‘lsang, kechki ovqatda nima yedik?»\n\nJavob darhol keldi: «Osh. Sen esa sabzini yemading».\n\nTo‘g‘ri edi. Lekin xabar yo‘lakdan emas, KO‘CHADAN yozilgan edi — darvoza oldidagi chiroq yonib turardi.\n\nEndi qaysi biri haqiqiy dadam: yo‘lakdagimi yoki ko‘chadagimi?\n\nSiz qaysi eshikni ochardingiz? Izohda yozing 👇\n#horror #qorqinchli",
"reply_markup":BTN}}
I=[(5,'v01','TIRNOQ','Horror','qoida/ogohlantirish 1-qism A/B',"Buvim aytardi: kechasi tirnoq olma! ✂️ 1-qism\nA yoki B? Izohda yoz va tunda tirnoq oladigan do'stingga yubor 👇\n#horror #qorqinchli #uzbek",None),
(6,'v02','ELEKTR POYEZD JUMBOG‘I','Jumboq','jumboq (MALIKA g‘olibi)',"Bu savolni faqat diqqatli odam topadi! 🚆\nAqlli do'stingni belgila — u ham topsin-chi 👇\n#jumboq #test #uzbek",None),
(7,'v03','QOROVUL: 3-B 2-QISM','Horror','2-qism (izohda 73% B)',"Qorovul 2-qism: izohlarda 73% B dedi — derazadan qochdim 🏫\nA yoki B? Izohda yoz va sinfdoshingga yubor 👇\n#horror #qorqinchli #uzbek",None),
(8,'v04','ONANING OSHI YOKI RESTORAN','A yoki B','A/B tanlov (hissiy)',"Umrbod faqat onangning oshi yoki dunyoning eng zo'r restoranlari? 🍛\nIzohda A yoki B yoz va bu videoni onangga yubor ❤️\n#tanlov #ona #uzbek",None),
(9,'v05','ARIQ BO‘YI','Horror','qoida/ogohlantirish 1-qism A/B',"Bobom aytardi: tunda ariq bo'yida ismingni chaqirishsa, javob berma! 🌙 1-qism\nA yoki B? Izohda yoz va qishloqdagi do'stingga yubor 👇\n#horror #qorqinchli #uzbek",None),
(10,'v06','3 QIZ JUMBOG‘I','Jumboq','jumboq (MALIKA g‘olibi)',"Oddiy oila savoli, lekin ko'pchilik xato qiladi! 👧👧👧\nOpa-singlingni belgila — u topa oladimi? 👇\n#jumboq #oila #uzbek",None),
(11,'v07','BUVIM TOPISHMOG‘I (TAJRIBA)','Jumboq','TAJRIBA: xalq topishmog‘i',"Buvimning topishmog'i: faqat 10% odam topadi! 👵\nJavobni izohda yoz va buvingga yubor 👇\n#topishmoq #buvi #uzbek",None),
(12,'v08','03:33 (DAVOMI TELEGRAMDA)','Horror','qoida/ogohlantirish + Telegram',"Dadam aytdi: telefoning 03:33 da jiringlasa, ko'tarma! 📱\nDavomi Telegramda, havola profilda 👆\n#horror #qorqinchli #uzbek",TG8),
(13,'v09','3 TABLETKA JUMBOG‘I','Jumboq','jumboq (MALIKA g‘olibi)',"Shifokorlar ham bu savolda o'ylanib qoladi! 💊\nShifokor do'stingni belgila — u topa oladimi? 👇\n#jumboq #test #uzbek",None),
(14,'v10','EMOJI MULTFILM (TAJRIBA)','Jumboq','TAJRIBA: emoji topishmoq',"Emojidan multfilmni top: 🐼🥋🍜\nIzohda yoz va multfilm ko'rib katta bo'lgan do'stingga yubor 👇\n#multfilm #bolalik #uzbek",None),
(15,'v11','KUNDUZ YOKI TUN','A yoki B','A/B tanlov',"Umrbod faqat kunduz yoki umrbod faqat tun? ☀️🌙\nIzohda A yoki B yoz va tunda uxlamaydigan do'stingga yubor 👇\n#tanlov #savol #uzbek",None),
(16,'v12','20 DAQIQADA MEHMON (CLAUDE)','Claude','Claude suhbat + Telegram',"Mehmonlar 20 daqiqada keladi — uy esa ostin-ustun! 🏠\nLike bosing! Shunday videolar Telegramda, havola profilda 👆\n#mehmon #oila #uzbek",None)]
skip=set(sys.argv[2:])
q={"date":D,"items":[{"slot":s,"id":v,"name":n,"type":t,"format":f,"sec":dur(v),"video_url":U(v+'.mp4'),"caption":c,"thumb_offset":1500,"tg_after":tg} for s,v,n,t,f,c,tg in I if v not in skip]}
json.dump(q,open(f'queue_{D}.json','w'),ensure_ascii=False,indent=1);print(len(q['items']))
