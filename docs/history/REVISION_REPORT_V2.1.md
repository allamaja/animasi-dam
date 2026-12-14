# Revision report — V2.1
Deliverable: output/DAM_HAJI_2027_MASTER_V2.1.mp4 (1080x1920, 30 fps, H.264 yuv420p, AAC 48 kHz, **52.77 s**, was 61.0 s). Pending human PIC verification before publication.

## Scene durations / removed silence (from ffmpeg silencedetect on the raw clips)
| Scene | V1 | V2.1 | Change |
|---|---|---|---|
| 01 | 10.0 | 8.67 | start at src 0.85 s (removed ~0.85 s lead-in; speech begins ~0.2 s in); tail trimmed |
| 02 | 12.0 | 9.60 | ~2.4 s of dead tail removed (speech ends 9.21 s) |
| 03 | 12.0 | 9.00 | ~3 s dead tail removed (speech ends 8.74 s) |
| 04 | 8.0 | 8.00 | unchanged (speech fills it) |
| 05 | 8.0 | 7.67 | 0.35 s trimmed from the pause between "dicek" and "Satu hari"; tail tightened |
| 06 | 8.0 | 7.33 | start at src 0.45 s (removed ~0.45 s lead-in) |
| Outro | 3.0 | 2.5 | |
Gaps between narration segments are now 0.33–0.68 s (V1 had up to 3.4 s). Voice not sped up or altered; cuts sit in natural pauses with 12 ms fades.

## Major redesign decisions
- **Scene 03:** presenter + "Cara 2 / Transfer" + amount, then a teal slab wipe (shared motif with scene 04) into a purpose-built layout over a blurred, teal-tinted version of the same footage (hides the blank phone entirely). Account number 7399 103 813 is the focal point (146 px extruded), then LAZ Nurul Hayat, then "Keterangan transaksi: Nama Lengkap dan Nomor Porsi" revealed word-by-word with the speech. Account visible ≈5.6 s. No phone UI.
- **Scene 04:** authentic form (see below), headline "Jangan Lupa Konfirmasi!", message "Lengkapi data jamaah dan unggah bukti pembayaran.", chip "Berlaku untuk pembayaran melalui teller maupun transfer", URL nurulhayat.org/damnurulhayat at 52 px held ≈4 s.
- **Scene 05:** fully Remotion-built (no generated calendar/phone/document): vector calendar leaf flips H → H+1 on the "Satu hari" phrase, "Satu hari setelah pembayaran", then a URL plate with a generic document-search icon and dam.haji.go.id (84 px, ≈3.8 s). No official-looking UI, stamp, QR or receipt.
- **Scene 02/01/06:** footage kept; type resized/re-styled (gradient-face extrusion, amount set directly on the counter at 150 px instead of a card; scene 06 plate gets phone icon + "Layanan Nurul Hayat"; scope now reads "LAZNAS Nurul Hayat" per the poster).
- **Generated blank objects:** blank phone (03, 04) and blank calendar/phone/document (05) are no longer primary subjects: hidden behind blur+tint (03, 04) or replaced by Remotion graphics (05). Scene 04's man footage appears only for the first ~2 s, then as blurred backdrop.

## How the authentic confirmation form was used
assets/reference/confirmation_form.jpg (250x543 px) is placed unmodified (no redraw, no invented fields, no data) at 1.7x (425x923) in a rounded white frame with soft shadow and slight perspective; aspect ratio preserved. Gold focus rings highlight "Skema Pembayaran", "Nama Lengkap Jamaah", "Nomor Porsi" in sequence while "mengisi formulir konfirmasi" is spoken. The proof-upload requirement is conveyed by the form's own intro text (visible) and the large supporting line; no upload control is shown because none is visible in the screenshot. Because the source is only 250 px wide, small labels are soft at 1080 px — the URL and headline carry the message.

## Audio
Native Aoede Kustom narration only (src/clips untouched). High-pass 60 Hz and per-scene gain; no spectral repair, so any in-speech artefact would remain. Whisper ASR found no non-speech words and silencedetect found clean gaps, but **keyboard/typing artefacts were not confirmed or removed by ear** (nobody has listened). Sparse SFX synthesized with ffmpeg (tools/build_audio.py): 15 events (soft thuds on dimensional reveals, ticks on field highlights, swish on wipe, paper on calendar flip), 25–32 dB below full scale. No music. Mix -16.0 LUFS integrated, true peak ≈ -1.5 dBTP.

## Project changes
Timeline is data: src/data/timeline.json (in-points, frames, audio ranges, SFX). Scenes.tsx rewritten; Type.tsx gained gradient-face titles and Wipe; tools/build_audio.py builds audio. Render: `npx remotion render src/index.ts Master work/v21_video.mp4 --muted --codec h264 --crf 18 --pixel-format yuv420p` then `python tools/build_audio.py` and mux (ffmpeg -i video -i work/audio_v21.m4a -map 0:v -map 1:a -vf "scale=in_range=full:out_range=tv,format=yuv420p" -c:v libx264 -crf 17 -c:a copy -movflags +faststart).

## Remaining limitations
- No listening review; voice-continuity, keyboard artefacts and cut clicks unverified by ear.
- Scene 01 presenter looks more photoreal than scenes 03/06 (source clips).
- Form screenshot is low resolution; scene 02 amount hold is ≈3.1 s (it recurs in scene 03's intro chip); scene 05 URL ≈3.8 s.
- No dedicated 360x640 review; important text kept above y≈1600 and inside x 72–1000.
- Payment details, contact channel and logo use need PIC approval.
