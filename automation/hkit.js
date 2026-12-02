// ===== hkit.js — ETALON (Tomdagi qadamlar) uslubidagi 2D tungi horror uchun qo'shimcha rekvizitlar (2026-12-02) =====
// lib.js dan keyin, vNN/scenes.js dan oldin yuklanadi. Hammasi t ga bog'liq, Math.random yo'q.
const FONT = '"Inter", "DejaVu Sans", sans-serif';
function camk(k, o) { const e = ease(clamp(k)); const z = lerp(o.z0 ?? 1, o.z1 ?? 1, e), x = lerp(o.x0 ?? 0, o.x1 ?? 0, e), y = lerp(o.y0 ?? 0, o.y1 ?? 0, e);
  ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2 + x, -H / 2 + y); }
const disp = s => s.replace(/([oOgG])'/g, (m, c) => c + 'ʻ').replace(/'/g, 'ʼ');
// ---------- odamlar ----------
// person: oldindan ko'rinish. y = bo'yin nuqtasi. o: scarf, hair, body, eye(0,1,2), smile, wide, mustache, beard, doppi, look[x,y], glowEyes
function person(x, y, s, o = {}) {
  const sk = o.skin || P.skin, hy = y - 110 * s;
  poly([[x - 160 * s, y + 560 * s], [x + 160 * s, y + 560 * s], [x + 108 * s, y + 20 * s], [x - 108 * s, y + 20 * s]], o.body || '#3a2f4a');
  if (o.collar) poly([[x - 40 * s, y + 20 * s], [x + 40 * s, y + 20 * s], [x, y + 110 * s]], o.collar);
  rect(x - 28 * s, y - 20 * s, 56 * s, 50 * s, sk);
  if (o.scarf) { ell(x, hy + 15 * s, 122 * s, 132 * s, o.scarf); poly([[x - 112 * s, hy + 50 * s], [x + 112 * s, hy + 50 * s], [x, hy + 215 * s]], o.scarf); }
  else ell(x, hy - 8 * s, 108 * s, 116 * s, o.hair || P.hair);
  ell(x, hy + 10 * s, 88 * s, 104 * s, sk);
  if (o.scarf) { ctx.fillStyle = o.scarf; ctx.beginPath(); ctx.ellipse(x, hy - 34 * s, 104 * s, 76 * s, 0, Math.PI, 0); ctx.fill();
    if (o.scarfDots) for (let i = 0; i < 7; i++) circ(x - 80 * s + i * 27 * s, hy - 60 * s + (i % 2) * 12 * s, 5 * s, o.scarfDots); }
  else { ctx.fillStyle = o.hair || P.hair; ctx.beginPath(); ctx.ellipse(x, hy - 42 * s, 96 * s, 60 * s, 0, Math.PI, 0); ctx.fill(); }
  if (o.doppi) { rrect(x - 84 * s, hy - 118 * s, 168 * s, 62 * s, 14 * s, '#0e0f14'); for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(x - 54 * s + i * 36 * s, hy - 88 * s); ctx.rotate(.5); ell(0, 0, 7 * s, 15 * s, '#e9e4d8'); ctx.restore(); } }
  if (o.beard) { ell(x, hy + 88 * s, 78 * s, 72 * s, o.beard); }
  const e = o.eye ?? 1, lk = o.look || [0, 0];
  [-1, 1].forEach(d => {
    const ex = x + d * 36 * s, ey = hy + 4 * s;
    if (e <= .05) { rect(ex - 20 * s, ey - 2 * s, 40 * s, 5 * s, '#3a2418'); return; }
    if (o.glowEyes) { glow(ex, ey, 40 * s, 'rgba(255,240,200,0.5)'); circ(ex, ey, 8 * s, '#fff6dc'); return; }
    const ry = (e >= 2 ? 19 : 12) * s; ell(ex, ey, 18 * s, ry, '#f2efe8'); circ(ex + lk[0] * 6 * s, ey + lk[1] * 5 * s, (e >= 2 ? 6 : 8) * s, '#16100c');
    rect(ex - 20 * s, ey - ry - 12 * s, 40 * s, 6 * s, o.scarf ? '#2a1c14' : (o.hair || '#2a1c14'));
  });
  if (o.mustache) rrect(x - 36 * s, hy + 38 * s, 72 * s, 13 * s, 6 * s, o.mustache);
  if (o.smile) { ctx.strokeStyle = '#1a0808'; ctx.lineWidth = 7 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, hy + 30 * s, 48 * s, .18 * Math.PI, .82 * Math.PI); ctx.stroke(); }
  else if (o.wide) ell(x, hy + 62 * s, 15 * s, 21 * s, '#2a1010');
  else rect(x - 20 * s, hy + 58 * s, 40 * s, 5 * s, '#5a2e24');
}
// qorong'i eshik ochig'ida yorug' va odam siluetti
function litDoor(x, y, w, h, open, o = {}) {
  rect(x - 16, y - 16, w + 32, h + 16, '#3a2c22'); rect(x, y, w, h, '#05070c');
  const lw = w * open; if (lw > 2) { rect(x, y, lw, h, o.light || '#d9a24f'); glow(x + lw / 2, y + h * .5, h * .7, 'rgba(232,182,90,0.28)');
    beam([[x, y + h], [x + lw, y + h], [x + lw + 260, H], [x - 160, H]], .14);
    if (o.fig) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, lw, h); ctx.clip(); const fx = x + w * .5; circ(fx, y + h * .2, h * .075, '#0b0a0d'); rrect(fx - h * .11, y + h * .28, h * .22, h * .72, h * .05, '#0b0a0d');
      if (o.smile) { ctx.strokeStyle = '#f4efe6'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(fx, y + h * .19, h * .04, .15 * Math.PI, .85 * Math.PI); ctx.stroke(); circ(fx - 14, y + h * .185, 5, '#f4efe6'); circ(fx + 14, y + h * .185, 5, '#f4efe6'); }
      ctx.restore(); } }
  const dw = w * (1 - open); if (dw > 2) poly([[x + lw, y], [x + w, y], [x + w, y + h], [x + lw, y + h]], '#4a3828');
}
// ---------- uy va xonalar ----------
function roomWall(t, c1 = P.wall, c2 = P.wall2) { rect(0, 0, W, H, vgrad(0, H, c1, c2)); rect(0, 1480, W, 440, vgrad(1480, H, '#2a1e1c', '#140e0c')); rect(0, 1470, W, 14, '#3a2a22'); }
function rug(x, y, w, h) { rrect(x, y, w, h, 20, '#5a1f2a'); ctx.strokeStyle = '#c9a46a'; ctx.lineWidth = 6; ctx.strokeRect(x + 20, y + 16, w - 40, h - 32); for (let i = 0; i < 6; i++) circ(x + 60 + i * (w - 120) / 5, y + h / 2, 14, '#c9a46a'); }
function kitchen(t, lit = 0) {
  roomWall(t, lit ? '#5a5060' : '#1b1826', lit ? '#3a3444' : '#100e18');
  rect(80, 560, 920, 20, '#3a2c22'); for (let i = 0; i < 6; i++) { rrect(110 + i * 150, 470, 90, 90, 14, ['#7a4a28', '#c9ced9', '#a0522d'][i % 3]); }
  rect(620, 980, 380, 500, lit ? '#8a8f9a' : '#2a2d38'); for (let i = 0; i < 4; i++) circ(700 + (i % 2) * 120, 1040 + Math.floor(i / 2) * 0, 34, '#14161c');
  rect(640, 1120, 340, 340, lit ? '#6a6f7a' : '#1c1e26'); rect(80, 1000, 460, 480, lit ? '#7a4a28' : '#2a1e16');
  windowPane(170, 640, 260, 280, {}); if (!lit) beam([[170, 920], [430, 920], [700, 1600], [300, 1600]], .08);
}
function houseRain(t, lit = 1) { nightSky(t, 820, 240); rect(0, 0, W, H, 'rgba(10,14,30,0.45)'); house(110, 900, 860, 600, 0, t);
  rect(420, 1100, 220, 400, '#2e2218'); if (lit) { rect(200, 1040, 140, 150, P.windowLit); glow(270, 1110, 260, 'rgba(232,182,90,0.3)'); }
  rect(0, 1500, W, 420, vgrad(1500, H, '#141c2e', '#080b14')); }
function rain(t, a = .5) { ctx.strokeStyle = `rgba(190,205,240,${a})`; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i < 140; i++) { const x = (rnd(i) * (W + 300) + t * 200) % (W + 300) - 150, y = (rnd(i + 70) * H + t * 1500 * (0.8 + rnd(i + 3) * .4)) % H; ctx.moveTo(x, y); ctx.lineTo(x - 18, y + 60); } ctx.stroke(); }
// ---------- soat ----------
function wallClock(x, y, s, hh, mm, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(-150, -190, 300, 640, 40, '#4a2c18'); rrect(-130, -170, 260, 600, 30, '#5a3820');
  circ(0, -40, 120, '#e8dcc0'); ctx.strokeStyle = '#2a1c10'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, -40, 120, 0, 7); ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; rect(Math.sin(a) * 100 - 4, -40 - Math.cos(a) * 100 - 4, 8, 8, '#2a1c10'); }
  const ha = ((hh % 12) + mm / 60) / 12 * Math.PI * 2, ma = mm / 60 * Math.PI * 2;
  ctx.lineCap = 'round'; ctx.strokeStyle = '#140c06'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(Math.sin(ha) * 60, -40 - Math.cos(ha) * 60); ctx.stroke();
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(Math.sin(ma) * 95, -40 - Math.cos(ma) * 95); ctx.stroke(); circ(0, -40, 10, '#8a1f2c');
  rect(-90, 110, 180, 300, '#2a1a0e'); const sw = (o.swing || 0); ctx.save(); ctx.translate(0, 110); ctx.rotate(sw); rect(-4, 0, 8, 220, '#c9a46a'); circ(0, 230, 38, '#c9a46a'); ctx.restore();
  if (o.digits) { ctx.font = `900 64px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = '#ff3b4a'; ctx.fillText(o.digits, 0, -200 - 20); }
  ctx.restore();
}
function hand(x, y, s, ang, f = P.skin) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); rrect(-40, 0, 80, 400, 34, '#33457a'); ell(0, -10, 58, 66, f); for (let i = 0; i < 4; i++) rrect(-48 + i * 25, -110, 20, 80, 10, f); rrect(40, -40, 22, 70, 11, f); ctx.restore(); }
// ---------- beshik ----------
function beshik(x, y, s, ang = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.translate(0, 220); ctx.rotate(ang); ctx.translate(0, -220);
  ctx.strokeStyle = '#5b351c'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(0, -260, 480, Math.PI * .3, Math.PI * .7); ctx.stroke();
  rrect(-310, -300, 36, 420, 12, '#7a4a28'); rrect(274, -300, 36, 420, 12, '#7a4a28');
  ctx.beginPath(); ctx.arc(-292, -300, 40, Math.PI, 0); ctx.fillStyle = '#8a5a30'; ctx.fill(); ctx.beginPath(); ctx.arc(292, -300, 40, Math.PI, 0); ctx.fill();
  rrect(-330, -330, 660, 34, 17, '#9a6a3a');
  poly([[-275, -60], [275, -60], [245, 130], [-245, 130]], '#a0522d');
  for (let i = 0; i < 6; i++) { circ(-200 + i * 80, 40, 22, ['#e8b65a', '#3a7fbf', '#c0392b'][i % 3]); circ(-200 + i * 80, 40, 9, '#f2efe8'); }
  rrect(-260, -100, 520, 70, 30, o.blanket || '#7a2d4a'); for (let i = 0; i < 8; i++) circ(-220 + i * 63, -65, 8, '#e8b65a');
  if (o.dent) { ell(-30, -80, 120, 26, 'rgba(0,0,0,0.6)'); ell(80, -82, 38, 22, 'rgba(0,0,0,0.6)'); }
  ctx.restore();
}
// ---------- tog', qo'y, it ----------
function mountains(t) { nightSky(t, 300, 260); poly([[0, 900], [220, 560], [430, 820], [650, 480], [900, 780], [1080, 600], [1080, 1100], [0, 1100]], '#16203a');
  poly([[0, 1020], [300, 760], [560, 980], [820, 740], [1080, 960], [1080, 1200], [0, 1200]], '#101830'); rect(0, 1150, W, H - 1150, vgrad(1150, H, '#18243c', '#0a0f1c')); }
function fog(t, a = 1, y0 = 900) { for (let i = 0; i < 12; i++) { const x = ((rnd(i) * W + t * (20 + 15 * rnd(i + 4))) % (W + 800)) - 400; ell(x, y0 + i * 90, 420, 50 + 20 * rnd(i + 9), `rgba(170,185,215,${0.10 * a})`); } }
function sheep(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s); const c = o.c || '#bfc3cf';
  [-55, -25, 25, 55].forEach(lx => rect(lx - 7, 20, 14, 75, '#15151c'));
  for (let i = 0; i < 7; i++) circ(-66 + i * 22, -10 - (i % 2) * 16, 42, c); circ(-20, -42, 40, c); circ(30, -40, 40, c);
  if (o.front) { ell(0, -60, 40, 52, '#1c1c24'); ell(-46, -78, 20, 9, '#1c1c24'); ell(46, -78, 20, 9, '#1c1c24'); glow(0, -66, 90, 'rgba(255,235,190,0.35)'); circ(-15, -66, 7, '#fff6dc'); circ(15, -66, 7, '#fff6dc'); }
  else { ell(92, -24, 30, 40, '#22222c'); ell(74, -54, 15, 7, '#22222c'); circ(100, -30, 4, '#888'); }
  ctx.restore();
}
function dog(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s); const c = '#6b4a2e';
  [-60, -35, 40, 65].forEach(lx => rect(lx - 9, 20, 18, 80, '#4a321e')); ell(0, 0, 100, 48, c);
  ctx.strokeStyle = c; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-95, -10); ctx.quadraticCurveTo(-140, -60 + (o.tail || 0) * 20, -150, -90); ctx.stroke();
  ell(105, -55, 48, 42, c); ell(150, -40, 34, 22, c); poly([[80, -90], [100, -140], [118, -88]], '#4a321e'); circ(165, -48, 8, '#111'); circ(110, -65, 7, '#111');
  if (o.bark) { ell(150, -22, 24, 12 + 8 * Math.abs(Math.sin(o.bark * 20)), '#2a0a0a'); }
  ctx.restore();
}
// ---------- daraxt, so'ri ----------
function tutTree(t, x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const sw = Math.sin(t * 2.3) * (o.sway || 0);
  poly([[-60, 0], [60, 0], [40, -520], [-40, -520]], '#2a1c14');
  ctx.strokeStyle = '#2a1c14'; ctx.lineWidth = 40; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -420); ctx.lineTo(-260 + sw * 20, -720); ctx.moveTo(0, -460); ctx.lineTo(240 + sw * 20, -760); ctx.stroke();
  for (let i = 0; i < 26; i++) { const a = rnd(i) * Math.PI * 2, r = 150 + rnd(i + 3) * 300; circ(Math.cos(a) * r * 1.2 + sw * 30 * rnd(i + 5), -820 + Math.sin(a) * r * .7, 140 + rnd(i + 9) * 60, i % 3 ? '#0f1c20' : '#14262a'); }
  if (o.eyes) { const [ex, ey] = o.eyes; eyesInDark(ex, ey, t, 1.8, o.eyesA ?? 1); }
  if (o.bundle) { const b = o.bundle; ctx.save(); ctx.translate(-40 + sw * 20, -1040); ctx.scale(1 + .03 * Math.sin(t * 3.2) * b, 1 + .05 * Math.sin(t * 3.2) * b); ell(0, 0, 90, 150, '#33457a'); for (let i = 0; i < 4; i++) { ctx.strokeStyle = '#5a6a9a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-90, -80 + i * 55); ctx.lineTo(90, -60 + i * 55); ctx.stroke(); } ctx.restore(); }
  ctx.restore();
}
function sori(x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rect(-360, 0, 720, 40, '#5a3a22'); [-340, -120, 120, 320].forEach(lx => rect(lx, 40, 26, 150, '#4a2c18'));
  rect(-360, -140, 20, 140, '#5a3a22'); rect(340, -140, 20, 140, '#5a3a22'); rect(-360, -150, 720, 18, '#5a3a22'); for (let i = 0; i < 9; i++) rect(-330 + i * 80, -140, 8, 140, '#4a2c18');
  rrect(-330, -40, 660, 50, 16, o.cover || '#7a2d4a'); ctx.restore(); }
// ---------- kutubxona ----------
function shelf(x, y, w, h, seed = 1, dark = 1) {
  rect(x, y, w, h, '#2a1a10'); const rows = Math.floor(h / 210);
  for (let r = 0; r < rows; r++) { const yy = y + 20 + r * 210; rect(x, yy + 180, w, 18, '#3a2416'); let bx = x + 14;
    while (bx < x + w - 40) { const bw = 26 + rnd(bx * .1 + r + seed) * 34, bh = 130 + rnd(bx + r * 7 + seed) * 46; rect(bx, yy + 180 - bh, bw - 4, bh, `hsl(${Math.floor(rnd(bx + seed) * 360)},${dark ? 22 : 35}%,${dark ? 22 : 38}%)`); bx += bw; } }
}
function blackBook(x, y, s, open = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.glow) glow(0, 0, 360, 'rgba(160,20,30,0.35)');
  if (open < .5) { rrect(-150, -210, 300, 420, 16, '#08080c'); rect(-150, -210, 26, 420, '#14141c'); ctx.strokeStyle = '#3a1016'; ctx.lineWidth = 4; ctx.strokeRect(-110, -170, 230, 340); }
  else { rrect(-330, -230, 660, 460, 18, '#08080c'); rect(-310, -212, 300, 424, '#e6dcc4'); rect(10, -212, 300, 424, '#e8dfc8'); rect(-6, -212, 12, 424, '#b8ab90');
    const L = o.text || []; ctx.textAlign = 'left'; L.forEach((l, i) => { ctx.font = `${l.b ? '700' : '400'} ${l.size || 26}px "DejaVu Serif", serif`; ctx.fillStyle = l.c || '#2a1c10'; ctx.fillText(l.t, l.x ?? -290, l.y ?? (-160 + i * 40)); });
    if (!L.length) for (let i = 0; i < 9; i++) { rect(-285, -170 + i * 42, 250 * (.6 + .4 * rnd(i)), 6, '#6a5a48'); rect(35, -170 + i * 42, 250 * (.6 + .4 * rnd(i + 9)), 6, '#6a5a48'); } }
  ctx.restore();
}
function schoolBag(x, y, s, open = 0, book = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(-260, -220, 520, 460, 50, '#2c5a8a'); rrect(-200, 20, 400, 160, 30, '#244a72'); rrect(-40, -260, 80, 70, 30, '#1c3a5a');
  if (open) { rrect(-240, -240, 480, 80, 30, '#0c1420'); if (book) { rrect(-110, -360, 220, 180, 12, '#08080c'); glow(0, -280, 260, 'rgba(160,20,30,0.35)'); } }
  ctx.restore(); }
// ---------- mushuk, kursi ----------
function cat(x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const c = '#07080c';
  ell(0, 0, 110, 140, c); circ(0, -170, 80, c); poly([[-70, -210], [-50, -300], [-10, -230]], c); poly([[70, -210], [50, -300], [10, -230]], c);
  ctx.strokeStyle = c; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(90, 100); ctx.quadraticCurveTo(220, 120 + 20 * Math.sin((o.t || 0) * 2), 180, -40); ctx.stroke();
  if (o.wet) for (let i = 0; i < 8; i++) circ(-80 + rnd(i) * 160, -100 + rnd(i + 3) * 220, 5, 'rgba(160,190,240,0.5)');
  const ea = o.eyes ?? 1; if (ea > 0) { glow(0, -170, 130, `rgba(230,220,90,${.35 * ea})`); ell(-30, -175, 16, 10 * ea, '#e8e05a'); ell(30, -175, 16, 10 * ea, '#e8e05a'); rect(-32, -184, 4, 18 * ea, '#000'); rect(28, -184, 4, 18 * ea, '#000'); }
  ctx.restore(); }
function chair(x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rect(-170, -420, 30, 420, '#5a3820'); rect(140, -420, 30, 420, '#5a3820'); rrect(-170, -440, 340, 200, 20, '#6a2a3a');
  rrect(-200, -20, 400, 80, 16, '#6a2a3a'); [-180, 150].forEach(lx => rect(lx, 60, 30, 200, '#4a2c18'));
  if (o.print) { ctx.globalAlpha = o.print; ell(0, 10, 150, 34, '#0c1626'); ell(0, -330, 120, 90, '#0c1626'); ell(-60, -200, 30, 80, '#0c1626'); ell(60, -200, 30, 80, '#0c1626'); ctx.globalAlpha = 1;
    for (let i = 0; i < 6; i++) ell(-120 + i * 48, 70 + (i % 2) * 20, 10, 16, `rgba(140,170,220,${.6 * o.print})`); }
  ctx.restore(); }
function scratches(x, y, k) { ctx.strokeStyle = 'rgba(230,220,200,0.8)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x + i * 22, y); ctx.lineTo(x + i * 22 - 10, y + 150 * k); ctx.stroke(); } }
// ---------- supurgi ----------
function broom(x, y, s, ang = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  poly([[-26, -260], [26, -260], [30, -60], [-30, -60]], '#c9a050'); for (let i = 0; i < 4; i++) rect(-32, -230 + i * 50, 64, 10, '#8a1f2c');
  poly([[-30, -60], [30, -60], [120, 180], [-120, 180]], '#d8b060'); ctx.strokeStyle = '#a07a36'; ctx.lineWidth = 3; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.moveTo(-26 + i * 4, -58); ctx.lineTo(-115 + i * 17, 178); ctx.stroke(); }
  ctx.restore(); }
function dustPile(x, y, s, a = 1) { ctx.globalAlpha = a; for (let i = 0; i < 40; i++) ell(x + (rnd(i) - .5) * 220 * s, y - rnd(i + 5) * 50 * s * (1 - Math.abs(rnd(i) - .5)), (8 + rnd(i + 2) * 16) * s, (5 + rnd(i + 3) * 9) * s, ['#5a4a3a', '#7a6a58', '#3a3028', '#8a7a62'][i % 4]); ctx.globalAlpha = 1; }
function dustTrail(t, x0, y0, x1, y1, k) { for (let i = 0; i < 30; i++) { const u = (i / 30) * k; circ(lerp(x0, x1, u) + (rnd(i) - .5) * 60, lerp(y0, y1, u) - rnd(i + 4) * 40 - ((t * 40 + i * 13) % 60), 3, 'rgba(210,190,150,0.5)'); } }
