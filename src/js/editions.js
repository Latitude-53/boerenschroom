/* =========================================================================
 * Boerenschroom — edition configs & card data (engine data layer)
 * Mirrors docs/rules/rules.md § 7 and data/editions.json.
 * Every config = one transcribed rules text (4 originals + Horn 2024).
 * Switches flagged A/B are PROVISIONAL readings the lab can vary.
 *
 * PHOTO AUDIT 2026-11 (user's scan set 1874/1890/1915/1918/1942/1965):
 * the raise fee is 1 penning from EACH fellow player in every edition
 * (announcerFee), 1874's Niet-without-letters = double blank (same as
 * 1918), 1918's «linker hand» = clockwise (same as met de zon om), and
 * Egel 1965 is fully transcribed — stake 15, pocketPool 180/N, Ontvanger
 * card first, Receiver barred from Klerk/Veldwachter, flat all-payers
 * head tax, farmers-only BS raise, no underdraw, Klerk paid by everyone
 * in the endgame with letters counting as blank faces.
 *
 * CARD TEXT AUDIT 2026-11-19 (owner's high-resolution set of the c. 1890
 * edition — framed lid, rules leaf, two card strips № 1–4 / № 5–8):
 * the ONLY unread card text (№ 4 Secretaris, kept as «—») is resolved,
 * and the Cast texts are re-based on the fully readable c. 1890 witness.
 * The 1895 leaf (41595) stays a secondary witness, quoted in comments.
 * ========================================================================= */
(function (root) {
  'use strict';
  const EDITIONS = {

    'koster-1874': {
      id: 'koster-1874',
      plateTag: '≈ 1874',   /* museum: «tweede helft 19de eeuw»; 1874 is the working hypothesis */
      title: 'Boerenschroomspel',
      date: {
        en: '1874 (working hypothesis; museum: «tweede helft 19de eeuw»)',
        ru: '1874 (рабочая гипотеза; музей: «вторая половина XIX века»)',
        nl: '1874 (werkhypothese; museum: «tweede helft 19de eeuw»)'
      },
      publisher: 'H.G. Koster C.Jzn., Amsterdam',
      source: 'Museum De Lakenhal, Leiden, inv. 5824 · spellenlab 45235 · booklet «Van het Boerenschroomspel»',
      /* Art. 1: «b.v. 20 fiches» — an ILLUSTRATIVE example; the engine fixes
       * it at 20 (PROVISIONAL, kept). Art. 5: «Die een Niet werpt zonder
       * letters er bij» — photo audit 2026-11: same wording family as 1918
       * («een niet zonder letter»), and Art. 4 pays out any eyes at once, so
       * a Niet without letters can only be 0 eyes + 0 letters = double blank
       * (PRIMARY reading); 'anyNiet' stays as the lab A/B hypothesis.
       * OQ-3/17 RESOLVED for 1874 (photo audit 2026-11): Art. 5 NB prints
       * «Wanneer er een Niet geworpen wordt met B en S (dat is
       * Boeren-Schroom)» — «B en S» together, like every other edition;
       * trigger = bothLetters (PRIMARY). 'letteredNiet' stays as the lab A/B.
       * OQ-15: booklet silent on undershoot → underdraw off (A/B).
       * NB photo audit: raise fee «van ieder speler een fiche» = 1. */
      stake: 20,
      turnDir: 'clockwise',
      diceLayout: 'split',
      nietScope: 'doubleBlank',        // PRIMARY (photo audit); A/B: 'anyNiet'
      ontvangerDrawPerBlank: false,    // OQ-1/OQ-21: taxes → Ontvanger personally
      boerenschroom: { trigger: 'bothLetters', effect: 'taxLevel+1', announcer: 5, announcerFee: 1 },
      endgame: { underdraw: false, klerkPerBlank: true },
      ab: {
        nietScope: ['doubleBlank', 'anyNiet'],
        boerenschroomTrigger: ['bothLetters', 'letteredNiet'],
        endgameUnderdraw: [false, true]
      },
      roles: ['Advokaat', 'Klerk', 'Burgemeester', 'Secretaris', 'Veldwachter', 'Rijks-Ontvanger', 'Boer Bartel', 'Boer Sijmen']
    },

    'slot-zuylen-1890': {
      id: 'slot-zuylen-1890',
      plateTag: 'ca. 1890',
      title: 'Boerschroom (leaf) / Boerenschroom (lid & cards)',
      date: {
        en: 'c. 1890 (leaf undated)', ru: 'ок. 1890 (на листе года нет)', nl: 'ca. 1890 (blad zonder jaar)'
      },
      publisher: null,
      source: 'Kasteelmuseum Slot Zuylen · spellenlab 44324, photos by Fred Horn · leaf «BOERSCHROOM.» Art. 1–6 + sibling leaf spellenlab 41595',
      /* Art. 1: 15 à 20; card №6 table: [□□]=Personeel, [B□]/[S□]=grondlasten,
       * [BS]=Kom, Veldwachter! OQ-16/21: doubleBlank only; reading A.
       * NB photo audit: raise fee «ieder medespeler eenen penning» = 1. */
      stake: [15, 20],
      turnDir: 'clockwise',
      diceLayout: 'split',
      nietScope: 'doubleBlank',
      ontvangerDrawPerBlank: false,
      boerenschroom: { trigger: 'bothLetters', effect: 'taxLevel+1 (opcent)', announcer: 5, announcerFee: 1 },
      endgame: { underdraw: true, klerkPerBlank: true },
      ab: { boerenschroomTrigger: ['bothLetters'], endgameUnderdraw: [true] },
      roles: ['Advokaat', 'Klerk', 'Burgemeester', 'Secretaris', 'Veldwachter', 'Rijks-Ontvanger', 'Boer Bartel', 'Boer Sijmen']
    },

    'spellenlab-34287': {
      id: 'spellenlab-34287',
      plateTag: '1915',
      title: 'Boerenschroom Spel (hybrid box, lid attr. Daan Hoeksema)',
      date: {
        en: '1915 (record); lid stylistically 1905–1915',
        ru: '1915 (запись); крышка стилистически 1905–1915',
        nl: '1915 (record); deksel stilistisch 1905–1915'
      },
      publisher: null,
      source: 'spellenlab 34287, bron Hongs · leaf: «geheel blanco … heet dit personeel»',
      /* §1: «20 à 25 fiches» — highest stake; unique etiquette advokaat/klerk.
       * NB photo audit: raise fee «van ieder speler een(en) penning» = 1. */
      stake: [20, 25],
      turnDir: 'clockwise',
      diceLayout: 'split',
      nietScope: 'doubleBlank',
      ontvangerDrawPerBlank: false,
      boerenschroom: { trigger: 'bothLetters', effect: 'taxLevel+1', announcer: 5, announcerFee: 1 },
      endgame: { underdraw: true, klerkPerBlank: true },
      ab: {},
      roles: ['Advokaat', 'Klerk', 'Burgemeester', 'Secretaris', 'Veldwachter', 'Ontvanger', 'Bartel', 'Sijmen']
    },

    'spear-spier-1918': {
      id: 'spear-spier-1918',
      plateTag: '1918',
      title: 'Boerenschroom (Bavaria)',
      date: '1918',
      publisher: 'J. W. Spier & Söhne, Fürth (later J. W. Spear & Sons)',
      source: 'spellenlab 44991 (photos Jan van Delden) · Museum Rotterdam 30089 (J.W. Spear & Söhne, Nürnberg) · purple leaf, 8 paragraphs',
      /* §1: fixed 20; §3 «hij, die aan zijn linker hand zit» — photo audit
       * 2026-11: the left-hand NEIGHBOUR is the same rotational direction as
       * «met de zon om» (1965 repeats it as «zijn linker buurman»), so the
       * OQ-28 flip is RESOLVED: clockwise, the old A/B is dropped.
       * Taxes: archaic Verponding/Geslacht/Gemaal replaced by the dry
       * bureaucratic «grondbelasting»; raises called «opcent» (photo audit).
       * German print flavour (Spear, Fürth): «elk speler», «tot een van
       * de spelers». Klerk→Schrijver, Veldwachter→Omroeper.
       * NB: the Omroeper gets «van ieder speler één penning» = 1. */
      stake: 20,
      turnDir: 'clockwise',
      diceLayout: 'split',
      nietScope: 'doubleBlank',
      ontvangerDrawPerBlank: false,
      boerenschroom: { trigger: 'bothLetters', effect: 'both taxes +1 opcent', announcer: 5, announcerFee: 1 },
      endgame: { underdraw: true, klerkPerBlank: true },
      ab: {},
      roles: ['Advocaat', 'Schrijver', 'Burgemeester', 'Secretaris', 'Omroeper', 'Ontvanger', 'Bart', 'Sijmen']
    },

    /* ---------------- RECONSTRUCTED EDITIONS ----------------
     * Two wartime/postwar printings photographed for the project. The
     * photos (spellenlab 43998 / 17789) resolve the SECTION STRUCTURE but
     * not every word of the body text — the mechanics below are a lineage
     * reconstruction, documented in docs/editions/koster-bussum-1942.md
     * (OQ-34) and docs/editions/egel-1965.md (OQ-35). `recon` flags every
     * provisional reading so the compare table can be honest about it. */

    'koster-bussum-1942': {
      id: 'koster-bussum-1942',
      plateTag: '1942',
      title: 'Boerenschroom (Koster, Bussum — wartime)',
      date: {
        en: '1942 (K-1785/1795, occupation paper rationing)',
        ru: '1942 (K-1785/1795, бумажный дефицит оккупации)',
        nl: '1942 (K-1785/1795, papierschaarste onder bezetting)'
      },
      publisher: 'Gebr. Koster, Bussum',
      source: 'spellenlab 43998 (coll. Sjoerd Stevan → Museum Havezate Mensinge (Roden)) · booklet photo; art: Ary Halsema',
      /* Visible headings (photo): DE KAARTEN Nr. 1 en 8 · DE VELDWACHTER ·
       * DE ONTVANGER · «Het spel gaat beginnen.» · DE BURGEMEESTER ·
       * DE WORP ZONDER B of S · VOOR DE SECRETARIS … · IS HET EEN LETTER
       * 'S' NIET · … NIET met een B · WORDT HET B. & S. GEWORPEN ·
       * DE VELDWACHTER. = the classic Koster scheme (Art. 1–6 + NB).
       * Body text not fully legible → mechanics provisionally set to the
       * Koster house lineage (1874 booklet), OQ-34.
       * PHOTO AUDIT 2026-11 additions:
       * · Bartel's column: «dan moet BARTEL die worp aan den ONTVANGER voor
       *   DIJKLASTEN BETALEN» — the ground due became the wartime dike due;
       *   Sijmen's column reads PERSOONELE BELASTING.
       * · Art. 2 note: «afmijnen» is NOT applied here — no auctioneer calls
       *   the price down; the players bid the farmers down themselves
       *   (mechanically the same least-claim-wins afslag).
       * · raise fee «van ieder speler een(en) penning» = 1.
       * · Trigger: the visible heading «WORDT HET B. & S. GEWORPEN» confirms
       *   the bothLetters structure (photo audit 2026-11); letteredNiet stays
       *   as the lab A/B.
       * · taxNames: Bartel's column reads DIJKLASTEN (dike due), Sijmen's —
       *   PERSOONELE BELASTING; the UI names the taxes per edition. */
      recon: true, lineage: 'koster-1874',
      stake: 20,
      turnDir: 'clockwise',
      diceLayout: 'split',
      nietScope: 'anyNiet',
      ontvangerDrawPerBlank: false,
      taxNames: { b: 'dijk', s: 'personeel' },
      boerenschroom: { trigger: 'bothLetters', effect: 'taxLevel+1', announcer: 5, announcerFee: 1 },
      endgame: { underdraw: false, klerkPerBlank: true },
      ab: {
        nietScope: ['anyNiet', 'doubleBlank'],
        boerenschroomTrigger: ['bothLetters', 'letteredNiet'],
        endgameUnderdraw: [false, true]
      },
      roles: ['Advokaat', 'Klerk', 'Burgemeester', 'Secretaris', 'Veldwachter', 'Rijks-Ontvanger', 'Boer Bartel', 'Boer Sijmen']
    },

    'egel-1965': {
      id: 'egel-1965',
      plateTag: '1965',
      title: 'Boerenschroom (Egel-spelen № 501)',
      date: {
        en: '1965 (budget publisher, active 1963–1965)',
        ru: '1965 (бюджетный издатель, работал в 1963–1965)',
        nl: '1965 (budgetuitgever, actief 1963–1965)'
      },
      publisher: 'Egel-Spelen',
      source: 'spellenlab 17789 (schenking Fred Horn) · rules text printed on the box lid; record: 2–6 players, 16–45 min',
      /* PHOTO AUDIT 2026-11 — the lid text (4 columns) is now read in full;
       * the edition graduates from recon to an ARCHIVE text. Confirmed:
       * · «Iedere speler zet 15 fiches in de kas» — FIXED stake 15 (the old
       *   [15 à 20] was a mix-up with 1890);
       * · «De fiches worden onder de spelers gelijkelijk verdeeld» — the
       *   180-fiche bank is split evenly → pocketPool 180/N;
       * · the KASHOUDER (a player holds the kas) sells cards 1–6 by opbod,
       *   cards 7–8 by afslag («hoog ingezet, bijv. te beginnen bij 20»);
       * · «Degene die de ontvanger gekocht heeft mag geen klerk,
       *   veldwachter of één van de twee boeren kopen» — the Receiver is
       *   barred from the Clerk, the Constable AND both Farmers. Since №2
       *   and №5 are sold from the same six-card lot, the operative reading
       *   is that the Ontvanger card goes under the hammer FIRST
       *   (OQ-37; A/B: the numeric 1→6 order);
       * · «Worden er helemaal geen punten geworpen dan ontvangt de ontvanger
       *   van alle medespelers 1 fiche» — the head tax is paid by ALL fellow
       *   players, a FLAT penning, and never rises;
       * · B-blank → boer Bart pays, S-blank → boer Sijmen pays (1 fiche as
       *   belasting, riding the raise); [□eyes] stays an ordinary draw;
       * · «Elke keer wanneer er BS gegooid wordt, wordt de belasting voor
       *   de twee boeren met 1 fiche verhoogd» — ONLY the farmers' tax
       *   rises (the personeel stays flat);
       * · the Veldwachter keeps count and receives «van elke medespeler
       *   1 fiche» per announcement = 1;
       * · endgame: undershoot is NOT paid («dan moet dit aantal fiches
       *   niet uit de kas betaald worden» — «niet» is italicised in print);
       *   the Klerk «krijgt van iedereen een fiche» when no eyes are thrown,
       *   and a thrown letter NOW COUNTS AS BLANK;
       * · turn direction: «zijn linker buurman» — the left-hand neighbour,
       *   i.e. the same clockwise family (cf. 1918 «linker hand»). */
      recon: false, photoaudit: '2026-11', lineage: 'slot-zuylen-1890',
      stake: 15,
      pocketPool: 180,                 // 180 fiches divided evenly (photo audit)
      turnDir: 'clockwise',
      diceLayout: 'split',
      nietScope: 'doubleBlank',
      ontvangerDrawPerBlank: false,
      personeelAllPay: true,           // [□□]: every co-player pays the Ontvanger 1
      ontvangerFirst: true,            // OQ-37: lot order [6, 1, 2, 3, 4, 5]
      auctionLock: ['klerk', 'veldwachter'],
      boerenschroom: { trigger: 'bothLetters', effect: 'farmersTax+1 (personeel vast)', announcer: 5, announcerFee: 1 },
      /* endgame Klerk per the lid (v1.2.1): ONLY the flat all-pay on eyeless
       * throws («De klerk krijgt van iedereen een fiche ... een letter telt
       * nu voor blank»); the family per-blank fee «van den werper» (1890) is
       * NOT on the lid — klerkPerBlank: false switches it off. */
      endgame: { underdraw: false, klerkPerBlank: false, klerkAllPay: true, lettersCountBlank: true },
      ab: { officialOrder: ['ontvangerFirst', 'numeric'] },
      roles: ['Advokaat', 'Klerk', 'Burgemeester', 'Secretaris', 'Veldwachter', 'Rijks-Ontvanger', 'Boer Bart', 'Boer Sijmen']
    },

    /* ---------------- COMPETITIVE VARIANT (HOMEBREW) ----------------
     * NOT a historical edition: a modern balanced pack built ONLY from
     * readings/mechanisms the audit campaign measured (docs/rules/rules.md
     * § 9): taxes flow to the pot (Horn reading), the schroom trigger is
     * the rare B+S, [□eyes] stays untaxed, the undershoot draw ends the
     * endgame quickly, and the winner is the LAST TAKER of the pot.
     * Lab (n=4, 1200 games): holder win rates №1–№8 = 22/27/24/23/24/32/24/24%
     * — a near-uniform spread (the 1874 baseline gives the Receiver 85%).
     * Termination verified at n=2–8 (0 runaway), money conserved. */
    'competitive-2026': {
      id: 'competitive-2026',
      plateTag: '2026',
      title: 'Boerenschroom — Competitive (homebrew)',
      date: {
        en: 'modern balanced variant, 2026', ru: 'современный сбалансированный вариант, 2026', nl: 'moderne gebalanceerde variant, 2026'
      },
      publisher: null,
      source: 'homebrew pack over the 1874 base: V5 (tax-to-pot) + bothLetters + underdraw + lastTaker — the measured fair package of the audit report § 9.4',
      homebrew: true,
      stake: 20,
      turnDir: 'clockwise',
      diceLayout: 'split',
      nietScope: 'doubleBlank',
      ontvangerDrawPerBlank: true,
      boerenschroom: { trigger: 'bothLetters', effect: 'taxLevel+1', announcer: 5, announcerFee: 1 },
      endgame: { underdraw: true, klerkPerBlank: true },
      winRule: 'lastTaker',
      ab: {},
      roles: ['Advokaat', 'Klerk', 'Burgemeester', 'Secretaris', 'Veldwachter', 'Rijks-Ontvanger', 'Boer Bartel', 'Boer Sijmen']
    },

    'horn-2024': {
      id: 'horn-2024',
      plateTag: '2024',
      title: 'Boerenschroom (Horn 2024 translation)',
      date: 'AGPI Quarterly Vol. 8 No. 1, Spring 2024, pp. 22–25',
      publisher: '(translation of a late leaf)',
      source: 'Fred Horn, «The First "Protest" Game Boerenschroom»',
      /* Horn's reading: Ontvanger draws 1 per blank from the pot; taxes → pot. */
      stake: [15, 20],
      turnDir: 'clockwise',
      diceLayout: 'split',
      nietScope: 'doubleBlank',
      ontvangerDrawPerBlank: true,
      boerenschroom: { trigger: 'bothLetters', effect: 'taxLevel+1', announcer: 5, announcerFee: 1 },
      endgame: { underdraw: true, klerkPerBlank: true },
      ab: {},
      roles: ['Advocate', 'Clerk', 'Mayor', 'Secretary', 'Constable', 'Receiver', 'Bartel', 'Sijmen']
    }
  };

  /* ---------------- cards (Cast of 8) ----------------
   * Witness upgraded 2026-11-19: the owner's high-resolution photo set of
   * the c. 1890 edition reads ALL eight cards; the 1895 leaf (41595) becomes
   * a secondary witness (kept in comments where the two disagree). */
  const CARDS = [
    {
      n: 1, key: 'advokaat', nl: 'Advokaat', en: 'Advocate', ru: 'Адвокат',
      icon: 'scales',
      /* 1890 card: full FOUR-exchange dialogue (the last two lines were
       * dropped in the 1895-based text); «mijne buren», «spreken:». */
      nlText: 'Mijnheer, Advokaat! ik wilde U wel eens spreken: ik heb kwestie met mijne buren over de laatste penningen. — Ik zal eens praktiseeren, Jan! Wees maar gerust, gij zult het gemakkelijk winnen! — Hoeveel ben ik U schuldig? — Ik zal eens kijken.',
      enText: 'Sir Advocate! I should like a word: I have a dispute with my neighbours over the last pennies. — I shall practise a little, Jan! Rest assured, you will win easily! — How much do I owe you? — I shall see.',
      /* RU 2026-11-27: praktiseereen = не «потренируюсь», а «уж разверну это дельце»
       * (юридическая практика XIX в., false friend снят); «желал бы вас видеть»
       * исправлено на «хотел бы с вами переговорить» (wilde U wel eens spreken). */
      ruText: 'Господин Адвокат! Хотел бы с вами переговорить: у меня тяжба с соседями о последних пеннингах. — Я уж разверну это дельце, Ян! Будьте покойны, вы легко выиграете! — Сколько я вам должен? — Ну, это мы посмотрим…'
    },
    {
      n: 2, key: 'klerk', nl: 'Klerk', en: 'Clerk', ru: 'Писарь',
      icon: 'quill',
      /* 1890 card: «een fooi» — the 1895 «één [?]» is resolved (the old
       * «één penning» was a guess; this is the RHYME only — the Klerk's
       * endgame fee is a rules matter and is untouched). */
      nlText: 'Voor dezen keer is ’t niets, mijn vriend! De klerk heeft slechts een fooi verdiend.',
      enText: 'Nothing this time, my friend! The Clerk has earned only a tip.',
      /* RU 2026-11-27: рифма под vriend/verdiend; сохранено третье лицо —
       * в оригинале писарь говорит о себе как чиновник о чиновнике. */
      ruText: 'На этот раз — не куш, мой друг: Писарь взял лишь на чаёк за труд!'
    },
    {
      n: 3, key: 'burgemeester', nl: 'Burgemeester', en: 'Mayor', ru: 'Бургомистр',
      icon: 'chain',
      /* 1890 card: «aan iedereen voldoet» (one word); dice row re-verified
       * on the hi-res photo: [B][6] [B][5] [B][4]. */
      nlText: 'Al is een ieder niet content, ik trek gerust mijn traktement. Geen Burgemeester is zoo goed, dat hij aan iedereen voldoet.',
      enText: 'Though not everyone is content, I calmly draw my salary. No Mayor is so good that he satisfies everyone.',
      /* RU 2026-11-27: рифма под content/traktement/goed/voldoet; сохранён
       * самоназыванный титул «Geen Burgemeester is zoo goed…». */
      ruText: 'Пусть не каждый мной доволен — жалованье брать я волен. Нет бургомистра благого, чтоб им доволен был любой!'
    },
    {
      n: 4, key: 'secretaris', nl: 'Secretaris', en: 'Secretary', ru: 'Секретарь',
      icon: 'book',
      /* RESOLVED (owner's hi-res set, 2026-11-19): was the ONLY unread card
       * text (kept as «—»). The card prints «kameraadje» in full (the fan
       * reading «kamraadje» was a misread); dice row: [S][3] [S][2] [S][1]. */
      nlText: 'De Secretaris, kameraadje, schrijft niets voor niets, zit ook aan ’t laadje.',
      enText: 'The Secretary, comrade, writes nothing for nothing — he too sits by the little drawer.',
      /* RU 2026-11-27: «zit ook aan ’t laadje» — идиома «кормиться у кассы»,
       * ook = «тоже» (как и остальные чиновники), а не «не без». */
      ruText: 'Секретарь, братец, даром не пишет — он тоже кормится у денежного ящика!'
    },
    {
      n: 5, key: 'veldwachter', nl: 'Veldwachter', en: 'Constable', ru: 'Вельдвахтер (сельский стражник)',
      icon: 'helmet',
      /* 1890 card: «opcent» — the real fiscal word (the 1895 crop read
       * «opgaan»), «laat bekend maken», «bij tijds», «dit billet»;
       * dice [B][S] with the caption «Boerenschroom.» */
      nlText: 'De Ontvanger der belastingen laat bekend maken, dat alle belastingen met één opcent zijn verhoogd. — Een ieder wordt gewaarschuwd, bij tijds te komen voldoen. Het rondbrengen van dit billet kost aan ieder een penning.',
      enText: 'The Receiver of Taxes announces that all taxes have been raised by one surcharge. Everyone is warned to come and pay in time. Delivering this notice costs each person a penny.',
      /* RU 2026-11-27: стилизация под полицейский циркуляр; опцент = надбавка
       * (провинциальные opcenten к национальным налогам). */
      ruText: 'Господин Сборщик податей сим доводит до всеобщего сведения: все налоги повышены на один опцент (надбавку)! Всякий да будет предупреждён — являться к уплате в срок! За разнос сего извещения взимается с каждого по пеннингу.'
    },
    {
      n: 6, key: 'ontvanger', nl: 'Rijks-Ontvanger', en: 'Receiver of Taxes', ru: 'Сборщик податей',
      icon: 'moneybag',
      /* 1890 card: header «Nº6 (Boerenschroom) Rijks Ontvanger.» — the
       * parenthesised form is CONFIRMED; rows print «Bart.,» with a point
       * (the leaf's «Bartel» is the long form, doc § 8). */
      nlText: '[□][□] N. N. Betaal, Personeel! — [B][□] Bart., betaal uwe grondlasten! — [S][□] Sijmen, betaal uwe grondlasten! — [B][S] Kom, Veldwachter! loop eens rond!',
      enText: '[□][□] N. N., pay the poll-tax! — [B][□] Bart, pay your ground-dues! — [S][□] Sijmen, pay your ground-dues! — [B][S] Come, Constable! go your rounds!',
      /* RU 2026-11-27: N. N. (имярек) восстановлено; Personeel = подушная
       * подать (personeele belasting), повинность → подать. */
      ruText: '[□][□] Гражданин N. N., плати подушную подать! — [B][□] Барт, плати поземельную подать! — [S][□] Симен, плати поземельную подать! — [B][S] Эй, вельдвахтер! Пройдись-ка по кругу!'
    },
    {
      n: 7, key: 'bartel', nl: 'Boer Bartel', en: 'Farmer Bartel', ru: 'Крестьянин Бартел',
      icon: 'plough',
      /* 1890 card: «Bart., betaal!» (with point), «and’ren» (apostrophe
       * confirmed — the old footnote [9] «andren» is upgraded); the ROLE
       * name stays Bartel per the leaf (Art. 5: «de B. door Bartel»). */
      nlText: '[B][□] Bart., betaal! — Men laat mij dorschen, laat mij zweeten, en ’t wordt door and’ren opgegeten.',
      enText: '[B][□] Bart, pay! — They make me thresh, they make me sweat, and it is eaten up by others.',
      /* RU 2026-11-27: laten = «заставляют», не «давать»; рифма пахать/сожрать
       * под zweeten/opgegeten. */
      ruText: '[B][□] Барт, плати! — Мне молотить и в три пота пахать, а плоды — другим остаётся сожрать!'
    },
    {
      n: 8, key: 'sijmen', nl: 'Boer Sijmen', en: 'Farmer Sijmen', ru: 'Крестьянин Симен',
      icon: 'pitchfork',
      /* 1890 card: «Mocht ik hen» — footnote [10] resolved (nl-wiki’s
       * «Mogt ik hem» is a normalised variant); dice [S][□]. */
      nlText: '[S][□] Sijmen, betaal! — Ik, arme Sijmen, moet betalen, Mocht ik hen met mijn vork onthalen!',
      enText: '[S][□] Sijmen, pay! — Poor me, Sijmen must pay! Would that I might spear them with my pitchfork!',
      /* RU 2026-11-27: «снова» и «поскорей» — игровая усталость и сдержанная
       * угроза из Mocht ik hen met mijn vork onthalen. */
      ruText: '[S][□] Симен, плати! — Мне, бедному Симену, снова платить! Ох, на вилы бы их поскорей посадить!'
    }
  ];

  /* ---------------- dice-combination map (card №6, 1890) ---------------- */
  const THROWMAP = [
    { id: 'bothLetters', db: 'B', ds: 'S', kind: 'boerenschroom' },
    { id: 'doubleBlank', db: 'niet', ds: 'niet', kind: 'personeel' },
    { id: 'bBlank', db: 'B', ds: 'niet', kind: 'farmerB' },
    { id: 'sBlank', db: 'S', ds: 'niet', kind: 'farmerS' },
    { id: 'bEyes', db: 'B', ds: '4-6', kind: 'burgemeester' },
    { id: 'sEyes', db: 'S', ds: '1-3', kind: 'secretaris' },
    { id: 'plainEyes', db: '1-3', ds: '4-6', kind: 'plain' },
    { id: 'blankEyes', db: 'niet/1-3', ds: 'niet/4-6', kind: 'blankPlusEyes' }
  ];

  const API = { EDITIONS, CARDS, THROWMAP };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.BSEditions = API;
})(typeof self !== 'undefined' ? self : this);
