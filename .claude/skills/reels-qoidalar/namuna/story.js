// ===== "Tomdagi qadamlar" — namuna (obuna/like CTA) =====
const DURATION = 34.9;
// voice segments (s): from timing.json
const SEG = [[0.15, 3.67], [4.12, 6.25], [6.6, 8.82], [9.17, 11.16], [11.46, 13.07], [13.52, 16.52], [17.12, 20.71], [21.61, 23.53], [23.88, 26.06], [26.96, 29.59], [29.94, 32.69]];
const CUTS = [4.0, 6.45, 9.0, 11.3, 13.3, 15.2, 16.9, 23.7];
const FONT = '"Inter", "DejaVu Sans", sans-serif';

// ---------- new props ----------
function foot(x, y, ang, s, left, a = .85) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); if (left) ctx.scale(-1, 1);
  const f = `rgba(38,22,16,${a})`;
  ell(0, 0, 26 * s, 52 * s, f); ell(4 * s, -40 * s, 24 * s, 24 * s, f);
  [[-14, -74, 9], [0, -80, 8], [12, -78, 7], [22, -72, 6], [30, -62, 5]].forEach(([tx, ty, r]) => circ(tx * s, ty * s, r * s, f));
  ctx.restore();
}
function dayCeiling(t) {
  rect(0, 0, W, H, '#6a5444');
  for (let i = 0; i < 26; i++) rect(0, i * 80, W, 6, '#4b3a2f');
  for (let x = 0; x < W; x += 12) rect(x, 0, 2, H, 'rgba(0,0,0,0.10)');
  glow(900, 200, 700, 'rgba(255,214,160,0.18)');
}
function grandpa(x, y, s, look = 1) {
  poly([[x - 150 * s, y + 420 * s], [x + 150 * s, y + 420 * s], [x + 110 * s, y - 60 * s], [x - 110 * s, y - 60 * s]], '#26304d');  // chapan
  for (let i = -3; i <= 3; i++) rect(x + i * 38 * s - 3 * s, y - 50 * s, 6 * s, 460 * s, 'rgba(120,140,190,0.25)');                  // stripes
  ctx.save(); ctx.translate(x, y - 120 * s); ctx.rotate(-.18 * look);
  ell(0, 0, 92 * s, 100 * s, '#8d8a92');            // grey hair (back of head)
  rrect(-82 * s, -112 * s, 164 * s, 70 * s, 14 * s, '#0e0f14');     // do'ppi
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(-50 * s + i * 34 * s, -78 * s); ctx.rotate(.5); ell(0, 0, 7 * s, 16 * s, '#e9e4d8'); ctx.restore(); }
  ctx.restore();
}
function morningRoom(t) {
  rect(0, 0, W, H, vgrad(0, H, '#4e4a66', '#2b2939'));
  rect(0, 0, W, 90, '#6a5444');                       // ceiling edge
  rect(140, 330, 300, 400, P.frame); rect(154, 344, 272, 372, vgrad(344, 716, '#f3c58c', '#a7bde0'));
  rect(285, 344, 10, 372, P.frame); rect(154, 525, 272, 10, P.frame);
  beam([[154, 716], [426, 716], [800, 1600], [380, 1600]], .12);
  rect(0, 1500, W, 420, '#3a2a22');
}
function bedTop(x, y, s) { rrect(x - 300 * s, y - 70 * s, 600 * s, 120 * s, 50 * s, P.pillow); rrect(x - 360 * s, y + 20 * s, 720 * s, 320 * s, 40 * s, P.blanket); }
function heart(x, y, s, f) { ctx.fillStyle = f; ctx.beginPath(); ctx.moveTo(x, y + 18 * s); ctx.bezierCurveTo(x - 46 * s, y - 14 * s, x - 22 * s, y - 52 * s, x, y - 26 * s); ctx.bezierCurveTo(x + 22 * s, y - 52 * s, x + 46 * s, y - 14 * s, x, y + 18 * s); ctx.fill(); }
function plus(x, y, s, f) { rect(x - 22 * s, y - 6 * s, 44 * s, 12 * s, f); rect(x - 6 * s, y - 22 * s, 12 * s, 44 * s, f); }

function bigCrack(k) {
  ctx.strokeStyle = '#040407'; ctx.lineCap = 'round'; const n = Math.floor(12 * k);
  let px = 540, py = 260; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(px, py);
  for (let i = 0; i < n; i++) { px += (rnd(i + 11) - .5) * 90; py += 60; ctx.lineTo(px, py);
    if (i % 3 == 1) { ctx.moveTo(px, py); ctx.lineTo(px + (rnd(i + 40) - .5) * 160, py + 50); ctx.moveTo(px, py); } }
  ctx.stroke(); glow(540, 260, 200 * k, 'rgba(0,0,0,0.5)');
}
// shadow of "someone" walking over the planks
function walker(t, a, b) {
  if (t < a || t > b) return; const k = prog(t, a, b), x = lerp(120, 760, k), y = lerp(300, 820, k);
  ctx.globalAlpha = .55; ell(x, y, 120, 220, '#020205'); ctx.globalAlpha = .35; ell(x + 40, y + 60, 200, 320, '#020205'); ctx.globalAlpha = 1;
}
// ---------- scenes ----------
const SCENES = [
  { a: 0, b: 4.0, draw(t) {        // HOOK: ceiling POV, dust, boy looking up
      ctx.save(); cam(ctx, t, { a: 0, b: 4, z0: 1.08, z1: 1.22, y1: 40 }); shake(ctx, t, t < .6 ? 8 : 0);
      ceilingPlanks(t, 0, 1); bigCrack(.55 + .2 * prog(t, 0, 4)); walker(t, 0, 4); ctx.restore();
      ctx.save(); cam(ctx, t, { a: 0, b: 4, z0: 1, z1: 1.06 }); boyHead(540, 1330, 1.35, 2, [0, -1]); ctx.restore(); } },
  { a: 4.0, b: 6.45, draw(t) { cam(ctx, t, { a: 4, b: 6.45, z0: 1, z1: 1.12, y1: 30 }); nightSky(t); village(t); } },
  { a: 6.45, b: 9.0, draw(t) {
      cam(ctx, t, { a: 6.45, b: 9, z0: 1.1, z1: 1.55, y1: -240 }); bedroomWall(t);
      boyInBed(540, 1250, .9, t < 7.7 ? 1 : 2, t < 7.7 ? [.6, 0] : [0, -1], 0); } },
  { a: 9.0, b: 11.3, draw(t) {
      ctx.save(); const st = (t - 9.2) % 1; shake(ctx, t, t > 9.2 && st < .15 ? 10 : 0);
      cam(ctx, t, { a: 9, b: 11.3, z0: 1, z1: 1.15 }); ceilingPlanks(t, 0, prog(t, 9.2, 11)); walker(t, 9.2, 11.3); ctx.restore(); } },
  { a: 11.3, b: 13.3, draw(t) {
      cam(ctx, t, { a: 11.3, b: 13.3, z0: 1.2, z1: 1.45, y1: 60 }); rect(0, 0, W, H, P.wall2);
      glow(540, 700, 600, 'rgba(110,135,190,0.16)'); boyHead(540, 960, 2.2, 2, [0, -1]); } },
  { a: 13.3, b: 15.2, draw(t) {
      ctx.save(); shake(ctx, t, 4); cam(ctx, t, { a: 13.3, b: 15.2, z0: 1.1, z1: 1.35 });
      ceilingPlanks(t, 0, 1); bigCrack(.3 + .7 * prog(t, 13.4, 15)); ctx.restore(); } },
  { a: 15.2, b: 16.9, draw(t) {
      cam(ctx, t, { a: 15.2, b: 16.9, z0: 1.5, z1: 1.7, y1: -260 }); bedroomWall(t); boyInBed(540, 1250, .9, 0, [0, 0], 0); } },
  { a: 16.9, b: 21.3, draw(t) {          // morning: grandpa looks up
      cam(ctx, t, { a: 16.9, b: 21.3, z0: 1, z1: 1.18, y0: 0, y1: 120 }); morningRoom(t);
      bedTop(780, 1560, .6); grandpa(500, 1250, 1.25, prog(t, 18.6, 19.6)); } },
  { a: 21.3, b: 23.7, draw(t) {          // reveal: footprints on ceiling
      cam(ctx, t, { a: 21.3, b: 23.7, z0: 1.15, z1: 1.3, x0: 160, x1: -160, y0: 160, y1: -160 }); dayCeiling(t);
      for (let i = 0; i < 12; i++) foot(150 + i * 70 + (i % 2) * 40, 1750 - i * 150, .5, 1.0, i % 2); } },
  { a: 23.7, b: 26.5, draw(t) {          // prints go down the wall to the bed
      cam(ctx, t, { a: 23.7, b: 25.6, z0: 1, z1: 1.35, y1: 380 }); morningRoom(t);
      rect(0, 1500, W, 420, '#3a2a22'); bedTop(560, 1560, .8);
      for (let i = 0; i < 9; i++) foot(520 + (i % 2) * 70, 1420 - i * 150, Math.PI, .9, i % 2);
      if (t > 25.6) rect(0, 0, W, H, '#000'); } },
  { a: 26.5, b: 34.9, draw(t) { rect(0, 0, W, H, '#05060a'); glow(540, 960, 900, 'rgba(120,10,20,0.22)'); } },
];

function FX(t) {
  let dark = 0; for (const c of CUTS) dark = Math.max(dark, 1 - Math.abs(t - c) / (c === 16.9 ? .45 : .22));
  return { dark: clamp(dark), redFlash: t > 21.35 && t < 21.75 ? .32 * (1 - prog(t, 21.35, 21.75)) : 0, vignette: t > 26.5 ? .5 : .75 };
}

// ---------- text ----------
function bigText(lines, y, size, colors, a = 1, pop = 1) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((l, i) => {
    ctx.save(); ctx.translate(W / 2, y + i * size * 1.12); ctx.scale(pop, pop);
    ctx.font = `900 ${size}px ${FONT}`; ctx.lineJoin = 'round'; ctx.lineWidth = size * .16; ctx.strokeStyle = '#000';
    ctx.strokeText(l, 0, 0); ctx.fillStyle = colors[i] || '#fff'; ctx.fillText(l, 0, 0); ctx.restore();
  });
  ctx.globalAlpha = 1; ctx.textBaseline = 'alphabetic';
}
function sub(t) {
  const L = ["", "Oʻsha yozda bobomnikida yolgʻiz yotgandim.", "Yarim tunda chigirtkalar birdan jim boʻldi.", "Keyin tomda ogʻir qadamlar eshitildi.",
    "Ular aynan ustimda toʻxtadi.", "Shiftdan chang toʻkildi... Men qaramadim.", "Ertalab bobomga aytdim. U indamay shiftga qaradi.",
    "Shiftda yalang oyoq izlari bor edi.", "Qadamlar tomda emas... xonada boʻlgan ekan."];
  for (let i = 1; i < L.length; i++) {
    const [a, b] = SEG[i]; if (t < a - .05 || t > b + .25) continue;
    const k = Math.min(prog(t, a - .05, a + .1), 1 - prog(t, b + .1, b + .25));
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `800 58px ${FONT}`; ctx.textAlign = 'center';
    const words = L[i].split(' '); let lines = [''], j = 0;
    words.forEach(w => { if ((lines[j] + ' ' + w).length > 24) lines[++j] = w; else lines[j] = (lines[j] + ' ' + w).trim(); });
    lines.forEach((l, m) => { ctx.globalAlpha = k; ctx.lineJoin = 'round'; ctx.lineWidth = 12; ctx.strokeStyle = '#000'; ctx.strokeText(l, W / 2, 1440 + m * 74);
      ctx.fillStyle = (i >= 7 && /iz|xonada/.test(l)) ? '#ffd166' : '#fff'; ctx.fillText(l, W / 2, 1440 + m * 74); });
    ctx.globalAlpha = 1;
  }
}
function ctaBlock(t, a0, y, small, big, kind) {
  if (t < a0) return;
  const k = easeOut(prog(t, a0, a0 + .35)), speaking = t < a0 + 2.7;
  const pulse = speaking ? 1 + .04 * Math.sin((t - a0) * 9) : 1;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = k; ctx.textAlign = 'center';
  ctx.font = `700 46px ${FONT}`; ctx.fillStyle = '#e8e2d6'; ctx.fillText(small, W / 2, y);
  ctx.save(); ctx.translate(W / 2, y + 120); ctx.scale(pulse * (0.85 + .15 * k), pulse * (0.85 + .15 * k));
  const col = kind === 'obuna' ? '#d62839' : '#ffffff', txt = kind === 'obuna' ? '#ffffff' : '#d62839';
  if (speaking) { ctx.shadowColor = kind === 'obuna' ? 'rgba(214,40,57,.8)' : 'rgba(255,255,255,.6)'; ctx.shadowBlur = 40; }
  rrect(-370, -72, 740, 144, 72, col); ctx.shadowBlur = 0;
  if (kind === 'obuna') plus(-290, 0, 1.5, txt); else heart(-290, 8, 1.6, txt);
  ctx.font = `900 64px ${FONT}`; ctx.fillStyle = txt; ctx.textBaseline = 'middle'; ctx.fillText(big, 35, 4); ctx.textBaseline = 'alphabetic';
  ctx.restore(); ctx.globalAlpha = 1;
}
function OVERLAY(t) {
  if (t < 4.0) bigText(["TOMDA QADAM?", "TEPAGA QARAMA!"], 380, 94, ['#ffffff', '#ff3b4a'], 1 - prog(t, 3.75, 4.0), 1 + .06 * (1 - easeOut(prog(t, 0, .4))));
  if (t >= 4.0 && t < 26.5) sub(t);
  if (t >= 26.5) {
    bigText(["SIZ NIMA QILARDINGIZ?"], 520, 64, ['#ffd166'], easeOut(prog(t, 26.6, 27.0)));
    ctaBlock(t, SEG[9][0], 780, "Agar tepaga qaramoqchi boʻlsangiz", "OBUNA BOʻLING", 'obuna');
    ctaBlock(t, SEG[10][0], 1140, "Agar boshqa ish qilmoqchi boʻlsangiz", "LIKE BOSING", 'like');
  }
}

// strong first frame: no fade-in from black (overrides lib.js driver)
window.renderFrame = function (t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); rect(0, 0, W, H, P.black);
  for (const s of SCENES) if (t >= s.a && t < s.b) { ctx.save(); s.draw(t, prog(t, s.a, s.b)); ctx.restore(); }
  postFX(t, FX(t)); OVERLAY(t);
};
