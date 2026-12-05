#!/usr/bin/env bash
set -euo pipefail

# Build one continuous film from clips/clip1.mp4 .. clips/clip6.mp4
# Watermark (Veo 4-point star) detected at: x=1704, y=864, width=72, height=72
# Using 4px margin for delogo: x=1700, y=860, w=80, h=80

XFADE_DUR="0.25"
DELOGO_X=1700
DELOGO_Y=860
DELOGO_W=80
DELOGO_H=80
BLACK_POINT="0.045"

if ! command -v ffmpeg >/dev/null 2>&1 || ! command -v ffprobe >/dev/null 2>&1; then
  echo "Error: ffmpeg and ffprobe must be installed and on PATH." >&2
  exit 1
fi

mkdir -p site/media

# Probe exact video stream durations to compute xfade offsets
durs=()
for i in 1 2 3 4 5 6; do
  clip="clips/clip${i}.mp4"
  if [[ ! -f "$clip" ]]; then
    echo "Error: missing $clip" >&2
    exit 1
  fi
  dur=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$clip")
  durs+=("$dur")
done

calc() {
  awk "BEGIN { printf \"%.6f\", $1 }"
}

off1=$(calc "${durs[0]} - $XFADE_DUR")
off2=$(calc "$off1 + ${durs[1]} - $XFADE_DUR")
off3=$(calc "$off2 + ${durs[2]} - $XFADE_DUR")
off4=$(calc "$off3 + ${durs[3]} - $XFADE_DUR")
off5=$(calc "$off4 + ${durs[4]} - $XFADE_DUR")

echo "Building film_master.mp4 (xfade offsets: $off1, $off2, $off3, $off4, $off5)..."
ffmpeg -y \
  -i clips/clip1.mp4 \
  -i clips/clip2.mp4 \
  -i clips/clip3.mp4 \
  -i clips/clip4.mp4 \
  -i clips/clip5.mp4 \
  -i clips/clip6.mp4 \
  -filter_complex "\
[0:v]setpts=PTS-STARTPTS[v0];\
[1:v]setpts=PTS-STARTPTS[v1];\
[2:v]setpts=PTS-STARTPTS[v2];\
[3:v]setpts=PTS-STARTPTS[v3];\
[4:v]setpts=PTS-STARTPTS[v4];\
[5:v]setpts=PTS-STARTPTS[v5];\
[v0][v1]xfade=transition=fade:duration=${XFADE_DUR}:offset=${off1}[x1];\
[x1][v2]xfade=transition=fade:duration=${XFADE_DUR}:offset=${off2}[x2];\
[x2][v3]xfade=transition=fade:duration=${XFADE_DUR}:offset=${off3}[x3];\
[x3][v4]xfade=transition=fade:duration=${XFADE_DUR}:offset=${off4}[x4];\
[x4][v5]xfade=transition=fade:duration=${XFADE_DUR}:offset=${off5},\
delogo=x=${DELOGO_X}:y=${DELOGO_Y}:w=${DELOGO_W}:h=${DELOGO_H},\
colorlevels=rimin=${BLACK_POINT}:gimin=${BLACK_POINT}:bimin=${BLACK_POINT},\
format=yuv420p[out]" \
  -map "[out]" \
  -c:v libx264 -crf 17 -preset slow -pix_fmt yuv420p -movflags +faststart -an \
  film_master.mp4

echo "Building site/media/film.mp4 (1280px wide, all-intra -g 1, crf 27)..."
ffmpeg -y -i film_master.mp4 \
  -vf "scale=1280:-2" \
  -c:v libx264 -g 1 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart -an \
  site/media/film.mp4

echo "Building site/media/film_mobile.mp4 (854px wide, all-intra -g 1, crf 28)..."
ffmpeg -y -i film_master.mp4 \
  -vf "scale=854:-2" \
  -c:v libx264 -g 1 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart -an \
  site/media/film_mobile.mp4

echo "Building site/media/poster.jpg (first frame)..."
ffmpeg -y -i film_master.mp4 \
  -vframes 1 -q:v 2 -update 1 \
  site/media/poster.jpg

echo "Done."
