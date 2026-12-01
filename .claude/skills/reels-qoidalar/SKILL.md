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

## 3. Chiqarishdan oldin tekshiruv
- [ ] 1-kadrda hook matn bor, o'qiladi
- [ ] 3s ichida savol/ziddiyat
- [ ] Mustaqil, "davomi" yo'q
- [ ] Reklama yo'q
- [ ] Mavzu takror emas
- [ ] Horror oxirida "[X] qilsangiz — OBUNA / boshqa ish — LIKE" bor, "A yoki B" yo'q
- [ ] AI ovoz aniq, talaffuz xatosiz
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
