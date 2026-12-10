#!/usr/bin/env python3
"""Package a checked Block build for the temporary digest-pinned static container.

Usage: python3 scripts/landing-bundle.py OUTPUT_DIRECTORY
Build with make build first. This writes a review candidate only; it never pushes.
"""
import hashlib
import json
import shutil
import subprocess
import sys
from pathlib import Path
root=Path(__file__).resolve().parent.parent
out=Path(sys.argv[1]).resolve()
if out.exists():
    raise SystemExit('The output directory already exists; choose a new candidate directory.')
public=root/'public'
if not (public/'index.html').is_file():
    raise SystemExit('Build the Block site with make check build first.')
# Include only files which Hugo wrote. Source, scripts and private data are absent.
shutil.copytree(root/'deploy/apps/website',out)
shutil.copytree(public,out/'site')
sha=lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
tracked=subprocess.check_output(['git','ls-files','-c','-o','--exclude-standard'],cwd=root,text=True).splitlines()
source={name:sha(root/name) for name in sorted(set(tracked)) if (root/name).is_file()}
files={str(p.relative_to(out)):sha(p) for p in sorted(out.rglob('*')) if p.is_file()}
manifest={
 'format':'backbar.block-landing-build/1',
 'source_repository':'https://github.com/backbar-dev/website',
 'source_base':subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip(),
 'source_status':'local uncommitted review candidate',
 'source_sha256':source,
 'hugo_version':(root/'.hugo-version').read_text().strip(),
 'font_source':'e5687fc00b7a02f9a2ec5df58725333ef58aed71',
 'icon_source':'09abc7fbfa048ebd0403dd6bd72ca98d06730b27',
 'runtime_image':'caddy:2.11.9-alpine@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0',
 'files_sha256':files,
}
(out/'BUILD.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(out)
