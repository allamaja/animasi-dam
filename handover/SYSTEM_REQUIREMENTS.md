> HISTORICAL SNAPSHOT. Current instructions: AGENTS.md, README.md and docs/RELEASE_REPORT.md. Old setup/status/path statements below are retained as history.

# System requirements
| Component | Version used | Required? | Notes |
|---|---|---|---|
| OS | Windows 10 Home 10.0.19045 | Windows verified only | macOS/Linux **untested** (scripts avoid Windows-only paths except `shell=True` for `npx` on `os.name=='nt'`) |
| Node.js | v24.15.0 | yes | https://nodejs.org |
| npm | 11.12.1 | yes | ships with Node |
| FFmpeg + FFprobe | 9.1-full_build (gyan.dev) | yes, on PATH | Windows: `winget install Gyan.FFmpeg` · macOS: `brew install ffmpeg` · Linux: distro package. Needs libx264, aac, loudnorm, silencedetect, ebur128 (standard builds have them) |
| Python | 3.12.10 | yes for scripts | only stdlib for rendering; pip packages only for ASR (`requirements.txt`) |
| Chromium | Remotion Chrome Headless Shell 158.0.8127.2 | auto | downloaded on first render |
| Fonts | Poppins 500/600/700/800 (woff2) | included | `public/fonts/` (from `@fontsource/poppins`, SIL OFL 1.1) — no system font needed |
| GPU | none (CPU render) | no | render uses `--concurrency 4`; a 53 s video took ≈10–12 min on the dev machine (specs not recorded) |
| Disk | project ≈ 1 GB with node_modules; ASR model ≈ 0.5 GB in user cache | – | |
| Network | npm install, Chrome shell download, (optional) HF model | first-time only | no runtime network use |
Known environment quirk: the project sits inside `<parent-workspace>/`, whose own `node_modules` has Remotion 4.0.548. Remotion prints a **version-mismatch warning** (4.0.549 local vs 4.0.548 parent). Renders succeeded, but copy the project to a standalone folder to avoid it (**standalone copy not tested**).
