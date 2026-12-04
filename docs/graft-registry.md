# Graft registry — the clean build and how material returns

**Date:** 3 December 2026 · **Companion docs:** [legal-audit.md](legal-audit.md) (esp. § 5 and § 9) · [courtesy-letters.md](courtesy-letters.md)
**Machine registry:** `data/graft-queue.json` — every command below reads and updates it.

---

## 0. The policy in one paragraph

The **clean build** ships only photography that needs no permission letter at
all: public-domain objects photographed by the project archive or by the VIVES
spellenlab staff — **25 of the 55 photos, 4 of the 10 groups**. Everything else
(third-party photographers, the Halsema art protected until 1 Jan 2049, the
full-page scans of Horn's article) is **withheld**: the knowledge stays, the
pixels wait. Every withheld group renders as an honest dashed placeholder —
«photographs withheld pending rights-holder consent ({n})» — and comes back
mechanically, group by group, as letters land. The archival set never leaves
the working tree; the public repository never receives it.

## 1. What the visitor sees in a clean build

| Place | Behaviour |
|---|---|
| Timeline · wall of witnesses | editions whose photos are withheld get the honest plate «photographs withheld · consent pending» (editions that never had a photo keep «cover lost · no photograph») |
| Photo gallery | withheld groups render as a title + credit + dashed box with the count; groups with photos render normally; the caption counts **25 photographs across 4 groups** (computed from data, not hardcoded) |
| Edition dossier | the «photos · {n}» button appears only when photos are available; dossiers of fully withheld sets show the dashed placeholder note |
| Rules page | the 1890 leaf photo block hides itself; the transcription (PD text, our typesetting) stays |
| Game, halls, gazette, lab | untouched — engine art is generated, quotes are PD-era texts |

The three hard-coded leftovers named in the audit (§ 9) are fixed: the gallery
caption now interpolates `{n}/{g}`, `about.features.f4` no longer promises
«six museums», and the dossier photo section guards the empty strip.

## 2. What ships, what waits

**Ships (25 photos, no letter needed — each pixel is PD art or our photo of PD art):**

| Group | n | Object | Photos |
|---|---|---|---|
| koster-1874 (Lakenhal inv. 5824) | 5 | PD 1874 booklet + Delpher ad 1874 | project archive |
| spellenlab-41595 | 8 | PD (turn of the century) | project archive |
| spellenlab-34287 (+ 5 leaf crops) | 9 | PD since 2006 (lid attr. Daan Hoeksema † 1935) | project archive |
| wat-nood-1942 | 3 | PD anonymous 1942 flyer | VIVES staff |

**Withheld (30 photos, 6 groups) — and what unlocks each:**

| Group | n | Why withheld | Unlock | Letter |
|---|---|---|---|---|
| slot-zuylen-1890 | 9 | photographs by Fred Horn (his photo copyright, life + 70; the 1890 object itself is PD) | his written consent | **EN-B** (+ NL-C courtesy) |
| spear-spier-1918 | 4 | photograph by Jan van Delden | collectors' consent, forwarded via Horn / VIVES | **EN-F** |
| spier-1925 | 5 | photographs by Eddy Raymann & Mijndert Anker | same | **EN-F** |
| koster-bussum-1942 | 5 | cover + card art signed Ary Halsema (1909–1978) → **1 Jan 2049**; no locatable estate — no letter can clear it | estate permission / PD after 2049 / re-attribution (audit open question 2) | manual only |
| egel-1965 | 5 | cards signed A. Halsema → 2049; lid rules text + catalogue ad page → **1 Jan 2036** (anonymous 1965, full readable reproduction) | estate consent earlier; automatic PD after 31.12.2035 for the text items | manual only |
| sources | 2 | full-page scans of Horn's AGPI article (Vol. 8 No. 1, Spring 2024) — beyond the quotation exception; short quotes stay in the build | author's written consent or AGPI permission; else replace with a quotation block | **EN-B** |

One reply therefore heals a whole cohort: **EN-B → 11 photos** (Slot Zuylen 9
+ article scans 2), **EN-F → 9 photos** (1918 + 1925). After both, the clean
build carries 45/55 photos and only the two Halsema groups stay dashed — those
are 2049 territory, not letter territory.

## 3. Workflow A — a consent letter has arrived

```bash
python3 scripts/graft.py status                        # see what waits
python3 scripts/graft.py unlock EN-B --note "e-mail from F. Horn, 20 Dec 2026"
python3 scripts/audit_clean.py                         # release gate (see below)
python3 scripts/build_singlefile.py --clean            # rebuild the entry file
python3 scripts/prepare_public_repo.py                 # refresh the public export
# commit + push the export; the placeholder blocks disappear by themselves
```

`unlock` writes a dated log entry per item into `data/graft-queue.json`
(`{"id", "date", "via", "note"}`) — that log **is** the audit trail; the note
should name the letter and the date of consent.

Manual (no letter token) unlock — Halsema estate writes back, or 2036 PD dates
arrive, or the art is re-attributed:

```bash
python3 scripts/graft.py unlock --ids egel-lid-rules,egel-ad --note "PD 1 Jan 2036 (70y, anonymous 1965)"
```

## 4. Workflow B — brand-new material (not in the archive yet)

Scans that were never in `src/js/gallery.js` land through a manifest:

```
data/graft/                  ← staging area (EXCLUDED from the public export)
├── manifest.json            ← {"items": [{id, ed, src, w, h,
│                               cap: {en, ru, nl}, credit?,
│                               group_credit?}]}
└── *.jpg                    ← the image files, embedded byte-identical
```

```bash
python3 scripts/graft.py add --manifest data/graft/manifest.json
```

Rules of the road:

* item ids go into an **existing group** → the group's `items` list is patched;
  a **new group** requires `group_credit`;
* a new item in a **cleared group** (e.g. our own new shot for 34287) ships in
  the next clean build immediately;
* a new item in a **withheld group** (e.g. a re-shoot of Halsema cards) is
  registered but stays withheld — it ships only after `graft.py unlock --ids …`;
  the tool prints the exact command;
* captions must carry all three languages (en/ru/nl) — the gallery is trilingual;
* images are never recompressed, same as the build itself.

## 5. The public export — what never leaves the working tree

```bash
python3 scripts/prepare_public_repo.py      # → download/boerenschroom-public/
```

The export copies the repo **minus** `.git`, `node_modules`, `build/`,
`data/graft/` (staging — may hold not-yet-cleared material) and, crucially,
**minus the full `src/js/gallery.js`**: the public tree receives the filtered
module instead (identical BSGallery API). A plain build inside the public tree
therefore reproduces the clean `index.html` with no flags at all — the GitHub
Actions workflow needs no changes. The full 55-photo archival gallery exists
only in the working tree and in project backups.

Build matrix:

| Command | gallery module | Result |
|---|---|---|
| `python3 scripts/build_singlefile.py` | full (55) | archival build, ~3.3 MB — never pushed public |
| `python3 scripts/build_singlefile.py --clean` | filtered (25 + grafted) | the public entry file, ~2.17 MB |
| `python3 scripts/audit_clean.py` | — | RELEASE GATE: full base64-payload fingerprints of all 55 archival shots against the built index.html — 25 must be present byte-identical, 30 must leak zero bytes; run before every export |
| `--readable`, `--out PATH` | — | debug artifact / custom output |

## 6. What stays cut regardless of letters

* **koster-bussum-1942** and **egel-1965** card art (Ary Halsema, † 1978):
  protection ends 1 Jan 2049 in RF/NL/BE alike; there is no estate to write to.
  Only estate permission, the 2049 clock, or archival re-attribution (if the
  1942 art turns out not to be Halsema's, the group is clean — anonymous 1942
  → PD since 2013).
* **egel-1965 lid text + catalogue ad**: PD on 1 Jan 2036 automatically —
  a calendar unlock, no consent needed; run the manual `unlock --ids` on that
  date.
* **Editions 1984** (Megaprint, Ministerie van Financiën): not in the build at
  all, records only — facts are not protected; nothing to graft.
* The knowledge layer never depended on the photos: transcriptions, edition
  studies, the rules screen, the timeline notes and the Monte-Carlo lab are
  fully intact in the clean build.
