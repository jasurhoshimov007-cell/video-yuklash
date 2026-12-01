#!/usr/bin/env python3
"""Procedural horror sound design (numpy only) + optional voiceover mix.
usage: python3 sfx.py cues.json out.wav [--voice voice.wav] [--music_db -6]
cues.json: {"duration": 45, "bed": "village"|"room"|"none",
            "cues": [[time, "type", gain_db(optional)], ...]}
types: heartbeat(4 beats) steps(4 slow steps on roof/floor) knock(3) creak door scrape whisper
       stinger hit whoosh riser(2s) crickets_stop silence(ducks bed for 1.5s) wind_gust"""
import json, sys, argparse, numpy as np, wave, subprocess, os
from scipy.signal import butter, sosfilt

SR = 44100
rng = np.random.default_rng(7)
def t_(d): return np.arange(int(d * SR)) / SR
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)
def env(n, a, r): e = np.ones(n); A = int(a * SR); R = int(r * SR); e[:A] = np.linspace(0, 1, A) if A else 1; e[-R:] *= np.linspace(1, 0, R) if R else 1; return e
def noise(d): return rng.standard_normal(int(d * SR))
def db(x): return 10 ** (x / 20)

# ---------- one-shots ----------
def thump(f=55, d=.35): t = t_(d); return np.sin(2*np.pi*f*t*(1-.3*t)) * np.exp(-t*14) + lp(noise(d), 200)*np.exp(-t*30)*.4
def heartbeat(): out = np.zeros(int(3.2*SR)); [add(out, thump()*a, s) for s, a in [(0,1),(.28,.7),(1.5,1),(1.78,.7)]]; return out
def step(): d=.4; t=t_(d); return lp(noise(d),400)*np.exp(-t*18)*1.2 + np.sin(2*np.pi*70*t)*np.exp(-t*20)*.6
def steps(): out=np.zeros(int(4.5*SR)); [add(out, step()*(.7+.3*rng.random()), i*1.0) for i in range(4)]; return out
def knock(): out=np.zeros(int(1.6*SR)); k=bp(noise(.12),300,1800)*np.exp(-t_(.12)*45)*1.5; [add(out,k,i*.33) for i in range(3)]; return out
def creak(d=1.6):
    t=t_(d); f=180+60*np.sin(2*np.pi*.7*t)+30*np.sin(2*np.pi*3.1*t)
    saw=((np.cumsum(f)/SR)%1)*2-1; grit=(rng.random(len(t))<f/SR*3)
    return bp(saw*.5+grit*.8, 200, 2500)*env(len(t),.15,.4)*.6
def door(): return np.concatenate([creak(2.2)*.9, thump(48,.6)*.9])
def scrape(): d=2.0; return bp(noise(d),800,3000)*env(int(d*SR),.3,.6)*(.5+.5*np.sin(2*np.pi*5*t_(d)))*.5
def whisper():
    d=2.2; t=t_(d); x=bp(noise(d),1500,6000)*(.5+.5*np.sin(2*np.pi*4*t))**2*env(len(t),.4,.8)
    return np.stack([x*.3, x*1.0])   # right ear = "behind you"
def stinger():
    d=2.5; t=t_(d); fs=[110,116.5,155.6,233,247]; x=sum(np.sin(2*np.pi*f*t+rng.random()) for f in fs)/len(fs)
    hit=lp(noise(d),3000)*np.exp(-t*8)
    y=x*np.exp(-t*1.4)*1.2 + hit*.8; th=thump(40,1.2); y[:len(th)]+=th; return y
def hit(): d=1.5; t=t_(d); return (np.sin(2*np.pi*42*t)*np.exp(-t*3)*1.3 + lp(noise(d),1500)*np.exp(-t*10)*.7)
def whoosh(): d=1.0; t=t_(d); return bp(noise(d),300,3000)*np.sin(np.pi*t/d)**3*.8
def riser(): d=2.0; t=t_(d); f=200+600*(t/d)**2; return (np.sin(2*np.pi*np.cumsum(f)/SR)*.35 + hp(noise(d),2000)*.25)*(t/d)**2
def wind_gust(): d=3.0; t=t_(d); return bp(noise(d),200,900)*np.sin(np.pi*t/d)**2*.7

# ---------- beds ----------
def drone(d):
    t=t_(d); x=sum(np.sin(2*np.pi*f*t)*a for f,a in [(43.65,.5),(44.1,.4),(65.4,.2),(87.3,.08)])
    wind=lp(noise(d),500)*(.6+.4*np.sin(2*np.pi*.07*t)); return x*.35+wind*.25
def crickets(d):
    t=t_(d); c=np.sin(2*np.pi*4300*t)*((np.sin(2*np.pi*28*t)>.3)*(np.sin(2*np.pi*.9*t)>0)); return c*.05

def add(out, x, start, g=1.0):
    s=int(start*SR)
    if x.ndim==1 and out.ndim==2: x=np.stack([x,x])
    if out.ndim==1: n=min(len(x),len(out)-s); out[s:s+n]+=x[:n]*g
    else: n=min(x.shape[1],out.shape[1]-s); out[:,s:s+n]+=x[:,:n]*g

FX = dict(heartbeat=heartbeat, steps=steps, knock=knock, creak=creak, door=door, scrape=scrape, whisper=whisper,
          stinger=stinger, hit=hit, whoosh=whoosh, riser=riser, wind_gust=wind_gust)

def main():
    ap=argparse.ArgumentParser(); ap.add_argument('cues'); ap.add_argument('out'); ap.add_argument('--voice'); ap.add_argument('--music_db',type=float,default=-4)
    a=ap.parse_args(); c=json.load(open(a.cues)); D=c['duration']; N=int(D*SR)
    out=np.zeros((2,N)); bedgain=np.ones(N)
    bed=drone(D)
    if c.get('bed','room')=='village': bed=bed+crickets(D)
    if c.get('bed')=='none': bed*=0
    for cue in c['cues']:
        tm,ty=cue[0],cue[1]; g=db(cue[2]) if len(cue)>2 else 1
        if ty=='crickets_stop': bed[int(tm*SR):]-=crickets(D)[int(tm*SR):]; continue
        if ty=='silence': s=int(tm*SR); e=min(N,s+int(1.5*SR)); bedgain[s:e]=np.minimum(bedgain[s:e],.08); continue
        add(out, FX[ty](), tm, g)
    bedgain=np.convolve(bedgain,np.ones(2205)/2205,'same')
    add(out, bed*bedgain*db(-3), 0)
    out*=db(a.music_db)
    if a.voice:   # mix voice on top, duck everything else under it
        tmp='/tmp/_v.wav'; subprocess.run(['ffmpeg','-v','error','-y','-i',a.voice,'-ar',str(SR),'-ac','1',tmp],check=True)
        with wave.open(tmp) as w: v=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
        v=v[:N]; vv=np.zeros(N); vv[:len(v)]=v
        lev=np.sqrt(np.convolve(vv**2,np.ones(4410)/4410,'same')); duck=1-.55*np.clip(lev/ (lev.max()+1e-9)*4,0,1)
        out=out*duck + np.stack([vv,vv])*1.1
    out=np.tanh(out*1.2)/np.tanh(1.2); out/=max(1e-9,np.abs(out).max())/0.89
    with wave.open(a.out,'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out.T*32767).astype(np.int16).tobytes())
    print('wrote',a.out)
main()
