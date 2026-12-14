> HISTORICAL SNAPSHOT. Current instructions: AGENTS.md, README.md and docs/RELEASE_REPORT.md. Old setup/status/path statements below are retained as history.

# Compatibility matrix
Legend: ✅ verified by actually doing it in this project · ⚠️ should work, not verified · ❌ not possible · ❓ unknown. **Only Claude Code (desktop app, Windows) was ever used.** No claim is made for the others beyond "plain files + CLI".

| Capability | Claude Code | Codex | Antigravity | Cursor | Manual (no AI) |
|---|---|---|---|---|---|
| Read project docs (`CLAUDE.md`, `partners/README.md`, `handover/`) | ✅ (`CLAUDE.md` auto-read) | ⚠️ (needs `AGENTS.md`; none in this folder — parent has one for another project) | ⚠️ | ⚠️ (rules in `.cursor/` not provided) | ✅ |
| `npm install`, `tsc --noEmit` | ✅ | ⚠️ | ⚠️ | ⚠️ | ✅ |
| Render general / partner video (`render_partner.py`, Remotion CLI) | ✅ | ⚠️ (long 10–12 min jobs: needs background execution) | ⚠️ | ⚠️ | ✅ (same commands) |
| ffmpeg audio build + mux | ✅ | ⚠️ | ⚠️ | ⚠️ | ✅ |
| Word-timing ASR (`tools/transcribe.py`) | ✅ | ⚠️ | ⚠️ | ⚠️ | ✅ |
| Visual QC by viewing rendered stills/contact sheets | ✅ (image Read) | ⚠️ (needs image input) | ⚠️ | ⚠️ | ✅ (human) |
| Listening QC of audio | ❌ nobody/nothing did it; **must be human** | ❌ | ❌ | ❌ | ✅ required |
| Skills | none used | – | – | – | – |
| MCP / plugins | none used | – | – | – | – |
| Create new Flow footage | ❌ not an AI-assistant task; Flow account required | ❌ | ❌ | ❌ | ✅ in Flow (account-bound) |
| Linux/macOS execution | ❓ | ❓ | ❓ | ❓ | ❓ |

Capabilities that work everywhere (they are just files and CLIs): the Remotion project, the Python/ffmpeg scripts, `partners/` configs.
Needs additional installation anywhere: Node, ffmpeg, Python (+ `requirements.txt` only for ASR).
Claude-specific: only the harness conveniences listed in `TOOLS_MANIFEST.md`; none required.
Known limitations: Windows-only testing; project folder nested under another Node project (version-mismatch warning); `render_general.py` was written during handover and **not run end-to-end**; Remotion's built-in audio mixing failed on Windows once (temp-path error), so audio is deliberately built with ffmpeg and Remotion renders `--muted`.
