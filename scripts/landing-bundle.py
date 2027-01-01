#!/usr/bin/env python3
"""Package a checked Block build for review. The server owns its configuration."""

import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys


def sha256(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def bundle(root, out):
    public = root / "public"
    if out.exists() or out.is_relative_to(public):
        raise SystemExit("Choose a new destination outside public/.")
    if not (public / "index.html").is_file():
        raise SystemExit("Build the Block site with make check build first.")
    if public.is_symlink() or any(p.is_symlink() for p in public.rglob("*")):
        raise SystemExit("Rebuild public/ without symbolic links.")

    def git(*args):
        return subprocess.check_output(["git", *args], cwd=root, text=True)

    # Record the inputs before creating any output, including local edits.
    base = git("rev-parse", "HEAD").strip()
    dirty = git("status", "--porcelain", "--untracked-files=all")
    names = git("ls-files", "-z", "--cached", "--others", "--exclude-standard")
    source = {}
    for name in sorted(set(names.split("\0"))):
        path = root / name
        if path.is_symlink():
            raise SystemExit(f"Cannot hash a linked source file: {name}")
        if path.is_file():
            source[name] = sha256(path)

    # The same server also serves South Bay and the Journal. Copying a
    # single-site Compose file or Caddyfile here would drop their routes.
    out.mkdir(parents=True)
    site = out / "site"
    shutil.copytree(public, site)
    manifest = {
        "format": "backbar.block-landing-build/1",
        "source_repository": "https://github.com/backbar-dev/website",
        "source_base": base,
        "source_status": "local changes" if dirty else "clean checkout",
        "source_sha256": source,
        "hugo_version": (root / ".hugo-version").read_text().strip(),
        "font_source": "e5687fc00b7a02f9a2ec5df58725333ef58aed71",
        "icon_source": "09abc7fbfa048ebd0403dd6bd72ca98d06730b27",
        "files_sha256": {
            str(path.relative_to(out)): sha256(path)
            for path in sorted(site.rglob("*")) if path.is_file()
        },
    }
    if not dirty:
        manifest["source_commit"] = base
    (out / "BUILD.json").write_text(json.dumps(manifest, indent=2) + "\n")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python3 scripts/landing-bundle.py OUTPUT_DIRECTORY")
    destination = Path(sys.argv[1]).resolve()
    bundle(Path(__file__).resolve().parent.parent, destination)
    print(destination)
