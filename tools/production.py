"""Portable production entry point. Python stdlib only; run via npm scripts."""
import argparse
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
from datetime import datetime

ROOT = Path(__file__).resolve().parents[1]
os.chdir(ROOT)

def run(*args):
    subprocess.run([str(x) for x in args], check=True)

def remotion(*args):
    browser = os.environ.get('REMOTION_BROWSER_EXECUTABLE')
    run('node', 'node_modules/@remotion/cli/remotion-cli.js', *args, *(['--browser-executable', browser] if browser else []))

def local(base, value):
    if Path(value).is_absolute():
        raise ValueError('Use relative asset/output paths')
    p = (base / value).resolve()
    if not p.is_relative_to(base.resolve()):
        raise ValueError(f'Path must stay inside {base}: {value}')
    return p

def probe(path):
    return json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(path)]))

def config(slug, variant):
    if not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', slug):
        raise ValueError('Partner ID: lowercase letters, digits and hyphens only')
    if variant and not re.fullmatch(r'[a-z0-9-]+', variant):
        raise ValueError('Invalid variant')
    base = ROOT / 'partners' / slug
    p = json.loads((base / f'partner{"." + variant if variant else ""}.json').read_text(encoding='utf-8'))
    allowed = {'slug','name','logo','variant','scene01','opening','colors','headerSizes','outroSizes','srt','output','brandingHierarchy'}
    if set(p) - allowed:
        raise ValueError(f'Unknown fields / payment overrides forbidden: {set(p) - allowed}')
    if p['slug'] != slug or not p['name'].strip():
        raise ValueError('Partner slug/name mismatch')
    for name in [p['logo'], p['scene01']['file']]:
        if not local(base, name).is_file():
            raise ValueError(f'Missing partner asset: {name}')
    s = p['scene01']; duration = s['outSec'] - s['inSec']
    if not (0 <= s['inSec'] < s['outSec']):
        raise ValueError('Invalid opening trim')
    media = probe(local(base, s['file']))
    if s['outSec'] > float(media['format']['duration']) + 0.04:
        raise ValueError('Trim exceeds source duration')
    if not any(x['codec_type'] == 'audio' for x in media['streams']):
        raise ValueError('Opening has no native dialogue track')
    if p['opening'].get('layout', 'column') not in ('band','column'):
        raise ValueError('Opening layout must be band or column')
    for k, v in p['opening']['cues'].items():
        if not isinstance(v, (float,int)) or not 0 <= v < duration:
            raise ValueError(f'Cue {k} must be relative to trimmed opening ({duration}s)')
    if p['opening']['cues']['logoOut'] <= p['opening']['cues']['logoIn']:
        raise ValueError('logoOut must follow logoIn')
    for name, values in p['opening'].get('positions', {}).items():
        if name not in ('logo','title','year','partner','bank') or set(values) - {'x','y','width'}:
            raise ValueError('Unknown opening position field')
        if not all(isinstance(v,(int,float)) and -1920 <= v <= 3840 for v in values.values()):
            raise ValueError('Opening positions must be finite pixel coordinates')
        if 'width' in values and values['width'] <= 0:
            raise ValueError('Opening card width must be positive')
    for e in p['opening']['sfx']:
        if e['type'] not in ('thud','tick','swish','paper') or not 0 <= e['t'] < duration:
            raise ValueError('Invalid opening SFX')
    for a,b,text in p.get('srt', []):
        if not 0 <= a < b <= duration or not text.strip():
            raise ValueError('Invalid subtitle cue')
    for group in ('headerSizes','outroSizes'):
        if not all(isinstance(v,(int,float)) and 0 < v <= 1080 for v in p[group].values()):
            raise ValueError(f'Invalid {group}')
    for v in p['colors'].values():
        if not re.fullmatch(r'#[0-9A-Fa-f]{6}',v):
            raise ValueError('Colors must be hex #RRGGBB')
    if p.get('brandingHierarchy', ['KBIH','Kemenhaj','BSI','LAZ Nurul Hayat']) != ['KBIH','Kemenhaj','BSI','LAZ Nurul Hayat']:
        raise ValueError('Preserve partner branding hierarchy')
    return p

def validate(slug=None, variant=''):
    for tool in ('node','ffmpeg','ffprobe'):
        if not shutil.which(tool):
            raise ValueError(f'{tool} missing from PATH; install and restart terminal')
    facts = json.loads((ROOT/'brief/payment_facts.json').read_text(encoding='utf-8'))
    expected = {'bank':'Bank Syariah Indonesia (BSI)','amount_idr':3500000,'account_number_digits':'7399103813','contact_digits':'082297559755','confirmation_applies_to_both_methods':True,'amount_display':'Rp3.500.000','account_number_display':'7399 103 813','recipient_label':'LAZ Nurul Hayat','transaction_note':'Nama Lengkap dan Nomor Porsi','confirmation_url':'nurulhayat.org/damnurulhayat','proof_check_when':'H+1','proof_check_url':'dam.haji.go.id','contact_display':'0822 9755 9755'}
    for k,v in expected.items():
        if facts[k] != v:
            raise ValueError(f'Payment fact differs from release lock: {k}; requires verified PIC authorization')
    tl = json.loads((ROOT/'src/data/timeline.json').read_text())
    for s in tl['scenes']:
        path = ROOT/'raw'/f'scene{s["id"]}.mp4'
        m = probe(path)
        if max(b for a,b in s['audio']) > float(m['format']['duration']) + .04:
            raise ValueError(f'Audio trim exceeds source: {path.name}')
    for name in ['brand/logo_bsi.png','brand/logo_kemenhaj.png','brand/logo_nurul_hayat.png','brand/confirmation_form.jpg'] + [f'fonts/poppins-latin-{w}-normal.woff2' for w in (500,600,700,800)]:
        if not (ROOT/'public'/name).is_file():
            raise ValueError(f'Missing public asset: {name}')
    p = config(slug,variant) if slug else None
    print('PASS assets, trims and payment lock', slug or 'general', variant, flush=True)
    return p

def stage(p):
    (ROOT/'work').mkdir(exist_ok=True)
    (ROOT/'public/raw').mkdir(parents=True,exist_ok=True)
    for f in (ROOT/'raw').glob('scene0?.mp4'):
        target = ROOT/'public/raw'/f.name
        shutil.copy2(f,target)
    if p:
        base = ROOT/'partners'/p['slug']; target = ROOT/'public/partners'/p['slug']
        target.mkdir(parents=True,exist_ok=True)
        dest = local(target,p['scene01']['file']); dest.parent.mkdir(parents=True,exist_ok=True)
        shutil.copy2(local(base,p['scene01']['file']),dest)
        run('ffmpeg','-v','error','-y','-i',local(base,p['logo']),'-vf','scale=1100:-1:flags=lanczos',target/'logo_render.png')

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('action',choices=['validate','check','render','preview','prepare'])
    ap.add_argument('slug',nargs='?')
    ap.add_argument('variant',nargs='?',default='')
    ap.add_argument('--frames',help='Technical representative render only, e.g. 0-29')
    a = ap.parse_args()
    p = validate(a.slug,a.variant)
    if a.action == 'check':
        run('node','node_modules/typescript/bin/tsc','--noEmit')
    if a.action in ('validate','check'): return
    stage(p)
    tag = f'{a.slug}{"_"+a.variant if a.variant else ""}' if p else 'general'
    props = ROOT/'work'/f'props_{tag}.json'
    props.write_text(json.dumps({'partner':p},ensure_ascii=False),encoding='utf-8')
    if a.action == 'prepare': return
    composition = 'Partner' if p else 'Master'
    stamp = datetime.now().strftime('%Y%m%d_%H%M%S_%f')
    preview = a.action == 'preview' or bool(a.frames)
    outcfg = p.get('output',{}) if p else {}
    directory = local(ROOT/'output',outcfg.get('directory',a.slug or 'general'))
    directory.mkdir(parents=True,exist_ok=True)
    filename = outcfg.get('filename',f'DAM_HAJI_2027_{tag.upper().replace("-","_")}.mp4')
    if Path(filename).name != filename or not filename.lower().endswith('.mp4'):
        raise ValueError('output.filename must be an MP4 basename')
    output = directory/f'{Path(filename).stem}_{"PREVIEW_" if preview else ""}{stamp}.mp4'
    args = ['render','src/index.ts',composition,'--props',str(props),'--muted','--codec','h264','--crf','18','--pixel-format','yuv420p','--concurrency','4']
    if preview:
        remotion(*args,str(output),'--scale','0.5', '--frames',a.frames or '0-239')
        print('Silent technical preview only:', output); return
    run(sys.executable,'-I','tools/build_audio.py',*([a.slug,a.variant] if p else []))
    video = ROOT/'work'/f'{tag}_video.mp4'
    remotion(*args,str(video))
    audio = ROOT/'work'/f'audio_v21{"_"+tag if p else ""}.m4a'
    run('ffmpeg','-v','error','-n','-i',video,'-i',audio,'-map','0:v','-map','1:a','-vf','scale=in_range=full:out_range=tv,format=yuv420p','-color_range','tv','-c:v','libx264','-crf','17','-preset','medium','-r','30','-c:a','copy','-movflags','+faststart','-shortest',output)
    print('Rendered:',output)

if __name__ == '__main__':
    try: main()
    except (ValueError,KeyError,FileNotFoundError,subprocess.CalledProcessError) as e:
        print(f'ERROR: {e}',file=sys.stderr); sys.exit(1)
