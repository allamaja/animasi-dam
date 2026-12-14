"""Verify distribution assets against the release SHA256 manifest."""
from pathlib import Path
import hashlib
import json
import sys
root = Path(__file__).resolve().parents[1]
manifest = json.loads((root/'ASSET_MANIFEST.json').read_text(encoding='utf-8'))
errors = []
for entry in manifest['assets']:
    p = root / entry['path']
    if not p.is_file() or p.stat().st_size != entry['bytes'] or hashlib.sha256(p.read_bytes()).hexdigest() != entry['sha256']:
        errors.append(entry['path'])
print('FAIL: ' + ', '.join(errors) if errors else f'PASS {len(manifest["assets"])} asset hashes')
sys.exit(bool(errors))
