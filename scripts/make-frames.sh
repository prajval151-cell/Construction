#!/usr/bin/env bash
# Usage: scripts/make-frames.sh input.mp4 outDir width count [quality]
# Extracts `count` evenly spaced frames as WebP (frame-0001.webp ...). See CLAUDE.md §5.
set -euo pipefail
IN="$1"; OUT="$2"; W="$3"; N="$4"; Q="${5:-70}"
command -v ffmpeg >/dev/null || { echo "ffmpeg not installed" >&2; exit 1; }
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
FPS=$(awk -v n="$N" -v d="$DUR" 'BEGIN{printf "%.6f", n/d}')
mkdir -p "$OUT"
ffmpeg -loglevel error -y -i "$IN" -vf "fps=${FPS},scale=${W}:-2:flags=lanczos" \
  -frames:v "$N" -c:v libwebp -quality "$Q" -compression_level 6 "$OUT/frame-%04d.webp"
echo "Wrote $(ls "$OUT" | wc -l) frames to $OUT ($(du -sh "$OUT" | cut -f1))"
