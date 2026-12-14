"""Compatibility entry point; uses portable production workflow."""
import subprocess,sys
from pathlib import Path
subprocess.run([sys.executable,str(Path(__file__).with_name("production.py")),"render",*sys.argv[1:]],check=True)
