import json,sys,subprocess
SHA=sys.argv[1];D='2026-12-01';P='d01_'
U=lambda f:f"https://raw.githubusercontent.com/jasurhoshimov007-cell/video-yuklash/{SHA}/media/{P}{f}"
BTN={"inline_keyboard":[[{"text":"🎬 Video buyurtma qilish (faqat buyurtma uchun)","url":"https://t.me/Jjjjjasssu"}]]}
dur=lambda v:round(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'final_{v}.mp4']).decode()),1)
TG8={"method":"sendPhoto","params":{"chat_id":"@aicreator_n1","photo":U("tg_v08.jpg"),"caption":
"😨 KO‘ZGU — YAKUNI\n\nOrqamga o‘girildim. Eshikda buvim turardi, qo‘lida eski ro‘mol.\n\nU ro‘molni ko‘zguga tashladi va pichirladi: «Endi ismingni ayt. Lekin teskari».\n\nMen ismimni teskari aytdim: «RUSAJ».\n\nKo‘zgudagi «men» qotib qoldi va tutun kabi so‘nib ketdi. Oynada faqat qo‘l izi qoldi — ichki tomonda.\n\nBuvim aytdi: «U ovozingni olib, o‘rningga chiqmoqchi edi. Uchinchi marta u aytdi, sen emas — shuning uchun ulgurdik».\n\nO‘sha kundan beri ko‘zgum ustida ro‘mol turadi. Kechalari esa ba’zan ichkaridan taqillatishadi...\n\nSizningcha, u qaytadimi? Izohda yozing 👇\n#horror #qorqinchli",
"reply_markup":BTN}}
I=[(5,'v01','QOROVUL: 3-B SINF','Horror','qoida/ogohlantirish 1-qism A/B',"Qorovul bobo aytdi: kechqurun 3-B sinfga kirma! 🏫 1-qism\nA yoki B? Izohda yoz va sinfdoshingga yubor 👇\n#horror #qorqinchli #uzbek",None),
(6,'v02','POYGA JUMBOG‘I','Jumboq','jumboq (MALIKA g‘olibi)',"10 kishidan 9 tasi bu savolga xato javob beradi! 🏃\nDo'stingni belgila — u topa oladimi? 👇\n#jumboq #test #uzbek",None),
(7,'v03','OILAVIY SURAT 2-QISM','Horror','2-qism (izohda 74% B)',"Oilaviy surat 2-qism: izohlarda 74% B dedi — oilamga ko'rsatdim 🖼\nA yoki B? Izohda yoz va oilangga yubor 👇\n#horror #qorqinchli #uzbek",None),
(8,'v04','OSH YOKI SOMSA','Kimni tanlaysiz','tanlov (YOZ/QISH g‘olibi)',"Umrbod faqat osh yoki umrbod faqat somsa? 🍛🥟\nIzohda yozing va somsani yaxshi ko'radigan do'stingga yuboring 👇\n#tanlov #osh #uzbek",None),
(9,'v05','13-STOL','Horror','qoida/ogohlantirish 1-qism A/B',"Oshpaz aytdi: to'yda 13-stolga o'tirma! 🍽 1-qism\nA yoki B? Izohda yoz va to'yga boradigan do'stingga yubor 👇\n#horror #qorqinchli #uzbek",None),
(10,'v06','17 QO‘Y JUMBOG‘I','Jumboq','jumboq (MALIKA g‘olibi)',"Oddiy savol, lekin deyarli hamma adashadi! 🐑\nDo'stingni belgila — u topa oladimi? 👇\n#jumboq #test #uzbek",None),
(11,'v07','TELEFON YOKI SHIRINLIK (TAJRIBA)','A yoki B','TAJRIBA: A yoki B qaytdi',"1 oy telefonsiz yoki 1 oy shirinliksiz? 📵🍫\nIzohda A yoki B yoz va shirinxo'r do'stingga yubor 👇\n#tanlov #savol #uzbek",None),
(12,'v08','KO‘ZGU (YAKUNI TELEGRAMDA)','Horror','qoida/ogohlantirish + Telegram',"Buvim aytardi: kechasi ko'zguga qarab ismingni 3 marta aytma! 🪞\nYakuni Telegramda, havola profilda 👆\n#horror #qorqinchli #uzbek",TG8),
(13,'v09','MILLION YOKI MILLIARD','Kimni tanlaysiz','tanlov (YOZ/QISH g‘olibi)',"Har kuni 1 million so'm yoki hozir 1 milliard? 💰\nIzohda yozing va pulni tejay olmaydigan do'stingga yubor 👇\n#tanlov #pul #uzbek",None),
(14,'v10','28 KUN JUMBOG‘I','Jumboq','jumboq (MALIKA g‘olibi)',"Faqat 1% odam buni birinchi urinishda topadi! 📅\nDo'stingni belgila — u topa oladimi? 👇\n#jumboq #test #uzbek",None),
(15,'v11','5-SINF TESTI (TAJRIBA)','Jumboq','TAJRIBA: maktab/matematika testi',"5-sinf savoli: kattalarning 80% i xato qiladi! ✏️ 2 + 2 × 2 = ?\nJavobni izohda yoz va matematikachi do'stingni belgila 👇\n#test #matematika #uzbek",None),
(16,'v12','HAYDOVCHILIK IMTIHONI (CLAUDE)','Claude','Claude suhbat + Telegram',"Haydovchilik imtihoni 10 daqiqadan keyin — orqaga turishni bilmayman! 🚗\nLike bosing! Shunday videolar Telegramda, havola profilda 👆\n#haydovchi #imtihon #uzbek",None)]
skip=set(sys.argv[2:])
q={"date":D,"items":[{"slot":s,"id":v,"name":n,"type":t,"format":f,"sec":dur(v),"video_url":U(v+'.mp4'),"caption":c,"thumb_offset":1500,"tg_after":tg} for s,v,n,t,f,c,tg in I if v not in skip]}
json.dump(q,open(f'queue_{D}.json','w'),ensure_ascii=False,indent=1);print(len(q['items']))
