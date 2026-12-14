#!/usr/bin/env python3
"""Read-only media inventory; writes output/preflight_manifest.json. Requires ffprobe on PATH."""
import json, shutil, subprocess
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / 'raw'
OUT = ROOT / 'output'
OUT.mkdir(exist_ok=True)
ffprobe = shutil.which('ffprobe')

def probe(path):
    rec = {'path':path.relative_to(ROOT).as_posix(),'bytes':path.stat().st_size}
    if not ffprobe:
        rec['probe_error'] = 'ffprobe not found on PATH'
        return rec
    try:
        proc = subprocess.run([ffprobe,'-v','error','-show_streams','-show_format','-of','json',str(path)],capture_output=True,text=True,check=True,timeout=30)
        meta = json.loads(proc.stdout)
        rec['duration_sec'] = meta.get('format',{}).get('duration')
        rec['streams'] = [{k:s[k] for k in ('codec_type','codec_name','width','height','r_frame_rate','avg_frame_rate','sample_rate','channels','duration','side_data_list') if k in s} for s in meta.get('streams',[])]
    except (subprocess.SubprocessError,ValueError,OSError) as exc:
        rec['probe_error'] = str(exc)
    return rec

scenes=[]
for n in range(1,7):
    path=RAW/f'scene{n:02}.mp4'
    scenes.append({'scene':f'{n:02}','expected':path.relative_to(ROOT).as_posix(),'status':'present_unreviewed' if path.is_file() else 'missing',**(probe(path) if path.is_file() else {})})
extras = [probe(p) for p in sorted(RAW.rglob('*')) if p.is_file() and p.suffix.lower() in {'.mp4','.mov','.webm','.mkv'} and p not in [RAW/f'scene{n:02}.mp4' for n in range(1,7)]]
required=['assets/reference/source_poster.webp','assets/branding/logo_nurul_hayat.png','assets/branding/logo_kemenhaj.png','assets/branding/logo_bsi.png','brief/payment_facts.json']
manifest={'note':'Metadata only. Presence is NOT QC approval; map extras manually; candidates not selected automatically. Audio, bars, branding and content must be visually and audibly inspected.','ffprobe_available':bool(ffprobe),'scenes':scenes,'other_media':extras,'required_assets':[{'path':p,'exists':(ROOT/p).is_file()} for p in required]}
(OUT/'preflight_manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
for scene in scenes: print(f"Scene {scene['scene']}: {scene['status']} {scene.get('duration_sec','')} ")
print(f'Other media/candidates: {len(extras)}. Manifest: output/preflight_manifest.json')
if not ffprobe: print('WARNING: Install ffprobe for media metadata; do not claim inspection complete.')
