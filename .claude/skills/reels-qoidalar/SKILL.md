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

## 2.1 Horror ETALON — tasdiqlangan (2026-12-01), har horror shunday bo'ladi
Namuna: "Tomdagi qadamlar", 35 s. Kadrlar: `namuna/namuna_kadrlar.jpg`. Fayllar: `namuna/`.
- **Uslub:** 2D flat tungi horror (qishloq-horror-2d dvigateli: `lib.js`, `sfx.py`), 1080x1920, 30 fps.
- **0–4s:** shift/joy + qo'rqqan katta yuz + tepada 2 qatorli hook: oq "SAVOL?" / qizil "…QILMA!" (94px, Inter 900). Qora fade YO'Q — 1-kadr darhol.
- **Hikoya:** 1-shaxs, 9 ta qisqa gap, har 2–4s yangi kadr, oxirida twist (sariq subtitr).
- **Subtitr:** pastda y≈1440, oq Inter 800 58px, qora kontur.
- **Oxiri (26s+):** qora fon + qizil nur. "SIZ NIMA QILARDINGIZ?" (sariq), so'ng:
  - "Agar [X] qilmoqchi bo'lsangiz" → qizil tugma **➕ OBUNA BOʻLING**
  - "Agar boshqa ish qilmoqchi bo'lsangiz" → oq tugma **❤ LIKE BOSING**
  Har tugma diktor o'qiganda chiqadi va pulslanadi.
- **Ovoz:** edge-tts `uz-UZ-SardorNeural`, rate -4%, pitch -6Hz. TTS matnida "layk" deb yoz.
- **Yuborish:** Telegram bot (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`) + SendUserFile.

### Yasash tartibi
```bash
pip install -q edge-tts scipy          # host speech.platform.bing.com ruxsat etilgan bo'lishi kerak
N=/home/user/video-yuklash/.claude/skills/reels-qoidalar/namuna; W=<scratchpad>/video1; mkdir -p $W && cd $W
cp $N/story.js $N/cues.json $N/lines.txt .            # keyin yangi hikoyaga moslab tahrirla
python3 $N/make_voice.py lines.txt                     # voice.wav + timing.json (SEG, DURATION)
# story.js: SEG, DURATION, sahnalar, hook matni, sub() qatorlari, CTA [X] matni; cues.json: duration + effektlar
node $N/render.js . prev --preview 0 2 8 14 20 24 30   # rasmlarni ko'r, tuzat
python3 $N/sfx.py cues.json mix.wav --voice voice.wav
node $N/render.js . silent.mp4
ffmpeg -v error -y -i silent.mp4 -i mix.wav -c:v libx264 -preset medium -b:v 7M -maxrate 8M -bufsize 16M \
  -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart final.mp4      # ≤50 MB (Telegram)
curl -s "https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendVideo" --form-string "chat_id=${TELEGRAM_CHAT_ID}" \
  --form-string "caption=<caption>" --form-string supports_streaming=true -F "video=@final.mp4"
```

## 3. Chiqarishdan oldin tekshiruv
- [ ] 1-kadrda hook matn bor, o'qiladi
- [ ] 3s ichida savol/ziddiyat
- [ ] Mustaqil, "davomi" yo'q
- [ ] Reklama yo'q
- [ ] Mavzu takror emas
- [ ] Horror oxirida "[X] qilsangiz — OBUNA / boshqa ish — LIKE" bor, "A yoki B" yo'q
- [ ] AI ovoz aniq, talaffuz xatosiz ("layk" yozilgan)
- [ ] Horror ETALON ko'rinishiga mos (2.1)
- [ ] Fayl ≤50 MB, Telegram botga yuborildi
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
