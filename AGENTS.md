# DAM Haji 2027 — universal production instructions

Applies to Codex, Claude Code, Antigravity, Cursor and other assistants. Read this file first, then README.md, docs/PRODUCTION_STATE.md and docs/RELEASE_REPORT.md. Assistant auto-discovery differs: explicitly provide this file if needed. No assistant-specific tool is required for rendering.

## Purpose and approved baseline
Prepare and personalize the Nurul Hayat MARKOM hybrid Google Flow + Remotion film. Preserve supplied footage, editorial choices, authentic institutional assets and all payment information. Kit release 1.0.0 is distinct from video revisions. General baseline is V2.2 (V2.1 content/timeline with V2.2 branding), 1583 frames at 30 fps. Latest partner reference is Roudhotul V2, 1563 frames. V1 is historical, not default reference. No newly documented human publication approval is implied.

Roudhotul V2 opening is 8 seconds, not 15; it speaks the LAZ Nurul Hayat cooperation, but omits the last BSI sentence. Preserve it. Report this limitation; do not fabricate or dub speech. No new footage generation is authorized by routine kit maintenance.

## Source hierarchy
1. Current explicit user directions and verified PIC decisions.
2. Payment facts: original assets/reference/source_poster.webp and authentic confirmation_form.jpg, centralized in brief/payment_facts.json. Resolve conflicts with PIC, never guess.
3. Latest implementation: src/data/timeline.json, src/data/branding.ts, partner.v2.json, approved lineage outputs and revision/QC reports. Native footage controls actual dialogue/timing.
4. This file and current docs describe operation. Old brief/scene_plan.json, MASTER_BRIEF and SCENE_COMPOSITING contain historical targets and missing-clip statements; do not restore those obsolete timings/designs. handover/ is a historical snapshot, not current installation guidance.

## Creative direction and architecture
Soft 3D editorial cinematic, teal/ivory/gold, full-bleed 1080x1920, 30 fps. Flow supplies presenter, environments, dialogue and Aoede Kustom lip sync; Remotion supplies motion typography, logos, authentic form visualization, assembly, SFX and final render. Do not substitute slides, regenerate footage, change narration, speed voices, redraw logos, or invent banking/government UI or receipts.

src/Root.tsx registers independent Master and dynamic-duration Partner compositions. src/data/partner.ts recalculates timeline after opening trims. Shared scenes 02–06 and outro remain centralized. tools/build_audio.py masters native audio and synthesizes sparse SFX; render is muted then muxed externally. Fonts are local Poppins weights 500–800, public/fonts/OFL.txt included.

Scene responsibilities in Scenes.tsx: 01 general intro/scope; 02 teller and amount; 03 transfer/account/transaction note with blurred backdrop; 04 authentic unchanged confirmation screenshot and shared confirmation URL; 05 approved Remotion vector calendar H+1 (do not restore raw calendar); 06 help contact; Outro closing. OpeningBand/OpeningPartner and PartnerBrand handle partner visuals only. Type.tsx is shared dimensional type, reveals, surfaces and wipe. Preserve approved timings and general branding.

## Partner workflow
Copy partners/_template/config.example.json into partners/<slug>/partner.json. Add original logo and Flow opening to that folder. Prefer same-folder filenames. Use unique lowercase hyphenated slug. Do not copy src/ or change previous editions. Optional variant partner.<variant>.json preserves earlier approved configs.

Inspect actual footage and dialogue before compositing. Document pronunciation, trim, face/gesture zones and actual word cues. Target new Flow opening about 15 seconds, longer if name requires. Retain natural pace. Do not blindly reuse Roudhotul timing/positions: opening.cues are seconds relative to trimmed opening; opening.positions holds logo/title/year/partner/bank coordinates. Band centers titles, column right-aligns them; inspect the actual components before positioning. Width applies to cards; text size/depth or new geometry may require a narrowly scoped opening component edit. Optional colors/headerSizes/outroSizes/output settings are per partner. Do not use these to alter payment facts or shared scenes. Effective duration = round((outSec-inSec)*30)/30; downstream starts are computed automatically. See partners/_template/README.md.

## Branding and facts
Partner primary identity: KBIH, then supporting Kemenhaj and BSI, with smaller LAZ Nurul Hayat as DAM implementation partner. Use supplied originals, keep proportions and optical balance. General V2.2 has its own locked header/outro sizing. Authentic form branding must remain unchanged.

Locked facts: Rp3.500.000; Bank Syariah Indonesia; 7399 103 813; LAZ Nurul Hayat; Nama Lengkap dan Nomor Porsi; nurulhayat.org/damnurulhayat; H+1; dam.haji.go.id; 0822 9755 9755. Sources were supplied project poster/form, not independent bank verification. Any change requires DAM PIC authorization/revalidation; update release lock validator only with verified authorization. Partner configs cannot override transactional facts. Do not label phone as verified WhatsApp. Never include real pilgrim data, receipts or identity documents.

## Audio, rendering and QC
Preserve native Aoede Kustom, cadence/lip sync and existing dialogue trims. No instrumental music or voice replacement. Existing mastering: highpass 60 Hz, gains, 12 ms fades, sparse synthesized SFX, loudnorm -16 LUFS/-1.5 dBTP. Listen to the final file: ASR and metadata do not verify voice, clicks or typing artifacts.

Use npm ci (existing lockfile), npm run check, npm run validate:partner -- <slug> [variant], npm run preview:partner -- <slug> [variant], npm run render:general, npm run render:partner -- <slug> [variant]. Preview is silent and low resolution, first 240 frames; --frames 240-269 targets later samples. Rendering stages raw/partner media into public/, generates props/audio in work/, writes uniquely timestamped MP4 under output/. Never overwrite approved masters. Node 24/Python 3.12/FFmpeg 9.1 Windows tested; other OS compatibility not claimed tested.

Before publication: compare exact strings to poster, verify both routes converge on confirmation, check form/logo integrity, phone readability, faces/hands, transitions, no bars/stretching, full audio by ear, H.264 yuv420p 1080x1920 30fps AAC48k, measured loudness and PIC acceptance. See docs/RELEASE_REPORT.md for tests actually run and missing checks. Technical pass is not publication approval.

## Collaboration and troubleshooting
One writer per checkout. Use independent local copies/branches; never edit the same live Drive-synchronized source folder together. Preserve inputs and approved outputs. Back up before structural changes. Master integration requires review. Sharing update (14 December 2026): the user explicitly authorized public access to remove collaborator setup. GitHub allamaja/animasi-dam is now PUBLIC; do not revert visibility based on older private-only instructions. Drive target is anyone-with-link VIEWER, never public editor; verify actual status before claiming it succeeded. No credentials/local AI histories in kits. Use manifests and SHA256 for external media restoration, no silent substitutes.

Missing ffmpeg/ffprobe: install, restart terminal and check PATH. Missing raw/public assets: restore exact manifest files and run prepare/validate. Missing browser: Remotion downloads Chrome on first use; network/proxy may block. Version warning: use standalone extracted folder, do not use parent project's node_modules. Font failure: restore local woff2 assets; do not silently accept fallback typography. Wrong partner duration: check source duration, trim and selected variant. Audio mismatch: preserve muted render + FFmpeg mux; never double audio. Check docs and logs; do not repeatedly render without a material reason.

## Technical capability migration
Read docs/CAPABILITY_MIGRATION.md for mandatory/optional/AI-specific/external account/included assets/untested compatibility separation. No skill or MCP installation required for existing renders or config-only personalization. Never copy parent proprietary skills/configuration. Browser long-path override is optional via REMOTION_BROWSER_EXECUTABLE, no machine path committed.
