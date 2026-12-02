// ===== hrun.js — ETALON runtime: sahna vaqtlari ovozdan, hook, subtitr, OBUNA/LIKE oxiri =====
const DURATION = TIM.duration, SEG = TIM.segs;
const cutT = k => k <= 0 ? 0 : (SEG[k - 1][1] + SEG[k][0]) / 2;
const TK = key => { const k = Math.floor(key), f = key - k; if (f < 1e-6) return cutT(k); const s = SEG[k]; return s[0] + (s[1] - s[0]) * f; };
const ENDT = cutT(9);
const SCENES = SC.map(([key, fn], i) => { const a = TK(key), b = i + 1 < SC.length ? TK(SC[i + 1][0]) : ENDT; return { a, b, draw: t => fn(t, prog(t, a, b)) }; });
SCENES.push({ a: ENDT, b: DURATION + 5, draw(t) { rect(0, 0, W, H, '#05060a'); glow(540, 960, 900, 'rgba(120,10,20,0.22)'); } });
const CUTS = SCENES.slice(1).map(s => s.a);
function FX(t) { let dark = 0; for (const c of CUTS) dark = Math.max(dark, 1 - Math.abs(t - c) / .22); const tw = SEG[8][0];
  return { dark: clamp(dark) * .9, redFlash: t > tw - .05 && t < tw + .45 ? .32 * (1 - prog(t, tw - .05, tw + .45)) : 0, vignette: t > ENDT ? .5 : .72 }; }
function fitFont(txt, size, weight, maxW) { ctx.font = `${weight} ${size}px ${FONT}`; const w = ctx.measureText(txt).width; return w > maxW ? size * maxW / w : size; }
function bigText(lines, y, size, colors, a = 1, pop = 1) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((l, i) => { const sz = fitFont(l, size, 900, 1000); ctx.save(); ctx.translate(W / 2, y + i * size * 1.12); ctx.scale(pop, pop);
    ctx.font = `900 ${sz}px ${FONT}`; ctx.lineJoin = 'round'; ctx.lineWidth = sz * .16; ctx.strokeStyle = '#000'; ctx.strokeText(l, 0, 0); ctx.fillStyle = colors[i] || '#fff'; ctx.fillText(l, 0, 0); ctx.restore(); });
  ctx.globalAlpha = 1; ctx.textBaseline = 'alphabetic';
}
function sub(t) {
  for (let i = 1; i <= 8; i++) {
    const [a, b] = SEG[i]; if (t < a - .05 || t > b + .25) continue;
    const k = Math.min(prog(t, a - .05, a + .1), 1 - prog(t, b + .1, b + .25));
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `800 58px ${FONT}`; ctx.textAlign = 'center';
    const words = disp((typeof LINES_FIX!=='undefined'&&LINES_FIX[i])||LINES[i]).split(' '); let lines = [''], j = 0;
    words.forEach(w => { if ((lines[j] + ' ' + w).length > 24) lines[++j] = w; else lines[j] = (lines[j] + ' ' + w).trim(); });
    lines.forEach((l, m) => { ctx.globalAlpha = k; ctx.lineJoin = 'round'; ctx.lineWidth = 12; ctx.strokeStyle = '#000'; ctx.strokeText(l, W / 2, 1440 + m * 74);
      ctx.fillStyle = (i >= 7 && HL.test(l)) ? '#ffd166' : '#fff'; ctx.fillText(l, W / 2, 1440 + m * 74); });
    ctx.globalAlpha = 1;
  }
}
function heart(x, y, s, f) { ctx.fillStyle = f; ctx.beginPath(); ctx.moveTo(x, y + 18 * s); ctx.bezierCurveTo(x - 46 * s, y - 14 * s, x - 22 * s, y - 52 * s, x, y - 26 * s); ctx.bezierCurveTo(x + 22 * s, y - 52 * s, x + 46 * s, y - 14 * s, x, y + 18 * s); ctx.fill(); }
function plus(x, y, s, f) { rect(x - 22 * s, y - 6 * s, 44 * s, 12 * s, f); rect(x - 6 * s, y - 22 * s, 12 * s, 44 * s, f); }
function ctaBlock(t, a0, y, small, big, kind) {
  if (t < a0) return;
  const k = easeOut(prog(t, a0, a0 + .35)), speaking = t < a0 + 2.7, pulse = speaking ? 1 + .04 * Math.sin((t - a0) * 9) : 1;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = k; ctx.textAlign = 'center';
  ctx.font = `700 ${fitFont(small, 46, 700, 1000)}px ${FONT}`; ctx.fillStyle = '#e8e2d6'; ctx.fillText(small, W / 2, y);
  ctx.save(); ctx.translate(W / 2, y + 120); ctx.scale(pulse * (0.85 + .15 * k), pulse * (0.85 + .15 * k));
  const col = kind === 'obuna' ? '#d62839' : '#ffffff', txt = kind === 'obuna' ? '#ffffff' : '#d62839';
  if (speaking) { ctx.shadowColor = kind === 'obuna' ? 'rgba(214,40,57,.8)' : 'rgba(255,255,255,.6)'; ctx.shadowBlur = 40; }
  rrect(-370, -72, 740, 144, 72, col); ctx.shadowBlur = 0;
  if (kind === 'obuna') plus(-290, 0, 1.5, txt); else heart(-290, 8, 1.6, txt);
  ctx.font = `900 64px ${FONT}`; ctx.fillStyle = txt; ctx.textBaseline = 'middle'; ctx.fillText(big, 35, 4); ctx.textBaseline = 'alphabetic';
  ctx.restore(); ctx.globalAlpha = 1;
}
function OVERLAY(t) {
  const h1 = cutT(1);
  if (t < h1) { const pz = .5 + .5 * Math.sin(t * 7); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(160,10,20,${.10 + .14 * pz * (1 - prog(t, 1.6, 2.4))})`; ctx.fillRect(0, 0, W, H);
    bigText(HOOK, 380, 94, ['#ffffff', '#ff3b4a'], 1 - prog(t, h1 - .25, h1), 1 + .06 * (1 - easeOut(prog(t, 0, .4))) + .05 * pz); }
  if (t >= h1 && t < ENDT) sub(t);
  if (t >= ENDT) {
    bigText(["SIZ NIMA QILARDINGIZ?"], 520, 64, ['#ffd166'], easeOut(prog(t, ENDT + .1, ENDT + .5)));
    ctaBlock(t, SEG[9][0], 780, disp(CTAX), "OBUNA BOʻLING", 'obuna');
    ctaBlock(t, SEG[10][0], 1140, "Agar boshqa ish qilmoqchi boʻlsangiz", "LIKE BOSING", 'like');
  }
}
window.renderFrame = function (t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); rect(0, 0, W, H, P.black);
  for (const s of SCENES) if (t >= s.a && t < s.b) { ctx.save(); s.draw(t); ctx.restore(); }
  postFX(t, FX(t)); OVERLAY(t);
};
