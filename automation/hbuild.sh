#!/bin/bash
# hbuild.sh vNN [prev|full] — story.js yig'adi; prev: kontakt-varaq, full: final_vNN.mp4 (render+sfx+mix+loudnorm)
W=$(cd "$(dirname "$0")" && pwd); v=$1; mode=${2:-prev}; N=/home/user/video-yuklash/.claude/skills/reels-qoidalar/namuna; cd $W/$v
python3 $W/mkcues.py || exit 1
{ cat $W/hkit.js; echo "const TIM=$(cat timing.json);"; cat lines.js; cat scenes.js; cat $W/hrun.js; } > story.js
cp $N/lib.js $N/render.js . 2>/dev/null
if [ $mode = prev ]; then
  D=$(python3 -c "import json;print(json.load(open('timing.json'))['duration'])")
  TS=$(python3 -c "import json;t=json.load(open('timing.json'));s=t['segs'];c=[0.05]+[(s[k-1][1]+s[k][0])/2+0.5 for k in range(1,9)]+[s[i][0]+0.8 for i in range(1,9)]+[s[9][0]+1.5,s[10][0]+1.5];print(' '.join(f'{x:.2f}' for x in sorted(c)))")
  rm -f p_*.jpg; node render.js . p --preview $TS >/dev/null && ffmpeg -v error -y -pattern_type glob -i 'p_*.jpg' -vf "scale=270:480,tile=7x3" -frames:v 1 sheet.jpg && echo "$v sheet ok"
else
  node render.js . silent.mp4 >/dev/null || { echo "$v RENDER FAIL"; exit 1; }
  $W/hmix.sh $v
  echo "$v $(ffprobe -v error -show_entries format=duration -of csv=p=0 $W/final_$v.mp4)s $(du -m $W/final_$v.mp4|cut -f1)MB"
fi
