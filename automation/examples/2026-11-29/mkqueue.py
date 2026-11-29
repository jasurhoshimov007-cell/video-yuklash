import json,sys,subprocess
SHA=sys.argv[1];D='2026-11-30';P='n30_'
U=lambda f:f"https://raw.githubusercontent.com/jasurhoshimov007-cell/video-yuklash/{SHA}/media/{P}{f}"
BTN={"inline_keyboard":[[{"text":"🎬 Video buyurtma qilish (faqat buyurtma uchun)","url":"https://t.me/Jjjjjasssu"}]]}
dur=lambda v:round(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'final_{v}.mp4']).decode()),1)
TG4={"method":"sendPhoto","params":{"chat_id":"@aicreator_n1","photo":U("tg_v04.jpg"),"caption":
"😨 ONAMNING OVOZI — YAKUNI\n\nOshxonadagi «onam» menga qarab turardi. Yuzi yo'q edi, lekin ovozi onamniki edi: «Bolam, choy soviyapti...»\n\nOrqamdan haqiqiy onam pichirladi: «Javob berma. U ismingni uch marta aytsa, seni olib ketadi».\n\nU ikkinchi marta ismimni aytdi. Men qo'limdagi chiroqni to'g'ri unga qaratdim.\n\nYorug'lik tushishi bilan u qora tutunga aylandi va derazadan chiqib ketdi. Stolda faqat ikkita piyola qoldi.\n\nErtalab onam aytdi: «Buvim ham bolaligida shunday kechani ko'rgan. U har gal choy bilan chaqiradi».\n\nO'sha kundan beri biz kechasi oshxonada choy qoldirmaymiz...\n\nSizningcha, u yana qaytadimi? Izohda yozing 👇\n#horror #qorqinchli",
"reply_markup":BTN}}
I=[(5,'v05','OILAVIY SURAT','Horror',"Oilaviy suratimizda 4 kishi edik. Bugun — 5 kishi 🖼 1-qism\nA yoki B? Izohda yoz va oilangga yubor 👇\n#horror #qorqinchli #uzbek",None),
(6,'v06','GUGURT JUMBOG‘I','Jumboq',"99% odam buni xato topadi! 🔥\nDo'stingni belgila — u topa oladimi? 👇\n#jumboq #test #uzbek",None),
(7,'v01','7-PALATA 2-QISM','Horror',"7-palata 2-qism: izohlarda 72% B dedi — hamshirani chaqirdim 🏥\nA yoki B? Izohda yoz va qo'rqoq do'stingga yubor 👇\n#horror #qorqinchli #uzbek",None),
(8,'v07','ONANING ENG KO‘P GAPI','Jang',"Onang eng ko'p qaysi gapni aytadi? 😂 1 izoh = 1 ovoz\nGapni izohda yozing va onangga yubor 👇\n#ona #kulgili #uzbek",None),
(9,'v02','DADAMNING QOIDASI 2-QISM','Horror',"Dadamning qoidasi 2-qism: qochdik... lekin «dadam» bizdan oldin uyga kelibdi 🚗\nA yoki B? Izohda yoz va dadangga yubor 👇\n#horror #qorqinchli #uzbek",None),
(10,'v08','QAYNONAM KELADI (OSH)','Claude',"Qaynonam 30 daqiqada keladi — birinchi marta osh damlayapman! 🍛\nLike bosing va kuyov do'stingizga yuboring 😂\n#osh #oila #uzbek",None),
(11,'v09','HAR BIR O‘ZBEK MEHMONDA','Har bir o‘zbek',"Har bir o'zbek mehmonga borganda shu 7 ishni qiladi! 🇺🇿\nNechtasini qilasiz? Mehmondo'st do'stingga yubor 👇\n#mehmon #kulgili #uzbek",None),
(12,'v03','ORTIQCHA PIYOLA YAKUN','Horror',"Ortiqcha piyola — yakun: derazadagi soya kim ekan? 🫖\nBuvisini sog'ingan do'stingga yubor ❤️\n#horror #buvi #uzbek",None),
(13,'v10','YOZ YOKI QISH','Kimni tanlaysiz',"Umrbod yoz yoki umrbod qish? ☀️❄️\nIzohda yozing va qishni yomon ko'radigan do'stingga yuboring 👇\n#tanlov #qish #uzbek",None),
(14,'v04','ONAMNING OVOZI 2-QISM','Horror',"Onamning ovozi 2-qism: oshxonadagi «onam»ning yuzi yo'q edi 😨\nYakuni Telegramda, havola profilda 👆\n#horror #qorqinchli #uzbek",TG4),
(15,'v11','MAHALLADAGI ENG ZO‘R ODAM','Jang',"Mahallangizdagi eng zo'r odam kim? 🏘 1 izoh = 1 ovoz\nIzohda yozing va mahalladoshingni belgila 👇\n#mahalla #kulgili #uzbek",None),
(16,'v12','UCHTA IKKI (DADAM + CLAUDE)','Claude',"Dadam majlisdan qaytdi — kundaligimda uchta ikki! 😱\nLike bosing! Shunday videolar Telegramda, havola profilda 👆\n#maktab #dada #uzbek",None)]
skip=set(sys.argv[2:])
q={"date":D,"items":[{"slot":s,"id":v,"name":n,"type":t,"sec":dur(v),"video_url":U(v+'.mp4'),"caption":c,"thumb_offset":1500,"tg_after":tg} for s,v,n,t,c,tg in I if v not in skip]}
json.dump(q,open(f'queue_{D}.json','w'),ensure_ascii=False,indent=1);print(len(q['items']))
