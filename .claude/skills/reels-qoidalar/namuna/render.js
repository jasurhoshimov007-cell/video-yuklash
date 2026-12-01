// node render.js STORY_DIR OUT [--preview s1 s2 ...]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
(async () => {
  const [dir, out, flag, ...rest] = process.argv.slice(2);
  const html = `<!doctype html><html><body style="margin:0;background:#000"><canvas id="c"></canvas>
<script>${fs.readFileSync(path.join(__dirname, 'lib.js'), 'utf8')}</script><script>${fs.readFileSync(path.join(dir, 'story.js'), 'utf8')}</script></body></html>`;
  const tmp = path.resolve(dir, '_page.html'); fs.writeFileSync(tmp, html);
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto('file://' + tmp); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(400);
  if (errs.length) { console.error('JS error: ' + errs[0]); process.exit(1); }
  const grab = t => pg.evaluate(t => { renderFrame(t); return document.getElementById('c').toDataURL('image/jpeg', 0.93); }, t);
  const dec = d => Buffer.from(d.split(',')[1], 'base64');
  if (flag === '--preview') { for (const s of rest) fs.writeFileSync(`${out}_${(+s).toFixed(1).padStart(5, '0')}.jpg`, dec(await grab(+s))); await b.close(); console.log('previews'); return; }
  const D = await pg.evaluate('DURATION'), fps = 30, n = Math.round(D * fps);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '' + fps, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', out]);
  for (let i = 0; i < n; i++) { const ok = ff.stdin.write(dec(await grab(i / fps))); if (!ok) await new Promise(r => ff.stdin.once('drain', r)); if (errs.length) { console.error('JS err frame ' + i + ': ' + errs[0]); process.exit(1); } if (i % 300 == 0) console.log(i + '/' + n); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('done', out);
})();
