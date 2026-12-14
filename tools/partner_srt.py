"""python tools/partner_srt.py <slug> — SRT = partner opening cues (partner.json 'srt') + general scenes 02–06 cues shifted to the partner timeline."""
import json, re, sys
from pathlib import Path
slug = sys.argv[1]; var = sys.argv[2] if len(sys.argv) > 2 else ''
P = json.load(open(f'partners/{slug}/partner{"."+var if var else ""}.json', encoding='utf8'))
shift = round((P['scene01']['outSec'] - P['scene01']['inSec']) * 30) / 30 - 260 / 30   # general scene 01 = 260 frames
def sec(t): h, m, r = t.split(':'); return int(h) * 3600 + int(m) * 60 + float(r.replace(',', '.'))
def ts(x): return f"{int(x//3600):02}:{int(x%3600//60):02}:{x%60:06.3f}".replace('.', ',')
blocks = [b for b in open('brief/general_actual.srt', encoding='utf8').read().strip().split('\n\n')]
out = [(a, b, t) for a, b, t in P['srt']]
for b in blocks:
    _, tm, *txt = b.split('\n'); a, e = [sec(x.strip()) for x in tm.split('-->')]
    if a >= 260 / 30: out.append((a + shift, e + shift, ' '.join(txt)))
Path(f'output/{slug}').mkdir(parents=True, exist_ok=True)
open(f'output/{slug}/DAM_HAJI_2027_{slug.upper().replace("-", "_")}{"_"+var.upper() if var else ""}.srt', 'w', encoding='utf8').write('\n'.join(f"{i+1}\n{ts(a)} --> {ts(e)}\n{t}\n" for i, (a, e, t) in enumerate(out)))
print(len(out), 'cues')
