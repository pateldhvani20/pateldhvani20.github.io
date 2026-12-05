@echo off
setlocal enabledelayedexpansion

REM Build one continuous film from clips\clip1.mp4 .. clips\clip6.mp4
REM Each clip is 94 frames @ 24fps = 3.916667s; 0.25s (6-frame) xfade per join
REM Watermark (Veo 4-point star) detected at: x=1704, y=864, width=72, height=72
REM Using 4px margin for delogo: x=1700, y=860, w=80, h=80

where ffmpeg >nul 2>nul
if errorlevel 1 (
    echo Error: ffmpeg not found on PATH. Install with: winget install ffmpeg
    exit /b 1
)

if not exist "site\media" mkdir "site\media"

echo Building film_master.mp4...
ffmpeg -y ^
  -i clips\clip1.mp4 ^
  -i clips\clip2.mp4 ^
  -i clips\clip3.mp4 ^
  -i clips\clip4.mp4 ^
  -i clips\clip5.mp4 ^
  -i clips\clip6.mp4 ^
  -filter_complex "[0:v]setpts=PTS-STARTPTS[v0];[1:v]setpts=PTS-STARTPTS[v1];[2:v]setpts=PTS-STARTPTS[v2];[3:v]setpts=PTS-STARTPTS[v3];[4:v]setpts=PTS-STARTPTS[v4];[5:v]setpts=PTS-STARTPTS[v5];[v0][v1]xfade=transition=fade:duration=0.25:offset=3.666667[x1];[x1][v2]xfade=transition=fade:duration=0.25:offset=7.333333[x2];[x2][v3]xfade=transition=fade:duration=0.25:offset=11.000000[x3];[x3][v4]xfade=transition=fade:duration=0.25:offset=14.666667[x4];[x4][v5]xfade=transition=fade:duration=0.25:offset=18.333333,delogo=x=1700:y=860:w=80:h=80,colorlevels=rimin=0.045:gimin=0.045:bimin=0.045,format=yuv420p[out]" ^
  -map "[out]" ^
  -c:v libx264 -crf 17 -preset slow -pix_fmt yuv420p -movflags +faststart -an ^
  film_master.mp4
if errorlevel 1 exit /b 1

echo Building site\media\film.mp4...
ffmpeg -y -i film_master.mp4 ^
  -vf "scale=1280:-2" ^
  -c:v libx264 -g 1 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart -an ^
  site\media\film.mp4
if errorlevel 1 exit /b 1

echo Building site\media\film_mobile.mp4...
ffmpeg -y -i film_master.mp4 ^
  -vf "scale=854:-2" ^
  -c:v libx264 -g 1 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart -an ^
  site\media\film_mobile.mp4
if errorlevel 1 exit /b 1

echo Building site\media\poster.jpg...
ffmpeg -y -i film_master.mp4 ^
  -vframes 1 -q:v 2 -update 1 ^
  site\media\poster.jpg
if errorlevel 1 exit /b 1

echo Done.
