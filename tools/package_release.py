"""Build allowlisted source + original-media kit; never include caches or outputs."""
from pathlib import Path
import hashlib
import json
import zipfile

ROOT = Path(__file__).resolve().parents[1]
def files():
    roots = ['src','tools','brief','handover','docs','partners','raw','assets','public/brand','public/fonts']
    result = []
    for directory in roots:
        for p in (ROOT/directory).rglob('*'):
            if p.is_file() and '__pycache__' not in p.parts and p.suffix in {'.py','.tsx','.ts','.md','.json','.srt','.mp4','.png','.jpg','.jpeg','.webp','.woff2','.txt'}:
                result.append(p)
    result += [ROOT/name for name in ['package.json','package-lock.json','remotion.config.ts','tsconfig.json','requirements.txt','.gitignore','.gitattributes','VERSION','README.md','QUICK_START.md','AGENTS.md','CLAUDE.md','CLAUDE_EXECUTION_PROMPT.md','START_HERE.md','COLLABORATION.md','CHANGELOG.md']]
    return sorted(set(result))

def main():
    candidates = files()
    assets = []
    for p in candidates:
        rel = p.relative_to(ROOT).as_posix()
        if rel.startswith(('raw/','assets/','public/','partners/')) and p.suffix not in ('.json','.md'):
            assets.append({'path':rel,'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'role':'original footage' if p.suffix=='.mp4' and not rel.startswith('assets/') else 'reference' if rel.startswith('assets/') else 'branding/font/partner asset','git':'external media in same-version kit' if p.suffix=='.mp4' else 'tracked'})
    manifest = ROOT/'ASSET_MANIFEST.json'
    manifest.write_text(json.dumps({'kitVersion':(ROOT/'VERSION').read_text().strip(),'note':'public/raw and public/partners are generated staging; not shipped. No approved output files duplicated in kit. All required original clips included.','assets':assets},indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
    candidates.append(manifest)
    target = ROOT/'release/DAM_Haji_2027_Production_Kit_V1.0.zip'
    target.parent.mkdir(exist_ok=True)
    with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED) as z:
        for p in candidates: z.write(p,Path('DAM_Haji_2027_Production')/p.relative_to(ROOT))
    digest = hashlib.sha256(target.read_bytes()).hexdigest()
    target.with_suffix('.zip.sha256').write_text(f'{digest}  {target.name}\n',encoding='utf-8')
    print(f'{target.name}: {target.stat().st_size} bytes, {len(candidates)} files; SHA256 {digest}')

if __name__ == '__main__': main()
