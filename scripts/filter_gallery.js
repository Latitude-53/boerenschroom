#!/usr/bin/env node
/* Boerenschroom — clean-build gallery filter.
 *
 * Reads src/js/gallery.js (full archival set: 55 photos / 10 groups) and
 * data/graft-queue.json, then writes a rights-cleared gallery module:
 *   - groups listed in keep_groups pass through unchanged;
 *   - groups listed in cut_groups keep only grafted items and carry a
 *     `withheld: {n, partial}` flag that the UI renders as a placeholder;
 *   - the lightbox fallback credit becomes the neutral queue fallback_credit.
 *
 * The output is JSON-safe JS with the same BSGallery API as gallery.js,
 * so both the full and the clean build run on identical ui.js code.
 *
 * Usage: node scripts/filter_gallery.js [<out-file>]
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = process.argv[2] || path.join(ROOT, 'build', 'gallery.clean.js');
const G = require(path.join(ROOT, 'src', 'js', 'gallery.js'));
const Q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'graft-queue.json'), 'utf8'));

const grafted = new Set((Q.grafted || []).map(g => g.id));
const cut = new Map((Q.cut_groups || []).map(g => [g.ed, g]));
const groupOf = {};
(G.GROUPS || []).forEach(gr => (gr.items || []).forEach(id => { groupOf[id] = gr.ed; }));

/* sanity: queue must reference real ids / real groups */
const allIds = new Set(Object.keys(G.ITEMS || {}));
(Q.cut_groups || []).forEach(cg => {
  if (!G.GROUPS || !G.GROUPS.some(g => g.ed === cg.ed)) console.warn('queue: unknown group id:', cg.ed);
  (cg.items || []).forEach(id => {
    if (!allIds.has(id) && !grafted.has(id)) console.warn('queue: unknown item id:', id);
    if (!allIds.has(id) && grafted.has(id)) console.warn('queue: item grafted but missing from gallery.js:', id);
  });
});
(Q.keep_groups || []).forEach(ed => {
  if (!G.GROUPS || !G.GROUPS.some(g => g.ed === ed)) console.warn('queue: unknown keep group:', ed);
});

const ITEMS = {};
let kept = 0, withheld = 0;
Object.keys(G.ITEMS || {}).forEach(id => {
  const gid = groupOf[id];
  const cg = gid && cut.get(gid);
  if (cg && !grafted.has(id)) { withheld++; return; }
  ITEMS[id] = G.ITEMS[id];
  kept++;
});

const GROUPS = (G.GROUPS || []).map(gr => {
  const cg = cut.get(gr.ed);
  if (!cg) return gr;
  const items = (gr.items || []).filter(id => ITEMS[id]);
  const hidden = (gr.items || []).length - items.length;
  if (hidden <= 0) return gr;                    /* fully grafted back */
  const ng = { ed: gr.ed, credit: gr.credit, items };
  ng.withheld = { n: hidden, partial: items.length > 0 };
  return ng;
});

const nWithheldGroups = GROUPS.filter(g => g.withheld).length;
const banner =
  '/* Boerenschroom — CLEAN gallery (' + kept + ' photos, ' + GROUPS.length + ' groups, ' +
  nWithheldGroups + ' groups withheld).\n' +
  ' * Filtered from the full archival gallery.js by scripts/filter_gallery.js\n' +
  ' * per data/graft-queue.json — DO NOT EDIT BY HAND.\n' +
  ' * Withheld pending rights-holder consent: ' + withheld + ' photos.\n' +
  ' * ========================================================================= */\n';

const body =
  '(function (root) {\n' +
  "  'use strict';\n" +
  '  const ITEMS = ' + JSON.stringify(ITEMS) + ';\n' +
  '  const GROUPS = ' + JSON.stringify(GROUPS, null, 1) + ';\n' +
  '  const API = { ITEMS, GROUPS };\n' +
  '  API.CREDIT = ' + JSON.stringify(Q.fallback_credit || G.CREDIT) + ';\n' +
  "  if (typeof module !== 'undefined' && module.exports) module.exports = API;\n" +
  "  else root.BSGallery = API;\n" +
  "})(typeof self !== 'undefined' ? self : this);\n";

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, banner + body, 'utf8');
console.log('clean gallery: ' + OUT);
console.log('  photos kept: ' + kept + ' / ' + (kept + withheld) + '   withheld: ' + withheld +
            '   groups withheld: ' + nWithheldGroups);
