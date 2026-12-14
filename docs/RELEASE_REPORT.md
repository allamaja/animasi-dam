# Release and verification — kit 1.0.0

## Current full-render status — 14 December 2026

Both full-length 1080x1920 production rebuilds now PASS from a new extraction of the exact released kit with fresh npm ci. See [full-render report](FULL_RENDER_VERIFICATION_2026-12-14.md) and its JSON evidence for commands, timings, codecs, decoded frames, loudness and hashes. Approved files and all originally packaged source files were verified unchanged. Earlier statements below about untested full rebuilds describe the original freeze and are superseded by this addendum. Human listening/PIC approval remain outstanding.

Date: 14 December 2026, Asia/Jakarta. Internal production kit; publication sign-off is separate. Baseline preserved: general V2.2 and Roudhotul V2. Backup created before edits. No raw clip, approved final MP4, payment-facts JSON, general scene design, shared narration or approved default coordinates changed. Package versions exactly match original lockfile; only root engine metadata added. Source/assets/media sizes were classified before Git staging; largest tracked original partner logo about5MB, video clips deliberately external to ordinary Git history.

## Independently verified

- Read all eight technical handover files; compared actual source imports, installed versions, lock, Python imports, runtime/media and scripts. See CAPABILITY_MIGRATION.md. No AI skill/MCP required by render or routine JSON personalization; no proprietary skills/private configuration copied.
- Latest lineage identified from code and revision/QC reports, not initial brief. Actual six raw files present. Poster and blank authentic form visually inspected; payment facts preserved and release lock validated. Raw/public duplicate footage omitted from ZIP staging; original footage retained once.
- Clean extracted kit installed with `npm ci --no-audit --no-fund`:247 packages installed. Node24.15.0, npm11.12.1, Python3.12.10, FFmpeg/ffprobe9.1. No Python pip dependencies installed for render.
- `python tools/verify_manifest.py`:39 asset hashes passed in clean extraction. Full dependency package-version map matched pre-edit checkpoint.
- `npm run check`:asset/media/payment checks + TypeScript passed. `npm run validate:partner -- roudhotul-aalamiin v2` passed; V1 assets/trim also validated separately.
- `npm run preview:partner -- roudhotul-aalamiin v2 --frames 195-224`:Partner composition loaded and30 frames encoded at540x960/30fps/H264 (one second). Native media decoded and logos/fonts loaded.
- `npm run preview:partner -- --frames 0-29`:Master composition loaded and30 frames encoded at540x960 (one second).
- `npm run render:general -- --frames 960-962`:three-frame technical sample of authentic form scene passed. The --frames flag explicitly selects silent preview mode; it is NOT a full render.
- Reusable template copied into isolated `template-smoke`, real supplied logo/8-second footage added, trims adjusted. Validation and three-frame render at195–197 passed using template positions/output fields. Fixture not included in release. Negative checks rejected payment override, oversized trim and path traversal.
- `python tools/build_audio.py` and `python tools/build_audio.py roudhotul-aalamiin v2`:both succeeded again after relative concat-path fix, using original native dialogue/SFX/mastering. Logical durations52.7667/52.1s; AAC general container rounds to52.8s, partner52.1s. Both48kHz.
- `python tools/partner_srt.py roudhotul-aalamiin v2`:20 cues generated using shipped brief/general_actual.srt, without excluded historical output folder dependency.
- Independent one-second mux of rendered video and rebuilt AAC passed with H264/yuv420p/AAC48kHz, limited-range conversion and faststart. Metadata in VERIFICATION_METADATA.json; local test paths there are redacted before packaging.
- Original latest final MP4 MD5 values:general6023e2c1db0bf267256fcb8833abbd91;partnerc2bfdadc8d9fe37bff68519f5f8453c2. No overwrite. Representative visual frames inspected; no new full playback/listening performed.

## Problems found and resolved

Fresh download of Chrome succeeded but executable path was262 characters and Windows spawn failed ENOENT. Shorter path launched; final independent clean-checkout renders used optional REMOTION_BROWSER_EXECUTABLE pointing to same-version Headless Shell in a short path. No browser binary or machine path ships in ZIP. Extract to short local folder. Preview scale0.333333 caused fractional dimensions; replaced by exact0.5, renders passed. CLI runs local node entry directly instead of shell-dependent npx. Child Python uses sys.executable. FFmpeg concat uses relative basenames. Current docs supersede historical handover/setup statuses.

Drive incident:initial owner-only readback later showed inherited anyone:writer. Public-link removal could not modify inherited folder permission. Automatic approval rejected permanent deletion; safer Trash operation succeeded for both new upload copies. User confirmed setting Restricted; fresh readbacks of root/master/both target version folders showed shared=false, owner only. Old upload copies remain recoverable in Trash and are not release outputs. Re-upload/kit statuses and verified links are recorded separately in release/DISTRIBUTION_RECEIPT.json; only actual completed uploads count. No public permission added by this workflow.

## Not tested / remaining decisions

Both full-length 1080x1920 production rebuilds were subsequently completed from the released kit and passed the technical checks in FULL_RENDER_VERIFICATION_2026-12-14.md. Existing approved lineage videos were retained unchanged. Default eight-second preview range was not run in full; representative --frames ranges were. No new Studio session, no clean ASR pip installation/model inference, no new Flow generation or preset migration. macOS/Linux, Node22, Antigravity/Cursor sessions and assistant auto-discovery remain untested. No human listening QA, all-frame QC, PIC transaction/logo approval or organization Remotion entitlement newly established. Roudhotul V2 still lacks final BSI sentence and has low header clearance; form source remains low resolution. Do not claim publication ready.

Historical GitHub status at ZIP freeze:local repository prepared, organization-owned private remote blocked by invalid gh token and no available authorized organization/repository. No personal-company repository guessed, no public repo, no history discarded. Tag kit-v1.0.0 corresponds to source package version; Git remote link unavailable. Source checkpoint details in local release receipt.

## Post-freeze GitHub authorization
After the ZIP was frozen/uploaded, the user explicitly selected https://github.com/allamaja/animasi-dam. gh authentication then checked valid. Repository initial visibility PUBLIC was changed to PRIVATE and verified before pushing company source. Original initial commit is preserved in merge ancestry. The kit-v1.0.0 tag stays on the exact original source freeze; later commits contain repository integration/documentation only. The earlier GitHub blocker above is historical release-time status. Actual push/remote verification is recorded in the distribution receipt.
