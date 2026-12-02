import json
S={}
S['v02']=dict(music='tense',spec={"hook":["DADANING SAVOLI:","KOʻPCHILIK ADASHADI!"],"bg":["#0a1a3a","#2a5ab0","#0a0a2a"],"who":{"e":"👨","label":"AHMADNING DADASI","sub":"4 TA OʻGʻLI BOR"},
 "slots":[{"e":"❄️","n":"QISH"},{"e":"🌸","n":"BAHOR"},{"e":"☀️","n":"YOZ"},{"e":"👦","n":"?"}],"answer":{"e":"👦","n":"AHMAD"},"wrong":{"e":"🍂","n":"KUZ"},
 "ask":["4-OʻGʻLINING","ISMI NIMA?"],"quoteQ":"Savolning oʻzida aytilgan: AHMADNING dadasi!","hl":"AHMADNING","ctaT":"ERTAGA YANA",
 "kw":["diqqatli","to'rtta","nima","kuz","ahmad!","ahmadning","izohda","belgila","obuna"]},
 lines=["Faqat diqqatli odamlar besh soniyada topadi!","Ahmadning dadasining to'rtta o'g'li bor.","Qish, Bahor, keyin Yoz.","To'rtinchi o'g'lining ismi nima?","Besh... to'rt... uch... ikki... bir!","Kuz dedingizmi? Yo'q!","To'g'ri javob: Ahmad!","Savolning o'zida aytilgan: Ahmadning dadasi!","Sen nima deding? Izohda yoz.","Diqqatli do'stingni belgila, u topa oladimi?","Ertaga yana yangi jumboq, obuna bo'l!"])
S['v04']=dict(music='quirky',spec={"hook":["EMOJIDAN","MAQOLNI TOP!"],"bg":["#0a2a1a","#1f8a5a","#0a1a2a"],"who":{"e":"🧩","label":"OʻZBEK MAQOLI","sub":"EMOJIDAN TOP"},
 "slots":[{"e":"👶","n":"BOLA"},{"e":"7️⃣","n":"YETTI"},{"e":"🏘️","n":"QOʻSHNI"},{"e":"❓","n":"?"}],"answer":{"e":"👨‍👩‍👦","n":"OTA-ONA"},"wrong":{"e":"🏠","n":"UY"},
 "ask":["MAQOLNING","OXIRI NIMA?"],"quoteQ":"Bir bolaga yetti qoʻshni OTA-ONA!","hl":"OTA-ONA","ctaT":"ERTAGA YANA",
 "kw":["maqolini","ziyrak","o'zbek","oxiri","uy","ota-ona!","izohda","belgila","obuna"]},
 lines=["Emojidan o'zbek maqolini top! Faqat ziyrak odam topadi.","Bu maqolni har bir o'zbek biladi.","Bola, yetti, keyin qo'shni...","Maqolning oxiri nima?","Besh... to'rt... uch... ikki... bir!","Uy dedingizmi? Yo'q!","To'g'ri javob: ota-ona!","Bir bolaga yetti qo'shni ota-ona!","Topdingmi? Izohda yoz.","Mahalladagi do'stingni belgila, u topa oladimi?","Ertaga yana emoji maqol, obuna bo'l!"])
S['v06']=dict(music='fun',spec={"hook":["SVET OʻCHDI:","90% XATO TOPADI!"],"bg":["#1a0a2a","#6a2ab0","#0a0a1a"],"who":{"e":"🕯️","label":"XONADA 5 SHAM","sub":"2 TASINI OʻCHIRDING"},
 "slots":[{"e":"🕯️","n":"1-SHAM"},{"e":"🕯️","n":"2-SHAM"},{"e":"🕯️","n":"3-SHAM"},{"e":"❓","n":"?"}],"answer":{"e":"2️⃣","n":"2 TA SHAM"},"wrong":{"e":"3️⃣","n":"UCHTA"},
 "ask":["ERTALAB NECHTA","SHAM QOLADI?"],"quoteQ":"Yonib turganlari erib tugaydi — faqat oʻchirilgan 2 TA SHAM qoladi!","hl":"2 TA SHAM","ctaT":"ERTAGA YANA",
 "kw":["svet","90","beshta","ikkitasini","nechta","uchta","ikkita!","erib","izohda","belgila","obuna"]},
 lines=["Svet o'chdi! Bu savolga 90 foiz odam xato javob beradi!","Xonada beshta sham yonib turibdi.","Sen esa ikkitasini puflab o'chirding.","Ertalab nechta sham qoladi?","Besh... to'rt... uch... ikki... bir!","Uchta dedingizmi? Yo'q!","To'g'ri javob: ikkita!","Yonib turgan shamlar erib tugaydi. Faqat o'chirilgan ikkitasi qoladi!","Sen nechta deding? Izohda raqamni yoz.","Aqlli do'stingni belgila, u topa oladimi?","Ertaga yana jumboq, obuna bo'l!"])
S['v08']=dict(music='tense',spec={"hook":["KIM SINDIRDI?","FAQAT 3% TOPADI!"],"bg":["#2a0a0a","#a03a2a","#1a0a0a"],"who":{"e":"🪟","label":"DERAZA SINDI","sub":"FAQAT 1 TASI ROST GAPIRDI"},
 "slots":[{"e":"👦","n":"ALI"},{"e":"🧒","n":"VALI"},{"e":"👧","n":"SORA"},{"e":"❓","n":"?"}],"answer":{"e":"👧","n":"SORA"},"wrong":{"e":"🧒","n":"VALI"},
 "ask":["DERAZANI KIM","SINDIRDI?"],"quoteQ":"Agar SORA sindirgan boʻlsa — faqat Vali rost gapirgan boʻladi!","hl":"SORA","ctaT":"ERTAGA YANA",
 "kw":["deraza","uch","bittasi","rost","sindirdi?","vali","sora!","izohda","belgila","obuna"]},
 lines=["Deraza sindi! Aybdorni faqat uch foiz odam topadi!","Uch bola bor, faqat bittasi rost gapiryapti.","Ali, Vali, keyin Sora.","Ali: Vali sindirdi. Vali: men emas. Sora: men emas. Kim sindirdi?","Besh... to'rt... uch... ikki... bir!","Vali dedingizmi? Yo'q!","To'g'ri javob: Sora!","Sora sindirgan bo'lsa, faqat Vali rost gapirgan bo'ladi!","Sen kim deding? Izohda yoz.","Detektiv do'stingni belgila, u topa oladimi?","Ertaga yana mantiqiy jumboq, obuna bo'l!"])
S['v10']=dict(music='lofi',spec={"hook":["BUVIMNING SAVOLI:","HAMMA ADASHADI!"],"bg":["#2a0a1a","#b0305a","#1a0a2a"],"who":{"e":"👵","label":"BUVIDA 3 OLMA","sub":"2 TASINI OLDING"},
 "slots":[{"e":"🍎","n":"1-OLMA"},{"e":"🍎","n":"2-OLMA"},{"e":"🍎","n":"3-OLMA"},{"e":"❓","n":"?"}],"answer":{"e":"2️⃣","n":"2 TA OLMA"},"wrong":{"e":"1️⃣","n":"BITTA"},
 "ask":["SENDA NECHTA","OLMA BOR?"],"quoteQ":"Savol buvida emas, SENDA nechta: oʻzing olgan 2 TA OLMA!","hl":"2 TA OLMA","ctaT":"ERTAGA YANA",
 "kw":["buvimning","adashadi","uchta","ikkitasini","senda","bitta","ikkita!","izohda","buvingga","obuna"]},
 lines=["Buvimning savoli: hamma birinchi marta adashadi!","Buvida uchta olma bor edi.","Bir, ikki, uch... sen ikkitasini olding.","Senda nechta olma bor?","Besh... to'rt... uch... ikki... bir!","Bitta dedingizmi? Yo'q!","To'g'ri javob: ikkita!","Savol buvida emas, senda nechta deb so'rayapti. O'zing olgan ikkita olma!","Sen nima deding? Izohda yoz.","Buvingga yoki do'stingga yubor, ular topa oladimi?","Ertaga yana jumboq, obuna bo'l!"])
sc=json.load(open('scripts.json')) if __import__('os').path.exists('scripts.json') else {}
for v,d in S.items():
    import os;os.makedirs(v,exist_ok=True);d['spec']['roles']=["hook","setup","fill","ask","count","wrong","answer","why","yesno","friend","cta"];d['spec']['tail']=1.8
    json.dump(d['spec'],open(f'{v}/spec.json','w'),ensure_ascii=False)
    open(f'{v}/lines.txt','w').write("\n".join(("0.15|" if i==0 else ("0.6|" if i in (4,5,6) else "0.3|"))+l for i,l in enumerate(d['lines']))+"\n")
    sc[v]={"type":"fun","music":d['music'],"lines":d['lines']}
json.dump(sc,open('scripts.json','w'),ensure_ascii=False,indent=1)
