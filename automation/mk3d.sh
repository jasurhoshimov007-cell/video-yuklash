#!/bin/bash
# 3D horror: sahna -> render -> mix -> mux -> loudness
cd "$(dirname "$0")"; v=$1
cat hcommon.js h3d.js ${v}_src.js > $v.js || exit 1
node render.js $v full > r_$v.log 2>&1 || { echo "$v RENDER FAIL"; exit 1; }
/usr/local/bin/python3.13 -I mix.py $v >> r_$v.log 2>&1 || { echo "$v MIX FAIL"; exit 1; }
ffmpeg -y -loglevel error -i $v/video.mp4 -i $v/mix.m4a -c copy -shortest -movflags +faststart final_$v.mp4
L=$(ffmpeg -i final_$v.mp4 -af ebur128 -f null - 2>&1 | grep -A2 "Integrated" | grep -oE "I: +-?[0-9.]+" | grep -oE -e "-?[0-9.]+" | tail -1)
python3 -c "import sys;sys.exit(0 if float('${L:--99}')< -15.3 else 1)" && bash loud.sh $v >> r_$v.log 2>&1
echo "$v $(ffprobe -v error -show_entries format=duration -of csv=p=0 final_$v.mp4) $(du -m final_$v.mp4|cut -f1)MB LUFS=$L"
