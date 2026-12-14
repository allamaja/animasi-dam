"""Clip inspection used to choose cut points.  python tools/analyze_clip.py <video> [contact_sheet.jpg]
Prints: stream info, silence intervals (-40 dB, >=0.12 s), integrated loudness / true peak; optionally writes a 1-fps contact sheet."""
import re, subprocess, sys
v = sys.argv[1]
def ff(*a): return subprocess.run(['ffmpeg', '-hide_banner', '-nostats', *a], capture_output=True, text=True).stderr
print(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,width,height,r_frame_rate,duration,sample_rate', '-of', 'compact', v], capture_output=True, text=True).stdout)
sil = ff('-i', v, '-vn', '-af', 'silencedetect=noise=-40dB:d=0.12', '-f', 'null', '-')
print('silence:', ' '.join(re.findall(r'silence_(?:start|end): [0-9.]+', sil)))
lou = ff('-i', v, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-')
print('loudness:', ' | '.join(re.findall(r'^\s+(I:.*LUFS|Peak:.*dBFS)', lou.split('Summary')[-1], re.M)))
if len(sys.argv) > 2: ff('-y', '-i', v, '-vf', 'fps=1,scale=240:-1,tile=8x3', '-frames:v', '1', sys.argv[2])
