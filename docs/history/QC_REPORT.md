# QC report
PASS / FAIL / NOT CHECKED. Final publication requires human verification.

## A. Source
- PASS six clips mapped by content (scene IDs match content: opening, teller, transfer, phone confirmation, calendar/phone, closing). Candidates unused.
- PASS no letterbox/baked bars seen in per-second contact sheets of all six clips (not every frame inspected).
- PASS Scene 02: BSI-only signage, no NH in the bank. Scene 06 NH sign is in NH lobby (allowed).
- PASS ASR transcript of all clips agrees with the poster/brief script (after correcting obvious mishearings). No contradiction found.
- **NOT CHECKED (human listen required):** voice timbre/accent consistency across clips, stray keyboard/typing sounds in scene 02, clipped syllables at cuts. I could not listen; ASR found no extra words.
- NOT CHECKED: full per-frame inspection of every clip for hand distortion or identity drift. Visible difference: scene 01 presenter is more photoreal than scenes 03/06 (style mismatch, FLAG).

## B. Financial accuracy (rendered frames inspected)
- PASS Rp3.500.000 (sc.02, sc.03); 7399 103 813 + "Rekening BSI · LAZ Nurul Hayat" (sc.03); transaction note "Nama Lengkap + Nomor Porsi" (sc.03); nurulhayat.org/damnurulhayat (sc.04); H+1 / "Satu hari setelah pembayaran" / dam.haji.go.id (sc.05); 0822 9755 9755 "Info & Konfirmasi" (sc.06, outro). Strings come from payment_facts.json; compared to poster visually.
- PASS no count-up or morphing digits; no fake receipts/UI; phone panel is illustrative.
- PASS contact shown as generic number, no WhatsApp claim.
- PARTIAL: confirmation required for both routes is conveyed by the "Teller & Transfer" chip and narration only; scope qualifier shown once (sc.01, ~4 s).
- PENDING HUMAN: PIC approval of payment details, contact channel and logo permission.

## C. Visual
- PASS 1080x1920 full-bleed, no stretching. Header original asset, same position all scenes.
- PASS key strings legible in the 9-frame contact sheet and spot stills; faces/hands not covered in checked frames.
- NOT CHECKED: dedicated 360x640 test and social-UI safe-zone overlay (plates sit at y 1330–1640, inside the 300 px-bottom margin guidance only partly: bottom of plates ends ≈1640 of 1920).
- Minor: extruded titles are moderately soft against busy backgrounds; scene 03 amount chip briefly overlaps top of phone.

## D. Audio
- PASS measured -15.9 LUFS integrated; peak limited to -1.5 dBTP by loudnorm (ffmpeg). No music/SFX. No double audio (Remotion render muted, audio muxed separately).
- NOT CHECKED: by-ear listening.

## E. Render
- PASS ffprobe: 1080x1920, 30 fps, yuv420p (tv range), AAC 48 kHz, 61.0 s; faststart. tsc --noEmit clean.
- SRT: phrase-level timings from ASR with manual wording normalisation; mark **draft until a human checks it**.
