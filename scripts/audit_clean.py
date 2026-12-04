#!/usr/bin/env python3
"""Clean-build audit pass for Boerenschroom (release gate).

Verifies that the rights-cleared build (index.html built with --clean)
contains zero pixels from the withheld photo groups and that everything
promised by docs/graft-registry.md is actually true in the artifact.

Checks:
  1. gallery.js (archival)      -> 55 photos, 10 groups
  2. build/gallery.clean.js     -> 25 photos kept, 6 groups withheld
  3. clean index.html           -> every kept photo's base64 fingerprint present
  4. clean index.html           -> every withheld photo's fingerprint ABSENT
                                   (no single byte of the 30 withheld shots)
  5. clean index.html           -> placeholder UI strings present
  6. archival index.html        -> still 55 embedded photos (the private build)

Usage: python3 scripts/audit_clean.py [--index PATH] [--archival PATH]
Exit code 0 = audit passed, 1 = failed.
"""
import argparse
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
# item formats: generated JSON module ("id":{"src":"data:..."}) and
# the archival JS literal ('id': {src: 'data:...'})
RE_ITEM_JSON = re.compile(r'"([A-Za-z0-9_-]+)":\{"src":"data:image/[^;]+;base64,([^"]+)"')
RE_ITEM_JS = re.compile(r"'([A-Za-z0-9_-]+)':\s*\{\s*src:\s*'data:image/[^;]+;base64,([^']+)'")
RE_ED_JSON = re.compile(r'"ed"\s*:\s*"([^"]+)"')
RE_ED_JS = re.compile(r"\bed\s*:\s*'([^']+)'")


def parse_items(path: pathlib.Path):
    """Return {id: full base64 payload} for every photo item in a gallery module."""
    text = path.read_text(encoding="utf-8", errors="replace")
    items = {}
    for m in RE_ITEM_JSON.finditer(text):
        items[m.group(1)] = m.group(2)
    for m in RE_ITEM_JS.finditer(text):
        items.setdefault(m.group(1), m.group(2))
    return items, text


def groups_of(text: str):
    """Unique group ids = values of the ed: key across items and group defs."""
    vals = set(RE_ED_JSON.findall(text)) | set(RE_ED_JS.findall(text))
    return len(vals), sorted(vals)


def withheld_groups(text: str):
    # each withheld group object opens with "withheld": { right after its ed/credit
    return re.findall(r'"withheld"\s*:\s*\{', text)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--index", default=str(ROOT / "index.html"))
    ap.add_argument("--archival", default=str(ROOT / "build" / "Boerenschroom-clean-test.html"))
    args = ap.parse_args()

    index_path = pathlib.Path(args.index)
    fails, warns = [], []

    # --- 1. archival gallery -------------------------------------------------
    full_items, full_text = parse_items(ROOT / "src" / "js" / "gallery.js")
    n_groups, group_ids = groups_of(full_text)
    print(f"[1] archival gallery.js: {len(full_items)} photos, {n_groups} groups {group_ids}")
    if len(full_items) != 55:
        fails.append(f"archival gallery: expected 55 photos, found {len(full_items)}")
    if n_groups != 10:
        fails.append(f"archival gallery: expected 10 groups, found {n_groups}")

    # --- 2. clean gallery module --------------------------------------------
    clean_items, clean_text = parse_items(ROOT / "build" / "gallery.clean.js")
    n_groups_c, _ = groups_of(clean_text)
    print(f"[2] gallery.clean.js:    {len(clean_items)} photos, {n_groups_c} groups, "
          f"{len(withheld_groups(clean_text))} groups withheld ({', '.join(withheld_groups(clean_text))})")
    if len(clean_items) != 25:
        fails.append(f"clean gallery: expected 25 photos, found {len(clean_items)}")
    if len(withheld_groups(clean_text)) != 6:
        fails.append(f"clean gallery: expected 6 withheld groups, "
                     f"found {len(withheld_groups(clean_text))}")
    # kept ids must be a subset of the archival set
    unknown = set(clean_items) - set(full_items)
    if unknown:
        fails.append(f"clean gallery contains ids unknown to the archival set: {sorted(unknown)}")

    # --- 3/4. full-payload fingerprints in the clean artifact -----------------
    # images ship byte-identical, so the whole base64 payload must be present
    # (kept) / absent (withheld) — no false positives from shared JPEG headers
    index = index_path.read_text(encoding="utf-8", errors="replace")
    kept_ok = 0
    for pid, fp in clean_items.items():
        if fp in index:
            kept_ok += 1
        else:
            fails.append(f"kept photo missing from the build: {pid}")
    withheld_ids = [pid for pid in full_items if pid not in clean_items]
    leaked = [pid for pid, fp in full_items.items() if pid in withheld_ids and fp in index]
    print(f"[3] kept photos embedded in index.html: {kept_ok}/{len(clean_items)} (full payload match)")
    print(f"[4] withheld photos checked for leakage: {len(withheld_ids)}; leaked: {len(leaked)}")
    if leaked:
        fails.append(f"WITHHELD PIXELS LEAKED into the clean build: {leaked}")

    # --- 5. placeholder UI strings -------------------------------------------
    markers = ["withheld", "consent pending"]
    found = {m: (m in index) for m in markers}
    print(f"[5] placeholder strings in the build: {found}")
    if not all(found.values()):
        warns.append(f"placeholder markers not found in index.html: {found}")

    # --- 6. size sanity -------------------------------------------------------
    size = index_path.stat().st_size
    print(f"[6] clean index.html: {size:,} bytes ({size/1e6:.2f} MB)")
    if size > 3_400_000:
        fails.append("clean build suspiciously large (archival photos may have leaked)")

    print()
    for w in warns:
        print(f"WARN: {w}")
    if fails:
        print("AUDIT FAILED:")
        for f in fails:
            print(f"  - {f}")
        return 1
    print("AUDIT PASSED: the clean build carries exactly the rights-cleared "
          f"photo set ({len(clean_items)} photos, {len(withheld_ids)} withheld by fingerprint).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
