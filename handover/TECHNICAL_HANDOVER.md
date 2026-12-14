> HISTORICAL SNAPSHOT. Current instructions: AGENTS.md, README.md and docs/RELEASE_REPORT.md. Old setup/status/path statements below are retained as history.

# DAM Haji 2027 — technical handover
**Status of what exists:** general master `output/DAM_HAJI_2027_MASTER_V2.2.mp4` (approved line: V2.1 content + V2.2 branding), KBIH Roudhotul 'Aalamiin editions in `output/roudhotul-aalamiin/` (first edition V1; revised V2 built from `scene01_V2.mp4` — see its QC notes), reports in `output/`. Editable Remotion project in this folder. Nothing in the video was changed by this audit; only these items were added: `handover/`, `requirements.txt`, `tools/transcribe.py`, `tools/analyze_clip.py`, `tools/render_general.py`, and the `scripts` section of `package.json` (the old `render` script pointed at a stale command).

## Read in this order
`handover/SKILLS_MANIFEST.md` → `TOOLS_MANIFEST.md` → `SYSTEM_REQUIREMENTS.md` → `INSTALLATION_GUIDE.md` → `CREATIVE_IMPLEMENTATION.md` → `COMPATIBILITY_MATRIX.md` → `DEPENDENCY_MANIFEST.json`; project rules in `CLAUDE.md`, `brief/*`; partner workflow in `partners/README.md`.

## Project map
`src/` Remotion code (Root, components, `data/timeline.json`, `data/facts.ts`, `data/partner.ts`, `data/branding.ts`) · `raw/` approved Flow scenes (immutable) · `public/` staged copies, fonts, logos, form screenshot (+ generated `public/partners/<slug>/`) · `partners/<slug>/` partner assets + `partner*.json` · `tools/` scripts · `brief/` factual lock (`payment_facts.json`) · `output/` deliverables · `work/` scratch (safe to delete: frames, props, audio intermediates; contains `transcript.json` from ASR).

## Custom scripts (all project-owned, in `tools/`)
| Script | Purpose | Run |
|---|---|---|
| `render_partner.py <slug> [variant]` | stage partner assets → build audio → Remotion render (`Partner` composition, props JSON) → mux; writes `output/<slug>/DAM_HAJI_2027_<SLUG>[_VARIANT].mp4` | `python tools/render_partner.py roudhotul-aalamiin v2` |
| `build_audio.py [slug [variant]]` | trim/gain dialogue from raw clips, synthesise SFX, mix, loudnorm -16 LUFS / -1.5 dBTP → `work/audio_v21*.m4a` | called by the above |
| `partner_srt.py <slug> [variant]` | SRT = partner cues + shifted general cues | `python tools/partner_srt.py roudhotul-aalamiin v2` |
| `analyze_clip.py <video> [sheet.jpg]` | streams, silences, loudness, contact sheet | |
| `transcribe.py <video> [json]` | word timings (ASR, optional) | |
| `render_general.py` | rebuild general master — **not run end-to-end** | |
| `preflight.py` | original pack's inventory script; its `output/preflight_manifest.json` is stale | |
Ad-hoc commands used (documented in scripts' docstrings): ffmpeg `select`+`tile` contact sheets, `ebur128`, `silencedetect`, `loudnorm`, still renders `npx remotion still src/index.ts Master out.png --frame=N`.

## Can it be rendered without Claude Code?
**Yes.** Nothing in the render path uses a skill, MCP server, plugin or Claude-only feature. Needs Node, ffmpeg, Python, internet once (npm + Chrome shell).

## What another person must install
Node.js, FFmpeg, Python 3.12, then `npm install`. Optional: `pip install -r requirements.txt` for ASR.
## Already included
Source code, raw approved scenes, fonts, logos, character sheets, poster, confirmation-form screenshot, partner assets, scripts, briefs, reports.
## Optional
ASR packages/model, Remotion Studio, `tsc`.
## Claude Code–specific
Only conveniences (auto-reading `CLAUDE.md`, background-task monitoring, image viewing for QC). No skills/MCP.
## Cannot be transferred / must be handled by Codex or the owner before distribution
1. **Google Flow account resources** (see below) — saved characters, custom voice *Aoede Kustom*, scene generation history live only in the original Flow account.
2. **Licences:** confirm Remotion licence for the organisation's size/use; confirm permission to share partner logos (KBIH) and Kemenhaj/BSI/NH logos; PIC approval of payment facts; recheck `brief/payment_facts.json` before each campaign.
3. **Human audio QA never happened** — nobody has listened to any render; check voice consistency, artefacts and cut clicks.
4. Provide an `AGENTS.md` (Codex) / `.cursor/rules` if wanted: not created, to avoid claiming compatibility that wasn't tested.
5. Test a clean install on another machine/folder (standalone, ideally non-Windows).
6. Clean `work/` and decide whether to ship `node_modules` (don't; use `npm install`).
7. The KBIH V2 opening clip lacks the intended final sentence (see partner QC notes) — regenerate in Flow before publication if the BSI channel must be spoken.

## Google Flow dependencies (external to this repo)
- **In the project:** approved presenter references `assets/character/*` (Option C sheet, close/medium/full body), style reference video, poster, brand logos, all approved generated clips (`raw/`, `partners/*/scene01*.mp4`).
- **Only in the original Flow account (not transferable):** saved character/ingredient, the custom voice **Aoede Kustom**, prompt history, project workspace.
- **Not found in the project:** the reusable Flow opening prompt text. `brief/SCENE_COMPOSITING.md` lists target spoken lines per scene, but the actual prompts used in Flow are **missing/unknown** — ask the original generator to export them.
- **Requirements for a new personalised opening (from what the clips showed):** same presenter (teal hijab, teal long vest, ivory dress, soft 3D look), lobby setting, native Aoede Kustom speech, 1080×1920 export (24 fps clips played at normal speed), partner name pronounced correctly, partnership with LAZ Nurul Hayat and the BSI payment channel stated **in the dialogue**, no BSI/NH signage conflicts, calm framing with negative space for graphics, clip length long enough for the entire sentence (the V2 clip stopped at 8 s mid-script).

## Unknown / unverified summary
Skills history before this session; exact hardware used; macOS/Linux; other Node versions; Remotion licence status; Flow prompts; audio listening QA.

## Addendum — KBIH V2 render
`python tools/render_partner.py roudhotul-aalamiin v2` was run successfully with `partners/roudhotul-aalamiin/partner.v2.json` (layout `band`); output and QC in `output/roudhotul-aalamiin/`. The V1 edition (`partner.json`, layout `column`) is preserved and re-renderable.
