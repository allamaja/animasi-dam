> HISTORICAL SNAPSHOT. Current instructions: AGENTS.md, README.md and docs/RELEASE_REPORT.md. Old setup/status/path statements below are retained as history.

# Skills manifest (audit date 2026-12-14)
**Basis:** the activity record of the Claude Code session(s) that produced V1, V2.1, V2.2 and the KBIH editions. Sessions before the first message of that record (creation of the handover pack v1.0) are not visible and are not covered.

## Confirmed usage
**No Claude Code Skill (the `Skill` tool) was invoked at any point in production.** Remotion work, motion design, typography, audio processing, visual analysis and QC were done with plain code + ffmpeg + the model's own capabilities (reading rendered stills as images). Nothing in the project depends on an installed skill.

| Skill | Version | Source | Used? | Essential? | Claude-specific? | Portable? | License |
|---|---|---|---|---|---|---|---|
| (none invoked) | – | – | no | no | – | – | – |

## Available in the environment but NOT used (do not treat as dependencies)
Listed in the session as available; none was loaded: `knowmotion`, `media-operating-framework`, `media-research-intelligence` (these live in the parent repo `<parent-workspace>/.agents/skills` and belong to a different project), Cloudflare skills (`cloudflare`, `wrangler`, `agents-sdk`, …), Anthropic/claude.ai skills (`docx`, `pptx`, `pdf`, `xlsx`, `docs`, `deep-research`, `skill-creator`, …), Claude Code built-ins (`init`, `simplify`, `code-review`, `loop`, `schedule`, …).
- They were **not** read or copied; their instructions are not reproduced anywhere in handover/.
- Source/licence of those skills: not audited (unused). Do not redistribute them with this project without checking their owners' terms.

## Project instruction files (the real "skill-like" knowledge)
`CLAUDE.md` (project rules, auto-read by Claude Code), `START_HERE.md`, `CLAUDE_EXECUTION_PROMPT.md`, `brief/*` — plain Markdown/JSON, tool-agnostic, included in the project. Parent folder `<parent-workspace>` also has `AGENTS.md`, `GEMINI.md`, `CHATGPT_START_HERE.md`, `HANDOFF.md` for another production (Knowmotion); **not** part of DAM Haji and not audited here.

## Remotion-specific skills
None used. A community Remotion agent skill may exist (not verified in this audit, not needed): the same knowledge is captured in `CREATIVE_IMPLEMENTATION.md` and in the code under `src/`.

## Recommendation for other assistants
No skill installation is required to render or to produce new KBIH editions. Give the assistant `CLAUDE.md`, `partners/README.md` and `handover/` and it has everything.
