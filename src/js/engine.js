/* =========================================================================
 * Boerenschroom — rules engine — RELEASE v1.0.0 (engine lineage v1.3)
 * Pure JS, no DOM. Parameterized by edition (see editions.js / rules.md §7).
 * All PROVISIONAL/OPEN readings are exposed as config switches so the
 * simulation lab (phase 3) can A/B test them.
 * ENGINE_VERSION is the release stamp; the future lobby (v1.2) uses it for
 * client/protocol version negotiation.
 *
 * Ruleset sources: docs/rules/rules.md (Art. 1–6, OQ-1 … OQ-28);
 * original texts: Koster 1874 booklet, Slot Zuylen leaf c. 1890,
 * Spier/Bavaria leaf 1918, hybrid-box leaf 1915 (spellenlab 34287).
 * ========================================================================= */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.BSEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ---------------- release stamp ----------------
   * One version track for the whole app (engine + editions + UI).
   * Bump on any rules/config change: the online lobby (v1.2) refuses to
   * pair clients with different versions. */
  const ENGINE_VERSION = '1.4.4';   // v1.4.4: релизный аудит — мёртвые стили подметены (136 правил),
                                    // все 71 встроенных скана переупакованы пиксельно-идентично (jpegtran,
                                    // progressive, хэш-пруф), .gitignore, правовой уголок в зале 06, CREDITS.md;
                                    // волна 5 (v1.4.3) — 23 улучшения каталога: стол, залы, зачистка; v1.4.2: зал 04 — лица,
                                    // мешок монет вместо «штурвала», цеп у края, штриховка, дрейф имени без дубля,
                                    // честная шапка «по листу ок. 1890» + гипотеза 1840 в зале 06
                                    // v1.4.1: UI-фиксы — кубы крутятся (двойной showDice убил ран-ап),
                                    // шаги хода с чернилами места, дубль кассы снят, ровная гайка,
                                    // лестница цен в одну строку, компакт 577px в бюджете
                                    // v1.3.2: seat-aware farmer claims (fat purse undercuts the table), honest claim hint × tax level
                                    // v1.3.1: stale-call guards on auction API (UI race), farmer claim floor ≥ 1
                                    // v1.3.0: Galton cabinet lab — per-game onGame feed + Wilson CI in engine
                                    // photo-audit 2026-11: scan-exact editions (1874/1942 triggers, 1965 full, taxNames)

  /* ---------------- seeded RNG (mulberry32) ---------------- */
  function mulberry32(seed) {
    let a = seed >>> 0;
    const f = function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    f.state = function () { return a; };
    f.setState = function (v) { a = v >>> 0; };
    return f;
  }
  function makeRng(seed) {
    const r = mulberry32(seed);
    const rng = {
      next: r,
      int: (n) => Math.floor(r() * n),
      pick: (arr) => arr[Math.floor(r() * arr.length)],
      range: (lo, hi) => lo + Math.floor(r() * (hi - lo + 1))
    };
    /* state snapshot for localStorage save/resume (UI layer) */
    rng.snapshot = function () {
      return (r.state != null) ? 'a?=' + r.state() : 'a?';
    };
    rng.restore = function (snap) {
      if (typeof snap === 'string' && snap.slice(0, 3) === 'a?=' && r.setState) r.setState(+snap.slice(3));
    };
    return rng;
  }

  /* ---------------- dice ----------------
   * DIE_B: [B, 1, 2, 3, niet, niet]   DIE_S: [S, 4, 5, 6, niet, niet]
   * OQ-17: split layout confirmed for 1890 (cards №3/№4 tables) and by the
   * porcelain dice of Openluchtmuseum Het Hoogeland (object 08563).
   * Variant 'dual' (Blazer & Metz record: "op elke dobbelsteen ... B en S")
   * kept for A/B: each die [B, S, 1, 2, 3, niet]; eyes = sum of pips. */
  const DIE_B = ['B', 1, 2, 3, 'niet', 'niet'];
  const DIE_S = ['S', 4, 5, 6, 'niet', 'niet'];
  const DIE_DUAL = ['B', 'S', 1, 2, 3, 'niet'];

  function rollDice(rng, cfg) {
    let db, ds;
    if (cfg.diceLayout === 'dual') {
      db = DIE_DUAL[rng.int(6)];
      ds = DIE_DUAL[rng.int(6)];
      return {
        db, ds,
        hasB: db === 'B' || ds === 'B',
        hasS: db === 'S' || ds === 'S',
        eyes: (typeof db === 'number' ? db : 0) + (typeof ds === 'number' ? ds : 0),
        blanks: (db === 'niet') + (ds === 'niet')
      };
    }
    db = DIE_B[rng.int(6)];
    ds = DIE_S[rng.int(6)];
    return {
      db, ds,
      hasB: db === 'B',
      hasS: ds === 'S',
      eyes: (typeof db === 'number' ? db : 0) + (typeof ds === 'number' ? ds : 0),
      blanks: (db === 'niet') + (ds === 'niet')
    };
  }

  /* ---------------- helpers ---------------- */
  function payTo(g, fromIdx, toIdx, amount) {
    if (fromIdx == null || toIdx == null) return 0;
    const from = g.players[fromIdx], to = g.players[toIdx];
    const a = Math.min(from.purse, amount);   // OQ-8: pay what you have
    from.purse -= a; to.purse += a;
    return a;
  }
  function drawFromPot(g, toIdx, amount) {
    if (toIdx == null) return 0;
    const to = g.players[toIdx];
    const a = Math.min(g.pot, amount);
    g.pot -= a; to.purse += a;
    g.stats.potDrawn += a;
    return a;
  }
  function holder(g, card) {
    const p = g.players.find(pl => pl.cards.indexOf(card) >= 0);
    return p ? p.i : null;
  }
  function log(g, key, params) { g.log.push({ key, params: params || {} }); }

  /* ---------------- game creation (Art. 1) ---------------- */
  function createGame(cfg, players, seed) {
    const rng = makeRng(seed);
    const stake = Array.isArray(cfg.stake)
      ? cfg.stake[0] + Math.floor(rng.next() * (cfg.stake[1] - cfg.stake[0] + 1))
      : cfg.stake;
    /* OQ-29: chips a player brings. The leaf usually fixes only the ante,
     * so 50 stays PROVISIONAL — EXCEPT Egel 1965, where the 180-fiche bank
     * is «onder de spelers gelijkelijk verdeeld» (photo audit). */
    const pocket = cfg.pocketPool
      ? Math.max(stake, Math.floor(cfg.pocketPool / players.length))
      : (cfg.pocket || 50);
    const g = {
      cfg, seed, rng,
      stake, pocket, startPurse: pocket - stake,
      turn: 0,
      phase: 'auction-officials',
      pot: 0, taxLevel: 1, endgame: false,
      throws: 0, schroomEvents: 0,
      players: players.map((p, i) => ({
        i, name: p.name, kind: p.kind,
        purse: pocket,
        cards: [], wonPot: false
      })),
      auction: null, log: [],
      stats: { taxesPaid: 0, potDrawn: 0, farmerTaxes: { bartel: 0, sijmen: 0 }, ontvangerIncome: 0, farmerComp: 0 }
    };
    g.players.forEach(p => { g.pot += stake; p.purse -= stake; });
    log(g, 'ante', { stake: g.stake, pot: g.pot });
    startOfficialAuction(g, officialOrder(cfg)[0]);
    return g;
  }

  /* ---------------- lot order & the Receiver's buying lock ----------------
   * OQ-37 (photo audit, Egel 1965): «Degene die de ontvanger gekocht heeft
   * mag geen klerk, veldwachter of één van de twee boeren kopen». Since the
   * Clerk and Constable are sold from the same six-card lot, the operative
   * reading sells the Ontvanger card FIRST; all other editions keep the
   * numeric 1→6 order. */
  function officialOrder(cfg) {
    return cfg.ontvangerFirst ? [6, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5, 6];
  }
  /* the Receiver-card holder may not buy the locked offices (klerk, veldwachter)
   * in editions with cfg.auctionLock; the farmer cards are already barred by
   * the Art. 2 NB check in claimFarmer. */
  function isLockedBid(g, card, playerIdx) {
    const lock = g.cfg.auctionLock;
    if (!lock || !lock.length) return false;
    const key = card === 2 ? 'klerk' : card === 5 ? 'veldwachter' : null;
    if (!key || lock.indexOf(key) < 0) return false;
    return holder(g, 6) === playerIdx;
  }

  /* ---------------- auction (Art. 2) ---------------- */
  function startOfficialAuction(g, card) {
    g.auction = {
      kind: 'official', card,
      bids: {}, highest: 0, highestBy: null,
      done: [], passed: [],
      /* v1.4.0 (B2 «лестница цен»): кто-когда встал на ступень — запись
       * торга в порядке событий: {pl, v} ставка, {pl, pass, at} пас
       * с ценой на момент паса. Едет в сохранении вместе с g. */
      trail: []
    };
    log(g, 'auctionStart', { card });
  }
  function bidOfficial(g, playerIdx, amount) {
    /* v1.3.1 guard: a stale call after the lot already closed must not
     * crash on the vanished auction (UI race, double click) */
    if (!g.auction || g.auction.kind !== 'official') return;
    /* OQ-37 (1965): a locked bid is folded into a pass, so a scripted call
     * can neither smuggle the purchase through nor strand the auction. */
    if (isLockedBid(g, g.auction.card, playerIdx)) { passOfficial(g, playerIdx); return; }
    /* OQ-31a (equal bids): only a STRICTLY higher bid displaces the standing
     * bidder, so on equal bids the FIRST bidder keeps the lot — the table
     * reading of a 19th-c. opbod auction ("wie geeft meer?" was already
     * answered once; the re-offer only opens to a raised bid). */
    const a = g.auction;
    a.bids[playerIdx] = amount;
    if (amount > a.highest) { a.highest = amount; a.highestBy = playerIdx; }
    if (a.done.indexOf(playerIdx) < 0) a.done.push(playerIdx);
    a.trail.push({ pl: playerIdx, v: amount });            // v1.4.0: след торга для лестницы
    if (a.trail.length > 40) a.trail.shift();
  }
  function passOfficial(g, playerIdx) {
    if (!g.auction || g.auction.kind !== 'official') return;   // v1.3.1 stale-call guard
    const a = g.auction;
    if (a.passed.indexOf(playerIdx) < 0) a.passed.push(playerIdx);
    if (a.done.indexOf(playerIdx) < 0) a.done.push(playerIdx);
    a.trail.push({ pl: playerIdx, pass: 1, at: a.highest }); // v1.4.0: «стоял при цене N»
    if (a.trail.length > 40) a.trail.shift();
  }
  function closeOfficialAuction(g) {
    const a = g.auction, card = a.card;
    let winner = a.highestBy, price = a.highest;
    if (winner == null) {
      /* OPEN QUESTION (rules.md OQ-13/§6): the leaves say nothing about a lot
       * nobody bid on. Config switch, PROVISIONAL:
       *  'lapse'     (default) — the card drops out of the game;
       *  'firstFree' — goes free to the first player who did NOT pass. */
      const mode = g.cfg.unsoldOfficial || 'lapse';
      if (mode === 'firstFree') {
        const rest = g.players.filter(p => a.passed.indexOf(p.i) < 0);
        if (rest.length) { winner = rest[0].i; price = 0; }
      }
      if (winner == null) log(g, 'officialLapse', { card });
    }
    if (winner != null && price > 0) {
      const w = g.players[winner];
      const paid = Math.min(w.purse, price);
      w.purse -= paid; g.pot += paid;
      log(g, 'officialSold', { card, player: winner, price: paid });
    } else if (winner != null) {
      log(g, 'officialFree', { card, player: winner });
    }
    if (winner != null) g.players[winner].cards.push(card);
    g.auction = null;
    const order = officialOrder(g.cfg);
    const idx = order.indexOf(card);
    if (idx >= 0 && idx < order.length - 1) startOfficialAuction(g, order[idx + 1]);
    else { g.phase = 'auction-farmers'; startFarmerClaim(g, 7); }
  }

  function startFarmerClaim(g, card) {
    g.auction = { kind: 'farmer', card, claims: {}, submitted: [], trail: [] };
    log(g, 'farmerClaimStart', { card });
  }
  function claimFarmer(g, playerIdx, claim) {
    if (!g.auction || g.auction.kind !== 'farmer') return;     // v1.3.1 stale-call guard
    const a = g.auction;
    /* Art. 2 NB: the Ontvanger may not take a Peasant card. The UI and the
     * bots already respect this; enforce it at the engine API level too so
     * a scripted call cannot smuggle the claim through. */
    if (holder(g, 6) === playerIdx) { skipFarmer(g, playerIdx); return; }
    a.trail.push({ pl: playerIdx, v: claim });
    a.claims[playerIdx] = claim;
    if (a.submitted.indexOf(playerIdx) < 0) a.submitted.push(playerIdx);
  }
  function skipFarmer(g, playerIdx) {
    if (!g.auction || g.auction.kind !== 'farmer') return;     // v1.3.1 stale-call guard
    const a = g.auction;
    if (a.submitted.indexOf(playerIdx) < 0) a.submitted.push(playerIdx);
    a.trail.push({ pl: playerIdx, skip: 1 });                  // v1.4.0: след торга
  }
  function closeFarmerClaim(g) {
    const a = g.auction;
    g.potAtClaim = g.pot;                 // visible pot the claims were voiced over
    const entries = Object.keys(a.claims).map(k => ({ i: +k, claim: a.claims[k] }));
    let winner = null;
    if (entries.length) {
      /* least demanding wins; on EQUAL claims (OQ-31b) the FIRST VOICED
       * claim takes the peasants — at an afslag auction the lot goes to
       * whoever named the price first, not to chance. Submission order is
       * recorded in a.submitted; seat order remains the last resort. */
      const ord = (i) => {
        const k = a.submitted.indexOf(i);
        return (k >= 0 ? k : 99) * 100 + i;   // voiced order, then seat
      };
      entries.sort((x, y) => x.claim - y.claim || ord(x.i) - ord(y.i));
      winner = entries[0];
    } else {
      /* OPEN QUESTION: nobody claimed the peasants. PROVISIONAL switch:
       *  'firstFree' (default) — free to the first eligible player;
       *  'lapse'               — peasants drop out of the game. */
      const mode = g.cfg.farmerUnwanted || 'firstFree';
      if (mode === 'firstFree') {
        const cand = g.players.filter(p => p.cards.indexOf(6) < 0);
        if (cand.length) winner = { i: cand[0].i, claim: 0 };
      }
      log(g, 'farmerUnwanted', { card: a.card });
    }
    if (winner) {
      /* OQ-32: the pot pays the compensation, so a claim can never drain it
       * below zero — the draw is capped at what the pot actually holds. If
       * the pot empties HERE the satire ends at the auction table: the
       * farmer drew the last coins, the game is over (rules.md §8.3, and
       * Art. 6 read at an empty pot — there is nothing left to fight over). */
      const comp = drawFromPot(g, winner.i, Math.max(0, winner.claim));
      g.players[winner.i].cards.push(a.card);
      g.stats.farmerComp += comp;
      log(g, 'farmerAssigned', { card: a.card, player: winner.i, compensation: comp, claim: winner.claim });
      if (g.pot === 0) {
        log(g, 'potWon', { player: winner.i, pot: 0 });
        finishGame(g, winner.i);
        g.auction = null;
        return;
      }
    }
    g.auction = null;
    if (a.card === 7) startFarmerClaim(g, 8);
    else {
      g.phase = 'play';
      const b = holder(g, 3);
      g.turn = b != null ? b : 0;          // Art. 3: Burgemeester throws first
    }
  }

  /* ---------------- pot-drain / win check ---------------- */
  /* 1874: "dan ontvangt hij dien en is het spel uit" — a draw that empties the
   * pot exactly ENDS the game. Who takes the last chips and who WINS are two
   * different questions (rules.md §3, OQ-7):
   *   · the LAST TAKER (potTaker) sweeps the final coins — that is the payout
   *     reading confirmed for 1874;
   *   · the WINNER is the RICHEST player at the moment the bank is emptied
   *     (rules.md §3, PROVISIONAL) — the satire crowns the fattest purse,
   *     not a lucky exact roll. Config switch `winRule`:
   *      'richest'   (default) — winner = deepest purse at game end;
   *      'lastTaker'           — A/B for the lab: winner = last taker. */
  function richestIdx(g) {
    let best = 0;
    for (let i = 1; i < g.players.length; i++) {
      if (g.players[i].purse > g.players[best].purse) best = i;
    }
    return best;
  }
  function finishGame(g, takerIdx) {
    if (takerIdx != null) {
      g.players[takerIdx].wonPot = true;   // "took the (last of the) pot"
      g.potTaker = takerIdx;
    }
    const rule = g.cfg.winRule || 'richest';
    g.winner = (rule === 'lastTaker' && g.potTaker != null) ? g.potTaker : richestIdx(g);
    g.phase = 'over';
    log(g, 'gameOver', { winner: g.winner, rule });
  }
  function checkPotEmpty(g) {
    if (g.pot !== 0) return false;
    const last = g.log[g.log.length - 1];
    if (!last) return false;
    let benef = null;
    if (last.key === 'throwerDraws') benef = last.params.player;
    else if (last.key === 'officialDraws') benef = holder(g, last.params.official);
    else if (last.key === 'ontvangerDraws') benef = holder(g, 6);
    if (benef == null) return false;
    log(g, 'potWon', { player: benef, pot: 0 });
    finishGame(g, benef);
    return true;
  }

  /* ---------------- one throw (Art. 3–6) ---------------- */
  function doThrow(g) {
    if (g.phase === 'over') return null;
    const rng = g.rng;
    const thrower = g.turn;
    const r = rollDice(rng, g.cfg);
    g.throws++;
    const ev = { thrower, db: r.db, ds: r.ds, eyes: r.eyes, blanks: r.blanks, kind: 'none' };

    /* ---- ENDGAME (Art. 6): the six cards and the letters lapse ---- */
    if (g.endgame) {
      if (g.pot <= 0) {              // insurance: empty pot in endgame → game over
        finishGame(g, null);         // winner = richest (see finishGame / OQ-7)
        ev.kind = 'potWon';
        return ev;
      }
      if (r.eyes === g.pot) {
        /* OQ-7 (1874): exact throw → thrower takes the whole pot and the
         * game ends. The crown still goes to the deepest purse. */
        const won = g.pot;
        g.players[thrower].purse += won; g.pot = 0;
        log(g, 'potWon', { player: thrower, pot: won });
        finishGame(g, thrower);
        ev.kind = 'potWon';
        return ev;
      }
      /* 1965 photo audit: a thrown letter NOW COUNTS AS BLANK — the Klerk's
       * per-face fee charges letter faces too (photo audit). */
      const egLettersBlank = !!(g.cfg.endgame && g.cfg.endgame.lettersCountBlank);
      const blankFaces = r.blanks + (egLettersBlank && (r.hasB || r.hasS) ? 1 : 0);
      if (r.eyes === 0) {
        /* 1965: «De klerk krijgt van iedereen een fiche» — no eyes on the
         * dice (a letter counts as blank, so [B□]/[□S] qualify too): the
         * WHOLE table pays the Klerk a flat penning. */
        if (g.cfg.endgame && g.cfg.endgame.klerkAllPay) {
          const kl = holder(g, 2);
          if (kl != null) {
            const payers = [];
            let fee = 0;
            g.players.forEach(pl => { if (pl.i !== kl) { fee += payTo(g, pl.i, kl, 1); payers.push(pl.i); } });
            log(g, 'klerkAllFee', { player: thrower, to: kl, amount: fee, payers: payers });
          }
        }
        ev.kind = 'niet';
      } else if (r.eyes > g.pot) {
        const adv = holder(g, 1);
        const excess = r.eyes - g.pot;
        const paid = adv != null ? payTo(g, thrower, adv, excess) : 0;
        log(g, 'advocaatFee', { player: thrower, amount: paid });
        ev.kind = 'advocaatFee';
      } else if (g.cfg.endgame && g.cfg.endgame.underdraw) {
        const drew = drawFromPot(g, thrower, r.eyes);
        log(g, 'underdraw', { player: thrower, amount: drew });
        ev.kind = 'underdraw';
        if (checkPotEmpty(g)) { ev.kind = 'potWon'; return ev; }
      } else {
        log(g, 'underdrawNone', { player: thrower });
        ev.kind = 'underdraw';
      }
      /* Family endgame fee (1890: «1 per niet, van den werper») — opt-in via
       * klerkPerBlank. The 1965 lid knows ONLY the flat «De klerk krijgt van
       * iedereen een fiche» on eyeless throws, so its config sets the flag
       * false; keeping the fee ungated leaked the family reading into 1965
       * (v1.2.1 photo-audit fix, caught by the scripted scan battery). */
      if (g.cfg.endgame && g.cfg.endgame.klerkPerBlank && r.eyes > 0 && blankFaces > 0) {
        const kl = holder(g, 2);
        if (kl != null) {
          const paid = payTo(g, thrower, kl, blankFaces);
          log(g, 'klerkFee', { player: thrower, amount: paid });
        }
      }
      nextTurn(g);
      return ev;
    }

    /* ---- BOERENSCHROOM (Art. 5 NB) ----
     * The schroom event RAISES the tax level and is announced by the
     * Veldwachter; the throw itself then still resolves under Art. 4/5
     * (letters pay their officials; a lettered niet is paid by the farmer
     * at the NEW level). Previously this branch returned early, which
     * starved the peasants of every niet+letter throw under the
     * 'letteredNiet' trigger reading (koster-1874) — farmers never paid a
     * single penning. For 'bothLetters' the fall-through is a no-op:
     * [B][S] shows neither eyes nor niet faces. */
    const trig = g.cfg.boerenschroom ? g.cfg.boerenschroom.trigger : 'bothLetters';
    const both = r.hasB && r.hasS;
    const lettered = r.blanks > 0 && (r.hasB || r.hasS);
    let schroomFired = false;
    if (both || (!both && trig === 'letteredNiet' && lettered)) {
      g.taxLevel += 1;
      g.schroomEvents++;
      schroomFired = true;
      const vw = holder(g, 5);
      let fee = 0;
      if (vw != null) {
        g.players.forEach(p => { if (p.i !== vw) fee += payTo(g, p.i, vw, 1); });
      }
      log(g, 'boerenschroom', { player: thrower, taxLevel: g.taxLevel, announcer: vw, fee });
    }

    /* ---- endgame trigger: more eyes than chips in the pot (Art. 6).
     * Fires BEFORE any draw: the over-thrower draws nothing and pays the
     * excess to the Advocaat ("van den werper"); letters lapse at once. ---- */
    if (r.eyes > 0 && r.eyes > g.pot) {
      g.endgame = true; g.phase = 'endgame';
      log(g, 'endgameStart', { player: thrower, pot: g.pot, eyes: r.eyes });
      const excess = r.eyes - g.pot;
      const adv = holder(g, 1);
      if (adv != null && excess > 0) {
        const paid = payTo(g, thrower, adv, excess);
        log(g, 'advocaatFee', { player: thrower, amount: paid });
      }
      /* same opt-in gate as the endgame fee above (v1.2.1): on the transition
       * throw the per-blank Klerk fee is a family reading; 1965 pays only the
       * advocaat excess per its lid. */
      if (g.cfg.endgame && g.cfg.endgame.klerkPerBlank &&
          (r.blanks > 0 || (g.cfg.endgame.lettersCountBlank && (r.hasB || r.hasS)))) {
        const kl = holder(g, 2);
        if (kl != null) {
          const faces = r.blanks + (g.cfg.endgame.lettersCountBlank && (r.hasB || r.hasS) ? 1 : 0);
          const paid = payTo(g, thrower, kl, faces);
          log(g, 'klerkFee', { player: thrower, amount: paid });
        }
      }
      ev.kind = 'endgameStart';
      nextTurn(g);
      return ev;
    }

    /* ---- letters + eyes (Art. 4) ---- */
    if (r.eyes > 0 && (r.hasB || r.hasS)) {
      const card = r.hasB ? 3 : 4;
      const off = holder(g, card);
      if (off != null) {
        const drew = drawFromPot(g, off, r.eyes);
        log(g, 'officialDraws', { player: thrower, official: card, amount: drew });
      }
      ev.kind = 'officialDraws';
      if (checkPotEmpty(g)) { ev.kind = 'potWon'; return ev; }
    } else if (r.eyes > 0) {
      const drew = drawFromPot(g, thrower, r.eyes);
      log(g, 'throwerDraws', { player: thrower, amount: drew });
      ev.kind = 'throwerDraws';
      if (checkPotEmpty(g)) { ev.kind = 'potWon'; return ev; }
    } else if (r.blanks > 0 && g.cfg.ontvangerDrawPerBlank) {
      /* OQ-21 reading B (Horn's translation): Ontvanger milks the pot */
      const on = holder(g, 6);
      if (on != null) {
        const d = drawFromPot(g, on, r.blanks);
        log(g, 'ontvangerDraws', { player: thrower, amount: d });
      }
      ev.kind = 'ontvangerDraws';
      if (checkPotEmpty(g)) { ev.kind = 'potWon'; return ev; }
    }

    /* ---- niet taxes (Art. 5) ---- */
    if (r.blanks > 0) {
      const on = holder(g, 6);
      const scope = g.cfg.nietScope || 'doubleBlank';
      const isDoubleBlank = r.blanks === 2;
      const letterHere = r.hasB || r.hasS;
      /* taxed under 'anyNiet': every niet face; under 'doubleBlank':
       * [□□] and [□letter] only — [□number] stays an ordinary draw (OQ-16). */
      const taxed =
        (scope === 'anyNiet') ||
        (scope === 'doubleBlank' && (isDoubleBlank || letterHere));
      if (taxed) {
        /* 1965 photo audit: «Worden er helemaal geen punten geworpen dan
         * ontvangt de ontvanger van alle medespelers 1 fiche» — the WHOLE
         * table pays the Receiver a flat penning; the head tax never rises
         * (the BS raise lifts only the farmers' tax). */
        if (isDoubleBlank && g.cfg.personeelAllPay && on != null) {
          const payers = [];
          let total = 0;
          g.players.forEach(pl => { if (pl.i !== on) { total += payTo(g, pl.i, on, 1); payers.push(pl.i); } });
          g.stats.taxesPaid += total;
          g.stats.ontvangerIncome += total;
          log(g, 'personeelAll', { player: thrower, to: on, amount: total, payers: payers });
          ev.kind = 'personeel';
        } else {
          let payer = null, key = null, taxName = null;
          if (isDoubleBlank) { payer = thrower; key = 'personeel'; taxName = 'personeel'; }
          else if (r.hasB) { payer = holder(g, 7); key = 'bartelPays'; taxName = 'grondlasten'; }
          else if (r.hasS) { payer = holder(g, 8); key = 'sijmenPays'; taxName = 'grondlasten'; }
          else { payer = thrower; key = 'personeel'; taxName = 'personeel'; }  // niet+eyes, anyNiet
          if (payer != null && on != null) {
            if (g.cfg.ontvangerDrawPerBlank) {
              /* Horn reading: taxes go to the pot, Ontvanger already milked above */
              const p = g.players[payer];
              const paid = Math.min(p.purse, g.taxLevel);
              p.purse -= paid; g.pot += paid;
              g.stats.taxesPaid += paid;
              if (taxName === 'grondlasten') g.stats.farmerTaxes[r.hasB ? 'bartel' : 'sijmen'] += paid;
              log(g, key, { player: payer, to: 'pot', amount: paid, tax: g.taxLevel });
            } else {
              /* reading A, confirmed by 1874/1918/34287: pay the Ontvanger personally */
              const paid = payTo(g, payer, on, g.taxLevel);
              g.stats.taxesPaid += paid;
              g.stats.ontvangerIncome += paid;
              if (taxName === 'grondlasten') g.stats.farmerTaxes[r.hasB ? 'bartel' : 'sijmen'] += paid;
              log(g, key, { player: payer, to: on, amount: paid, tax: g.taxLevel });
            }
            ev.kind = (r.hasB || r.hasS) ? 'farmerTax' : 'personeel';
          }
        }
      }
    }

    if (schroomFired) ev.kind = 'boerenschroom';   // the escalation is the headline event
    nextTurn(g);
    return ev;
  }

  function nextTurn(g) {
    const dir = (g.cfg.turnDir === 'anticlockwise') ? -1 : 1;  // OQ-28
    g.turn = (g.turn + dir + g.players.length) % g.players.length;
  }

  /* ---------------- final tally ---------------- */
  function tally(g) {
    return {
      winner: g.winner,          // richest at the end (cfg.winRule 'richest')
      potTaker: g.potTaker != null ? g.potTaker : null,  // who swept the last coins
      winRule: g.cfg.winRule || 'richest',
      ranking: g.players.slice().sort((a, b) => b.purse - a.purse || a.i - b.i).map(p => ({
        i: p.i, name: p.name, purse: p.purse, cards: p.cards.slice(), wonPot: p.wonPot
      })),
      stats: g.stats, throws: g.throws, schroom: g.schroomEvents,
      taxLevel: g.taxLevel, endgame: g.endgame
    };
  }

  /* ---------------- role valuation (bot brain + lab) ---------------- */
  function roleEV(cfg, nPlayers, samples, seed) {
    /* v3: analytic for the split dice (exact combinatorial rates), sampled
     * fallback for the dual A/B layout. The tax level is priced at its
     * horizon MEAN 1 + q·H/2 — sim-calibrated: letteredNiet (q=1/9) → ≈3.5,
     * bothLetters (q=1/36) → ≈1.6 over H≈45 throws. The old shared
     * accumulator saturated at the cap and made bids edition-blind: bots
     * paid an 1890 Ontvanger 1874 money. */
    const rng = makeRng(seed || 12345);
    const trig = cfg.boerenschroom ? cfg.boerenschroom.trigger : 'bothLetters';
    const split = (cfg.diceLayout || 'split') !== 'dual';
    const H = 45;                                       // calibrated horizon (throws)
    const q = trig === 'letteredNiet' ? 1 / 9 : (split ? 1 / 36 : 1 / 18);
    const avgTax = 1 + q * H / 2;
    const pLetterNiet = split ? 4 / 36 : 1 / 9;         // [B□] + [□S]
    const pDoubleNiet = split ? 4 / 36 : 1 / 36;        // [□□]
    const pBlankEyes = split ? 12 / 36 : 1 / 9;         // [□eyes]
    const pSchroom = trig === 'letteredNiet' ? pLetterNiet : (split ? 1 / 36 : 1 / 18);
    const anyNiet = (cfg.nietScope || 'doubleBlank') === 'anyNiet';
    const taxedRate = anyNiet ? pLetterNiet + pDoubleNiet + pBlankEyes
                              : pLetterNiet + pDoubleNiet;
    /* 1965: the head tax is a FLAT penning from every co-player on [□□]
     * (photo audit) — the Receiver's expected income rides the table size. */
    let onto = cfg.personeelAllPay
      ? pDoubleNiet * (nPlayers - 1) * H + pLetterNiet * avgTax
      : taxedRate * avgTax;
    if (cfg.ontvangerDrawPerBlank) onto += pDoubleNiet * 2 + pLetterNiet;  // Horn: 2 on [□□], 1 on [□letter]
    const burg = split ? (3 / 36) * 5 : 0;              // [B][4-6]: E = 5
    const secr = split ? (3 / 36) * 2 : 0;              // [S][1-3]: E = 2
    const vw = pSchroom * (nPlayers - 1);               // 1 penning per co-player
    const bartelTax = pLetterNiet / 2 * avgTax;
    const sijmenTax = pLetterNiet / 2 * avgTax;
    const thrower = split ? (9 / 36) * 7 : 0;           // plain eyes: E = 7
    let eyesSum = 0, blanksSum = 0, schroom = 0;
    for (let s = 0; s < samples; s++) {
      const r = rollDice(rng, cfg);
      eyesSum += r.eyes; blanksSum += r.blanks;
      const lettered = r.blanks > 0 && (r.hasB || r.hasS);
      if ((r.hasB && r.hasS) || (trig === 'letteredNiet' && lettered)) schroom++;
    }
    const f = 1 / samples;
    return {
      burgemeester: burg, secretaris: secr, ontvanger: onto,
      veldwachter: vw, schroomRate: schroom * f, avgEyes: eyesSum * f,
      avgBlanks: blanksSum * f, bartelTax: bartelTax, sijmenTax: sijmenTax,
      thrower: thrower
    };
  }

  /* Expected total ground-dues ONE farmer card will cost its holder until the
   * endgame — the basis of a rational farmer claim (Art. 2: the least
   * demanding player takes the card, paid out of the pot).
   *
   * Art. 6 suspends the letters (and with them the farmer taxes) once the
   * endgame over the last penningen begins — so the taxed horizon is NOT the
   * full game length. It follows from two dice facts:
   *   · every eye thrown is drawn from the pot by someone: E[eyes] = 3.5
   *     chips per throw (split) / 2.0 (dual),
   *   · hence the main phase lasts Hf ≈ pot / drain throws — and the pot is
   *     fully visible to the players at claim time (lab-verified law:
   *     Hf = pot / 3.52 across editions and 2–6 players).
   * pLetter: per-throw chance of [niet+own letter] = 2/36 = 1/18 (both).
   * q: schroom rate = taxLevel growth (bothLetters 1/36 split / 1/18 dual;
   *    letteredNiet 1/9). Under letteredNiet the raise lands ON the taxed
   *    throw → Hf(Hf+1)/2; under bothLetters [B,S] shows no niet face →
   *    Hf(Hf−1)/2. */
  function farmerBurden(cfg, pot) {
    const split = (cfg.diceLayout || 'split') !== 'dual';
    const trig = cfg.boerenschroom ? cfg.boerenschroom.trigger : 'bothLetters';
    const drain = split ? 3.5 : 2.0;          // E[eyes] per throw
    const pLetter = 1 / 18;
    const q = trig === 'letteredNiet' ? 1 / 9 : (split ? 1 / 36 : 1 / 18);
    const Hf = Math.max(6, (pot || 60) / drain);
    const acc = (trig === 'letteredNiet') ? Hf * (Hf + 1) / 2 : Hf * (Hf - 1) / 2;
    return pLetter * (Hf + q * acc);
  }

  /* ---------------- bots ---------------- */
  /* v1.2 bot difficulty — set at the table before the game (S → cfg):
   *   easy   «Спокойные»: undervalues every office, wide noise, overdemands
   *          the peasant cards (the least-demanding rule then beats them) —
   *          a gentle opponent for the first parties;
   *   normal «Деловые»: the audited baseline (bids ≈ expected value, honest
   *          farmer claims);
   *   hard   «Хитрые»: tight noise, slight over-valuation and sniping —
   *          bids one penning above the current price when profitable, and
   *          understates its peasant claim to win the competition. */
  function botProfile(cfg) {
    switch (cfg && cfg.botDifficulty) {
      case 'easy': return { valX: 0.72, nLo: 0.50, nHi: 1.00, claimX: 1.35, skip: 0.30, snipe: false };
      case 'hard': return { valX: 1.10, nLo: 0.93, nHi: 1.07, claimX: 0.82, skip: 0.00, snipe: true };
      default:     return { valX: 1.00, nLo: 0.75, nHi: 1.25, claimX: 1.00, skip: 0.10, snipe: false };
    }
  }
  function botOfficialBid(g, ev, playerIdx, card, currentHighest) {
    /* 1965: the Receiver-card holder simply does not bid on locked offices */
    if (isLockedBid(g, card, playerIdx)) return null;
    /* adaptive horizon: real games last ≈ pot/2.8 throws (sim-measured
     * 52–64 at 4–6 players, pot 120–160); the flat 40 undervalued every
     * card that feeds on the pot. */
    const pr = botProfile(g.cfg);
    const horizon = Math.max(30, Math.min(70, Math.round((g.pot || 120) / 2.8)));
    const endgameTail = (g.cfg.endgame && g.cfg.endgame.underdraw) ? false : true;
    let v;
    switch (card) {
      case 3: v = ev.burgemeester * horizon; break;
      case 4: v = ev.secretaris * horizon; break;
      case 6: v = ev.ontvanger * horizon; break;
      case 5: v = ev.veldwachter * horizon * 1.2; break;
      /* endgame roles: the 1874 leaf is silent on the underdraw, so its
       * endgame runs long and the Advokaat/Klerk collect for many extra
       * throws — price that in (sim: ≈10.6 and ≈3.6 per game); leaves with
       * a draw rule end much sooner. */
      case 1: v = 3 + ev.avgEyes * 0.4 + (endgameTail ? 6 : 2); break;
      case 2: v = 2 + ev.avgBlanks * 0.5 + (endgameTail ? 2 : 1);
        /* 1965: the whole table pays the Klerk on every blank endgame roll */
        if (g.cfg.endgame && g.cfg.endgame.klerkAllPay) v += (g.players.length - 1) * 0.8;
        break;
      default: v = 2;
    }
    v *= pr.valX;
    const noise = pr.nLo + g.rng.next() * (pr.nHi - pr.nLo);
    const maxBid = Math.max(0, Math.round(v * noise));
    if (maxBid <= currentHighest) return null;
    const purse = g.players[playerIdx].purse;
    /* the cunning bot saves money once the lot is contested: when the
     * standing price sits far below its own valuation, one penning over
     * it is enough — the lot still costs ≤80% of what it is worth.
     * (At the open it still bids its full price — no free-lot sniping.) */
    if (pr.snipe && currentHighest >= 1) {
      const fair = Math.round(v * noise);
      if (fair >= currentHighest + 6 && (currentHighest + 1) <= fair * 0.8) {
        return Math.min(currentHighest + 1, purse);
      }
    }
    return Math.min(maxBid, purse);
  }
  function botFarmerClaim(g, ev, playerIdx) {
    /* honest estimate of the tax burden from the VISIBLE pot (Art. 2: the
     * claim is voiced at the table); the least demanding of the claimants
     * wins, so competition already discounts the deal.
     * null = «niet nodig» — the bot passes on the peasant cards.
     * v1.3.1: the voiced claim never drops to 0 — a zero claim read as
     * «крестьянина берут за так» at the table; the pot always pays at
     * least one penning of compensation.
     * v1.3.2 (owner: «касса большая — боты должны скупать крестьян»):
     * the claim now reads the SEAT, not only the pot. farmerBurden is the
     * expected grondlasten the card will collect to the Receiver over the
     * rest of the game — a fat purse can carry that joke and undercuts the
     * table (claim near the floor, win the card), a thin purse demands
     * cover or passes: the taxes would ruin it before the pot runs dry.
     * The higher the tax level, the dearer every lettered niet — the seat
     * prices that in, like an attentive 1840s reader of Art. 5. */
    const pr = botProfile(g.cfg);
    if (g.rng.next() < pr.skip) return null;
    const burden = farmerBurden(g.cfg, g.pot);
    const me = g.players[playerIdx];
    const lvl = Math.max(1, g.taxLevel || 1);
    const est = burden * lvl;                       // what the card will cost me
    const avg = g.players.reduce((s, p) => s + p.purse, 0) / g.players.length;
    const rich = (me.purse - avg) / Math.max(1, avg);   // −1 … +2, seat position
    if (rich > 0.15) {
      /* a fat seat goes shopping: undercut toward the floor — the letters
       * will tax someone else's thin purse anyway. Claim 1..(est·0.5). */
      const lo = Math.max(1, Math.round(est * (0.18 + g.rng.next() * 0.3) * pr.claimX));
      return Math.min(lo, Math.max(1, g.pot - 1));
    }
    if (rich < -0.25) {
      /* a thin seat: the grondlasten would ruin it — demand cover, and
       * skip altogether when even the covered claim dwarfs the purse. */
      const claim = Math.max(1, Math.round(est * pr.claimX * (1.0 + g.rng.next() * 0.3)));
      if (claim > me.purse * 0.45) return null;
      return Math.min(claim, Math.max(1, g.pot - 1));
    }
    /* the middle table: honest estimate with the usual noise */
    const claim = Math.max(1, Math.round(est * pr.claimX * (0.75 + g.rng.next() * 0.4)));
    return Math.min(claim, Math.max(1, g.pot - 1));
  }

  /* full bot game (used by the lab) */
  function playBotGame(cfg, playersDef, seed, evSeed) {
    const g = createGame(cfg, playersDef, seed);
    const ev = roleEV(cfg, g.players.length, 4000, evSeed);
    while (g.phase === 'auction-officials') {
      const a = g.auction;
      g.players.forEach(p => {
        if (a.done.indexOf(p.i) >= 0) return;
        if (p.purse <= 0) { passOfficial(g, p.i); return; }
        const bid = botOfficialBid(g, ev, p.i, a.card, a.highest);
        if (bid == null || bid <= a.highest) passOfficial(g, p.i);
        else bidOfficial(g, p.i, Math.min(bid, p.purse));
      });
      closeOfficialAuction(g);
    }
    while (g.phase === 'auction-farmers') {
      const a = g.auction;
      g.players.forEach(p => {
        if (a.submitted.indexOf(p.i) >= 0) return;
        if (p.cards.indexOf(6) >= 0) { skipFarmer(g, p.i); return; }   // NB Art. 2
        const cl = botFarmerClaim(g, ev, p.i);      // null = «niet nodig»
        if (cl == null) skipFarmer(g, p.i);
        else claimFarmer(g, p.i, cl);
      });
      closeFarmerClaim(g);
    }
    let guard = 0;
    while (g.phase !== 'over' && guard++ < 50000) doThrow(g);
    return { game: g, tally: tally(g) };
  }

  /* ---------------- helpers shared with the UI/tests ---------------- */
  function pocketOf(cfg, nPlayers) {
    return cfg.pocketPool
      ? Math.max(Array.isArray(cfg.stake) ? cfg.stake[0] : cfg.stake, Math.floor(cfg.pocketPool / nPlayers))
      : (cfg.pocket || 50);
  }

  /* ---------------- Monte Carlo lab (phase 3) ----------------
   * wilson(k, n): 95% Wilson score interval for a binomial share —
   * the cabinet's convergence ribbon and the protocol verdict use it.
   * Returns [lo, hi], clipped to [0, 1]. */
  function wilson(k, n) {
    if (!n) return [0, 1];
    const p = k / n, z = 1.96, d = 1 + z * z / n,
      c = p + z * z / (2 * n),
      s = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n));
    return [Math.max(0, (c - s) / d), Math.min(1, (c + s) / d)];
  }
  function simulate(cfg, nPlayers, games, seed, progress, onGame, baseIdx) {
    /* baseIdx: global game offset when running in chunks — keeps per-game
     * seeds (and the second RNG stream) IDENTICAL to a single-shot run,
     * so the Galton cabinet is reproducible at any trial pace. */
    const out = {
      games: 0, seed, edition: cfg.id, roles: (cfg.roles || []).slice(),
      farmerLast: 0, farmerBothBottom: 0, farmerBelowStart: 0,
      farmerAvgFinal: 0, officialAvgFinal: 0,
      ontvangerIncomeAvg: 0, taxesAvg: 0, schroomAvg: 0, throwsAvg: 0,
      endgameRate: 0, winByRole: {}, taxLevelEnd: 0, throwsHist: {},
      farmerCompAvg: 0, farmerTaxAvg: 0, farmerNetAvg: 0,
      farmerNetShortAvg: 0, farmerNetLongAvg: 0,
      runaways: 0,
      /* per-card holder statistics (lab v2): for each card 1..8 —
       * holderGames = in how many games the card was held by someone,
       * holderWins  = in how many of those games its HOLDER won the game,
       * purseSum    = sum of holders' final purses (avg = purseSum/holderGames),
       * farmerWin   = winner held at least one farmer card (№7/№8),
       * winnerCardsHist = how many cards the winner held (1..4). */
      holderGames: {}, holderWins: {}, purseSum: {},
      farmerWin: 0, winnerCardsHist: {}
    };
    const farmerFinals = [], officialFinals = [];
    let ontInc = 0, taxes = 0, schr = 0, thr = 0, endg = 0, taxLvEnd = 0;
    let fComp = 0, fTax = 0;
    let fNetShort = 0, fNetShortN = 0, fNetLong = 0, fNetLongN = 0;
    const start = pocketOf(cfg, nPlayers) - (Array.isArray(cfg.stake) ? cfg.stake[0] : cfg.stake);
    for (let i = 0; i < games; i++) {
      const gseed = (seed + i * 7919) >>> 0;
      const players = [];
      for (let k = 0; k < nPlayers; k++) players.push({ name: 'B' + (k + 1), kind: 'bot' });
      const res = playBotGame(cfg, players, gseed, (12345 + (baseIdx || 0) + i) >>> 0);
      const g = res.game, t = res.tally;
      /* non-terminating game (50000-throw guard): the tax-to-pot reading
       * combined with a fast-escalating trigger can make the pot
       * self-sustaining — count it, never crash on it (lab hole OQ-33). */
      if (t.winner == null || g.phase !== 'over') {
        out.runaways = (out.runaways || 0) + 1;
        continue;
      }
      out.games++;
      const farmers = g.players.filter(p => p.cards.indexOf(7) >= 0 || p.cards.indexOf(8) >= 0);
      const officials = g.players.filter(p => p.cards.some(c => c <= 6));
      const lastPurse = t.ranking[t.ranking.length - 1].purse;
      const bottom2 = t.ranking.slice(-2).map(r => r.i);
      if (farmers.some(p => p.purse === lastPurse)) out.farmerLast++;
      if (farmers.length === 2 && bottom2.indexOf(farmers[0].i) >= 0 && bottom2.indexOf(farmers[1].i) >= 0) out.farmerBothBottom++;
      if (farmers.some(p => p.purse < start)) out.farmerBelowStart++;
      farmers.forEach(p => farmerFinals.push(p.purse));
      officials.forEach(p => officialFinals.push(p.purse));
      ontInc += t.stats.ontvangerIncome; taxes += t.stats.taxesPaid;
      schr += t.schroom; thr += t.throws; taxLvEnd += t.taxLevel;
      fComp += t.stats.farmerComp || 0;
      fTax += (t.stats.farmerTaxes.bartel + t.stats.farmerTaxes.sijmen);
      /* farmer net split by game length: long games outrun the claims'
       * taxed horizon (pot/3.5) and the escalating Art. 5 taxes bite */
      {
        const drain = (cfg.diceLayout || 'split') !== 'dual' ? 3.5 : 2.0;
        const Hf = ((g.potAtClaim || 60) / drain) * 1.25;
        const fnet = (t.stats.farmerComp || 0) - (t.stats.farmerTaxes.bartel + t.stats.farmerTaxes.sijmen);
        if (t.throws <= Hf) { fNetShort += fnet; fNetShortN++; }
        else { fNetLong += fnet; fNetLongN++; }
      }
      const tb = Math.min(200, t.throws);
      out.throwsHist[tb] = (out.throwsHist[tb] || 0) + 1;
      if (t.endgame) endg++;
      const wc = g.players[t.winner].cards.filter(c => c <= 6);
      const roleKey = wc.length ? 'card' + Math.min.apply(null, wc) : 'cardless';
      out.winByRole[roleKey] = (out.winByRole[roleKey] || 0) + 1;
      /* --- per-card holder stats --- */
      const wcards = g.players[t.winner].cards;
      wcards.forEach(c => { out.holderWins[c] = (out.holderWins[c] || 0) + 1; });
      g.players.forEach(p => p.cards.forEach(c => {
        out.holderGames[c] = (out.holderGames[c] || 0) + 1;
        out.purseSum[c] = (out.purseSum[c] || 0) + p.purse;
      }));
      if (wcards.indexOf(7) >= 0 || wcards.indexOf(8) >= 0) out.farmerWin++;
      out.winnerCardsHist[wcards.length] = (out.winnerCardsHist[wcards.length] || 0) + 1;
      /* Galton cabinet feed: one compact record per finished game —
       * win (peasants took the crown), purses (each peasant's final purse,
       * 1–2 per game), throws, net (peasant comp − peasant taxes),
       * first (winner is the FIRST thrower — Art. 3: the Burgomaster
       * holder opens the game, so `first` tests the first-move edge). */
      if (onGame) {
        onGame({
          win: (wcards.indexOf(7) >= 0 || wcards.indexOf(8) >= 0) ? 1 : 0,
          purses: farmers.map(p => p.purse),
          throws: t.throws,
          net: Math.round((t.stats.farmerComp || 0) - (t.stats.farmerTaxes.bartel + t.stats.farmerTaxes.sijmen)),
          first: (t.winner === holder(g, 3)) ? 1 : 0
        });
      }
      if (progress && (i % 500 === 0)) progress(i / games);
    }
    const avg = (arr) => arr.reduce((a, b) => a + b, 0) / (arr.length || 1);
    out.farmerLastRate = out.farmerLast / out.games;
    out.farmerBothBottomRate = out.farmerBothBottom / out.games;
    out.farmerBelowStartRate = out.farmerBelowStart / out.games;
    out.farmerWinRate = out.farmerWin / out.games;   // scripts/audits read this too
    out.farmerAvgFinal = avg(farmerFinals);
    out.officialAvgFinal = avg(officialFinals);
    out.ontvangerIncomeAvg = ontInc / out.games;
    out.taxesAvg = taxes / out.games;
    out.schroomAvg = schr / out.games;
    out.throwsAvg = thr / out.games;
    out.taxLevelEnd = taxLvEnd / out.games;
    out.endgameRate = endg / out.games;
    out.farmerCompAvg = fComp / out.games;      // pot → peasants (claims, Art. 2)
    out.farmerTaxAvg = fTax / out.games;        // peasants → Ontvanger (Art. 5)
    out.farmerNetAvg = out.farmerCompAvg - out.farmerTaxAvg;
    out.farmerNetShortAvg = fNetShort / (fNetShortN || 1);   // short games
    out.farmerNetLongAvg = fNetLong / (fNetLongN || 1);      // long games
    out.farmerNetLongShare = fNetLongN / out.games;
    return out;
  }

  return {
    ENGINE_VERSION,
    mulberry32, makeRng, rollDice, DIE_B, DIE_S, DIE_DUAL, wilson,
    createGame, startOfficialAuction, bidOfficial, passOfficial, closeOfficialAuction,
    startFarmerClaim, claimFarmer, skipFarmer, closeFarmerClaim,
    doThrow, tally, holder, roleEV, farmerBurden, botOfficialBid, botFarmerClaim, botProfile,
    playBotGame, simulate, checkPotEmpty, advanceTurn: nextTurn,
    officialOrder, isLockedBid, pocketOf
  };
});
