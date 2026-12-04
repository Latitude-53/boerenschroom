#!/usr/bin/env python3
"""Graft unlocked photography back into the Boerenschroom builds.

The clean build ships only rights-cleared photos (see docs/graft-registry.md).
When a rights holder replies, the material returns in three steps:
mark it unlocked here, rebuild, refresh the public export.

Subcommands:

  status                       show per-group state (kept / withheld / grafted)

  unlock LETTER --note "..."   mark every item of the groups whose `letters`
                               list contains LETTER (EN-B, EN-F, ...) as
                               consented; e.g. Fred Horn replies for his 1890
                               photos and the AGPI scans at once

  unlock --ids a,b --note "..." manual unlock of specific items — for the
                               Halsema material (no locatable estate: only
                               estate permission, 1.1.2049 / 1.1.2036 PD dates
                               or a re-attribution clear it)

  add --manifest data/graft/manifest.json
                               inject NEW material (scans that are not in
                               src/js/gallery.js yet). Manifest:
                                 {"items": [{"id", "ed", "src", "w", "h",
                                             "cap": {en, ru, nl},
                                             "credit"?, "group_credit"?}]}
                               The image files are embedded byte-identical
                               (never recompressed), same as gallery.js.

In all cases data/graft-queue.json is updated; nothing is deleted from the
archival src/js/gallery.js — the full set lives on in the working tree and
never leaves it (the public export carries only the filtered module).
"""
import base64
import datetime
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
QUEUE = ROOT / "data" / "graft-queue.json"
GALLERY = ROOT / "src" / "js" / "gallery.js"
MIME = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png",
        ".gif": "image/gif", ".webp": "image/webp"}

TODAY = datetime.date.today().isoformat()


def load_queue():
    return json.loads(QUEUE.read_text(encoding="utf-8"))


def save_queue(q):
    QUEUE.write_text(json.dumps(q, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def grafted_ids(q):
    return {g["id"] for g in q.get("grafted", [])}


def gallery_item_ids():
    s = GALLERY.read_text(encoding="utf-8")
    return set(re.findall(r"^    '([a-z0-9\-]+)': \{src:", s, re.M)), s


def mark_grafted(q, ids, via, note):
    now = set(g["id"] for g in q["grafted"])
    moved = []
    for id_ in ids:
        if id_ in now:
            continue
        q["grafted"].append({"id": id_, "date": TODAY, "via": via, "note": note})
        moved.append(id_)
    return moved


def cmd_status():
    q = load_queue()
    ids_in_gallery, _ = gallery_item_ids()
    done = grafted_ids(q)
    cut_map = {g["ed"]: g for g in q["cut_groups"]}
    print("Boerenschroom graft registry —", TODAY)
    print("queue version:", q["version"], "· gallery items found:", len(ids_in_gallery))
    print()
    print("KEPT (shipped by the clean build):")
    for ed in q["keep_groups"]:
        print("  +", ed)
    print()
    print("WITHHELD (waiting for rights clearance):")
    for g in q["cut_groups"]:
        items = g["items"]
        got = [i for i in items if i in done]
        left = [i for i in items if i not in done]
        state = "CLOSED (all grafted)" if not left else str(len(left)) + " pending"
        print("  ▢", g["ed"], "—", len(items), "photos ·", state)
        if g.get("letters"):
            print("      unlock letters:", ", ".join(g["letters"]))
        print("      why:", g["why"][:100] + ("…" if len(g["why"]) > 100 else ""))
        if got:
            print("      grafted:", ", ".join(got))
    print()
    print("GRAFTED LOG:")
    if not q["grafted"]:
        print("  (empty — nothing unlocked yet)")
    for g in q["grafted"]:
        print("  •", g["id"], g["date"], "via", g["via"], "—", g["note"][:80])


def cmd_unlock(argv):
    letter, ids, note = None, [], None
    if argv and not argv[0].startswith("--"):
        letter = argv.pop(0)
    while argv:
        if argv[0] == "--ids":
            ids = argv[1].split(","); argv.pop(0); argv.pop(0)
        elif argv[0] == "--note":
            note = argv[1]; argv.pop(0); argv.pop(0)
        else:
            raise SystemExit("unknown option: " + argv[0])
    if not letter and not ids:
        raise SystemExit("usage: graft.py unlock [LETTER] [--ids id1,id2] --note \"…\"")
    if not note:
        raise SystemExit("a --note is required (letter date / consent reference) — the graft log is the audit trail")

    q = load_queue()
    done = grafted_ids(q)
    targets = []
    for g in q["cut_groups"]:
        if letter and letter in g.get("letters", []):
            targets += [i for i in g["items"] if i not in done]
        if ids:
            targets += [i for i in g["items"] if i in ids and i not in done]
    targets = list(dict.fromkeys(targets))
    if not targets:
        print("nothing to unlock (unknown letter / already grafted)")
        return
    moved = mark_grafted(q, targets, letter or "manual", note)
    save_queue(q)
    print("unlocked", len(moved), "item(s) via", letter or "manual", "·", note)
    for i in moved:
        print("  +", i)
    print()
    print("next: rebuild and refresh the public export —")
    print("  python3 scripts/build_singlefile.py --clean --out index.html")
    print("  python3 scripts/prepare_public_repo.py")


def cmd_add(argv):
    manifest = None
    while argv:
        if argv[0] == "--manifest":
            manifest = pathlib.Path(argv[1]); argv.pop(0); argv.pop(0)
        else:
            raise SystemExit("unknown option: " + argv[0])
    if not manifest:
        manifest = ROOT / "data" / "graft" / "manifest.json"
    if not manifest.is_absolute():
        manifest = ROOT / manifest
    data = json.loads(manifest.read_text(encoding="utf-8"))
    q = load_queue()
    s = GALLERY.read_text(encoding="utf-8")
    existing, _ = gallery_item_ids()
    group_map = {g["ed"]: g for g in q["cut_groups"]}
    added, updated = [], []

    for it in data.get("items", []):
        id_, ed = it["id"], it["ed"]
        src = ROOT / it["src"] if not pathlib.Path(it["src"]).is_absolute() else pathlib.Path(it["src"])
        ext = src.suffix.lower()
        if ext not in MIME:
            raise SystemExit("unsupported image type: " + str(src))
        cap = it["cap"]
        missing = [k for k in ("en", "ru", "nl") if not cap.get(k)]
        if missing:
            raise SystemExit(id_ + ": caption missing languages: " + ",".join(missing))
        payload = {
            "src": "data:" + MIME[ext] + ";base64," + base64.b64encode(src.read_bytes()).decode("ascii"),
            "w": int(it["w"]), "h": int(it["h"]),
            "cap": {"en": cap["en"], "ru": cap["ru"], "nl": cap["nl"]},
        }
        if it.get("credit"):
            payload["credit"] = it["credit"]
        entry = "    " + json.dumps(id_, ensure_ascii=False) + ": " + \
            json.dumps(payload, ensure_ascii=False) + ","

        if id_ in existing:
            pat = re.compile(r"^    '" + re.escape(id_) + r"': \{.*\},$", re.M)
            if not pat.search(s):
                raise SystemExit("cannot replace existing item line: " + id_)
            s = pat.sub(lambda m: entry, s, count=1)
            updated.append(id_)
        else:
            anchor = re.search(r"^  \};$", s, re.M)  # closes const ITEMS
            if not anchor:
                raise SystemExit("cannot locate ITEMS block in gallery.js")
            s = s[:anchor.start()] + entry + "\n" + s[anchor.start():]
            added.append(id_)

        # make sure the group lists the item
        gpat = re.compile(r"^(    \{ed: '" + re.escape(ed) + r"'.*?items: \[)([^\]]*?)(\]\},?)$", re.M)
        m = gpat.search(s)
        if m:
            inner = m.group(2).strip()
            if ("'" + id_ + "'") not in inner:
                sep = "" if not inner else inner.rstrip() + ", "
                s = s[:m.start()] + m.group(1) + sep + "'" + id_ + "'" + m.group(3) + s[m.end():]
        else:
            if not it.get("group_credit"):
                raise SystemExit(id_ + ": group '" + ed + "' does not exist — provide group_credit to create it")
            gline = "    {ed: '" + ed + "', credit: " + json.dumps(it["group_credit"], ensure_ascii=False) + \
                    ", items: ['" + id_ + "']},\n"
            ganchor = re.search(r"^  \];$", s, re.M)  # closes const GROUPS
            s = s[:ganchor.start()] + gline + s[ganchor.start():]

        # registry bookkeeping
        cg = group_map.get(ed)
        if cg:
            if id_ in cg["items"]:
                # pre-existing withheld item re-landed via manifest — still
                # counts as withheld until an explicit unlock (fail-safe)
                print("  !", id_, "belongs to withheld group", ed,
                      "— run: scripts/graft.py unlock --ids", id_, "--note \"…\" to ship it")
            else:
                cg["items"].append(id_)   # keep the registry complete
                print("  !", id_, "registered under withheld group", ed,
                      "— run: scripts/graft.py unlock --ids", id_, "--note \"…\" to ship it")

    GALLERY.write_text(s, encoding="utf-8")
    save_queue(q)
    print("gallery.js updated: " + str(len(added)) + " added, " + str(len(updated)) + " replaced")
    for i in added:
        print("  + new:", i)
    for i in updated:
        print("  ~ replaced:", i)
    print()
    print("next: rebuild both artifacts —")
    print("  python3 scripts/build_singlefile.py             # full archival build")
    print("  python3 scripts/build_singlefile.py --clean     # clean build")
    print("  python3 scripts/prepare_public_repo.py          # public export")


def main():
    if len(sys.argv) < 2 or sys.argv[1] in ("-h", "--help"):
        print(__doc__)
        return
    cmd, rest = sys.argv[1], sys.argv[2:]
    if cmd == "status":
        cmd_status()
    elif cmd == "unlock":
        cmd_unlock(rest)
    elif cmd == "add":
        cmd_add(rest)
    else:
        raise SystemExit("unknown command: " + cmd)


if __name__ == "__main__":
    main()
