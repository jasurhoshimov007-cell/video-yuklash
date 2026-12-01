// ===== flat-2d horror engine: lib.js =====
// Deterministic: everything is a pure function of time t (seconds). No Math.random() — use rnd(seed).
const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const ctx = cv.getContext('2d');

// ---------- math ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const prog = (t, a, b) => clamp((t - a) / (b - a));           // 0..1 over [a,b]
const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
const easeOut = k => 1 - Math.pow(1 - k, 3);
function rnd(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
// flicker: returns 0..1 brightness, stable per ~frame
const flick = (t, rate = 12, depth = .5) => 1 - depth * rnd(Math.floor(t * rate));

// ---------- palette (night blue, low saturation) ----------
const P = {
  sky1: '#0b1426', sky2: '#22355a', moon: '#e9ecf2', fog: 'rgba(160,180,215,0.10)',
  wall: '#1d1a2a', wall2: '#151320', floor: '#2a1e1c', plank: '#3a2a22', wood: '#4a3526',
  bed: '#3b4d7c', blanket: '#33457a', pillow: '#5c5670', skin: '#b8835e', hair: '#1c2233',
  window: '#6d86b8', windowLit: '#e8b65a', curtain: 'rgba(200,210,235,0.28)', frame: '#5a4636',
  red: '#8a1f2c', black: '#05060a', ink: '#0a0c14', text: '#f1ece4'
};

// ---------- camera ----------
// cam(t, {z0,z1,x0,x1,y0,y1,a,b}) : smooth push / pan between times a..b around canvas center
function cam(c, t, o) {
  const k = ease(prog(t, o.a ?? 0, o.b ?? 1));
  const z = lerp(o.z0 ?? 1, o.z1 ?? 1, k), x = lerp(o.x0 ?? 0, o.x1 ?? 0, k), y = lerp(o.y0 ?? 0, o.y1 ?? 0, k);
  c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2 + x, -H / 2 + y);
}
function shake(c, t, amt) { if (amt > 0) c.translate((rnd(t * 60) - .5) * amt, (rnd(t * 60 + 9) - .5) * amt); }

// ---------- primitives ----------
function rect(x, y, w, h, f) { ctx.fillStyle = f; ctx.fillRect(x, y, w, h); }
function circ(x, y, r, f) { ctx.fillStyle = f; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
function ell(x, y, rx, ry, f) { ctx.fillStyle = f; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); }
function rrect(x, y, w, h, r, f) { ctx.fillStyle = f; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); }
function poly(pts, f) { ctx.fillStyle = f; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill(); }
function vgrad(y0, y1, c0, c1) { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; }
function glow(x, y, r, color, a = 1) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.globalAlpha = 1;
}
// light beam (moonlight through window onto floor)
function beam(pts, a = .10) { ctx.globalAlpha = a; poly(pts, '#c9d6f2'); ctx.globalAlpha = 1; }

// ---------- environment pieces ----------
function nightSky(t, moonX = 640, moonY = 300) {
  rect(0, 0, W, H, vgrad(0, H * .6, P.sky1, P.sky2));
  for (let i = 0; i < 60; i++) { const a = .3 + .5 * rnd(i + Math.floor(t * 2) * .01); circ(rnd(i) * W, rnd(i + 50) * H * .45, 1.6, `rgba(255,255,255,${a * .5})`); }
  glow(moonX, moonY, 260, 'rgba(200,215,255,0.35)'); circ(moonX, moonY, 70, P.moon);
  circ(moonX - 20, moonY - 10, 13, '#c9ced9'); circ(moonX + 18, moonY + 15, 9, '#c9ced9'); circ(moonX + 5, moonY - 28, 6, '#c9ced9');
  // drifting clouds
  for (let i = 0; i < 3; i++) { const x = ((t * (8 + i * 4) + i * 400) % (W + 600)) - 300; rrect(x, 200 + i * 70, 520 - i * 80, 18, 9, 'rgba(150,165,200,0.22)'); }
}
function cypress(x, base, h, f = '#0e1626') { ctx.fillStyle = f; ctx.beginPath(); ctx.ellipse(x, base - h / 2, 22, h / 2, 0, 0, 7); ctx.fill(); }
function house(x, y, w, h, lit = 0, t = 0) {
  rect(x, y, w, h, '#151d30'); poly([[x - 15, y], [x + w + 15, y], [x + w, y - 30], [x, y - 30]], '#111827');
  if (lit) { const f = flick(t, 3, .15); rect(x + w * .2, y + h * .3, 34, 40, P.windowLit); glow(x + w * .2 + 17, y + h * .3 + 20, 120, `rgba(232,182,90,${.35 * f})`); }
}
function village(t, lit = true) {
  const gy = 1000;
  [180, 520, 860].forEach((x, i) => cypress(x, gy - 40, 380 + i * 30));
  house(0, gy - 150, 330, 190, lit, t); house(700, gy - 160, 380, 200, 0, t);
  rect(0, gy, W, H - gy, vgrad(gy, H, '#1b2742', '#0d1322'));
  beam([[470, gy], [610, gy], [900, H], [180, H]], .10);                 // moonlit road
  for (let i = 0; i < 9; i++) ell(rnd(i + 3) * W, gy + 120 + i * 95, 260, 30, P.fog); // fog puddles
  for (let i = 0; i < 6; i++) rect(20 + i * 22, gy + 230, 6, 210, '#05070d');      // fence
  rect(10, gy + 260, 140, 6, '#05070d');
  rect(345, gy + 80, 5, 250, '#2e3a55');                                      // pole
}
// room wall with window; opts: {curtain:0..1 closed, figure:0..1 alpha, x,y,w,h}
function windowPane(x, y, w, h, o = {}) {
  rect(x - 14, y - 14, w + 28, h + 28, P.frame);
  rect(x, y, w, h, vgrad(y, y + h, '#7d94c4', '#4d6496'));
  if (o.outside) o.outside(x, y, w, h);
  if (o.figure > 0) { ctx.globalAlpha = o.figure; tallFigure(x + w * .78, y + h * .58, h * .36); ctx.globalAlpha = 1; }
  rect(x + w / 2 - 5, y, 10, h, P.frame); rect(x, y + h * .5 - 5, w, 10, P.frame);
  const cc = o.curtain ?? 0;   // sheer curtains always, heavy curtains close with cc
  ctx.fillStyle = P.curtain; ctx.fillRect(x - 10, y - 10, w * .32, h + 30); ctx.fillRect(x + w * .68 + 10, y - 10, w * .32, h + 30);
  if (cc > 0) { const cw = (w / 2 + 20) * cc; rect(x - 20, y - 20, cw, h + 50, '#2a2018'); rect(x + w + 20 - cw, y - 20, cw, h + 50, '#2a2018');
    for (let i = 0; i < 5; i++) { rect(x - 20 + i * cw / 5, y - 20, 3, h + 50, '#1d1611'); rect(x + w + 20 - cw + i * cw / 5, y - 20, 3, h + 50, '#1d1611'); } }
}
// thin tall silhouette (the "thing"). x = center, y = feet? -> y is vertical center, s = height
function tallFigure(x, y, s, f = '#0b0d14') {
  circ(x, y - s * .42, s * .07, f); rect(x - s * .05, y - s * .35, s * .10, s * .42, f);
  rect(x - s * .085, y - s * .33, s * .03, s * .40, f); rect(x + s * .055, y - s * .33, s * .03, s * .40, f);
  rect(x - s * .045, y + s * .07, s * .03, s * .40, f); rect(x + s * .015, y + s * .07, s * .03, s * .40, f);
}
function eyesInDark(x, y, t, s = 1, a = 1) { const f = flick(t, 6, .3) * a; glow(x, y, 60 * s, `rgba(255,240,200,${.25 * f})`); circ(x - 18 * s, y, 6 * s, `rgba(255,246,220,${f})`); circ(x + 18 * s, y, 6 * s, `rgba(255,246,220,${f})`); }

// ---------- character (boy) ----------
// eye: 0 closed, 0.5 half, 1 open, 2 wide-scared ; look: [-1..1, -1..1] pupil direction
function boyHead(x, y, s, eye = 1, look = [0, 0], blink = 0) {
  ell(x - 118 * s, y + 10 * s, 18 * s, 26 * s, '#9b6c4c'); ell(x + 118 * s, y + 10 * s, 18 * s, 26 * s, '#9b6c4c'); // ears
  ell(x, y, 120 * s, 125 * s, P.skin);
  ctx.fillStyle = P.hair; ctx.beginPath(); ctx.ellipse(x, y - 45 * s, 128 * s, 95 * s, 0, Math.PI, 0); ctx.fill();   // hair cap
  const e = blink ? 0 : eye;
  [-1, 1].forEach(d => {
    const ex = x + d * 48 * s, ey = y + 10 * s;
    if (e <= 0.05) { rect(ex - 24 * s, ey - 2 * s, 48 * s, 5 * s, '#3a2418'); return; }
    const ry = (e >= 2 ? 26 : e >= 1 ? 18 : 9) * s, rx = (e >= 2 ? 26 : 26) * s;
    ell(ex, ey, rx, ry, '#f2efe8');
    circ(ex + look[0] * 9 * s, ey + look[1] * 6 * s, (e >= 2 ? 9 : 11) * s, '#16100c');
    circ(ex + look[0] * 9 * s - 3 * s, ey + look[1] * 6 * s - 3 * s, 3 * s, '#fff');
    if (e < 1) rect(ex - 30 * s, ey - 20 * s, 60 * s, 14 * s, P.skin);        // heavy lid
    rect(ex - 26 * s, ey - ry - 12 * s, 52 * s, 6 * s, '#2a1c14');              // brow
  });
}
function boyInBed(x, y, s, eye, look, blink) {
  rrect(x - 330 * s, y - 120 * s, 660 * s, 150 * s, 70 * s, P.pillow);
  boyHead(x, y, s, eye, look, blink);
  rrect(x - 380 * s, y + 70 * s, 760 * s, 330 * s, 40 * s, P.blanket);
  for (let i = 0; i < 6; i++) { ctx.strokeStyle = '#5a6a9a'; ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.arc(x - 250 * s + i * 100 * s, y + 230 * s, 24 * s, 0, 7); ctx.stroke(); }
}
// dark silhouette of a seated/hiding person (back view)
function silhouette(x, y, s, f = '#07080d') { circ(x, y - 90 * s, 55 * s, f); ell(x, y + 30 * s, 95 * s, 110 * s, f); rect(x - 95 * s, y + 30 * s, 190 * s, 120 * s, f); }

// ---------- room pieces ----------
function bedroomWall(t) {
  rect(0, 0, W, H, vgrad(0, H, P.wall, P.wall2));
  windowPane(140, 260, 260, 360, {}); beam([[140, 640], [420, 640], [760, 1500], [420, 1500]], .07);
  // red picture frame
  ctx.strokeStyle = P.red; for (let i = 0; i < 4; i++) { ctx.lineWidth = 6; ctx.strokeRect(640 + i * 14, 300 + i * 14, 300 - i * 28, 360 - i * 28); }
  rect(600, 780, 380, 8, '#2a2230');
}
function ceilingPlanks(t, crack = 0, dust = 0) {
  rect(0, 0, W, H, P.floor);
  for (let i = 0; i < 26; i++) rect(0, i * 80, W, 6, '#1a1210');
  for (let x = 0; x < W; x += 12) rect(x, 0, 2, H, 'rgba(0,0,0,0.18)');
  beam([[160, 140], [520, 140], [960, 1400], [600, 1400]], .09);
  if (crack > 0) { // crack grows downward
    ctx.strokeStyle = '#06060a'; ctx.lineWidth = 4; ctx.beginPath(); const n = Math.floor(10 * crack);
    let px = 480, py = 0; ctx.moveTo(px, py); for (let i = 0; i < n; i++) { px += (rnd(i + 7) - .5) * 60; py += 70; ctx.lineTo(px, py); } ctx.stroke();
  }
  for (let i = 0; i < 40 * dust; i++) { const fx = 470 + (rnd(i) - .5) * 160, fy = ((t * 60 * (0.5 + rnd(i + 2))) + rnd(i + 4) * 800) % 900; circ(fx, fy, 2.5, 'rgba(230,200,150,0.6)'); }
}
function door(x, y, w, h, open = 0, inside = '#05070c') {
  rect(x - 16, y - 16, w + 32, h + 16, '#3a2c22');
  rect(x, y, w, h, inside);
  const dw = w * (1 - open * .85); poly([[x, y], [x + dw, y + open * 40], [x + dw, y + h - open * 40], [x, y + h]], '#4a3828');
  if (open < .5) circ(x + dw - 30, y + h * .52, 9, '#c9a46a');
}

// ---------- post FX ----------
const grainC = document.createElement('canvas'); grainC.width = 540; grainC.height = 960;
{ const g = grainC.getContext('2d'), im = g.createImageData(540, 960); for (let i = 0; i < im.data.length; i += 4) { const v = rnd(i * .37) * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 22; } g.putImageData(im, 0, 0); }
function postFX(t, o = {}) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const v = ctx.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, H * .75);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${o.vignette ?? .75})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  const ox = Math.floor(rnd(Math.floor(t * 24)) * 540), oy = Math.floor(rnd(Math.floor(t * 24) + 1) * 960);
  ctx.globalAlpha = 1; for (let x = -ox; x < W; x += 540) for (let y = -oy; y < H; y += 960) ctx.drawImage(grainC, x, y);
  ctx.fillStyle = 'rgba(10,20,60,0.10)'; ctx.fillRect(0, 0, W, H);           // blue night tint
  if (o.dark) { ctx.fillStyle = `rgba(0,0,0,${o.dark})`; ctx.fillRect(0, 0, W, H); }
  if (o.redFlash) { ctx.fillStyle = `rgba(120,0,10,${o.redFlash})`; ctx.fillRect(0, 0, W, H); }
}
// centered caption / end card text (uppercase serif, like the reference)
function cardText(lines, a = 1, y = H / 2, size = 58, color = P.text) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = color; ctx.textAlign = 'center';
  ctx.font = `bold ${size}px "DejaVu Serif", serif`; ctx.shadowColor = 'rgba(0,0,0,.9)'; ctx.shadowBlur = 18;
  lines.forEach((l, i) => ctx.fillText(l, W / 2, y + (i - (lines.length - 1) / 2) * size * 1.3)); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
}
// subtitle at lower third: text shown for [a,b]
function subtitle(t, list, y = 1500) {
  for (const [a, b, txt] of list) if (t >= a && t < b) {
    const k = Math.min(prog(t, a, a + .15), 1 - prog(t, b - .15, b));
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = 'bold 54px "DejaVu Sans", sans-serif'; ctx.textAlign = 'center';
    const words = txt.split(' '); let lines = [''], i = 0; words.forEach(w => { if ((lines[i] + ' ' + w).length > 26) lines[++i] = w; else lines[i] = (lines[i] + ' ' + w).trim(); });
    lines.forEach((l, j) => { ctx.globalAlpha = k; ctx.lineWidth = 10; ctx.strokeStyle = '#000'; ctx.strokeText(l, W / 2, y + j * 68); ctx.fillStyle = '#fff'; ctx.fillText(l, W / 2, y + j * 68); });
    ctx.globalAlpha = 1;
  }
}

// ---------- driver ----------
// story.js must define: SCENES = [{a, b, draw(t, k)}], DURATION, optional FX(t) -> postFX opts, OVERLAY(t)
window.renderFrame = function (t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); rect(0, 0, W, H, P.black);
  for (const s of SCENES) if (t >= s.a && t < s.b) { ctx.save(); s.draw(t, prog(t, s.a, s.b)); ctx.restore(); }
  postFX(t, typeof FX === 'function' ? FX(t) : {});
  if (typeof OVERLAY === 'function') OVERLAY(t);
  // global fade from black at start / scene dips
  const fin = 1 - prog(t, 0, .8); if (fin > 0) rect(0, 0, W, H, `rgba(0,0,0,${fin})`);
};
