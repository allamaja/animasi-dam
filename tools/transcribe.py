"""Word-timed ASR of a clip with faster-whisper (local, free).  python tools/transcribe.py <video> [out.json]
Audio is decoded by ffmpeg (faster-whisper's own decoder failed with av 19.1.0 on the original machine: 'metadata_errors').
ASR text is only a timing aid: it misheard 'teller', 'LAZ', 'DAM' etc. Never publish it without a human check."""
import json, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
src = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else None
audio = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vn', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, dtype=np.float32)
model = WhisperModel('small', device='cpu', compute_type='int8')   # downloads ~460 MB model to the HF cache on first run
segs, _ = model.transcribe(audio, language='id', word_timestamps=True)
res = [{'text': s.text.strip(), 'words': [[round(w.start, 2), round(w.end, 2), w.word.strip()] for w in s.words]} for s in segs]
for s in res: print(s['text']); print(' '.join(f'{w[2]}@{w[0]}' for w in s['words']))
if out: json.dump(res, open(out, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
