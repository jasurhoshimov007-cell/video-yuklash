---
name: reels-qoidalar
description: Har qanday Instagram/Shorts video (horror, jumboq, 2D/3D, stick figure va h.k.) yasashdan OLDIN va post qilingandan KEYIN ishlat. Oldingi xatolarni (XATOLAR.md) o'qib, ularni takrorlamaslik, chiqarishdan oldin tekshiruv va Instagram statistikasini tahlil qilib qoidalarni yangilash. "video yasa", "reels", "tahlil qil", "xatolarni top" so'ralganda ishlat.
---

# Reels qoidalari — har kuni yaxshilanish

## 1. Yasashdan OLDIN
1. `XATOLAR.md` ni to'liq o'qi. X-ro'yxatdagi birorta xato bo'lsa — video yasalmaydi.
2. Mavzu "Ishlatilgan mavzular" ro'yxatida bo'lmasin.
3. Format (aralash): kuniga 12 ta = 7 horror (Y1), 3 jumboq (Y2), 2 yangi sinov.

## 2. Majburiy qoidalar
- **0–1s:** eng kuchli kadr + katta hook matn (≤7 so'z, aniq joy/vaqt/raqam). Intro, logo, qora ekran YO'Q.
- **≤3s:** ziddiyat yoki savol aniq bo'lsin (skip ≤33% maqsad).
- **25–40s**, har 2–3s yangi kadr/harakat. O'rtacha tomosha ≥16s maqsad.
- **Mustaqil hikoya.** "2-qism", "davomi", "yakuni Telegramda" — YO'Q.
- **Reklama YO'Q** (xizmat, Telegram, AI pul). Telegram faqat caption oxirida, bitta qator.
- **Horror oxiri (tanlov):** "A yoki B" o'rniga: **"Agar [X] qilmoqchi bo'lsangiz — OBUNA bo'ling ➕ / Agar boshqa ish qilmoqchi bo'lsangiz — LIKE bosing ❤️"**. Ekranda ikki qator katta, diktor ham o'qiydi. (Foydalanuvchi qarori.)
- **Caption:** hook + "[X] qilsangiz — obuna ➕, boshqa ish qilsangiz — like ❤️" + 3 hashtag. "A yoki B" YO'Q. Bo'sh caption YO'Q.
- **Kuniga 12 ta** (foydalanuvchi qarori). Har biri tekshiruvdan o'tadi — soni uchun sifat pasaymaydi.
- **Ovoz:** AI o'zbekcha diktor. Talaffuz aniq, temp tabiiy, musiqa ovozdan past. Ism/joy nomlari to'g'ri o'qilganini tekshir.
- "1 izoh = 1 ovoz" — kuniga maks 1 ta, faqat keng nostalgiya mavzusi.

## 2.1 Horror = 3D blokli (2026-12-02 dan; 2D ETALON BEKOR — XATOLAR X9–X12)
Hitlar: 7-PALATA 114k, DADAM 56k, TIRNOQ (22,6 s tomosha) — hammasi 3D blokli. 2D ETALON: 12 s tomosha.
- **Dvigatel:** `automation/lib.js` + `hcommon.js` + `h3d.js` (rekvizitlar: soat, beshik, qo'y, it, tut+so'ri, supurgi, kursi, qora mushuk, kutubxona, kitob; `ctaEnd`, `hookPulse`, `wm`). Namunalar: `automation/examples/2026-12-03/h01..h07_src.js`.
- **0–1 s:** qahramon(lar) + joy, kamera harakatda, tepada 2 qatorli `hookTitle` (oq "X AYTDI:" / qizil "…MA!"). Qora fade yo'q.
- **Subtitr:** katta ko'k karaoke (`boot({horror:1,global:wm,subY:.72})`). Har 2–3 s yangi kadr, `bigTxt` sarlavhalar, 4-gapda "Oxirigacha ko'ring!" (`subPill`).
- **Oxiri (≤4,5 s):** `ctaEnd(T,u,0|1,'[X] qilmoqchi bo'lsangiz','[X]masangiz')` — OBUNA (qizil) / LIKE (oq) tugmalari OXIRGI SAHNA USTIDA, qora ekran YO'Q. Diktor: "[X]moqchi bo'lsangiz, obuna bo'ling! [X]masangiz, layk bosing!"
- **Ovoz:** `tts.py` (Gemini, Algenib — hitlardagi ovoz); qisqa bo'lsa `vNN/tempo.txt` (0.93–0.97). Dinamika: `vdyn.py` (qc LRA ≥3).
- **Uzunlik:** 30–33 s (11 gap, ~60 so'z).

### Yasash tartibi
```bash
cd automation   # scripts.json: vNN {type:horror, music, lines[11]}
python3 tts.py vNN && python3 prep.py vNN          # voice.wav + timing.json
# vNN_src.js yoz (namuna: examples/2026-12-03/h01_src.js)
cat hcommon.js h3d.js vNN_src.js > vNN.js && node render.js vNN sheet   # kontakt-varaqni KO'R: qahramon ko'rinadimi, kamera devor/ob'ekt ichida emasmi
python3 vdyn.py vNN && ./mk3d.sh vNN && bash loud.sh vNN && python3 qc.py vNN   # PASS bo'lishi shart
```

## 3. Chiqarishdan oldin tekshiruv
- [ ] 1-kadrda hook matn bor, o'qiladi
- [ ] 3s ichida savol/ziddiyat
- [ ] Mustaqil, "davomi" yo'q
- [ ] Reklama yo'q
- [ ] Mavzu takror emas
- [ ] Horror oxirida "[X] qilsangiz — OBUNA / boshqa ish — LIKE" bor, "A yoki B" yo'q
- [ ] AI ovoz aniq, talaffuz xatosiz ("layk" yozilgan)
- [ ] Horror 3D blokli (2.1), oxirgi CTA ≤4,5 s sahna ustida, qora ekran yo'q
- [ ] Jumboq savoli va hook matni oldingi videolarda bo'lmagan (X13)
- [ ] Fayl ≤50 MB, qc.py PASS
- [ ] Caption to'liq
Birortasi ❌ bo'lsa — tuzat, keyin chiqar.

## 4. Tahlil (har kuni yoki "tahlil qil" deyilganda)
1. Windsor `instagram` connector, `get_data`, **7 kunlik bo'laklarda** (katta so'rov timeout bo'ladi; trial = 30 kun):
   - ro'yxat: `date, media_id, media_caption, media_permalink, media_like_count, media_comments_count`
   - insight: `media_id, media_views, media_reach, media_shares, media_saved, media_reel_avg_watch_time, media_reel_skip_rate`
2. Faqat ≥48 soatlik videolarni bahola.
3. **Hit** = ko'rish ≥ 3× mediana. **Flop** = skip >50% yoki ko'rish < 0,5× mediana.
4. Hit/flop orasidagi farqni top (hook, format, CTA, uzunlik, post vaqti).
5. `XATOLAR.md` ni yangila: yangi X/Y qo'sh, bazaviy jadval, ishlatilgan mavzular, jurnal qatori.
6. Commit + push.

## 5. Javob formati
Qisqa: 3–5 qator. Hit, flop, 1–2 yangi qoida.
