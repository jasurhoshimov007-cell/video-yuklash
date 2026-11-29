#!/bin/bash
# 2026-11-29: media -> JORIY sessiya tarmog'ining media/${PFX}* fayllari, URL = commit SHA. CLEAN=1 eski media'ni o'chiradi.
# Ishlatish: W=<ishchi papka> PFX=n30_ bash pub5.sh v01 v02 story.jpg ...
W=${W:?W kerak}; P=${PFX:?PFX kerak}
cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
BR=$(git rev-parse --abbrev-ref HEAD)
[ "$CLEAN" = 1 ] && git rm -q media/* 2>/dev/null; mkdir -p media
for v in "$@"; do case $v in *.jpg|*.mp4) cp $W/$v media/$P$v;; *) cp $W/final_$v.mp4 media/$P$v.mp4;; esac; done
git add media && git commit -qm "media: $P $*" && for i in 1 2 3 4; do git push -q -u origin "$BR" 2>&1 | tail -1; git fetch -q origin "$BR" && [ "$(git rev-parse FETCH_HEAD)" = "$(git rev-parse HEAD)" ] && break; sleep $((2**i)); done
echo "SHA $(git rev-parse HEAD) BR $BR"
