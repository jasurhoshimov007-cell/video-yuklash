#!/bin/bash
cd "$(dirname "$0")"; for v in "$@"; do ./mk3d.sh $v > mk_$v.out 2>&1; done
