# Technical capability migration — kit 1.0.0

Audit input: every file in handover/: SKILLS_MANIFEST.md, TOOLS_MANIFEST.md, SYSTEM_REQUIREMENTS.md, INSTALLATION_GUIDE.md, COMPATIBILITY_MATRIX.md, DEPENDENCY_MANIFEST.json, TECHNICAL_HANDOVER.md and CREATIVE_IMPLEMENTATION.md. Those files describe a historical Claude session; their statements about earlier tool usage cannot be independently reconstructed from source alone. Independent checks below inspect imports, scripts, package-lock, installed versions, media and fresh installation. Historical docs are marked superseded and machine-specific parent paths redacted.

## Mandatory installation

Same requirements for Codex, Claude Code, Antigravity, Cursor or no assistant at all:

| Requirement | Actual use and evidence | Installation |
|---|---|---|
| Node 24 + npm | Fresh npm ci succeeded, Node 24.15.0/npm11.12.1 observed | Choose Node24 at [official download](https://nodejs.org/en/download), install with npm, restart terminal |
| Python 3.12 | Rendering scripts import standard library only; Python3.12.10 observed | [Official Python downloads](https://www.python.org/downloads/); enable python on PATH; no pip install needed for rendering |
| FFmpeg + ffprobe | Installed 9.1 Gyan build tested for metadata, audio trim/filter/mix/master and logo staging | [Official FFmpeg download index](https://ffmpeg.org/download.html) links Windows Gyan/BtbN builds; install both executables on PATH, restart terminal |
| Project npm dependencies | npm ci from existing lock; remotion/CLI4.0.549, React/DOM19.3.1, TS7.0.2, Poppins5.3.1 | Run npm ci in extracted package.json folder; never depend on parent node_modules |
| Headless browser | Remotion downloads Chrome Headless Shell on first render; fresh download completed | CLI handles download, see [official browser CLI](https://www.remotion.dev/docs/cli/browser); no browser/MCP plugin needed |

Official pages checked during this release; installer execution itself was not repeated. FFmpeg executables, Node, Python and browser binaries are NOT redistributed. On Windows extract to a short path: browser executable plus nested node_modules may exceed 260 characters. The initial clean-install test hit 262-character path and failed ENOENT; shortened path launched successfully; the independent clean checkout was then tested using REMOTION_BROWSER_EXECUTABLE pointed to the same-version browser at a shorter path. Network needed for npm/browser initial download. Runtime assets/fonts are local. Recommended 16GB RAM/4cores/5GB free is practical guidance, not benchmarked minimum. Linux/macOS and Node22 remain untested; package engine accepts22–24, preferred verified version24. On Unix use python3 or a python command resolving to Python3.12.

## Optional enhancements

- Remotion Studio for interactive layout preview; no running AI needed.
- tools/analyze_clip.py: ffprobe, silence/loudness, contact sheet. Manual listening and frame review are platform-independent alternatives.
- tools/transcribe.py: optional faster-whisper + numpy, model download from Hugging Face. requirements.txt preserves original pinned environment, NOT a newly verified pip installation. Render path never imports it. Do not make ASR setup a prerequisite; manual transcript/listening and FFmpeg silencedetect are alternatives. Historical av decoder issue bypassed with FFmpeg in transcribe.py.
- Git/organization GitHub for reviewed source collaboration; Drive for distribution only. Neither is a render dependency. No Git LFS introduced.
- @remotion/google-fonts and @remotion/media-utils were declared but source scan found no import; retained in lock to avoid unnecessary dependency changes. Fonts load from local woff2 instead.

## AI-specific capabilities

No required skill, proprietary plugin or MCP integration was found in the runtime/source. Handover claims no production skills/MCP were invoked; source independently confirms zero such runtime dependencies, not the complete history of prior conversations. Do not copy Knowmotion/MOF/MRI, parent instructions, private assistant settings, tokens or session logs. None are included.

| Environment | Portable setup | Compatibility actually demonstrated |
|---|---|---|
| Codex | Open project and provide AGENTS.md + docs/AI_PRODUCTION_PROMPT.md; use terminal commands | Current audit, editing, fresh npm ci, validation, representative verification and both full 1080x1920 rebuilds |
| Claude Code | Open project; CLAUDE.md forwards to AGENTS.md; same CLI | Existing production history, not retested in a new Claude session |
| Antigravity | Open project and explicitly provide AGENTS.md/prompt; same CLI | Not tested; instruction auto-discovery not assumed |
| Cursor | Open project and explicitly provide AGENTS.md/prompt; same CLI | Not tested; no proprietary .cursor rules required |
| No AI/editor terminal | Edit partner JSON and run documented commands | Actual commands independently run by this release audit |

No skill installation guide is needed because no skill is required. Generic read/write/shell and optional image viewing replace Claude harness tools; a normal foreground terminal replaces Task/Monitor/TaskStop. Original code/creative methods live in shared React components and project docs, not assistant-owned capabilities. Visual/audio human QC remains required regardless of assistant.

## External accounts and permissions

Flow account and saved Option C character/Aoede Kustom voice are needed ONLY to generate a new opening. They do not travel in ZIP. No Flow account/resource export or new generation was performed. Supplied footage can be rendered offline after dependency/browser installation. Reusable Flow prompt is newly documented from requirements, not recovered historical prompts.

GitHub at kit freeze: gh token invalid, no authorized target. After freeze the user explicitly selected allamaja/animasi-dam and gh authentication became valid. Existing repository was PUBLIC with only an initial README; changed to PRIVATE and verified before source push. Original history retained; kit-v1.0.0 remains the frozen source checkpoint. GitHub is optional for rendering.

Drive: connected account can create/upload; initially private-looking folder later read back with inherited anyone:writer. Automatic public-link removal cannot change inherited folder permissions. Both newly uploaded video copies were moved to Trash, ZIP upload was withheld during remediation. Owner then confirmed setting Restricted; connector independently verified root/master/both output folders now shared=false, owner only. Distribution resumes only after workflow validation and permission readback. This was a distribution incident, not a render dependency. No credentials included or requested in chat.

## Included reusable assets and project-owned capabilities

Included once as needed: six raw Flow clips, both partner opening versions and original partner logo, original institutional logos and render variants, authentic blank form screenshot, source poster, approved presenter/reference assets, local Poppins with OFL notice, all Remotion components/timeline/payment facts, shared sound synthesis/mastering, Python scripts, template and universal instructions. Manifest records hashes/sizes and media storage classification. Approved final videos remain outside ZIP to avoid duplication; original local outputs remain unchanged.

Remotion licence and institutional asset permissions remain organization/PIC responsibilities inherited from handover; no licence entitlement inferred. Poppins OFL copied from installed package. No restricted skill code, external account resources, private configurations or assistant transcripts copied.

## Script migration and verification boundaries

production.py centralizes validate/check/prepare/preview/render and uses explicit local Remotion CLI via node (avoids shell-dependent npx). Python subprocess uses sys.executable for child scripts. Relative assets, local fonts and JSON controls avoid machine paths. render_general.py/render_partner.py remain compatibility wrappers. Audio builder preserves source processing. partner_srt.py now uses shipped brief/general_actual.srt, eliminating dependence on excluded output/ files. package_release.py is allowlisted; verify_manifest.py verifies media restoration. See RELEASE_REPORT.md for exact tests and limits. No claim of testing full production on every assistant/OS.

Optional Windows long-path workaround: set REMOTION_BROWSER_EXECUTABLE to an installed compatible Chrome Headless Shell executable in a short folder. This is an environment override, never a machine path stored in source/config. Default remains Remotion auto-download. Preview uses exact scale0.5 (540x960), avoiding fractional output dimensions. FFmpeg concat lists now use same-folder basenames to avoid absolute machine paths and apostrophes in parent directory names.

Full-render addendum: both production rebuild commands completed from a new ZIP extraction with fresh npm ci. See FULL_RENDER_VERIFICATION_2026-12-14.md and JSON evidence. Clean source files and approved outputs remained unchanged; browser runtime reused via documented override. Other operating systems/assistant sessions still untested.
