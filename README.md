<div align="center">

# BOERENSCHROOM

**The first "protest" board game · Netherlands, c. 1840 · digital reconstruction & simulator**

*De eerste "protestspel" · Nederland, ca. 1840 ·Digitale reconstructie* — *Первая игра-«протест» · Нидерланды, ок. 1840*

**EN** | [RU](#о-проекте-ru) | [NL](#over-het-project-nl)

![version](https://img.shields.io/badge/version-1.4.4--clean-8b2e2e?style=flat-square)
![code](https://img.shields.io/badge/code-MIT-3b6e3b?style=flat-square)
![docs](https://img.shields.io/badge/docs%20%26%20data-CC%20BY--SA%204.0-3b5e6e?style=flat-square)
![platform](https://img.shields.io/badge/platform-single%20HTML%20%2B%20GitHub%20Pages-6e5e3b?style=flat-square)
![languages](https://img.shields.io/badge/interface-EN%20·%20RU%20·%20NL-6e3b5e?style=flat-square)
![rights](https://img.shields.io/badge/photo%20build-25%2F55%20rights--cleared-b5893b?style=flat-square)

</div>

A digital museum reconstruction of **Boerenschroom** ("The Peasant's Dread") —
an old Dutch card-and-dice banking game satirising the tax collector, published
around 1840 and considered the first board game of *protest* (Fred Horn's
attribution). Two special dice (letters **B** and **S**, blank faces called
*niet*), eight character cards — advocate, clerk, mayor, secretary, field
guard, tax receiver and two farmers, Bartel and Sijmen — and one pot: officials
feed on it, peasants pay the taxes, and when **B and S fall together** the
boerenschroom strikes and the taxes rise.

The whole app is **one HTML file**: hot-seat party for 2–8 (with bots), six
playable 19th/20th-century rule texts, a Monte-Carlo lab, a 23-edition timeline
and a photo gallery — offline, no install, no server.

![The game table — auction of the offices](docs/screenshots/auction.png)

<div align="center"><sub><b>Act I · the leasing of the offices.</b> The engraved card plates, the price ladder, the purses drawer, the gazette band. Bots of three diligence levels can seat in.</sub></div>

<table>
<tr>
<td width="50%">

**Hall 01 · the vestibule.** One file, six halls, three languages; the
party saves itself into the browser — leave and resume any time.

<img src="docs/screenshots/vestibule.png" alt="The vestibule"/>

</td>
<td width="50%">

**The table ledger.** Party profiles (family evening → tournament of
eight), the edition shelf with disputed readings, wardrobe forms, bot
seed — the whole party set up in one click.

<img src="docs/screenshots/setup-table.png" alt="The table ledger — setup"/>

</td>
</tr>
</table>

## A walk through the museum

<table>
<tr>
<td width="50%">

**The tax round.** Two bone dice tumble in 3D; the tax scale climbs on every
B·S throw; the triptych shows who pays whom and why.

<img src="docs/screenshots/tax-round.png" alt="The tax round with the dice"/>

</td>
<td width="50%">

**The wall of witnesses.** 23 editions, 1874 → 1984, as publisher lines and
decade bands — with the edition card, dossiers and a *Play this edition*
button.

<img src="docs/screenshots/timeline-witnesses.png" alt="The wall of witnesses"/>

</td>
</tr>
<tr>
<td width="50%">

**The photo gallery — clean build.** Only rights-cleared photography is
embedded; third-party shots wait as honest dashed placeholders until consent
arrives (see [the clean build](#the-clean-build--publish-first-graft-the-rest)).

<img src="docs/screenshots/gallery-clean.png" alt="Photo gallery of the clean build"/>

</td>
<td width="50%">

**The Galton cabinet.** Monte-Carlo over the *real* engine: Galton board,
convergence ribbon with a Wilson 95 % CI, who-wins-by-card bars, a protocol
registry and CSV/JSON export.

<img src="docs/screenshots/galton-lab.png" alt="The Galton cabinet — Monte Carlo lab"/>

</td>
</tr>
</table>

Also inside: the **rules leaf** (transcriptions, a throw map and an
edition-compare mode), the **characters hall** (roles, rhymes, name drift
across editions), three hall lights, evening mode, print & crop, and the
**Rights & scans** corner:

![Rights & scans corner](docs/screenshots/rights-scans.png)

## Why it is interesting — the satire is measurable

* **Seven original rule texts transcribed** (1874 · c. 1890 · 1915 · 1918 ·
  1942 · 1965 · Horn's 2024 translation) — the engine implements them as
  configuration switches (documented open questions, not guesses), so every
  edition plays *by its own photographed leaf*. The rules demonstrably drift:
  taxes to the Receiver vs to the pot, trigger readings, endgame undershoot,
  the 1942 wartime rename (DIJKLASTEN), the 1965 bank arithmetic.
* **The Monte-Carlo lab turns the satire into numbers.** At a four-seat table
  fair rules would give the peasants a 50 % win share; the photographed 1890
  leaf gives them **p̂ = 21.9 % (95 % CI 20.2–23.8 %, n = 2 000)** — and the
  literal 1874 reading crowns the Tax Receiver in 83–92 % of games. The game
  *works* as protest precisely because it is unfair as a bank.
* **23 editions pinned down** (1874 → 1984): newspaper attestations, museum
  records, the French twin *Le Percepteur* with Martin & Simon dice, the
  1915 hybrid box (Klok-en-Hamer cards under a Hoeksema lid), the 1965
  Egel-Spelen set donated by Fred Horn, and the 1984 Ministry of Finance
  reissue that closed the circle.

> Research basis: Fred Horn, *"The First 'Protest' Game Boerenschroom"*,
> AGPI Quarterly, Vol. 8 No. 1, Spring 2024, pp. 22–25; Dutch Wikipedia;
> museum and collector databases (see `data/sources.json`).

## Quick start

**Play (online)** — **https://latitude-53.github.io/boerenschroom/** — nothing
to install at all. Offline: download
[`Boerenschroom_clean.html`](https://github.com/Latitude-53/boerenschroom/raw/main/index.html)
(≈ 2.2 MB — the whole app in one file) and double-click it, or open
[`index.html`](index.html) from a clone. Everything — game, gallery, lab,
saves — lives in that one file and in your browser's localStorage.

**From source**

```bash
git clone https://github.com/Latitude-53/boerenschroom.git && cd boerenschroom
python3 scripts/build_singlefile.py --clean   # → index.html (rights-cleared)
# or: python3 scripts/build_singlefile.py     # archival build (55 photos)
```

**Publish on GitHub Pages** — see [Deploy](#deploy-github-pages) below: export
the clean tree, push, done. Node test suites and the release audit gate are in
`scripts/`.

## The clean build — publish first, graft the rest

This repository is a **museum study**, and its photography belongs to the
people who documented the surviving sets. The public build therefore ships
**only photography that needs no permission letter at all** — everything else
is *withheld*, rendered as an honest dashed placeholder («photographs withheld
pending rights-holder consent»), and grafted back **mechanically** as written
consents land. The knowledge never waited: transcriptions, dossiers, the rules
screen, the timeline and the lab are fully intact.

| | Groups | Photos | What it is |
|---|---|---|---|
| **Ships** | 4 | **25** | PD objects photographed by the project archive and the VIVES spellenlab staff (Koster 1874 · spellenlab 41595 · spellenlab 34287 incl. leaf crops · "Wat nood?" 1942) |
| **Withheld** | 6 | **30** | Fred Horn's Slot Zuylen photos (9) · Jan van Delden 1918 (4) · Raymann/Anker 1925 (5) · Halsema art 1942/1965 (10) · full-page scans of Horn's article (2) |

**One reply heals a whole cohort:** EN-B (Fred Horn) → +11 photos; EN-F
(the collectors) → +9 — after both, the clean build carries **45/55**. The
Halsema card art is 1 Jan **2049** territory (no locatable estate, no letter
can clear it); the 1965 lid text and ad fall into PD on 1 Jan **2036**
automatically. The release audit gate verifies byte-for-byte that **no
withheld pixel** enters the public build:

```bash
python3 scripts/audit_clean.py          # fingerprint check: 25 in, 0 leaked
python3 scripts/graft.py status         # what waits, what unlocks it
python3 scripts/graft.py unlock EN-B --note "e-mail from F. Horn, 20 Dec 2026"
python3 scripts/build_singlefile.py --clean && python3 scripts/prepare_public_repo.py
```

Everything about the policy, the letter map and the workflows lives in
[`docs/graft-registry.md`](docs/graft-registry.md); the legal ground is in
[`docs/legal/legal-audit.md`](docs/legal/legal-audit.md) and the ready-to-send
courtesy letters in
[`docs/legal/courtesy-letters.md`](docs/legal/courtesy-letters.md). A rights
holder who wants an image removed gets it removed the same day — one
repository issue is enough.

## Research log & roadmap

> **Dec 2026 — the clean public build (v1.4.4-clean):** the release strategy
> flipped from "audit + courtesy letters" to **publish-first**: the public
> repository ships the 25 rights-cleared photos and withholds the other 30
> behind honest placeholders, driven by a machine registry
> (`data/graft-queue.json`) and three tools (`filter_gallery.js` → `graft.py`
> → `prepare_public_repo.py`). Release gate added: `scripts/audit_clean.py`
> proves the withheld 30 are absent **byte-for-byte** (full base64 payload
> fingerprints). The in-game «Rights & scans» corner now states the
> clean-build policy in EN/RU/NL. Screenshots for this README are scripted
> captures of the clean build itself.

> **Dec 2026 — release prep (v1.4.4):** the legal floor laid. Split licensing
> in `LICENSE` (MIT code / CC BY-SA docs / third-party photographs stay ©
> their owners), a per-image rights matrix (`CREDITS.md`), an in-game
> «Rights & scans» corner (About hall), precise public-domain wording,
> and ready-to-send courtesy letters for the photo sources
> (`docs/legal/courtesy-letters.md`). Museum De Lakenhal's own image terms
> were verified: public-domain collection images are "safe to use for
> publication or educational purpose" with acknowledgement — the cleanest
> possible anchor for the whole corpus.
>
> **Dec 2026 — release prep (v1.4.3):** the whole app groomed for the GitHub
> release. Dead weight cut (unused CSS rules, the retired setup-emblem
> module) and the build pipeline minifies **code and CSS only** — the
> embedded photos are byte-identical to the owner's scans, never recompressed.
> Meta: OG/Twitter tags + SVG favicon + a 1200×630 social card
> (`og-image.jpg`). Pages entry point is now the game itself (`index.html`);
> the English landing moved to `landing.html`.

> **Nov 2026 — find № 1:** Amsterdam edition by **H. G. Koster, 1874**
> (Museum De Lakenhal inv. 5824). Original Dutch rulebook transcribed — the
> rules differ from Horn's 2024 translation in three major points (taxes go
> personally to the Tax Receiver; no per-blank pot draw; endgame undershoot
> unstated). See `docs/editions/koster-1874.md`.
>
> **Nov 2026 — find № 2:** complete c. 1890 set in **Kasteelmuseum Slot Zuylen**
> (Spellenlab record 44324, photos by Fred Horn). Second original Dutch rules
> text transcribed — the leaf "Boerschroom" turns out to be the (near-verbatim)
> source of Horn's translation; card Nº 6 resolves the Boerenschroom trigger
> (B + S together) by iconography. The rules demonstrably drift between
> editions. See `docs/editions/slot-zuylen-1890.md`.
>
> **Nov 2026 — find № 3:** the **1918** edition by **J. W. Spier & Söhne**
> ("Bavaria", Fürth — the firm later anglicized to J. W. Spear & Sons;
> Spellenlab record 44991, photos by Jan van Delden). The game crosses WWI in
> live production, changes country of manufacture, renames two roles
> (Klerk→Schrijver, Veldwachter→Omroeper), rewrites every card rhyme and
> modernizes the tax names — while keeping the 1840 mechanics intact. Third
> original Dutch rules text transcribed. See `docs/editions/spear-spier-1918.md`.
>
> **Nov 2026 — find № 4:** the **1915 hybrid box** (Spellenlab record 34287):
> Jugendstil lid attributed to **Daan Hoeksema** showing the tax collector
> himself («Nº 6 BOERENSCHROOM») with the slogan **«NEDERLANDSCH
> FABRIKAAT»** — but the cards inside are from another game entirely,
> *Klok en Hamer*. The box kept its own rules leaf — the **fourth original
> Dutch rules text**. See `docs/editions/spellenlab-34287-1915.md`.
>
> **Nov 2026 — find № 5:** the **Museum De Lakenhal page for inv. 5824
> verified**: the museum itself dates the copy only «tweede helft 19de
> eeuw» (1850–1899), acquired 1953 as a gift — so far every exact year traces
> back to secondary records, not to the museum (OQ-10/OQ-14). Plus: the
> **1965 edition is identified** — Egel-Spelen (Spellenlab 17789), a copy
> donated by Fred Horn himself.
>
> **Nov 2026 — find № 6:** the French twin pinned down: *Le Percepteur ou
> les cauchemars du laboureur* (A. Lion, ca. 1880) carries the same cast
> 1:1 and lettered farmer dice **M/S = Martin & Simon** — exactly our
> **B/S = Bartel & Sijmen**; its cards were printed in Amsterdam (Ellerman,
> Harms & Co). Source: jouetsanciens.fr (C. Lamboley), added to
> `data/sources.json`.
>
> **Nov 2026 — find № 7:** the **full spellenlab corpus scanned** (35 records
> via browser automation) and **five independent witnesses added**. Earliest
> dated publisher edition after 1874: **D. Blazer & Metz, Rotterdam, 1880** —
> its record cites the **tax reform of APPELIUS (1821)**. 19th-century
> **newspaper attestations**: *Provinciale Noordbrabantsche* 23 & 25.09.1884
> (Delpher). Dice layout **B/1-2-3 + S/4-5-6 + two niet faces** confirmed by
> the porcelain dice of **Het Hoogeland 08563**. The game even minted a
> saying — **«Sijmen betaal!»** — and the circle closed in 1984, when the
> **Ministerie van Financiën itself** reissued the tax-protest game
> (spellenlab 50565). Full log: `data/sources.json` v0.6.
>
> **Nov 2026 — Phase 2 shipped:** the rules **engine** implements the
> transcribed rule texts as configurations (OQ switches, not guesses),
> hot-seat 2–8 + bots + a Monte Carlo lab. First lab result: the 1874 literal
> reading makes a farmer finish LAST in **29.7 %** of games — the satire
> level is now a measurable number.

- [x] **Phase 0 — Archive.** Source registry and editions chronology
      (`data/sources.json`, `data/editions.json`), research dossier
      (`docs/dossier/index.html`).
- [x] **Phase 1 — Rules reconstruction.** English original (Fred Horn's
      translation), Russian translation, pseudocode, open questions log
      (`docs/rules/rules.md`).
- [x] **Phase 2 — Rules engine.** Pure-JS engine parameterized by edition,
      hot-seat 2–8 + AI bots (`src/`).
- [x] **Phase 4 — UI upgrade (Nov 2026).** Timeline tab (23 editions,
      milestones, publisher-line filters, photo gallery + lightbox); rules tab
      with edition-compare mode; role encyclopedia tooltips; dice-roll / pot
      animations; Playfair + EB Garamond typography with offline serif
      fallback; SVG paper grain; evening mode; game save/resume via
      localStorage (RNG-state snapshot); lab histogram (canvas) + CSV export.
- [x] **Phase 4b — feedback round (Nov 2026).** FULL photo gallery: 55 photos
      in 10 edition groups; crop credits corrected; rules tab shows the
      actual Slot Zuylen leaf; trilingual header bar; «Leave the game»
      button; lab now answers WHO WINS: per-card holder win rates + average
      purse + farmer-win summary.
- [x] **Phase 4c — lithograph v2 + engine audit (Nov 2026).** The game scene
      is drawn, not typeset: eight engraved SVG vignette plates, 3D bone dice
      with tumbling roll animation, pot bowl with a coin pile that grows,
      player pawns & purse coins, laurel wreath on the result. Timeline
      rebuilt as a ledger book. Engine: Monte Carlo exposed the
      farmer-parity anomaly; measured law — the taxed horizon is
      Hf = pot/3.5 throws (E[eyes] = 3.5 verified 3.52 across editions).
- [x] **Phase 4d — victory fix + timeline v3 + dice v3 (Nov 2026).** The
      CROWN goes to the RICHEST player when the bank empties (OQ-7 switch
      `winRule: 'richest' | 'lastTaker'`); the Receiver now wins 83–92 % in
      1874, peasants collapse to 3–8 %. Lab gained a Boerenschroom-trigger
      override for A/B. Timeline as TWO vertical blocks. Dice redrawn with
      real thickness and MORE SYMBOLS on every face.
- [x] **Phase 4e — acts, two more playable editions, competitive homebrew
      (Nov 2026).** **Koster Bussum 1942** and **Egel-Spelen 1965** join as
      photographed RECONSTRUCTIONS (`recon: true`) — plus a clearly-flagged
      modern **Competitive (homebrew) 2026** variant built only from the
      audit-measured balance pack (holder win rates 22–32 %, no runaways at
      n=2–8, money conserved). UI: the game is staged as a PLAY — an act
      playbill band quotes the VERBATIM article of the leaf on every act
      change. Provenance badges (★ homebrew / ◻ recon / ✦ archival).
- [x] **Phase 4f — release v1.0.0 packaging (Nov 2026).** Engine version
      stamp (`ENGINE_VERSION`), GitHub Pages workflow
      (`.github/workflows/pages.yml`), engine frozen: rules/config API is
      release-stable. Lab «Who wins?» bars on an ABSOLUTE 0–100 % scale.
- [x] **Phase 4g — «Финишная колода»: the card-lab pipeline (Nov 2026).** The
      eight lithograph plates re-drawn through four wax-seal lab rounds (one
      variant sheet per round, user-locked picks); winners spliced 1:1 into
      `src/js/ui.js` (VIG v5) — same pen, same coordinates as the labs.
- [x] **Phase 5 — photo audit v1.2.0 (Nov 2026).** Owner's scans of seven
      rule texts collated line-by-line: raise fee = 1 from each player
      everywhere; 1874 double-blank niet + «met B en S» trigger (OQ-3 closed,
      Receiver monopoly broken 42→18 %); 1918 linker-hand = clockwise; 1942
      DIJKLASTEN/PERSOONELE BELASTING named per edition across the whole UI;
      Egel 1965 scanned into exact mechanics — smoke, e2e and Monte Carlo
      suites green.
- [ ] **Phase 3 — Simulation lab.** Monte Carlo is IN (`src/`, lab tab); next:
      Web Worker for 100k-game batches, A/B export to the dossier, French
      variant (Le Percepteur).

## Repository structure

```
boerenschroom/
├── README.md            ← you are here
├── LICENSE              ← MIT (code) + content notes; photos — the rights of
│                          their owners
├── CREDITS.md           ← per-image rights matrix for the whole 55-shot
│                          archival corpus (the public build embeds 25 of them)
├── index.html           ← SINGLE-FILE BUILD (≈ 2.2 MB, rights-cleared): the
│                          whole app in one HTML — game + timeline + photo
│                          gallery + lab. Also the GitHub Pages entry point;
│                          works offline, double-clicks from anywhere.
├── landing.html         ← plain-HTML project landing (EN)
├── og-image.jpg         ← 1200×630 social preview card
├── data/
│   ├── sources.json     ← registry of every known source, link & status
│   ├── editions.json    ← chronology: 23 editions, 1874 → 1984
│   └── graft-queue.json ← CLEAN-BUILD REGISTRY: which photo groups ship,
│                          which are withheld and why, which letter unlocks
│                          what; drives scripts/filter_gallery.js,
│                          scripts/graft.py and scripts/prepare_public_repo.py
├── docs/
│   ├── dossier/
│   │   └── index.html   ← the illustrated research dossier (open this!)
│   ├── editions/        ← six edition studies (1874 · 1890 · 1915 · 1918 ·
│   │                       1942 · 1965): transcriptions & analysis (.md)
│   ├── rules/
│   │   └── rules.md     ← Art. 1–6: originals, translation, pseudocode, OQ-1…36
│   ├── screenshots/     ← the captures used by this README (clean build)
│   └── legal/
│       ├── legal-audit.md       ← release legal audit (Dec 2026): terms clock,
│       │                          RF ↔ NL/BE/US map, send-or-remove matrix
│       └── courtesy-letters.md ← ready-to-send courtesy notes to the photo
│                                  sources (EN/NL) + who to write first
├── docs/graft-registry.md ← the clean build: what ships (25/55), what waits
│                              and how consent grafts material back (workflows)
├── scripts/
│   ├── build_singlefile.py   ← bundles src/ into ../index.html; --clean =
│   │                           rights-cleared build (see below)
│   ├── audit_clean.py        ← RELEASE GATE: proves the 25 kept photos are
│   │                           embedded byte-identical and the 30 withheld
│   │                           ones leak zero bytes
│   ├── filter_gallery.js     ← node: gallery.js + graft-queue.json → clean
│   │                           gallery module (withheld groups → placeholders)
│   ├── graft.py              ← the grafter's tool: status · unlock LETTER/
│   │                           --ids · add --manifest (new scans)
│   └── prepare_public_repo.py ← exports the public repo: replaces the full
│                               gallery with the filtered module, builds
│                               index.html, skips staging areas
└── src/                 ← the app source tree (bundled into ../index.html)
    ├── index.html
    ├── css/style.css        ← lithograph look, paper grain, evening mode
    └── js/
        ├── engine.js        ← pure rules engine (seeded, config-driven,
        │                       RNG-state snapshot for save/resume)
        ├── editions.js      ← the rule-text configs + card texts
        ├── bury.js          ← AUTO-GENERATED (make_bury_js.py):
        │                       the «Буры» hand-coloured raster plates
        ├── gallery.js       ← AUTO-GENERATED: the FULL archival photo set
        │                       (55 photos, 10 groups). NEVER pushed to the
        │                       public repo — prepare_public_repo.py swaps it
        │                       for the filtered module (see graft-registry)
        ├── timeline.js      ← 23-edition chronology with trilingual notes
        ├── i18n.js          ← EN / RU / NL
        └── ui.js            ← hot-seat table, halls, compare, lab, tooltips
```

> **Workshop archive.** The art-pipeline dev tools (`design_lab*.html`,
> `lab_*.html`, `previews/`, `crops/`, the old `src_lab/` tree) rest in an
> external archive outside this repo. Every pick they produced is already
> spliced 1:1 into `src/js/` (the bury plates) and described above.

## Local build

```bash
pip install rjsmin rcssmin          # optional, minified artifact
npm install terser                  # optional, deeper JS minification
python3 scripts/build_singlefile.py             # full archival build → index.html
python3 scripts/build_singlefile.py --clean     # rights-cleared build (node needed)
python3 scripts/build_singlefile.py --readable  # debug artifact
python3 scripts/audit_clean.py                  # release gate on the clean build
```

Code and CSS are minified; the embedded photographs are never touched
(byte-identical to the source scans). The **clean build** swaps
`src/js/gallery.js` for the filtered module from `data/graft-queue.json`:
third-party photographs and art protected until 2049 become honest dashed
placeholders — see `docs/graft-registry.md`. `audit_clean.py` is the release
gate: it refuses to sign off if a single withheld byte leaks into the build.

## Deploy (GitHub Pages)

The repo is static-host ready (no server, build step optional — the built
`index.html` can also be committed directly):

1. **Export the public tree first** — never push the working folder (it holds
   the full 55-photo archival gallery, including third-party photographs):
   ```bash
   python3 scripts/prepare_public_repo.py      # → ../boerenschroom-public/
   ```
2. Create a repository on GitHub and push **that export** as its root:
   ```bash
   cd ../boerenschroom-public
   git init -b main && git add -A && git commit -m "Boerenschroom v1.4.4 (clean build)"
   git remote add origin https://github.com/Latitude-53/boerenschroom.git
   git push -u origin main
   ```
   No git at hand? Open `github.com/Latitude-53/boerenschroom/upload/main` in
   the browser and drag-and-drop the whole `boerenschroom-public` folder —
   GitHub preserves the subpaths.
3. Nothing to configure by hand: the first successful run of
   `.github/workflows/pages.yml` enables Pages automatically
   (`actions/configure-pages`, `enablement: true`). Watch it under
   **Actions → Build & deploy to GitHub Pages**.
4. The included workflow (`.github/workflows/pages.yml`) builds the single
   file and publishes on every push (or run it manually via
   *Actions → Build & deploy to GitHub Pages → Run*).

- Game: `https://latitude-53.github.io/boerenschroom/` (the build IS the entry point)
- Landing: `https://latitude-53.github.io/boerenschroom/landing.html`
- Dossier: `https://latitude-53.github.io/boerenschroom/docs/dossier/index.html`

> Alternative (zero CI): in *Settings → Pages* choose **Deploy from a
> branch → main / (root)**. The committed `index.html` is served as-is.
> The exported tree already contains the rights-cleared `index.html` and the
> filtered `src/js/gallery.js`, so every rebuild inside it (CI included)
> reproduces the clean build automatically.
> After the site is live, replace the relative `og:image` in `src/index.html`
> with the absolute URL `https://latitude-53.github.io/boerenschroom/og-image.jpg`
> (Facebook requires absolute; Telegram/X resolve relative fine).

**Grafting consented material later** — when a rights holder replies, one
command re-unlocks its group and the export refreshes:

```bash
python3 scripts/graft.py unlock EN-B --note "e-mail, 20 Dec 2026"
python3 scripts/build_singlefile.py --clean
python3 scripts/prepare_public_repo.py   # commit & push the export again
```

Full walkthrough (incl. brand-new scans via `data/graft/manifest.json`):
`docs/graft-registry.md`.

## Contributing archival data

Found a version, a museum record, an auction listing, a scan? Add an entry to
`data/sources.json` (one JSON object per source) and/or `data/editions.json`,
open a PR or an issue. Fields are documented inline in the files.

## Credits & photo attribution

The photo corpus (55 shots, 10 edition groups in the archival timeline
gallery; the public build embeds the rights-cleared 25) belongs to the people
and institutions who documented the surviving sets:

- **Fred Horn** — photos of the c. 1890 Kasteelmuseum Slot Zuylen set
  (spellenlab 44324) and the article that started the reconstruction
  (*AGPI Quarterly* Vol. 8 No. 1, 2024);
- **Jan van Delden** — photos of the 1918 J. W. Spier & Söhne set
  (spellenlab 44991);
- **Eddy Raymann & Mijndert Anker** — photos of the 1925 Spear's set
  (spellenlab 42509);
- **spellenlab (VIVES)** — records and photography of № 34287 (1915 box),
  № 43998 (Koster Bussum 1942), № 43997 (Wat nood 1942), № 17789 (Egel 1965);
- collections of **Sjoerd Stevan** → Museum Havezate Mensinge (Roden);
- **Museum De Lakenhal** (Leiden) — inv. 5824, the 1874 Koster set.

Per-edition transcriptions and provenance details: `docs/editions/*.md`;
full source registry: `data/sources.json`; per-image rights matrix:
**`CREDITS.md`**. Museum and collector photographs remain the property of
their makers — in the archival build they are embedded at modest resolution
with full credit, for non-commercial research and education; in the public
clean build they are withheld pending written consent. A rights holder who
wants an image removed gets it removed the same day (one repository issue is
enough). Ready-to-send courtesy letters for everyone named above:
`docs/legal/courtesy-letters.md`.

## Licenses

- **Code**: MIT (see `LICENSE`).
- **Docs & data** (`docs/`, `data/`, README, CREDITS): CC BY-SA 4.0.
- **Historical artwork** (c. 1840–1942, authors unknown): public domain;
  game mechanics are not copyrightable. Literal texts and card art of the
  1965 and 1984 editions may still be protected and are quoted as short,
  credited research transcriptions (Art. 15a Dutch Copyright Act) — removed
  on request.
- **Redrawn card plates** (the "Buren" deck, AI-assisted style study after
  the c. 1890 sheet) and UI engravings: project artwork, CC BY-SA 4.0.
- **Third-party photographs**: © their museums, archives and photographers
  (see `CREDITS.md`). The public clean build embeds none of them; the
  archival build uses them strictly for non-commercial research and
  education with full credit — and they are removed on the rights holder's
  first request.
- The project is a fan-made museum study, not affiliated with or endorsed
  by any of the museums, archives or rights holders above.

---

## О проекте (RU)

![Вестибюль — русский интерфейс](docs/screenshots/ru-vestibule.png)

Цифровая реконструкция и HTML-симулятор **Boerenschroom** («Крестьянский
трепет») — старинной нидерландской игры ~1840 года, сатиры на налоговую машину
и, по определению историка игр Фреда Хорна, **первой настольной игры-«протеста»**.
Восемь карт-ролей (чиновники и два крестьянина — Бартел и Симен), две
специальные кости с буквами **B** и **S** и «пустыми» гранями *niet*, общий
банк: чиновники кормятся из него, крестьяне платят налоги, а при выпадении
обеих букв разом наступает «boerenschroom» — налоги растут.

**Что здесь лежит:** реестр всех известных источников и изданий
(`data/`), иллюстрированное досье (`docs/dossier/index.html`), экспертизы
изданий 1874, ок. 1890 и 1918 годов (`docs/editions/`), реконструкция правил ст. 1–6
с псевдокодом и реестром спорных мест (`docs/rules/rules.md`).

**Чистая сборка:** публичный репозиторий вшивает только снимки с ясными
правами (25 из 55 архивных) — остальное честно помечено «фотографии удержаны
до согласия правообладателей» и вернётся по письменным согласиям
(`docs/graft-registry.md`, письма — `docs/legal/courtesy-letters.md`).
Проверка целостности: `python3 scripts/audit_clean.py`.

**Как помочь:** кидайте ссылки на архивные версии, музейные карточки, аукционные
лоты — пополняем `data/*.json` и досье.

## Over het project (NL)

Digitale reconstructie en HTML-simulator van **Boerenschroom**, het oude
Nederlandse kansspel uit circa 1840 — satirisch spel over de belastingontvanger
en de arme boeren Bartel en Sijmen, volgens games-historicus Fred Horn het eerst
bekende "protestspel". Alle bekende bronnen en uitgaven staan in `data/`, de
geïllustreerde documentatie in `docs/dossier/index.html`, de spelregels
(st. 1–6, pseudocode, open vragen) in `docs/rules/rules.md`.

**De clean build:** de openbare repository bevat alleen fotografie met
duidelijke rechten (25 van de 55 archiefbeelden) — de rest is eerlijk
gemarkeerd als "ingetrokken tot toestemming" en keert terug bij schriftelijk
consent (`docs/graft-registry.md`, brieven in
`docs/legal/courtesy-letters.md`). Integriteitscheck:
`python3 scripts/audit_clean.py`.
