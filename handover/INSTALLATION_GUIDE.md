> HISTORICAL SNAPSHOT. Current instructions: AGENTS.md, README.md and docs/RELEASE_REPORT.md. Old setup/status/path statements below are retained as history.

# Installation guide (Windows verified)
1. Install Node.js LTS/current (https://nodejs.org) and FFmpeg: `winget install Gyan.FFmpeg` (restart terminal; `ffmpeg -version`, `ffprobe -version` must work). Python 3.12 from https://www.python.org.
2. Copy the project folder **outside** other Node projects if possible (avoids Remotion version-mismatch warning). Keep `raw/`, `assets/`, `partners/`, `public/`, `brief/`.
3. In the project folder: `npm install` (uses `package-lock.json`). First render downloads Remotion's Chrome shell.
4. Check: `npx tsc --noEmit` (should print nothing).
5. Optional ASR: `pip install -r requirements.txt` (venv recommended) → `python tools/transcribe.py raw/scene01.mp4`.
6. Render a partner edition: `python tools/render_partner.py roudhotul-aalamiin [v2]` → `output/roudhotul-aalamiin/…mp4` (see `partners/README.md`). General master: `python tools/render_general.py` (untested rebuild script; the approved master is already in `output/`).
7. Inspect a new clip: `python tools/analyze_clip.py partners/<slug>/scene01.mp4 work/sheet.jpg`.
8. Always: listen to the final video, verify payment text against `brief/payment_facts.json` and the poster, get PIC and partner approval for logos.
Docs: Remotion https://www.remotion.dev/docs · FFmpeg https://ffmpeg.org/download.html · Fontsource Poppins https://fontsource.org/fonts/poppins · faster-whisper https://github.com/SYSTRAN/faster-whisper (links not fetched/verified in this audit session).
