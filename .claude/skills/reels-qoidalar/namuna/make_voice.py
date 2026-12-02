#!/usr/bin/env python3
"""lines.txt -> voice.wav + timing.json (AI o'zbekcha ovoz, edge-tts).
Qator formati: "[gap|]matn"  (gap = oldingi qatordan keyingi pauza, s; default 0.35).
"like" so'zini TTS uchun "layk" deb yoz (ekranda LIKE qoladi).
usage: python3 make_voice.py lines.txt [--voice uz-UZ-SardorNeural] [--tail 2.2]"""
import argparse, json, os, subprocess, wave, numpy as np
ap = argparse.ArgumentParser(); ap.add_argument('lines'); ap.add_argument('--voice', default='uz-UZ-SardorNeural')
ap.add_argument('--rate', default='-4%'); ap.add_argument('--pitch', default='-6Hz'); ap.add_argument('--tail', type=float, default=2.2)
a = ap.parse_args(); SR = 44100
env = dict(os.environ, SSL_CERT_FILE='/root/.ccr/ca-bundle.crt')
proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
rows = [l.rstrip('\n') for l in open(a.lines, encoding='utf-8') if l.strip()]
t, segs, parts = 0.0, [], []
for i, row in enumerate(rows, 1):
    gap, text = 0.35, row
    if '|' in row and row.split('|', 1)[0].replace('.', '', 1).isdigit(): gap, text = float(row.split('|', 1)[0]), row.split('|', 1)[1]
    cmd = ['python3', '-m', 'edge_tts', '--voice', a.voice, f'--rate={a.rate}', f'--pitch={a.pitch}', '--text', text, '--write-media', f'_l{i}.mp3']
    if proxy: cmd[3:3] = ['--proxy', proxy]
    subprocess.run(cmd, check=True, env=env, capture_output=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'_l{i}.mp3', '-af',
                    'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse',
                    '-ar', str(SR), '-ac', '1', f'_t{i}.wav'], check=True)
    w = wave.open(f'_t{i}.wav'); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    t += gap; segs.append([round(t, 2), round(t + len(x) / SR, 2)]); parts.append((t, x)); t += len(x) / SR
D = round(t + a.tail, 2); out = np.zeros(int(D * SR))
for st, x in parts: s = int(st * SR); out[s:s + len(x)] += x
out = out / max(1e-9, np.abs(out).max()) * 0.9
w = wave.open('voice.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
json.dump({'segs': segs, 'duration': D}, open('timing.json', 'w'))
print('SEG =', json.dumps(segs), '\nDURATION =', D)
