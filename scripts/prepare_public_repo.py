#!/usr/bin/env python3
"""Export the public (rights-cleared) Boerenschroom repository.

The working tree holds the FULL archival gallery (55 photos, including
third-party photographs and art protected until 2049). That file must never
be pushed to a public repository. This script produces the clean public tree:

  download/boerenschroom-public/
  ├── index.html            ← clean single-file build (GitHub Pages entry)
  ├── src/js/gallery.js     ← REPLACED by the rights-cleared module
  │                           (filter_gallery.js output) — plain builds in
  │                           the public repo stay clean automatically
  └── everything else       ← docs, data, scripts, workflow, landing…

Excluded from the export on purpose:
  .git/            local history
  node_modules/    build deps
  build/           intermediate artifacts
  data/graft/      staging area for incoming scans — may hold material whose
                   rights are not cleared yet
  local/           any private scratch space

Usage:
  python3 scripts/prepare_public_repo.py [--out PATH] [--no-build]
"""
import argparse
import os
import pathlib
import shutil
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
EXCLUDE_DIRS = {".git", "node_modules", "build", "graft", "local", "__pycache__"}


def ignore_fn(directory, names):
    skip = []
    for n in names:
        if n in EXCLUDE_DIRS or n.endswith(".pyc"):
            skip.append(n)
    # the full archival gallery never leaves the working tree
    if pathlib.Path(directory).name == "js" and "gallery.js" in names:
        skip.append("gallery.js")
    return skip


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(ROOT.parent / "boerenschroom-public"))
    ap.add_argument("--no-build", action="store_true",
                    help="copy only; skip node filter and index.html build")
    args = ap.parse_args()
    out = pathlib.Path(args.out)
    if not out.is_absolute():
        out = ROOT.parent / out
    if out.resolve() == ROOT.resolve() or ROOT.resolve() in out.resolve().parents:
        raise SystemExit("--out must not be inside the working repo")

    print("public export →", out)
    if out.exists():
        shutil.rmtree(out)
    shutil.copytree(ROOT, out, ignore=ignore_fn)
    print("  tree copied (without .git, node_modules, build, data/graft, full gallery.js)")

    if args.no_build:
        print("done (--no-build: no gallery filter, no index.html)")
        return

    node = shutil.which("node")
    if not node:
        raise SystemExit("node not found — required to filter the gallery")
    gallery_out = out / "src" / "js" / "gallery.js"
    r = subprocess.run([node, str(ROOT / "scripts" / "filter_gallery.js"), str(gallery_out)],
                       check=True, capture_output=True, text=True)
    print("  src/js/gallery.js replaced:")
    for line in r.stdout.strip().splitlines():
        print("   ", line.strip())

    r2 = subprocess.run(
        [sys.executable, str(out / "scripts" / "build_singlefile.py"),
         "--clean", "--out", "index.html"],
        cwd=out, check=True, capture_output=True, text=True,
        env={**os.environ,
             "PATH": str(ROOT / "node_modules" / ".bin") + ":" + os.environ.get("PATH", "")})
    print("  index.html built from the public tree:")
    for line in r2.stdout.strip().splitlines():
        print("   ", line.strip())

    idx = out / "index.html"
    print("done. Deploy: push this folder as the repo root (README → Deploy).")
    print("grafter's reminder: the full archival gallery stays in", ROOT / "src" / "js" / "gallery.js")


if __name__ == "__main__":
    main()
