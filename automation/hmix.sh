#!/bin/bash
# hmix.sh vNN [music_db] — ovoz/SFX miksini qayta yasaydi (qc: musiqa ovozdan >=16 dB past, LRA>=3), video qayta render qilinmaydi
W=$(cd "$(dirname "$0")" && pwd); v=$1; M=${2:--13}; N=/home/user/video-yuklash/.claude/skills/reels-qoidalar/namuna; cd $W/$v
python3 $W/volvar.py $W/$v 2>/dev/null || (cd $W && python3 volvar.py $v)
python3 $N/sfx.py cues.json mix.wav --voice voice_dyn.wav --music_db $M >/dev/null
ffmpeg -v error -y -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=20 -ar 44100 mixn.wav
ffmpeg -v error -y -i silent.mp4 -i mixn.wav -c:v libx264 -preset medium -b:v 7M -maxrate 8M -bufsize 16M -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $W/final_$v.mp4
