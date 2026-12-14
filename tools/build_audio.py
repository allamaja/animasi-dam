"""Build V2.1 audio: per-scene dialogue edits from raw clips (native Aoede Kustom voice) + sparse synthesized SFX, then loudnorm.
Reads src/data/timeline.json. Run from project root: python tools/build_audio.py"""
import json, subprocess, os, sys
tl = json.load(open('src/data/timeline.json'))
# Optional partner edition: python tools/build_audio.py <slug>  (scene 01 + its SFX replaced from partners/<slug>/partner.json)
SLUG = sys.argv[1] if len(sys.argv) > 1 else None
VAR = sys.argv[2] if len(sys.argv) > 2 else ''   # optional variant, e.g. 'v2' -> partners/<slug>/partner.v2.json
TAG = f'_{SLUG}{"_"+VAR if VAR else ""}' if SLUG else ''
SRC0 = None
if SLUG:
    P = json.load(open(f'partners/{SLUG}/partner{"."+VAR if VAR else ""}.json', encoding='utf8'))
    a, b = P['scene01']['inSec'], P['scene01']['outSec']
    tl['scenes'][0].update({'frames': round((b - a) * 30), 'gainDb': P['scene01']['gainDb'], 'audio': [[a, b]]})
    SRC0 = f"partners/{SLUG}/{P['scene01']['file']}"
    tl['sfx'] = [e for e in tl['sfx'] if e['scene'] != 0] + [{'scene': 0, **e} for e in P['opening']['sfx']]
FPS = tl['fps']; os.makedirs('work/sfx', exist_ok=True)
def ff(*a): subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)
# --- SFX (self-generated with ffmpeg; no third-party assets) ---
ff('-f','lavfi','-i','aevalsrc=0.9*sin(2*PI*(70+90*exp(-t*30))*t)*exp(-t*14):d=0.35:s=48000','-af','volume=-25dB','work/sfx/thud.wav')
ff('-f','lavfi','-i','aevalsrc=0.8*sin(2*PI*2400*t)*exp(-t*90):d=0.08:s=48000','-af','volume=-28dB','work/sfx/tick.wav')
ff('-f','lavfi','-i','anoisesrc=d=0.45:c=pink:r=48000','-af','highpass=f=800,lowpass=f=6000,afade=t=in:d=0.2,afade=t=out:st=0.2:d=0.25,volume=-30dB','work/sfx/swish.wav')
ff('-f','lavfi','-i','anoisesrc=d=0.4:c=white:r=48000','-af','highpass=f=2500,lowpass=f=7000,afade=t=in:d=0.04,afade=t=out:st=0.08:d=0.3,volume=-32dB','work/sfx/paper.wav')
# --- dialogue ---
starts=[]; acc=0.0; inputs=[]; fc=[]; labels=[]
for i, s in enumerate(tl['scenes']):
    dur = s['frames']/FPS; starts.append(acc); acc += dur
    parts=[]
    for j,(a,b) in enumerate(s['audio']):
        ff_in = SRC0 if (SLUG and i == 0) else f"raw/scene{s['id']}.mp4"
        out=f"work/seg{TAG}_{s['id']}_{j}.wav"
        ff('-i',ff_in,'-vn','-ac','2','-ar','48000','-af',f"atrim={a}:{b},asetpts=PTS-STARTPTS,highpass=f=60,volume={s['gainDb']}dB,afade=t=in:d=0.012,afade=t=out:st={b-a-0.012}:d=0.012",out)
        parts.append(out)
    # concat parts (scene 05 pause trim) then pad/trim to exact scene duration
    lst=f"work/list{TAG}_{s['id']}.txt"; open(lst,'w').write(''.join(f"file '{os.path.basename(p)}'\n" for p in parts))
    ff('-f','concat','-safe','0','-i',lst,'-af',f"apad=whole_dur={dur},atrim=0:{dur}",f"work/scene{TAG}_{s['id']}.wav")
lst=f'work/list_all{TAG}.txt'; open(lst,'w').write(''.join(f"file '{f'scene{TAG}_'+s['id']+'.wav'}'\n" for s in tl['scenes']))
total = acc + tl['outroSec']
ff('-f','concat','-safe','0','-i',lst,'-af',f"apad=whole_dur={total}",f'work/dialogue{TAG}.wav')
# --- SFX mix ---
args=['-i',f'work/dialogue{TAG}.wav']; fcx=['[0:a]anull[d]']; mix=['[d]']
for k,e in enumerate(tl['sfx']):
    args += ['-i', f"work/sfx/{e['type']}.wav"]
    ms=int((starts[e['scene']]+e['t'])*1000)
    fcx.append(f"[{k+1}:a]adelay={ms}|{ms}[s{k}]"); mix.append(f"[s{k}]")
fcx.append(''.join(mix)+f"amix=inputs={len(mix)}:normalize=0:duration=first[m]")
ff(*args,'-filter_complex',';'.join(fcx),'-map','[m]',f'work/mix{TAG}.wav')
ff('-i',f'work/mix{TAG}.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000','-c:a','aac','-b:a','192k','-ar','48000',f'work/audio_v21{TAG}.m4a')
print('total audio sec', total)
