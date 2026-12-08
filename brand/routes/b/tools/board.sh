#!/bin/zsh
# Render a board (1600×1000 CSS px) with the shared tools/render.mjs, then make the 1600×1000 PNG with sips.
# Usage (from ai-school/): zsh brand/routes/b/tools/board.sh 03-logo
set -e
name=$1
mkdir -p brand/routes/b/boards/2x
node tools/render.mjs brand/routes/b/src/boards/$name.html brand/routes/b/boards/2x/$name 1600 --full
sips -z 1000 1600 brand/routes/b/boards/2x/$name-1600.png --out brand/routes/b/boards/$name.png >/dev/null
sips -g pixelWidth -g pixelHeight brand/routes/b/boards/$name.png | tail -2 | tr '\n' ' '; echo
