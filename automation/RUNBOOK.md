# Kunlik avtomatik ish (har kuni ~17:00, Toshkent; Instagram yuklash ERTASI kuni 05:00–16:00 har soatda)

## 0.00 BOTGA XABAR — QISQA VA ANIQ (egasi 2026-11-30, QAT'IY — HAMMA bo'limlardan ustun)
- Botga (TELEGRAM_CHAT_ID) ketadigan HAR xabar qisqa va aniq: ko'pi bilan 7 qator, har qatorda bitta fakt + raqam. Tahlil, tushuntirish, "nima qildim", video nomlari/soniyalari ro'yxati, kanal postlari ro'yxati YO'Q.
- Kunlik hisobot FAQAT `report.py` bilan (u o'zi qisqartiradi). Shakl:
  `✅ 12/12 video tayyor — ertaga 05:00–16:00` / `📅 sana` / `📤 Bugun chiqdi: N/M` / `👥 Obunachilar: N (+d)` / `🏆 Eng yaxshi: NOM — 188k ko'rish` / `💬 Izohlarga javob: N ta` / `⚠️ muammo (bo'lsa, 1 ibora)`.
- Muammo xabari (alert) 1 qator: `⚠️ <nima bo'ldi> — <oqibati>`. Muammo bo'lmasa alert yo'q.
- RUNBOOK'ning boshqa joylarida "hisobotga yozing" deyilgan tahlil va tafsilotlar (nima o'zgardi, kechagi natija, xulosa, story, obuna %, tur o'zgarishi, YouTube va h.k.) botga EMAS, `history.md` ga yoziladi. Botga faqat yuqoridagi qatorlar.

## 0.Y YANGI QOIDALAR (egasi 2026-12-01, QAT'IY — 0.0a/0.0b/1.x dagi zid joylardan USTUN; 03.12 videolaridan boshlab)
- Video yasashdan OLDIN o'qiladi: `.claude/skills/reels-qoidalar/SKILL.md` (2.1 HORROR = 3D BLOKLI, 3-bo'lim tekshiruv), `XATOLAR.md` (X1–X15, ishlatilgan mavzular, foydalanuvchi qarorlari).
- HORROR = 3D BLOKLI (egasi 2026-12-02; 2D ETALON BEKOR — XATOLAR.md X9–X12): `lib.js`+`hcommon.js`+`h3d.js`, namunalar `examples/2026-12-03/h0N_src.js`. 1-kadrda qahramon + 2 qatorli hook, katta ko'k subtitr, har 2–3 s yangi kadr. Oxiri: "SIZ NIMA QILARDINGIZ?" + OBUNA/LIKE tugmalari (`ctaEnd`) OXIRGI SAHNA USTIDA, jami ≤4,5 s — qora ekran YO'Q. "A yoki B" YO'Q. Caption 2-qatori: "[X] qilsangiz — obuna ➕, boshqa ish qilsangiz — like ❤️".
- 3D horror (2026-12-03): `boot({...,fovK:1.5})` (kamera yaqin bo'lsa qahramon kesiladi), kontakt-varaq `./sh3.sh vNN`, yotgan qahramon `yaw:0,lean:-PI/2`; horror caption 2-qatorida OBUNA/LIKE + "[kimga]ga yubor 📤" (XATOLAR X15). Yangi konteynerda avval `python3 -m pip install numpy edge-tts scipy`.
- Yasash: SKILL.md 2.1 "Yasash tartibi" (`tts.py` -> `prep.py` -> `vNN_src.js` -> `render.js sheet` (KO'R) -> `vdyn.py` -> `mk3d.sh` -> `loud.sh` -> `qc.py` PASS).
- Jumboq: har biri YANGI savol va YANGI hook (X13: hit nusxasi va "Faqat aqlli/diqqatli odamlar 5 soniyada topadi" takrori YO'Q).
- Har video mustaqil: "1-qism/2-qism", "davomi", "yakuni Telegramda" YO'Q (A/B ovozini sanash ham bekor). Reels va caption'da Telegram/reklama YO'Q, Claude/AI xizmat videolari YO'Q; `tg_after` = null.
- Tarkib (kuniga 12): 7 horror + 3 jumboq + 2 TAJRIBA. "1 izoh = 1 ovoz" kuniga ko'pi bilan 1 ta. (0.0a S3 2-qism talabi, S4 "format ko'pi bilan 4" va "Claude kamida 1", 0.0b G3 Telegram voronkasi BEKOR.)
- Jumboq: `tmpl2d_quiz.js` + Sardor ovozi (`qvoice.py`, kerak bo'lsa `pad.py` bilan 30 s), `fin.sh`.
- Har video navbatga qo'yilishidan oldin SKILL.md 3-bo'lim tekshiruvi + qc.py; `history.md` da "YANGI QOIDA" deb belgilanadi.
- 2026-12-04: 3D detektiv TAJRIBA 3 kunga to'xtatildi (XATOLAR X16); TAJRIBA o'rniga 3D "SEN NIMA QILASAN" (izohga 1/2/3) va emoji multfilm varianti. Telegram'ga promo video fayl bilan (`-F video=@media/...`), raw URL'ni Telegram ololmaydi. Quiz shablonida uzun matn `fitTxt` bilan.
- 2026-12-05: 2D quiz jumboq 3 kun yutqazdi (XATOLAR X17) — 3 jumboqdan kamida 1 tasi 3D formatda (namuna `examples/2026-12-06/v06_src.js`), 2D da 1-kadrda tuzoq javob. 3D render 2 parallel navbatda; commit va push ALOHIDA oddiy buyruqlar (murakkab sikl ruxsat tekshiruvida to'siladi). Kontakt-varaqda yotgan qahramon ko'rinmasa — karavotda o'tirgan poza.
- 2026-12-06: 3D jumboq (HAYDOVCHI 13.7k, 59 ulashish) yutdi, 2D quiz 4-kun yutqazdi (XATOLAR X18) — 3 jumboq HAMMASI 3D "diqqat tuzog'i" (namuna `examples/2026-12-08/v02,v06,v10_src.js`; 07.12 manbalari .gitignore sabab saqlanmagan). Render oldidan `vdyn.py` MAJBURIY (aks holda LRA FAIL). qc.py endi timing.json dagi bo'linish xatosini ham tekshiradi (fixtiming.py). Render navbati: `./lane.sh vA vB ...` (2 ta parallel), pgrep bilan kutish YO'Q.
- 2026-12-07: 3D jumboq yordamchilari `h3d.js` da (`qOpts`, `qBadge`, `qNote`, `qAsk`, `qEnd`, `emo`) + yangi rekvizitlar (velosiped, haykal `STONE`, tovuqxona, pianino, tegirmon, hammom+`steam`, mashina `cabin`, uylar, issiqxona, bo'ri). Kamera HOVLI/MAKTAB devori ichida bo'lsin (yard old devori z=6). Timing xatosida `gaps.py vNN` + `fixtiming.redo`. `.gitignore` naqshlari ildizga bog'langan — `examples/<sana>/` manbalari endi commit qilinadi. Hook'da aniq ob'ekt + joy (XATOLAR X19).

- 2026-12-11: survival "Sen nima qilasan (1/2/3)" 3 kunga to'xtatildi (XATOLAR X22); shaxsiy savolli jumboq ("senda nechta?") ulashishda eng yaxshi (Y6). Timing xatosini tuzatish endi bitta buyruq: `python3 fixb.py vNN 2:6.98-11.33 5:14.58-17.51` (`gaps.py` jimliklaridan; o'zgartirilgan gaplar so'z/s bilan chiqadi). Qisqa ovoz (<28 s): `vNN/tempo.txt` (0.93) + `prep.py` + `pad.py vNN i S`. Manbalar: `examples/2026-12-12/`.

- 2026-12-12: QORBOBO (mavsumiy Yangi yil horror) 22.9k — bayram/fasl mavzulari ko'paytiriladi (XATOLAR Y7); detal-test g'olib (Y8). Jumboqda ochiq savol YO'Q (X23). G'olib formulaning hook MATNI kechagi navbat bilan solishtiriladi (X24, G6). Qayta TTS qilinsa `prep.py` endi `voice_orig.wav` ni o'chiradi (aks holda vdyn eski ovozni ishlatardi). `walk()` y ni bosadi — balandlikda yurish: `{...walk(T), y: h + w.y}`. Manbalar: `examples/2026-12-13/`.

- 2026-12-10: 09–10.12 navbat fayli bo'lmagan (XATOLAR X20) — kunlik ish HAR KUNI navbatni push qilib, `YUKLA_DATE=<ertaga> YUKLA_HOUR=5 yukla.py item` bilan tekshirishi SHART (B5). qc.py endi 5+ so'zli gapda <0.25 s/so'z bo'linishni ham FAIL qiladi (`gaps.py` + `fixtiming.redo`). 9:16 kadr tor: qahramon kamera o'qidan ±3 birlikdan uzoq bo'lmasin, kamera bino/devor ichida bo'lmasin (kontakt-varaq). Manbalar: `examples/2026-12-11/`.

## 0.0 YUKLASH JADVALI (egasi 2026-11-28, QAT'IY — boshqa bo'limlardan ustun)
- Instagram'ga har kuni 05:00 dan 16:00 gacha (Toshkent) HAR SOATDA 1 TA Reels (kuniga 12 ta). Yuklashni rejali vazifaning soatlik qismi (`yukla.py`, HH:58 da) bajaradi.
- Kunlik ish (~17:00) Reels'ni YUKLAMAYDI va `create_video_post` ni CHAQIRMAYDI: 12 ta video tayyorlanadi, ular ERTAGA chiqadi.
- Har video barcha tekshiruvlardan (qc, langcheck, hookcheck, kontakt-varaq) o'tgach `media/` ga qo'shiladi va push qilinadi (`pub5.sh`, prefiks ertangi sana, masalan `n29_`). URL faqat commit SHA bilan: `https://raw.githubusercontent.com/jasurhoshimov007-cell/video-yuklash/<SHA>/media/<fayl>`; har URL `curl -sI` da 200.
- Navbat fayli `automation/queue/<ERTANGI SANA>.json`: `{"date":"YYYY-MM-DD","items":[{"slot":5,"id":"v01","name":"NOM","type":"Horror","sec":37.3,"video_url":"<SHA URL>","caption":"1-qator hook\n2-qator chaqiriq\n#heshteg #heshteg #uzbek","thumb_offset":1500,"tg_after":null}, ...]}`. slot 5..16, takrorsiz, jami 12. Bir xil tur ketma-ket kelmasin; izohdagi A/B ovoziga bog'liq seriya 1-qismlari ertalabki slotlarga.
- Reels'ga bog'liq Telegram kanal posti (horror davomi/yakuni, "natija Telegramda" so'rovnomasi) kunlik ishda YUBORILMAYDI: elementning `tg_after` maydoniga Bot API JSON (`{"method":"sendPhoto"|"sendPoll","params":{...buyurtma tugmasi bilan}}`) qilib yoziladi; soatlik qism Reels chiqishi bilan yuboradi.
- AI yangilik videolari, haftalik postlar va story kunlik ishda bajariladi; promo post va story uchun BUGUN allaqachon chiqqan Reels'lardan eng yaxshisi olinadi. Izohlarga javobni kunlik ish BERMAYDI (0.9: endi soatlik A bo'limi); hisobotga faqat bugun @jasur.ai_ bergan javoblar soni yoziladi ("Izohlarga javob: N ta").
- 16:00 dagi oxirgi yuklashdan keyin A bo'limi botga "✅ Hammasi yuklandi! N/12 ... 📅 sana 👥 Obunachilar" xabarini yuboradi (`yukla.py done`); kunlik hisobot uni takrorlamaydi.
- ISH TARMOG'I HAR KUNI O'ZGARISHI MUMKIN: har kungi sessiya o'ziga ruxsat berilgan boshqa tarmoqqa push qiladi. Shuning uchun ish ENG YANGI tarmoqdan (qaysi tarmoqda `automation/history.md` bor va oxirgi commit eng yangi bo'lsa — BAZA) boshlanadi: `git fetch origin <BAZA>` + `git checkout -B <sessiya tarmog'i> FETCH_HEAD`. Push faqat sessiya ruxsat bergan tarmoqqa (`ccr-be4dfb80-ltms6l` shart emas). Media ham shu tarmoqning `media/` papkasiga (`pub5.sh`, joriy tarmoqqa push qiladi).
- Navbat fayli python bilan tekshiriladi (JSON, slotlar 5..16 takrorsiz, har video/rasm URL 200, caption bo'sh emas), sessiya tarmog'iga push qilinadi va `YUKLA_DATE=<ertangi sana> YUKLA_HOUR=5 python3 -I yukla.py item` bilan tasdiqlanadi: JSON, `url_ok: true` va `branch` = push qilingan tarmoq chiqishi SHART (`yukla.py` navbatni hamma tarmoqlardan eng yangisini topadi). 4 urinish; o'tmasa hisobotda ⚠️ (ertangi yuklash ishlamaydi).
- Bugungi natija: `automation/queue/<BUGUN>.json` dagi videolardan nechtasi Instagram'ga chiqqanini Windsor get_data bilan sanang.
- Hisobot shakli 0.00 bo'yicha (`report.py`): sarlavha "✅ 12/12 video tayyor — ertaga 05:00–16:00" (kam bo'lsa "⚠️ N/12 ..."), "📤 Bugun chiqdi: N/M" (`posted_today`; bugungi navbat bo'lmasa yozilmaydi). Tahlilda reel turini navbat faylidan (slot) toping.

## 0.0a STRATEG TAHLILI (egasi 2026-11-29, QAT'IY — video yasashdan OLDIN, har kuni)
- S1. Windsor get_data (`instagram`, last_7dT): timestamp, media_caption, media_views, media_reel_avg_watch_time, media_reel_skip_rate, media_shares, media_saved, media_comments_count, media_like_count + `followers_count`. Har reelni navbat fayllaridagi (`automation/queue/*.json`, caption 1-qatori) tur/format/slot/uzunlik bilan bog'lang. Bugungi yosh reellar "soatiga ko'rish" bilan solishtiriladi.
- S2. Har video: ko'rish, ulashish % (shares/views), ushlab turish % (o'rt. tomosha/uzunlik), skip %. G'OLIB = ko'rish kunlik medianadan >= 2x yoki ulashish >= 1%. YUTQAZGAN = ko'rish < medianining yarmi yoki skip > 45%.
- S3. G'oliblar formulasi (format, hook turi, mavzu, chaqiriq, uzunlik, soat) `history.md` "G'oliblar" jadvaliga. Ertangi 12 tadan kamida 6 tasi g'olib formulalarining YANGI variantlari (yangi mavzu va hook matni; nusxa/qayta joylash TAQIQ). (2-qism talabi 0.Y bo'yicha BEKOR — har video mustaqil.)
- S4. (0.Y bo'yicha: 7 horror + 3 jumboq + 2 TAJRIBA; format chegarasi va Claude talabi BEKOR.) Jami 12; 2 ta slot TAJRIBA (navbatdagi `name` da "TAJRIBA"). Yutqazgan format kamayadi yoki 3 kunga to'xtaydi.
- S5. Yutqazgan sababi raqam bilan (skip > 45% -> hook zaif; o'rt. tomosha < 10 s -> ritm sekin; ulashish 0 -> ulashishga sabab yo'q; izoh ko'p/ko'rish kam -> mavzu tor) va ertangi videolarda tuzatilgani kontakt-varaq va qc bilan tekshiriladi.
- S6. Texnik xatolar (A bo'limi alertlari, qc_log, langcheck, ovoz/subtitr) ildizi KODDA tuzatiladi va `history.md` "Xatolar kitobi" ga yoziladi (sana | xato | sabab | tuzatish | qanday tekshiriladi); iloji bo'lsa qc.py ga avtomatik tekshiruv. Har kuni ish boshida shu kitob o'qiladi.
- S7. 3+ kunlik ma'lumotdan qaysi soatlar yaxshi ishlashini hisoblab, eng kuchli videolar o'sha soatlarga qo'yiladi.
- S8. Tahlil xulosasi faqat `history.md` ga; botga faqat `report.json` `top` ("NOM — 188k ko'rish").

## 0.0b O'SISH QOIDALARI (egasi 2026-11-28, QAT'IY — boshqa bo'limlardan ustun)
Asos — 26–27-noyabr: hech bir video 5 mingdan oshmadi, ulashish 0–16, o'rtacha tomosha 10–14 s. Portlaganlar keng mavzu va ko'p ulashish bilan: o'zga sayyoraliklar challenge 190k (10 277 ulashish), jumboq 36k (437), "o'zbek onasi gaplari" 26k, multfilm jangi 30k.
- G1. Mavzu keng, hammaga tanish: oila, ona, maktab, bolalik, to'y, mahalla, hayotiy vaziyat, jumboq. Tor mavzular (telefon/brend nomlari, biznes, AI texnikasi) YO'Q.
- G2. Isbotlangan formatlar (jumboq/test, "Har bir o'zbek ...", horror "qoida/ogohlantirish" seriyasi) 0.0a S3–S4 bo'yicha ko'paytiriladi; qolgan turlar natijaga qarab. (Eski qat'iy tarkib "horror 5, jang 2..." ESKIRDI — tarkibni har kuni strateg tahlili belgilaydi.)
- G3. (2026-12-01 dan BEKOR — 0.Y: Reels va caption'da Telegram chaqirig'i umuman yo'q.) ~~Reklama kam: Telegram chaqirig'i kuniga FAQAT 2 ta videoda — 1 horror ("davomi Telegramda") va 1 Claude (faqat oxirida; Claude videosi o'rtasidagi to'xtatish olib tashlanadi). Qolgan videolar va caption'larda faqat like/obuna/ulashish. Reels'da "pul ishlash", "xizmat", "buyurtma" so'zlari yo'q.
- G4. Har videoda ulashishga aniq sabab: "buni onangga/sinfdoshingga/do'stingga yubor", "do'stingni belgila — u topa oladimi?".
- G5. Birinchi 1 soniya: katta yozuvli savol yoki raqam + harakat; kadr har 2–3 s da almashadi; uzunlik ko'proq 30–33 s.
- G6. Bir xil shablon yoki hook 2 kun ketma-ket takrorlanmasin.
- G7. `history.md` da (botga emas) jami ulashish va o'rtacha tomosha vaqtini oldingi kun bilan solishtiring. Nishon: ulashish/ko'rish ≥ 1%, o'rtacha tomosha ≥ 15 s.

MAJBURIY: HAR BIR videoda (Instagram ham, kanal ham, reklama ham) ovozga sinxron KO'K subtitr (#3db4ff, qora kontur; kalit so'z sariq) bo'lsin (lib.js `drawSub`, har gap uchun). Subtitrsiz video joylanmaydi: yuklashdan oldin kadrlarda subtitr borligini tekshiring.

Egasi hech narsa qilmaydi. Savol bermang, oxirigacha o'zingiz bajaring. Egasiga faqat Telegram botga qisqa o'zbekcha hisobot yozing.

## 0. Tayyorgarlik
- Kod: `automation/` papkasi (0.0 dagi BAZA tarmog'i — eng yangisi). Ishchi papka sifatida scratchpad'dan foydalaning: `cp -r automation/* $WORK/`.
- Kalitlar muhitda: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` (egasining shaxsiy chati = hisobot), `GEMINI_API_KEY`.
- Kanal: `@aicreator_n1` (bot admin, post huquqi bor).
- Instagram: Windsor.ai connector `instagram`, akkaunt id `17841441055115940` (@jasur.ai_), action `create_video_post`.
- Skillar (faqat g'oya/ssenariy uchun, ularning blokli/Roblox vizual uslubi ISHLATILMAYDI; uslub 1.0-bo'limda): `anthropic-skills:3d-horror-videolar`, `anthropic-skills:izoh-ovoz-jangi-roblox`. CTA: like + obuna + izohdagi savol.
- `history.md` ni o'qing: u yerdagi mavzularni qaytarmang. Ish oxirida yangi mavzularni qo'shib, commit qilib push qiling.


## 0.1 Muhit eslatmalari (sinovda aniqlangan)
- Python'ni `/usr/local/bin/python3.13 -I` bilan ishga tushiring (oddiy `python3` da PIL buzuq nusxadan yuklanadi). Kerak bo'lsa: `/usr/local/bin/python3.13 -m pip install -q numpy scipy pillow`.
- Rasm va story'larda `host.png` pastki qismi tekis kesilib qolmasin: pastini gradient bilan xiralashtiring.
- `git push` da "push negotiation failed" ogohlantirishi chiqishi normal, push baribir o'tadi; URL ni `curl -sI` bilan tekshiring.

## 0.3 Egasi 2026-11-24 (kech) QAT'IY qoidalari
- **Har qanday video 40 soniyadan OSHMASIN. Uzunlik 30-40 s oralig'ida bo'lsin (30, 35, 40 s aralash, hammasi bir xil emas).** Horror ham 30-40 s (~65-85 so'z), boshqalar 30-40 s. Tayyor videoni `ffprobe` bilan tekshiring; 40 s dan oshsa matnni qisqartirib qayta yarating.
- **(0.0b G3 bo'yicha ESKIRDI: endi faqat 1 horror "davomi Telegramda")** ~~Horror videolardan 2 tasi~~ oxirida Telegram kanalni reklama qilib tugasin ("Shunday hikoyalar va AI yangiliklari uchun profildagi havola orqali Telegram kanalimizga o'ting!" + `endCard`/`subscribeBtn`). Qolgan 3 tasi odatiy cliffhanger/savol bilan tugaydi. Bu 1.1-bo'limdagi "davomi Telegramda" videosidan alohida emas: bittasi shu ikkisining ichida bo'lishi mumkin.
- **Qahramonda ko'k quloqchin/mikrofon YO'Q** (hamma videoda). `drawHost` da faqat `headset:true` berilsa chiziladi; hech qachon bermang.
- **Horror uchun yuklangan skillarni ishlating**: `anthropic-skills:qishloq-horror-2d` (2D tungi qishloq, 40-55 s -> 45 s ga qisqartiring), `anthropic-skills:3d-horror-videolar` (hikoya tuzilmasi, yovuz/joy/syujet g'oyalari). Skilldagi blokli/Roblox vizualni ISHLATILMAYDI, faqat ssenariy, struktura va g'oyalar. 5 horrordan kamida 1 tasi `qishloq-horror-2d` uslubida bo'lsin.
- **Hisobot**: faqat 0.00 bo'yicha qisqa `report.py` xabari (video nomlari va soniyalari botga YOZILMAYDI). Uzun matn yozmang.

## 0.4 STRATEG TSIKLI (egasi 2026-11-24, QAT'IY; 0.2 ning o'rniga ham shu amal qiladi)
Siz 10 yillik tajribali Instagram Reels strateg, tahlilchi va prodyuserisiz. Maqsad: 30 kunda 50 000+ obunachi, har video o'rtacha 100 000 ko'rish. Har video va har kun oldingisidan yaxshi bo'lsin. Format 9:16, 30-40 s, kuniga 12 ta, o'zbekcha.
1. **JURNAL**: `history.md` ni to'liq o'qing: "Qoidalar (o'rganilgan)" bo'limidagi qoidalarga amal qiling, ishlamaganni takrorlamang.
2. **TAHLIL** (Windsor `instagram` `get_data`, `media_*` maydonlari): kechagi (24 soatdan oshgan) va oxirgi 7 kun reellari: `media_views`, `media_reel_avg_watch_time` (ms), `media_reel_skip_rate` (dastlabki 3 s da tashlab ketish %), `media_saved`, `media_shares`, `media_comments_count`, `media_like_count`, `media_reel_total_interactions`. Yangi obunachi: `follower_count_1d` (user_insights) va `followers_count` (profil, bugungi jami). Turlarni (horror / jang / Claude suhbat / kimni tanlaysiz) alohida solishtiring; tur o'rtachasi va o'rtacha ushlab turish nisbati (avg_watch_time / video uzunligi) hisoblang.
3. **DIAGNOZ**: eng yaxshi 3 va eng yomon 3 reelning sababini yozing (hook, mavzu, uzunlik, ritm, ovoz, subtitr, chaqiriq, yuklash vaqti), FAQAT raqamlarga tayanib; taxminni "faraz" deb belgilang.
4. **QAROR**: yaxshi tur/uslubni ko'paytiring, yomonini o'zgartiring (0.2-bo'limdagi 40% qoidasi). Ko'p ko'rilgan videolarda nima borligini aniqlab (hook turi, mavzu, ovoz, ritm) bugungi videolarga qo'llang.
5. **YASASH**: toza va emotsiyali ovoz (emotsiya FAQAT o'zbekcha matn orqali: qisqa gaplar, "!", "?", "..." pauzalar, so'roq va undov), to'g'ri o'zbekcha talaffuz va imlo, o'qiladigan subtitr, birinchi 3 soniya maksimal kuchli (katta matn/raqam + ovozli zarba + harakat; `hookcheck.py` majburiy), oxirida izoh/ulashish chaqirig'i.
6. **TEKSHIRUV** (yuklashdan oldin, har video): **`python3 langcheck.py vNN ...` MAJBURIY** (butun ovozni tinglab, faqat o'zbekcha ekanini va boshi matnga mosligini tekshiradi; "XATO" chiqsa video YUKLANMAYDI, ovozni qayta yarating; API limitida kutib qayta urinadi). `tts.py` "OGOHLANTIRISH: ovoz kutilganidan uzun" desa ham shu tekshiruv. Keyin: ovoz (kesilish, shovqin, baland-pastlik), subtitr (ovozga sinxron, imlo), talaffuz, uzunlik (<=40 s), format 1080x1920, kontakt-varaq. Xato bo'lsa tuzatib qayta yarating.
7. **YUKLASH**: Windsor, qisqa sarlavha (1.-bo'lim qoidasi) + 3-5 ta mavzuga mos heshteg.
8. **JURNAL**: `history.md` ga sana, har video (mavzu/tur/uslub/uzunlik), nimani o'zgartirdingiz, faraz, KECHAGI videolarning 24 soatdan keyingi natijasi, xulosa va yangi qoida ("Qoidalar (o'rganilgan)" ga) yozing. Xato qilsangiz, sababini va qoidasini qo'shing. Commit va push.
- Qoidalar: begona musiqa/tasvir yo'q, grafik zo'ravonlik yo'q, imlo/talaffuz xatosi yo'q, natijani kafolatlamang, faqat ma'lumotga tayaning.
- **Hisobot**: 0.00 bo'yicha qisqa (`report.py`: `followers`, `followers_delta`, `posted_today`, `top`, `replies`, `problems`). 5 qatorlik tahlil (nima qildim, nima o'zgardi, kechagi natija, xulosa, ertaga) botga EMAS, `history.md` ga yoziladi.
- **Ovoz (egasi: bugungi ovoz yaxshi, lekin har kuni oldingisidan yaxshiroq bo'lsin):** botga qo'shimcha video YUBORMANG. Ovozni o'zingiz tahlil qiling (ohang, tempo, pauza, urg'u, emotsiya, talaffuz) va har kuni bitta aniq yaxshilanish qo'llang; jurnalga yozing.
- Ovoz: har videoda emotsiya (horror: past, sekin, taranglik; jang/kimni tanlaysiz: baland energiya, tez tempo; Claude: odam hayajonli, Claude iliq). Ovoz sifati pastligi (robotlik, noto'g'ri urg'u) bo'lsa, `tts_lines` da imlo/urg'uni tuzatib qayta yarating yoki boshqa modelni sinang.

## 0.5 Instagram Story (har kuni, egasi 2026-11-24)
- Har kuni **2 ta story** (Windsor `create_story`): (1) kunning eng yaxshi/yangi Reels'idan 15-30 s qirqim (`ffmpeg -t`, 9:16, 3-60 s, MP4) yoki hook kadri + "Yangi video chiqdi, profilga kiring" matni; (2) savol/ovoz kartasi (rasm JPEG, 9:16): "A yoki B?", "Qaysi horror yoqdi?" va h.k., oxirida @jasur.ai_ va Telegram kanal havolasi eslatmasi. Har kuni story mavzusi boshqa bo'lsin.
- Story ochiq URL'dan (media papka) yuklanadi, xuddi Reels kabi. Highlights'ga qo'shishni API qilolmaydi: egasi Instagram ilovasida qo'lda qo'shadi. Story'ni O'CHIRMANG.
- Story natijasi botga yozilmaydi (0.00), faqat `history.md` ga.

## 0.6 Musiqa va sound effect (egasi 2026-11-24)
- Har videoga tur va kayfiyatga mos ORIGINAL musiqa va SFX (`mix.py`, numpy bilan o'zimiz sintez qilamiz: mualliflik huquqi muammosi yo'q). Horror: past drone, tik-tak, shitirlash, zarba; jang/kimni tanlaysiz: tez ritmik beat, "ding", tovush zarbalari; Claude: yengil, quvnoq melodiya, "pop" va "click".
- Har kuni musiqa va SFX oldingi kundan boshqacha va boyroq bo'lsin (tempo, tonallik, qatlamlar), ovoz (ovoz yetakchi) ustidan bosmasin: musiqa -22..-18 LUFS ostida, ovoz aniq eshitilsin. Birinchi 3 soniyada zarba/whoosh bilan hook kuchaytirilsin.
- **Mosligi va joyida bo'lishi MAJBURIY:** har SFX voqea bilan bir vaqtda (eshik ochilishi, telefon xabari, zarba, tugma bosilishi, kartaning ochilishi), keraksiz joyga qo'yilmasin; musiqa kayfiyatga mos va hikoya bilan o'zgarsin (taranglik oshganda kuchayadi, pauzada tinadi). Tekshiruvda har SFX vaqtini sahna bilan solishtiring, mos kelmasa tuzating.
- Internetdan tayyor musiqa/SFX yuklamang (litsenziya xavfi), faqat o'zimiz yaratganlari.

## 0.7 TIL, MUSIQA VA O'ZINI O'ZI TUZATISH TIZIMI (egasi 2026-11-25, QAT'IY)
- **Video tili FAQAT O'ZBEKCHA.** Ovozda bitta ham inglizcha (yoki boshqa tildagi) gap bo'lmasin. TTS matniga inglizcha yo'riq qo'shilmaydi. `langcheck.py` tekshiradi.
- **Musiqa videoga mos tanlanadi** (`scripts.json` da `"music"`): horror -> `horror` (drone+tik-tak), `musicbox` (buzilgan musiqa qutisi: bolalik, uy, qo'g'irchoq), `strings` (o'sib boruvchi torlar: kuzatish, yaqinlashish); jang -> `epic`; kimni tanlaysiz -> `tense`; Claude suhbat -> `lofi`; kulgili/quvnoq -> `fun`. Bir kunda bir xil musiqa ketma-ket 2 videoda takrorlanmasin. Hammasi original sintez (`mix.py`), internetdan musiqa yuklanmaydi (mualliflik huquqi: Instagram ovozni o'chiradi).
- **Sifat darvozasi (MAJBURIY):** har video uchun `python3 qc.py vNN` (uzunlik 30-40 s, 1080x1920, bitreyt, balandlik -14 LUFS, ovoz-musiqa farqi >=16 dB, ovoz dinamikasi LRA>=3, 1-kadr yorug' va matnli, hook, til). **FAIL bo'lsa yuklamang:** ko'rsatilgan sababni tuzating, qayta render/mix qiling, qc'ni qayta ishga tushiring (2 urinish; o'tmasa o'tkazib yuboring va hisobotga yozing).
- **O'zini o'zi tuzatish halqasi (har kuni):** (1) ish boshida `qc_log.md` va `history.md` qoidalarini o'qing; (2) kechagi qc xatolari va Instagram natijasidan (ko'rish, skip %, o'rtacha tomosha) eng katta 2 ta muammoni tanlang va BUGUN kodda (`lib2d.js`, `mix.py`, shablonlar) tuzating, faqat qoida yozish bilan cheklanmang; (3) 2 marta takrorlangan qc xatosi `history.md` "Qoidalar (o'rganilgan)" ga qoida bo'ladi va `qc.py` ga yangi tekshiruv sifatida qo'shiladi; (4) har kuni kamida 1 ta o'lchanadigan yaxshilanish (masalan skip % kamaydi, o'rtacha tomosha oshdi) hisobotning "Nima o'zgardi" qatorida raqam bilan yoziladi.

## 0.8 HORROR = ROBLOX USLUBI (egasi 2026-11-25, QAT'IY; 1.0 dagi taqiqni HORROR uchun bekor qiladi)
- Barcha 5 horror **Roblox o'yini uslubidagi blokli 3D** (`lib.js` Three.js dvigateli, skillar: `anthropic-skills:blocky-horror-shorts`, `anthropic-skills:3d-horror-videolar`). Boshqa turlar (jang, kimni tanlaysiz, Claude) 2D da qoladi.
- Namuna: egasi yuborgan reference videolar (`reference_analysis.md` ga qo'shilgan): haqiqiy Roblox ko'rinishi — yumshoq kechki yorug'lik, tuman, qor, fonar, hajmli xona (stol, divan, zina, eshik), yaqin kadrlar (yuz emotsiyasi: ko'zlar katta, og'iz ochiq), telefon UI (xarita, xabar, soat "11:47 PM"), qoida yozuvi ("RULE: ..."), uzun qora siluet-yovuz, oxirida savol kartasi ("Nima qilishi kerak? A / B").
- **Harakatlar tabiiy**: yurish sikli (qo'l-oyoq qarama-qarshi tebranadi, tana yengil sakraydi), bosh burilishi, eshik sekin ochilishi, kamera qahramonga ergashadi (dolly/pan), har 2-3 s da kadr almashadi, qotib turgan kadr bo'lmasin.
- Subtitr ko'k (#3db4ff) qoladi, o'zbekcha ovoz, 30-40 s.
- **Horror musiqasi**: FAQAT 2026-11-26 kuni barcha 5 horrorda egasi yuborgan trek `music/depreshot.mp3` (original, `"music":"file:depreshot"`, `"music_start":12`). **2026-11-27 dan boshlab bu trek (va `depreshot_inst`) ISHLATILMAYDI**: horrorda `horror` (drone+tik-tak) yoki `strings`/`musicbox`.
- **OBUNA — ENG ASOSIY MAQSAD** (egasi: "ko'rgan odamlarning 90 % obuna bo'lsin"): har horror **serial** bo'lsin (1-qism, 2-qism...: davomi ERTAGA shu sahifada), oxirida A/B savol + "Natija va davomi ertaga — o'tkazib yubormaslik uchun HOZIR obuna bo'ling!" (`subscribeBtn` animatsiyasi). Hook'dan keyin 8-12 s da ham qisqa eslatma ("Oxirigacha ko'ring, obuna bo'ling"). Obuna konversiyasini kuzating (`follower_count_1d` / kunlik ko'rish) va hisobotda foiz bilan yozing.

## 0.9 Izohlarga javob (egasi 2026-11-25, tasdiqsiz, har kuni)
- **YANGILANDI (egasi 2026-11-28): izohlarga javob endi har soatlik yuklashdan keyin (rejali vazifaning A bo'limi, `yukla.py pick`), 1 martada 15 tagacha, har izoh `comment_id % 12` bo'yicha bitta soatga tegishli. Kunlik ish (B) izohlarga javob BERMAYDI.** Quyidagi uslub qoidalari (qisqa, mos, 8+ shablon, haqorat/spam -> hide, hech qachon o'chirmaslik) A bo'limi uchun amal qiladi; kunlik 150 va `replied_comments.txt` ga yozish qoidalari eskirdi (A repoga yozmaydi).
- Windsor `instagram` `get_data` (`comment_id`, `comment_text`, `comment_username`, `comment_parent_id`, `comment_timestamp`, `media_id`, `media_caption`; oxirgi 30 kun) bilan javobsiz top-level izohlarni toping (javob berilganlarini `replied_comments.txt` dan tekshiring, `comment_parent_id` bo'sh bo'lganlari).
- Har biriga `reply_to_comment` bilan QISQA o'zbekcha javob (1 gap, emoji bilan): izoh mazmuniga mos va rahmat + obuna chaqirig'i. Masalan: "Rahmat! 🙏 Davomi ertaga, obuna bo'ling!", "Zo'r tanlov! 🔥 Obuna bo'ling, yangi jang ertaga!", "To'g'ri topdingiz 😄 Rahmat, obunani unutmang!". Bir xil matnni ketma-ket takrorlamang (spam deb hisoblanadi): kamida 8 xil shablonni aylantiring va izohdagi so'zni (ism, tanlov, raqam) ishlating.
- Kuniga ko'pi bilan 150 ta javob (Instagram cheklovi), avval eng yangi va eng ko'p izohli reellar; eski izohlarga ham har kuni navbat bilan (eng yangisidan eskisiga) javob bering, toki hammasiga yetguncha.
- Haqorat, spam, reklama, siyosat yoki din izohlari: javob BERMANG, `hide_comment` bilan yashiring. Hech qachon izohni O'CHIRMANG.
- Javob berilgan `comment_id` larni `replied_comments.txt` ga yozib commit qiling. Hisobotga bitta qator: "Izohlarga javob: N ta".

## 1.1 Yangi qoidalar (egasi 2026-11-23 da tasdiqlagan, QAT'IY)
- **Horror/sirli (5 ta/kun): 2D flat-vector uslub**, uzunligi **30-40 s** (kerak: ~65-85 so'z), AI ovoz. Dvigatel: `lib2d.js` (+ `page2d.html`, `render2d.js` o'rniga `render.js` ni `page2d.html` bilan ishlating: `node render2d.js vNN sheet|full`). Namuna: `examples/h01_2d_horror.js` ("RAQAMIM"). Doimiy hikoyachi qahramon `drawHost` (nomi Jasur, SOQOLSIZ — egasi talabi), pastda @jasur.ai_, subtitr ko'k, kalit so'z (`kw`) sariq, UI maketlari (telefon `scenePhone`, CCTV `cctv`, taymer, TV ogohlantirish, xarita — kerak bo'lsa `lib2d.js` ga qo'shing), "sen/men" hikoyasi, vaqt/raqam bilan hook, oxirida cliffhanger.
- Ovoz uchun kadrlar ro'yxati: `ENVA` (ovoz amplitudasi, `env.json`) bilan qahramon og'zi harakatlanadi: har horror uchun `h01` dagi kabi `env.json` yarating.
- **Telegram voronkasi (har kuni):**
  1. Horrorlardan **1 tasi** eng qiziq joyda uziladi: oxirida "Davomi Telegram kanalimizda!" (`endCard`) + "OBUNA BO'LINDI ✓" (`subscribeBtn`). Shu kuni kanalga uning DAVOMI/YAKUNI joylanadi (matn 6-10 gap + videodan kadr rasmi), tugma bilan.
  2. A yoki B savol-javoblardan **1 tasi**: oxirida "Natija Telegram kanalimizda!". Shu kuni kanalga o'sha savol `sendPoll` (anonim, A va B variant) bilan joylanadi: kanalga kirgan odam ovoz beradi va natijani ko'radi.
  3. **AI yangilik videolari (Instagram 2 + kanal 2)**: oxirida Telegram kanalimiz reklamasi ("Har kuni AI yangiliklari va darslar, profildagi havola").
- A yoki B savol-javob: 2D (`tmpl2d_ab.js`), VS ekrani, 30-40 s, oxirida "Siz qaysi birini tanlaysiz? Izohda A yoki B yozing". Mavzu: umumiy + o'zbek hayotiga yaqin aralash, har kuni oldingidan qiziqarliroq (history.md ni tekshiring).
- **Kanal reklamasi videolari (1 ta/kun; to'g'ridan-to'g'ri 'xizmat sotish' reklamasi qilmang: tomoshabin tashlab ketadi, reklama hikoya ichida bo'lsin)**: 2D, 20-26 s, namuna `examples/r01_ad_2d.js` (hook mavzusi har kuni yangi: 1 kunlik prezident/milliarder/robot..., siyosatchi va partiyasiz; keyin qahramon `drawHost` pastda, `igProfile` (havola), `tgChannelCard`, `subscribeBtn`). Ovoz turi `fun`. Matn: hook, shunday videolar kerakmi/yasashni o'rganasizmi, profildagi havola -> Telegram, AI bilan pul ishlash/video yasash/AI yangiliklari, obuna+like+fikr.
- Barcha videolar `reference_analysis.md` talablariga mos bo'lsin (hook, UI maketlari, doimiy qahramon, cliffhanger).

## 1.0 USLUB QOIDASI (egasi 2026-11-23, QAT'IY)
- **Roblox / blokli (kubik) uslub HORRORDAN TASHQARI taqiqlangan (horror uchun 0.8-bo'limga qarang).** Faqat: (1) 2D flat-vector (`lib2d.js`) yoki (2) 3D Pixar-uslubidagi qahramon rasmi (`host.png`, AI yangilik videolarida). `lib.js` dagi blokli 3D sahnalari (`drawChar`, `room`...) ishlatilmaydi; `examples/v01-v10.js` ESKI blokli videolar edi: nusxa olmang.
- AI yangilik videolari (Instagram va kanal): `host.png` (3D rasm qahramon) + `ai_lib.js` kartalari.

## 0.2 Kecha natijasi -> bugungi tarkib (har kuni, ishni boshlashdan oldin)
- Windsor `instagram` `get_data` (maydonlar: `timestamp`, `media_permalink`, `media_views`, `media_reach`, `media_like_count`, `media_comments_count`, `media_shares`, `media_saved`; oxirgi 2-3 kun, story'siz) bilan kechagi/oldingi reellar natijasini oling. Skip foizi mavjud emas: ko'rish, izoh, ulashish, saqlash bilan baholang. Reel turini `history.md` dagi tartibdan toping (yuklash vaqti tartibi).
- `history.md` ga har reel uchun bitta qator yozing: nom | tur | uslub | ko'rish | like | izoh | ulashish. Har turning o'rtacha ko'rishini hisoblang.
- Qoida: turning o'rtacha ko'rishi umumiy o'rtachaning 40% idan past bo'lsa va 2 kun ketma-ket shunday bo'lsa, uni 1 taga kamaytiring va eng yaxshi tur (ko'rish+izoh+ulashish) ni 1 taga ko'paytiring. Jami 18 dan oshmasin. O'zgarishni hisobotga yozing.
- Tomoshabin tashlab ketgan uslublar (past ko'rish) takrorlanmasin: bir xil sahna/qahramon pozasi/hook 2 kun qaytmasin.

## 1.1b Sifat qoidalari (2026-11-24 tahlilidan)
- Instagram'ga yuboriladigan video bitreyti kamida ~3 Mbit/s bo'lsin (crf <= 23). Kecha crf 27 (0.6-0.9 Mbit/s) ishlatildi: tasvir xiralashdi. Repo hajmini tejash uchun media papkasini har kuni tozalang (git rm), bitrayt pastlatmang.
- **Har reelda bitta asosiy harakat chaqirig'i** (izohda A/B yozing, davomi Telegramda, saqlang yoki ulashing) + qisqa like/obuna. Serial qismlari o'zi tushunarli bo'lsin, "oldingi qismda..." bilan boshlanmasin.
- **Qahramon ko'zi doim ko'rinsin** (qorachiq bilan). `drawHost` da `look` faqat raqam (-1..1); rang palitrasi `pal` orqali beriladi. Kontakt-varaqda ko'zsiz (oq doira yoki bo'sh) qahramon bo'lsa, tuzatmasdan joylamang.
- Matn (hook, sarlavha, variant nomi) ekran kengligiga sig'sin: uzun matnni avtomatik kichraytiring (A yoki B hook'i kecha kesilib qolgan).
- Horror 2D: bitta joyda (masalan faqat zinapoya) o'tmasin: kamida 4 xil sahna/ob'ekt (xona, telefon/ekran, koridor, tashqari...), hikoyachi qahramon kamida 5 kadrda ko'rinsin.
- Claude suhbat 3 videosi bir-biriga o'xshamasin: har birida boshqa joy (ofis, shifoxona, uy, auditoriya...), boshqa qo'shimcha ob'ektlar.
- AI yangilik: birinchi kadrda aniq natija/raqam/savol ("1 mln token narxi 5 baravar tushdi!"), faqat nom emas.

## 1.3 Claude suhbat videosi qoidalari
- **Claude qahramoni** = pikselli apelsin-rang qisqichbaqa (`claude.png`, `drawClaude2d` shunga mos chizadi: ikkita qora kvadrat ko'z, yon qo'llar, 4 oyoq). Boshqa shaklda chizmang. Sahna `SPEC.scene` bilan (`desk` yoki `space`; yangi sahnalarni `tmpl2d_claude.js` ga qo'shing). Namuna: `examples/claude_space_spec.json` (kosmik stantsiya, kislorod).
- Qahramon: egasi yuborgan rasm `claude.png` (agar yo'q bo'lsa `drawClaude2d`). Har safar BOSHQA muhit (ofis, shifoxona, maktab, kosmos, oshxona...), BOSHQA muammo, BOSHQA stil; odam qahramoni va kasbi ham har kuni yangi.
- **(0.0b G3: BEKOR QILINDI — o'rtadagi to'xtatish yo'q; Telegram chaqirig'i faqat 1 Claude videosining oxirida, ikkinchisida faqat like/obuna/ulashish)** ~~Video o'rtasida~~ Claude to'xtaydi: "To'xtang! Davom etishdan oldin Telegram kanalimizga o'tib oling, u yerda AI yangiliklari va darslar bor!" va hikoya davom etadi.
- **Oxirida**: "Sizga ham shunday videolar, slayd yasash yoki AI yangiliklari kerak bo'lsa, profildagi havola orqali Telegram kanalimizga o'ting!" + obuna/like.

## 1.4a Tayyor shablonlar (sinovdan o'tgan, 2026-11-24)
- `tmpl2d_battle.js` (+`examples/battle_spec_example.json`): izoh=ovoz jang. `tmpl2d_choice.js` (+`examples/choice_spec_example.json`): poyezd dilemmasi; boshqa dilemma/taqqoslash (Ronaldo-Messi va h.k.) uchun yangi sahna yozing (`sceneTracks` o'rniga), qolgan tuzilma bir xil. `examples/h2d_camp_horror.js`: yangi joy/stil horror namunasi (`sceneCamp`, `sceneTentIn`). Horror uchun HAR KUNI yangi sahna funksiyalari yozing (joy, muhit, rang, stil boshqa bo'lsin).
- TTS: `tts.py` 4 ta modelni sinaydi (3.8-flash, 2.5-flash, 3.8-flash-lite, 3.1-flash-preview); barchasi Algenib ovozi.

## 1.4 Kimni tanlaysiz (2 ta/kun) va izoh=ovoz jang (3 ta/kun)
- **Egasi 2026-11-24 javoblari (QAT'IY):** "Kimni tanlaysiz" mavzulari xilma-xil bo'lsin (pul yoki do'st, ona yoki sevgan, kasb tanlash, futbol va h.k.), faqat poyezd emas. Futbolchilar (Ronaldo/Messi va h.k.) YUZsiz chiziladi, lekin tomoshabin tanishi uchun forma ranglari va raqami (Ronaldo: qizil-yashil Portugaliya 7; Messi: ko'k-oq Argentina 10), ism yozuvi bilan. Jadval/dilemma qahramoni: bizning Jasur (`drawHost`), chopon/do'ppi emas.
- **Ovoz (2026-11-25 TUZATILDI):** TTS matniga hech qanday inglizcha yo'riq/`style` qo'shmang: TTS uni ovoz chiqarib o'qib yuborishi mumkin (videolar inglizcha boshlanish xavfi). Emotsiya faqat o'zbekcha matn, tinish belgilari va "..." pauzalar bilan. `tts.py` `style` ni e'tiborsiz qoldiradi.
- **Instagram'dagi hech bir videoni egasining ruxsatisiz O'CHIRMANG** (qat'iy taqiq).
- Kimni tanlaysiz: kuchli hissiy yoki futbol/pop-madaniyat dilemmasi (poyezd oldida sevgan qiz va ona; Ronaldo yoki Messi; 1 mln yoki do'st...). Zo'ravonlik/qon ko'rsatilmaydi, siyosat/din yo'q. Oxirida "Siz kimni tanlaysiz? Izohda yozing, obuna bo'ling, like bosing".
- Izoh=ovoz jang: 8 ishtirokchi kartasi birma-bir ochiladi, "1 izoh = 1 ovoz", "do'stingizni chaqiring", "faqat 3 tasi finalga chiqadi", oxirida 3 tugma. Namuna tuzilma: `izoh-ovoz-jangi-roblox` skill jadvali (faqat jadval, vizual uslub 2D).

## 1.2 Shablonlar va xavfsizlik qoidalari (sinovdan o'tgan)
- **A yoki B** (`tmpl2d_ab.js`, 2D flat-vector, `render2d.js`): `vNN/spec.json` ({A:{label,emoji},B:{label,emoji},roles:[har gap uchun hook|A|B|choose|comment|natija|cta],hookBig}) va `scripts.json` (type fun) yarating; `cp tmpl2d_ab.js vNN.js`. Namuna: `examples/ab_spec_example.json`. Matn 75-85 so'z (30-38 s). `roles` dagi `natija` faqat 1 ta videoda ("Natija Telegram kanalimizda!"), qolganlarida o'rniga `comment`. SAXTA foiz/natija ko'rsatmang.
- **Claude suhbat** (`tmpl2d_claude.js`, 2D flat-vector, `render2d.js`; Claude personaji `drawClaude2d`, stol `deskBack`/`deskFront`; odam `drawHost` + `look:{hood,hair,skin}` bilan har kuni boshqa ko'rinish): `spec.json` ({speakers:["H","C",..],moods:[...],look,shirt,wide:[...],hookBig,hookSub,alert}); `scripts.json`da `"dialog":true,"speakers":["Q"/"C",...]` (Q = odam Algenib, C = Claude Kore; multi-speaker TTS faqat gemini-2.5-flash-preview-tts da ishlaydi, 3.8 da 400 xato beradi). Namuna: `examples/claude_spec_example.json`. Matn 75-90 so'z (35-45 s).
- **Birinchi 3 soniya testi (majburiy)**: har video tayyor bo'lgach `python3 hookcheck.py final.mp4`. "HOOK MUAMMO" chiqsa, birinchi shotni kuchaytiring (katta matn/raqam, tez harakat, ovozli zarba) va qayta render qiling. 1-kadr hech qachon qora/bo'sh bo'lmasin.
- **Sahna sinovi (majburiy)**: har videoning `node render.js vNN sheet` kontakt-varag'ini ko'ring; qahramon ko'rinmasa, matn kesilsa yoki kadr bo'sh bo'lsa, tuzating.
- **Xato tutish**: bitta video 2 urinishda chiqmasa uni o'tkazib yuboring va hisobotga yozing; butun ishni to'xtatmang. TTS 400 xatosi: boshqa modelga o'ting (`tts.py` o'zi qiladi). Kunlik TTS limiti tugasa `tts.py` 08:00 UTC gacha (<=2 soat) kutadi.
- Ovoz uzunligi nishoni: 1 so'z ~0.45 s (pauzalar bilan). Horror 65-85 so'z (30-40 s).

## 1. Instagram: 12 ta video (avval shu; yuklash 0.0 bo'yicha ertaga)
- Talablar: `instagram_prompt.md` (qat'iy).
- Trend: boshlashdan oldin WebSearch bilan shu haftaning Instagram Reels / TikTok trendlarini (formatlar, hook'lar, mavzular, O'zbekiston va dunyo bo'yicha) qidiring va bugungi 18 ta mavzuni ularga moslang. Har kuni mavzu, hook, shablon va vizual uslub yangi bo'lsin; history.md dagilarni takrorlamang.
- **Tarkib (Instagram'ga KUNIGA 12 ta Reels, egasi 2026-11-24 da belgilagan, QAT'IY):** (0.0b G2 bo'yicha YANGILANDI: horror 5, jang 2, Claude 2, kimni tanlaysiz 1, jumboq 1, "Har bir o'zbek" 1) (1) horror/sirli hikoya **5** — har safar boshqa mavzu, joy, muhit va uslub, shablon takrorlanmasin; (2) **"izoh = ovoz" jang-jadval 3** (`tmpl2d_battle.js`, har safar boshqa qiziqarli mavzu: telefonlar, o'yinlar, multfilmlar, taomlar, futbolchilar, mashinalar...); (3) **Claude AI bilan suhbat 2** (Claude qahramon rasmi `claude.png`, har safar boshqa muhit/muammo/uslub; video o'rtasida va oxirida kanal reklamasi, 1.3-bo'lim); (4) **"kimni tanlaysiz" 2** (`tmpl2d_choice.js`: dilemma yoki Ronaldo-Messi turidagi qiziqarli taqqoslash). A yoki B, alohida reklama reeli va Instagram uchun AI yangilik videolari ENDI YO'Q. Telegram kanal uchun (2 AI yangilik, horror davomi, so'rovnoma, promo, story) o'zgarishsiz. Natija tahlili asosida tarkib 0.2-bo'limga ko'ra moslanadi.
- Ish tartibi har video uchun: `scripts.json` -> `python3 tts.py vNN` -> `python3 prep.py vNN` -> `python3 check.py vNN` -> `vNN.js` sahna (namunalar: `examples/v01.js`...`v10.js`; `lib.js` dagi set/prop/overlay funksiyalari) -> `node render.js vNN sheet` + kontakt-varaqni ko'rib tuzatish -> `node render.js vNN full` -> `python3 mix.py vNN` -> ffmpeg mux (`-c copy -movflags +faststart`) -> `final.mp4`.
- 3 ta videoni parallel render qiling.
- TTS kalitlari: `GEMINI_API_KEY` va zaxira `GEMINI_API_KEY_2` (muhitda bo'lsa; boshqa Google loyihasidan). `tts.py` birinchi kalit kunlik limiti tugasa o'zi ikkinchisiga o'tadi. Har ikki kalitning limiti tugasa, qolganini qilmang va hisobotda ayting.
- TTS limiti: har model uchun kuniga ~10 so'rov (jami ~20). 18 Instagram + 2 kanal uchun so'rovlarni tejang, qayta yozdirmang. Limit tugasa, qolganini qilmasdan hisobotda ayting.
- Joylash (ochiq URL): bitta `media` tarmog'idan foydalaning va uni har kuni yangidan, tarixsiz yozing: `git checkout --orphan media-tmp && git rm -rfq --cached . && git add vNN.mp4 story.jpg ... && git commit -m media && git push -f origin HEAD:media` (eski videolar shu bilan o'chadi, ombor kattalashmaydi). URL: `https://raw.githubusercontent.com/jasurhoshimov007-cell/video-yuklash/media/vNN.mp4`. Yangi videolar qo'shilganda shu tarmoqqa oddiy commit + push qiling. Agar `media` ga push rad etilsa, sessiyaning o'z ishchi tarmog'iga `media/` papka qilib push qiling va hisobotda ayting.
- Instagram'ga `create_video_post` bilan yuklang: `caption` MAJBURIY va qisqa: **1-qator hook (video boshidagi savol/jumla) + 2-qator bitta aniq harakat chaqirig'i** (masalan "Izohda A yoki B yozing 👇", "Davomi Telegramda, havola profilda"). Sarlavha-nom, heshteg va uzun matn YO'Q. `share_to_feed: true`, `thumb_offset: 1500`. (0.0: tayyor bo'lishi bilan YUKLANMAYDI — navbat fayliga yoziladi, ertaga soatlik yuklanadi.) Caption'da "pul ishlash/xizmat/buyurtma" yo'q (G3).
- Agar chaqiruv 60 s da timeout bo'lsa, QAYTA YUBORMANG: avval `get_data` (fields `media_id`, `media_permalink`, date_preset `last_3dT`) bilan chiqqanini tekshiring.
- Tarmoq o'chirish kerak emas (`git push --delete` bu muhitda taqiqlangan); ertasi kuni `media` force-push bilan tozalanadi.

## 1.5 YouTube Shorts — O'CHIRILGAN (egasi 2026-11-23: YouTube kerak emas). BU BO'LIMNI BAJARMANG, YouTube'ga yuklamang, hisobotga youtube bloki qo'shmang.
- **MUHIM: Instagram yuklash BIRINCHI va ASOSIY. YouTube xato bersa (limit, rate-limit), Instagram ishiga TA'SIR QILMASIN: Instagram'ni to'liq tugating, YouTube'ni keyin urinib ko'ring, chiqmasa o'tkazib yuboring.** Egasi shu YouTube kanalga (Gray Docket) yuklashni tasdiqlagan.
- Windsor `youtube` connector (hisob id `get_connectors` dan oling; hozir ferangiz557@gmail.com = `117889`, eski monetyoutube9 = `114580`), action `upload_video` (params: `video_url`, `title`<=100, `made_for_kids:false`, `privacy_status:"public"`, `description`, `tags`, `category_id:"22"`). Video ochiq URL'dan olinadi (xuddi Instagram kabi `media` tarmog'i; YouTube yuklashlari tugamaguncha tarmoqni yangilamang), hajmi <=100 MB.
- Yuklanadigan: Instagram'ga joylangan 18 ta video (+ kanal uchun 2 ta AI yangilik videosi ham bo'lsa). Har video: sarlavha = video nomi (kichik harfda chiroyli) + " #Shorts"; tavsif = 1-2 gap qiziqtiruvchi matn + "Telegram kanal: https://t.me/aicreator_n1" + 6-8 heshteg (#Shorts #uzbek #...); teglar 5-8 ta.
- YouTube tezlik cheklovi (rate limit) bo'lsa: 60-90 s kuting va qayta urining (3 martagacha); "tekshiring: oldingi urinish tugagan bo'lishi mumkin" deyilsa, avval `get_data` (youtube, video maydonlari) bilan yuklanganini tekshiring, takror yuklamang. Baribir chiqmasa o'tkazib yuboring va hisobotga yozing.
- Natijani `report.json` ga `"youtube":{"plan":N,"done":[nomlar],"failed":[nomlar]}` qilib yozing.
- Eslatma: tasdiqlanmagan API loyihalari yuklagan videolarni YouTube yopiq (private) qilib qo'yishi mumkin; hisobotda "public/private" holatini yozing.

## 2. Telegram kanal: 2 ta video + 1 promo post (Instagram'dan keyin)
- Mavzular: AI yangiliklari, AI bilan video yasashni o'rgatish, AI bilan qilingan ishlar, blog. Bugungi eng dolzarb AI yangiligini WebSearch bilan toping. Faktlar to'g'ri bo'lsin.
- Format: 25-30 s, o'zbekcha, 9:16, motion grafika + 3D fon, pastda AI qahramon `host.png` (har videoda albatta), har gapdan keyin qimirlaydi (`ai_lib.js`: `aiShot`, `hostDraw`, `head`, `chip`, `typeBox`, `arrow`, `emo`; namuna `examples/t01.js`). `boot({fovK:1,subY:.5})`.
- Brend nomlari TTS uchun o'zbekcha talaffuzda yozilsin: `scripts.json` da `tts_lines` (masalan Claude -> Klod).
- Kanaldagi HAR BIR postga (video, promo, boshqa) buyurtma tugmasini qo'shing: `--form-string 'reply_markup={"inline_keyboard":[[{"text":"🎬 Video buyurtma qilish (faqat buyurtma uchun)","url":"https://t.me/Jjjjjasssu"}]]}'`.
- Kanal nomi endi "AI Creator | AI yangiliklari va darslar". Pin qilingan xush kelibsiz postini o'zgartirmang.
- Kanalga `sendVideo` (`chat_id=@aicreator_n1`), ostida qisqa, maksimal tushunarli matn: 3-5 qator + savol + obuna chaqirig'i + 3-4 heshteg.
- Promo post: bugungi 18 Instagram videodan eng qiziqarlisini kanalga `sendVideo` qiling. Matn: "🔥 Bugungi yangi video! Instagramga kirib like bosing va obuna bo'lib qo'ying 👍❤️🔔" + Reels havolasi (`media_permalink`) + 😍🔥👇.

## 3. Hisobot (botga, TELEGRAM_CHAT_ID) — QAT'IY SHAKL (0.00: qisqa va aniq)
- Hisobotni FAQAT `report.py` bilan yuboring (matnni qo'lda yozib curl bilan yubormang): ish oxirida `report.json` yarating va `python3 report.py report.json` ni ishga tushiring. Shakl namunasi: `python3 report.py --preview --print`.
- `report.json`: `date`, `instagram` (faqat soni olinadi), `instagram_plan`, `posted_today`, `followers`, `followers_delta`, `top` (bitta qisqa ibora: "NOM — 188k ko'rish"), `replies`, `queue_warn`, `not_done`, `problems` (har biri 1 qisqa ibora, 60 belgigacha). Boshqa maydonlar (`lines`, `channel`) botga chiqmaydi.
- Xabar ko'pi bilan 7 qator. Video ro'yxati, kanal ro'yxati, tahlil va yakuniy gaplar YO'Q.
- Ish davomida jiddiy muammo bo'lib hal bo'lmasa (masalan Instagram uzildi, limit tugadi), darhol botga 1 qatorlik xabar: `⚠️ <nima bo'ldi> — <oqibati>`.
- Muammo bo'lsa (limit, xato), o'zingiz hal qilishga urining. Hal bo'lmasa, botga yozing.

## 4. Yakshanba qo'shimchasi: "Haftaning top AI vositasi"
- Faqat yakshanba kunlari (Toshkent vaqti) kanalga 1 ta qo'shimcha post: WebSearch bilan shu haftaning eng foydali/yangi AI vositasini toping (faktlarni rasmiy manbadan tekshiring).
- Format: 25-30 s video (AI qahramon bilan, `ai_lib.js`) + ostida qisqa matn: nima qiladi, kimga foydali, bepulmi/pullikmi, havola. Buyurtma tugmasi ham bo'lsin.
- Ovoz limitini tejash uchun yakshanba kuni Instagram videolarini 17 ta qiling.

## 5. So'rovnoma (har chorshanba va yakshanba)
- Chorshanba va yakshanba kunlari kanalga 1 ta so'rovnoma: `sendPoll` (`chat_id=@aicreator_n1`, `is_anonymous=true`, 3-4 variant, emojili). Mavzu: AI darslari, AI vositalar, kanal kontenti, obunachilar fikri. Har safar yangi savol (history.md ga yozib boring).
- Muhokama guruhi (`-1004470090152`, bot admin): qoidalar posti pin qilingan, uni o'zgartirmang.

## 6. Juma dayjesti (har juma)
- Juma kunlari kanalga qo'shimcha post: "📰 Haftaning 5 ta eng muhim AI yangiligi". WebSearch bilan shu haftadagi (oxirgi 7 kun) eng muhim 5 ta AI yangiligini toping, har birini rasmiy manbadan tekshiring.
- Format: chiroyli rasm (PIL, kanal uslubi: to'q ko'k fon, neon, qahramon `host.png`, "HAFTA DAYJESTI" sarlavhasi) + matn: 5 band, har biri 1-2 qator o'zbekcha + manba havolasi; oxirida savol va obuna chaqirig'i. Buyurtma tugmasi bo'lsin.
- Ovoz kerak emas (TTS limiti sarflanmaydi). Yangiliklarni history.md ga yozing, keyingi haftada takrorlamang.

## 7. Shanba: bepul sovg'a (har shanba)
- Shanba kunlari kanalga 1 ta yangi bepul sovg'a PDF (pin qilinmaydi). Har hafta boshqa mavzu: masalan AI bilan rasm promptlari, Reels hook'lari to'plami, AI bilan pul ishlash g'oyalari, bepul AI vositalar ro'yxati, ChatGPT/Claude ish promptlari, kontent-reja shabloni. Avvalgilarini history.md dan tekshiring, takrorlamang.
- Format: 4-6 betlik A4 PDF (HTML + Playwright `page.pdf`), kanal uslubida (to'q ko'k, neon, qahramon `host.png`, oxirgi betda kanal havolasi va buyurtma kontakti). Namuna: 2026-11-22 dagi "AI bilan video yasash uchun 10 ta tayyor prompt".
- `sendDocument` + muqova thumbnail + qisqa matn (ichida nima bor, ulashish va obunaga chaqiruv, izoh uchun savol) + buyurtma tugmasi. Ma'lumotlar aniq va foydali bo'lsin.

## 8. Instagram story (har kuni, kanal postlaridan keyin)
- Har kuni 1 ta 9:16 story (1080x1920 JPEG, PIL, kanal uslubida: to'q ko'k/binafsha fon, neon, qahramon `host.png`): "TELEGRAM KANALIMIZDA" + bugungi kanaldagi eng qiziqarli narsa (video mavzusi, sovg'a, so'rovnoma, dayjest) + sariq "Profildagi havola" tugma-yozuvi. Har kuni matn boshqacha.
- Rasmni `media` tarmog'iga qo'shing va Windsor `create_story` (`image_url`) bilan joylang. API orqali bosiladigan havola-stiker qo'yib bo'lmaydi, shuning uchun "profildagi havola" deb yozing.
- Kanal FAQ posti (2026-11-22) bor, takrorlamang.
