# Production report — DAM Haji 2027
Status: **complete render of all six supplied scenes + 3 s outro. Pending human (PIC) verification before publication.**

## Deliverables
- output/DAM_Haji_2027_MASTER_1080x1920.mp4 — 1080x1920, 30 fps, H.264 yuv420p, AAC 48 kHz, 61.0 s
- output/preview.mp4 (540x960), output/contact_sheet.jpg, output/dialogue_actual.srt, output/asr_transcript_raw.json, output/QC_REPORT.md
- Editable Remotion project: src/ (Root.tsx, data/timeline.ts, data/facts.ts, components/), public/ (staged raw copies, brand logos, Poppins fonts). raw/ untouched.

## Scene map (actual, from ffprobe; sources are 1080x1920 @24 fps, played at normal speed on a 30 fps timeline)
| Scene | File | Dur | Start frame | Frames |
|---|---|---|---|---|
| 01 | raw/scene01.mp4 | 10 s | 0 | 300 |
| 02 | raw/scene02.mp4 | 12 s | 300 | 360 |
| 03 | raw/scene03.mp4 | 12 s | 660 | 360 |
| 04 | raw/scene04.mp4 | 8 s | 1020 | 240 |
| 05 | raw/scene05.mp4 | 8 s | 1260 | 240 |
| 06 | raw/scene06.mp4 | 8 s | 1500 | 240 |
| Outro (Remotion) | — | 3 s | 1740 (12 f crossfade from 1728) | 90 |
Source SHA-256 prefixes: 11eb0b79bc64aa31,10fb94e95384554c,e791adb6d6cd1a40,19f9a2a0cb4012f2,bcddcf5a5763fb38,9f5601644886ab00. The package's preflight_manifest.json is stale (predates scenes 02–06; the raw/candidates folder is absent). All six final clips were used as supplied; no candidates.

## Design
Persistent supplied header (original header_compact.png, unmodified) on scenes 01–06, hidden on outro. Extruded teal titles beside the presenter/action, ivory cards for instructions, dark-teal plates for exact strings (amount, account, URLs, phone) held static: amount 5.7 s (sc.02), account 8.6 s (sc.03), confirmation URL 5.2 s (sc.04), proof URL 4.4 s (sc.05), contact 7+ s plus 3 s outro. Scene 03 has an illustrative "Keterangan transaksi: Nama Lengkap + Nomor Porsi" panel placed on the phone screen using keyframed screen bounds measured by eye from the footage (not automated tracking); the account/URL plates are separate screen-space layers. No fake bank/government UI, receipt or confirmation. All text from brief/payment_facts.json.

## Audio
Native clip audio only; no music, no SFX, no voice replacement. Per-scene gains (+0.5…+4.2 dB) to even loudness, cuts at clip boundaries with 5 ms fades, then loudnorm: **-15.9 LUFS integrated**. Audio built with ffmpeg (Remotion's audio preprocess failed on Windows temp-path), so the Remotion render is muted (--muted).

## Transcript method
No transcription tool was present; I pip-installed faster-whisper and downloaded the open "small" model (local, free) to time words. ASR misheard several terms ("Taylor BSI", "Lazenurul", "Adam"); the SRT uses the poster-consistent wording for those and phrase-level (not word-level) timings. **Nobody listened to the audio** — see QC report.

## Render commands
```
npm install
npx remotion render src/index.ts Master work/video_only.mp4 --muted --codec h264 --crf 18 --pixel-format yuv420p
# audio: per-scene gain, concat, loudnorm=I=-16:TP=-1.5, then mux (see QC_REPORT for ffmpeg flags)
```
Studio: `npm run studio`. Note: a parent folder (<parent-workspace>) has Remotion 4.0.548 in node_modules; harmless version-mismatch warning vs local 4.0.549.

## Deviations / limitations
- Output is a 1:1 pass-through of 1080x1920 sources; no upscaling.
- Scope line ("jamaah yang melaksanakan DAM di Indonesia dan memilih LAZ Nurul Hayat") shown in scene 01 only (~4 s), not carried into scene 02.
- Dimensional type is moderate extrusion (stacked offset layers), no tracked 3D planes or masks; scenes 04/05 use screen-space cards rather than screen replacement.
- Scene 01 presenter renders more photoreal than the stylized presenter in scenes 03/06 (source-clip difference, not corrected).
- Spoken "Rp3.500.000" etc. match poster per ASR; poster says "LAZNAS", audio/brief use "LAZ".
