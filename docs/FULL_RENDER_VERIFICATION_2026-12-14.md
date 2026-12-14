# Full render verification — kit 1.0.0

14 December 2026 (Asia/Jakarta). This addendum supersedes the earlier limitation that full-length rebuilds had not been run. Both production commands completed from a newly extracted released ZIP with a fresh npm installation. No source/config/media edits were made in the test kit. Approved outputs remain untouched; these new files are test rebuilds, not new publication approvals.

Archive SHA256: `a0fe326a58f760112a3a04192580c16c9fbac10f3b4c62fd4756a09e9354f685`.

Fresh extraction had no node_modules, work, or output. `npm ci --no-audit --no-fund`, `python tools/verify_manifest.py`, `npm run check`, and `npm run validate:partner -- roudhotul-aalamiin v2` all passed. 39 asset hashes passed. Node 24.15.0, npm 11.12.1, Python 3.12.10, FFmpeg/ffprobe 9.1 on Windows. Same-version installed Chrome Headless Shell reused through documented REMOTION_BROWSER_EXECUTABLE; this is a clean project/dependency installation, not a fresh operating system or browser installation. No project node_modules/work cache was copied.

Full commands, without --frames or preview scaling:

```text
npm run render:general
npm run render:partner -- roudhotul-aalamiin v2
```

Each command staged source assets, rebuilt native dialogue/SFX audio, rendered all video frames at 1080x1920 and muxed the final MP4. Commands ran sequentially with concurrency 4.

| Edition | Video frames | Container duration | End-to-end render time | Integrated loudness | True peak | Technical result |
|---|---:|---:|---:|---:|---:|---|
| general | 1583 | 52.767 s | 783.31 s | -16.08 LUFS | -1.50 dBTP | PASS |
| roudhotul-aalamiin | 1563 | 52.100 s | 720.00 s | -16.06 LUFS | -1.51 dBTP | PASS |

Both outputs passed: H.264, 1080x1920, 30/1 fps, yuv420p, limited range, expected decoded frame count, AAC 48kHz, full video/audio decode with no errors, and moov preceding mdat (faststart). Loudness check tolerance: -16 LUFS +/-0.5; true peak <=-1 dBTP. Measurements and exact output SHA256/size/stream details are in FULL_RENDER_VERIFICATION_2026-12-14.json. Seven timeline samples per edition were compared visually with approved lineage reference contact sheets; this is not an every-frame aesthetic review or human listening sign-off.

All 114 originally packaged files were compared byte-for-byte against the ZIP after rendering and remained unchanged. Approved general/Roudhotul MP4 SHA256 values before and after match. ZIP itself remains unchanged; tag kit-v1.0.0 and distributed kit are preserved. Logs and rebuilt MP4s are local under release/full-test-20261214; render outputs are inside its DAM_Haji_2027_Production/output subfolders and do not overwrite approved output/ files.

System hardware: AMD Ryzen 3 2200U with Radeon Vega Mobile Gfx, 4 logical processors, 11.0 GiB RAM. Timings describe this machine/session, not minimum hardware or a guaranteed performance benchmark.

Remaining limitations: no completed human listening review, all-frame creative QC, or new PIC transaction/logo/publication approval. Roudhotul V2 still intentionally preserves the supplied 8-second opening and missing final BSI sentence. Form source resolution and inherited framing/readability limitations remain. macOS/Linux, Node22 and other assistant sessions remain untested. No footage regeneration or creative redesign performed.
