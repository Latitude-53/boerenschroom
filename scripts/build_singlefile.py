#!/usr/bin/env python3
"""Build the self-contained single-file Boerenschroom (repo-relative paths).

Reads src/index.html + src/css/style.css + src/js/*.js and writes index.html
at the repo root — the GitHub Pages entry point.

Deps (optional but recommended): pip install rjsmin rcssmin
If terser is available (npm i terser), it is used for deeper JS minification.
Images are NEVER recompressed — only code/CSS are minified.

    python3 scripts/build_singlefile.py            # full archival build
    python3 scripts/build_singlefile.py --clean    # rights-cleared build:
                                                   # gallery filtered per
                                                   # data/graft-queue.json
    python3 scripts/build_singlefile.py --readable # debug build
    python3 scripts/build_singlefile.py --out P    # custom output path
                                                   # (absolute or repo-relative)

--clean swaps src/js/gallery.js for the filtered module produced by
scripts/filter_gallery.js (node required): groups with third-party or
still-protected material become UI placeholders until they are grafted
back per docs/graft-registry.md.
"""
import datetime
import pathlib
import re
import shutil
import subprocess
import sys

try:
    import rjsmin
    import rcssmin
    HAVE_MIN = True
except ImportError:
    HAVE_MIN = False

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
OUT = ROOT / "index.html"


def guard_js(js: str) -> str:
    """Make JS safe for inline <script> embedding."""
    js = js.replace("</script", "<\\/script")
    js = js.replace("<!--", "<\\!--")
    return js


def minify_js(js: str, name: str) -> str:
    """terser (compress+mangle locals) if available, else rjsmin fallback."""
    terser = shutil.which("terser")
    local = ROOT / "node_modules" / ".bin" / "terser"
    if local.exists():
        terser = str(local)
    if terser:
        try:
            p = subprocess.run(
                [terser, "-c", "-m", "--format", "comments=false"],
                input=js.encode("utf-8"), capture_output=True, check=True,
            )
            out = p.stdout.decode("utf-8")
            if out.strip():
                return out
        except Exception as e:
            print(f"  terser failed on {name}: {str(e)[:160]} — rjsmin fallback")
    if HAVE_MIN:
        return rjsmin.jsmin(js)
    return js


def clean_gallery_js() -> str:
    """Produce the rights-cleared gallery module via node filter_gallery.js."""
    node = shutil.which("node")
    if not node:
        raise SystemExit("--clean requires node on PATH (scripts/filter_gallery.js)")
    out = ROOT / "build" / "gallery.clean.js"
    subprocess.run(
        [node, str(ROOT / "scripts" / "filter_gallery.js"), str(out)],
        check=True,
    )
    return out.read_text(encoding="utf-8")


def main() -> None:
    readable = "--readable" in sys.argv
    clean = "--clean" in sys.argv
    out = OUT
    if "--out" in sys.argv:
        i = sys.argv.index("--out")
        p = pathlib.Path(sys.argv[i + 1])
        out = p if p.is_absolute() else ROOT / p
    html = (SRC / "index.html").read_text(encoding="utf-8")

    css = (SRC / "css" / "style.css").read_text(encoding="utf-8")
    if HAVE_MIN and not readable:
        css = rcssmin.cssmin(css)
    html = html.replace(
        '<link rel="stylesheet" href="css/style.css">',
        "<style>\n" + css + "\n</style>",
    )

    scripts = re.findall(r'<script src="(js/[a-z0-9]+\.js)"></script>', html)
    assert scripts, "no script tags matched"
    for rel in scripts:
        if clean and rel == "js/gallery.js":
            js = clean_gallery_js()
        else:
            js = (SRC / rel).read_text(encoding="utf-8")
        if not readable:
            js = minify_js(js, rel)
        js = guard_js(js)
        html = html.replace(
            f'<script src="{rel}"></script>',
            "<script>\n" + js + "\n</script>",
        )

    diag = """<script>
(function () {
  'use strict';
  function banner(msg) {
    try {
      var b = document.createElement('div');
      b.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99999;'
        + 'background:#7a1f1f;color:#fdf6e3;font:13px/1.4 monospace;'
        + 'padding:10px 14px;white-space:pre-wrap;';
      b.textContent = 'Init error: ' + msg;
      (document.body || document.documentElement).appendChild(b);
    } catch (e) { /* nothing more we can do */ }
  }
  window.addEventListener('error', function (e) {
    if (!document.getElementById('app') || !document.getElementById('app').firstChild) {
      banner((e.message || 'unknown') + ' @ ' + (e.filename || 'inline') + ':' + (e.lineno || '?'));
    }
  });
  window.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () {
      var app = document.getElementById('app');
      if (!app || !app.firstChild) banner('app did not render - scripts present but init failed');
    }, 300);
  });
})();
</script>"""
    html = html.replace("</body>", diag + "\n</body>")
    stamp = ("<!-- Single-file build %s%s. Source tree: src/ -->\n"
             % (datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
                " (clean: rights-cleared gallery, see docs/graft-registry.md)" if clean else ""))
    html = html.replace("<!DOCTYPE html>", "<!DOCTYPE html>\n" + stamp, 1)

    assert "</style>" in html and html.count("<script>") == len(scripts) + 1, "inline substitution failed"
    out.write_text(html, encoding="utf-8")
    print("built:", out, out.stat().st_size, "bytes" + (" [clean]" if clean else ""))


if __name__ == "__main__":
    main()
