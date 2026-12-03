#!/bin/bash
# 3D kontakt-varaq: cat + sheet
cd "$(dirname "$0")";v=$1;cat hcommon.js h3d.js ${v}_src.js > $v.js && R=render.js bash sheetx.sh $v
