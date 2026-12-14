> HISTORICAL SNAPSHOT. Current instructions: AGENTS.md, README.md and docs/RELEASE_REPORT.md. Old setup/status/path statements below are retained as history.

# Tools, plugins, MCP — what was actually used
## External MCP servers / plugins / connectors
**None were used.** No Gmail/Drive/Docs/Slack/Canva/GitHub/browser MCP calls, no Chrome/browser automation, no web search or fetch, no cloud service. (The session environment listed many connectors; none was called.) No credentials, tokens or accounts are needed to render or to make new editions.

## Claude Code / desktop-app harness features used (assistant-specific, NOT needed to render)
| Capability | Use | Needed for rendering? | Alternative |
|---|---|---|---|
| Shell (Bash/PowerShell) tool | run ffmpeg/ffprobe/node/python | no (you run the same commands) | any terminal |
| Read/Write/Edit file tools | edit `src/*`, JSON, docs | no | any editor |
| Read tool on images | visual QC of stills/contact sheets (model looks at PNG/JPG) | no | human review, or another multimodal assistant |
| Background tasks + Monitor | wait for 8–12 min renders | no | run render in a terminal |
| TaskStop, PowerShell Stop-Process | stop a render started with a wrong layout | no | Ctrl+C |
| ToolSearch | load TaskStop schema | no | – |
| update_plan / wrap_up (app UI) | task list and summary box | no | – |
Claude-specific: the harness items above. Everything else is a normal command-line program.

## Command-line tools actually used
| Tool | Purpose | Invoked as | Needed to render? | Needed for new KBIH edition? | Alternative |
|---|---|---|---|---|---|
| Node.js 24.15.0 + npm 11.12.1 / npx | Remotion runtime | `npx remotion …` | yes | yes | Node ≥18 expected to work (untested) |
| Remotion CLI 4.0.549 (`render`, `still`) | frames → video | via `tools/render_partner.py`, `render_general.py` | yes | yes | none (core) |
| Remotion Chrome Headless Shell 158.0.8127.2 | renders React frames | auto-downloaded by Remotion to `node_modules/.remotion` on first render | yes (needs internet once) | yes | system Chrome via Remotion config (untested) |
| FFmpeg/ffprobe 9.1 (Gyan full build) | audio build, SFX synthesis, loudnorm, mux, silence detect, contact sheets, logo downscale | `tools/*.py` | yes (audio + mux) | yes | none practical |
| TypeScript 7.0.2 (`tsc --noEmit`) | type check | `npx tsc --noEmit` | no | recommended | – |
| Python 3.12.10 | project scripts | `python -I tools/…` | yes (scripts orchestrate) | yes | translate scripts to Node/shell (not done) |
| faster-whisper 1.2.1 (+ model "small", ~460 MB from Hugging Face) | word timings of narration | `tools/transcribe.py` | **no** | helpful (cut points) | manual listening, `silencedetect` only, other ASR |
Free/open tools only; no paid service or upload. The ASR model download is the only large network fetch (one-time, user cache, not in project).
