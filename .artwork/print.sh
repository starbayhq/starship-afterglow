#!/usr/bin/env bash
# Reprint the vector plates and render the two four-second intros.
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

mkdir -p backgrounds/intros screenshots
for plate in .artwork/*.svg; do
  name=$(basename "$plate" .svg)
  rsvg-convert --width 3840 --height 2400 "$plate" |
    magick png:- -strip -depth 8 -define webp:lossless=true -define webp:method=5 \
      -quality 100 "backgrounds/$name.webp"
done
magick montage backgrounds/*.webp -geometry 720x450+5+5 -tile 2x \
  -background '#19221a' -quality 94 screenshots/wallpapers.webp

for name in 01-flight-14-at-dawn 02-raptor; do
  node .artwork/intro.mjs ".artwork/$name.svg" |
    ffmpeg -loglevel error -f image2pipe -framerate 30 -c:v png -i - -an \
      -vf 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p' \
      -c:v libx264 -threads 5 -preset fast -crf 15 -tune animation \
      -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart \
      -y "$work/$name.mp4"
  mv "$work/$name.mp4" "backgrounds/intros/$name.mp4"
done
