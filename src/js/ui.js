/* =========================================================================
 * Boerenschroom — UI controller (hot-seat 2–8, edition configs, lab)
 * Vanilla JS. Lithograph look lives in css/style.css.
 * Волна 3 (музейная система): каркас N2 «таблички залов в строку»,
 * вестибюль-афиша M1, гардероб-гроссбух G2, витрина ставок T3,
 * шкала податей D2, журнал реставратора L3, плакат правил Ч2,
 * досье персонажа П1, каталожный ящик Э2, газетный лист Х1.
 * ========================================================================= */
(function () {
  'use strict';
  const E = window.BSEditions, EN = window.BSEngine, T = window.BSI18n;
  const G = window.BSGallery || { ITEMS: {}, CREDIT: '' };
  const TL = window.BSTimeline || { EDITIONS: [], MILESTONES: {}, SPAN: { min: 1874, max: 1985 }, LINES: [] };
  const $ = (sel, el) => (el || document).querySelector(sel);
  const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const t = (k, p) => T.t(k, p);

  /* ---------------- Art. 1–6 for the rules tab ---------------- */
  const RULES_NL = [
    ['Art. 1.', 'Alvorens te spelen zet ieder 15 à 20 speelpenningen in den pot.'],
    ['Art. 2.', 'Zes kaartjes worden volgens het nommer aan den meestbiedende verpacht, en de opbrengst daarvan in den pot gelegd; terwijl het zevende en achtste kaartje aan den minst eischende overgelaten en uit den pot betaald wordt. NB. Die den Ontvanger heeft, mag geenen Boer nemen; overigens mag ieder zoo veel kaartjes pachten of aannemen als hij verkiest.'],
    ['Art. 3.', 'Na de verpachting werpt de houder van den Burgemeester met de dobbelsteenen het eerst, vervolgens met de zon om.'],
    ['Art. 4.', 'Zo veel ogen als iemand werpt, zonder de letters B. of S. op de dobbelsteenen, zoo veel penningen trekt hij uit den pot; doch is er eene B. bij, dan is de trek uit den pot voor den Burgemeester; staat eene S. boven op den dobbelsteen, dan trekt de Secretaris de bijzijnde oogen uit den pot.'],
    ['Art. 5.', 'De Ontvanger trekt, zoo menigmaal er een Niet geworpen wordt, eenen penning. — Is het eene Niet zonder letter, dan noemt men het Personeel en moet betaald worden door dengene, die geworpen heeft. Is het eene Niet met een letter, dan noemt men het Verponding, Geslacht of Gemaal, en moet door een der beide Boeren betaald worden, als: de B. door Bartel en de S. door Sijmen. NB. Deeze belastingen, zoowel Personeel als Verponding, worden telkens met eenen penning verhoogd, zoo dikwijls als er B. S., dat is Boeren-Schroom, geworpen wordt. Deze verhooging wordt iederen keer door den Veldwachter aangekondigd, voor welke aanzegging ieder medespeler eenen penning betaalt.'],
    ['Art. 6.', 'Wanneer eindelijk meer oogen geworpen worden, dan er speelpenningen in den pot zijn, begint het proces over de laatste penningen. Alsdan komen de zes laatste kartjes noch de letters meer in aanmerking; slechts de Advokaat en Klerk oefenen hunne praktijk uit. De Advokaat trekt zoo veel penningen van den werper, als deze meer oogen geworpen heeft, dan het getal speelpenningen bedraagt. De Klerk echter ontvangt voor elke Niet, die er geworpen wordt, eenen penning van den werper. Dit duurt zoo lang, totdat iemand eenen worp doet, waarvan de oogen met de overgeblevene penningen overeenstemmen. Werpt iemand in dien tusschentijd minder oogen, dan er nog in den pot staan, dan trekt hij van dezelve nog zoo veel, als er oogen geworpen zijn.']
  ];
  const RULES_TRANSLATED = {
    en: [
      'Before playing, each player puts 15 to 20 playing-chips into the pot.',
      'Six cards are let out to farm by number to the highest bidder, the proceeds going into the pot; the seventh and eighth cards are left to the least demanding player, paid out of the pot. NB. Whoever holds the Receiver may take no Farmer; otherwise anyone may lease or accept as many cards as he pleases.',
      'After the leasing, the holder of the Mayor throws the dice first, then on sunwise.',
      'As many eyes as one throws, without the letters B. or S. on the dice, so many chips he draws from the pot; but if a B. is among them, the draw from the pot goes to the Mayor; if an S. lies on top of the die, the Secretary draws the adjacent eyes from the pot.',
      'The Receiver draws one chip each time a "Niet" is thrown. — If it is a Niet without a letter, it is called Personeel and must be paid by the thrower. If it is a Niet with a letter, it is called the land tax (Verponding), the slaughtering excise (Geslacht) or the corn-milling due (Gemaal), and must be paid by one of the two Farmers: the B. by Bartel and the S. by Sijmen. NB. These taxes, Personeel as well as Verponding etc., are raised by one chip each time B. S. — that is Boeren-Schroom — is thrown. This raise is announced each time by the Constable, and for this announcement each fellow player pays a chip.',
      'When finally more eyes are thrown than there are chips in the pot, the process over the last chips begins. Then the last six cards and the letters no longer count; only the Advocate and the Clerk practise their trade. The Advocate draws from the thrower as many chips as the thrower threw more eyes than the number of chips amounts to. The Clerk, however, receives a chip from the thrower for every Niet thrown. This lasts until someone throws eyes matching the remaining chips. If someone meanwhile throws fewer eyes than remain in the pot, he draws just as many from them.'
    ],
    ru: [
      'Прежде чем играть, каждый кладёт в кассу 15–20 игровых пеннингов.',
      'Шесть карт по номерам сдаются на откуп тому, кто предложит больше, а выручка кладётся в кассу; седьмая же и восьмая карты оставляются тому, кто запросит меньше, и оплачиваются из кассы. NB. У кого Сборщик, тому брать крестьянскую карту нельзя; прочие же могут нанять или принять сколько угодно карт.',
      'После торгов первым бросает кости держатель Бургомистра, затем — по ходу солнца (по часовой стрелке).',
      'Сколько очков выбросит человек без букв B. или S. на костях, столько пеннингов он берёт из кассы; но если при том выпала B., то берущий из кассы — Бургомистр; если сверху кости лежит S., Секретарь берёт соседние очки из кассы.',
      'Сборщик берёт по пеннингу всякий раз, когда выброшено «нет». — Если это «нет» без буквы, зовётся оно подушным и платится тем, кто бросил. Если «нет» с буквой — зовётся оно поземельным сбором (Verponding), акцизом на убой скота (Geslacht) или сбором за помол зерна (Gemaal), и платит один из двух крестьян: B. — Бартел, S. — Симен. NB. Сии подати, и подушное и поземельное, всякий раз повышаются на пеннинг, сколько бы раз ни выпало B. S., то есть Boeren-Schroom. О сем повышении возвещает всякий раз вельдвахтер, за каковое объявление каждый соигрок платит ему пеннинг.',
      'Когда наконец выброшено очков больше, чем в кассе пеннингов, начинается процесс о последних пеннингах. Тогда последние шесть карт и буквы более не считаются; лишь Адвокат и Писарь продолжают своё ремесло. Адвокат взыскивает с бросавшего столько пеннингов, на сколько тот выбросил очков больше числа пеннингов в кассе. Писарь же получает с бросавшего по пеннингу за каждое «нет». Длится это, покуда кто-нибудь не выбросит очков, в точности равных остатку кассы. Кто в промежутке выбросит меньше очков, нежели лежит в кассе, — берёт из неё столько, каковы его очки.'
    ]
  };

  /* ---------------- app state ---------------- */
  const S = {
    lang: 'ru',
    tab: 'game',             // активный зал: game | timeline | rules | cast | lab | about
    editionId: 'slot-zuylen-1890',
    players: [], seed: 1840,
    seedAuto: true,          // «партии не повторяются»: новый сид на каждую партию
    variants: {},            // working overrides {nietScope, trigger, ontvangerDrawPerBlank, underdraw, turnDir}
    cfg: null, ev: null, g: null,
    lab: { running: false, res: null, hyp: 'h1', speed: 100, tab: 'reg', cab: null, protocol: null, progPct: 0,
      /* Wave L2 «Научный стол»: кат дальнейших опытов, рамка серии, реестр */
      fold: true,             // «Дальнейшие опыты» свёрнуты по умолчанию
      attach: { h2: true, h3: true, h4: true, h5: true },   // тумблер «на базе основного опыта»
      frame: null,            // рамка серии Опыта I: {editionId, nPlayers, games, seed, trigger}
      ivB: 'bothLetters',     // Опыт IV: плечо B (чтение триггера)
      vB: 'hard'              // Опыт V: плечо B (рассудительность ботов)
    },
    theme: 'gazet',          // gazet | day | evening — «Типография Gazet» по умолчанию (итог лаборатории)
    cardArt: 'bury',         // bury | litho | symbolic — «Буры» raster first (owner: «вкуснее векторов»)
    pace: 'measured',        // stately | measured | brisk — the table tempo (v1.1)
    botDifficulty: 'normal', // easy | normal | hard — fixed before the party (v1.2)
    scene: 'cinema',         // cinema | chronicle | quiet — «дирижёр сцены» (Wave M)
    grainSeed: 0,            // печатное зерно этой партии: 0 = статический фолбэк CSS
    logAll: false,           // journal: recent throws or the whole ledger
    logOpen: null,           // journal panel folded? null = auto (folded on phones)
    railTab: 'wallets',      // the analytics rail: wallets | chron | throws
    outcomeUntil: 0,         // the post-throw hold: controls show the outcome card until this
    vicShown: false,         // victory overlay opened for the current game
    /* ---- lab 3 pack: the party's physical memory ----
     * stamps: the throw chronicle stamped in the office corner;
     * throwHist: purse/pot snapshots per throw (the replay of the gazette);
     * maxPot: the pot's golden depth, for the victory quartet */
    stamps: [],              // [{n, k, e}] throw no · kind · eyes
    throwHist: [],           // [{n,k,db,ds,pl,lp,lq,bp,ap,potB,potA}]
    maxPot: 0, maxPotN: 0,   // deepest pot + the throw it happened on
    logFilter: 'all',        // gazette stanza filter: all|taxes|schroom|auction|draws
    logMode: 'mile',         // J1 «три слоя журнала»: mile (вехи) | full (гроссбух)
    mileOpen: null,          // J1 слой 2: развёрнутая веха (индекс строки журнала)
    botSay: null,            // bot mind: resolved line {text, until}
    speechLast: null,        // {key, at} — speech-bubble throttle
    /* ---- волна 4 в релизе: наработки E1/E2/E3/F1/J1/J2 + гайка ---- */
    tourOn: true,            // E3: показывать тур первого хода (тумблер в гайке)
    tourDone: false,         // E3: тур уже сыгран — не возвращается
    tourLive: false,         // E3: тур открыт прямо сейчас (живой экран)
    replicaOn: true,         // J2: реплики ботов (тумблер в гайке)
    gearOpen: false,         // гайка-настройки открыты?
    explain: null,           // E2 «толковый ярлык»: открытая карточка-толкование
    tl: { sel: 'slot-zuylen-1890', line: 'all', dec: 1890, cmp: false, cmpA: null, cmpB: null, cmpPick: 'b' },   // timeline: card-file drawer state + №32 сравнение
    cast: { filter: 'all' },  // Wave U: фильтр сословий в галерее персонажей
    setup: { cur: 0, open: false, done: { edition: true, art: true, table: true, company: false, variants: false } }, // гардероб: open=false → вестибюль-афиша (M1)
    rules: { mode: 'poster', cmpA: 'koster-1874', cmpB: 'spear-spier-1918' },  // Ч2 «плакат зала» — вход в правила по умолчанию
    /* ---- «Мастерская» волна: тумблеры, принятые к релизу (Nov 2026) ---- */
    sound: true,             // М-04 звук зала: синтез WebAudio; громкость — слайдером в гайке
    soundVol: 0.7,           // М-04: громкость 0…1, слайдер в гайке
    actLight: true,          // М-05 «свет действа»: мягкая подсветка сцены по актам
    fntBig: false            // М-06 крупный шрифт (доступность)
  };

  /* ---------------- localStorage persistence (save/resume) ---------------- */
  const LS = {
    key: 'boerenschroom.v1',
    save() {
      try {
        const g = S.g;
        const data = {
          v: 1, lang: T.getLang(), theme: S.theme, tab: S.tab,
          editionId: S.editionId, variants: S.variants, players: S.players, seed: S.seed,
          grainSeed: S.grainSeed || 0,
          pace: S.pace, scene: S.scene, botDifficulty: S.botDifficulty,
          railTab: S.railTab, seedAuto: S.seedAuto,
          tourOn: S.tourOn, tourDone: S.tourDone, replicaOn: S.replicaOn, logMode: S.logMode,
          tl: S.tl, rules: S.rules, cast: S.cast, setup: S.setup,
          lab: { editionId: S.lab.editionId, games: S.lab.games, nPlayers: S.lab.nPlayers,
            hyp: S.lab.hyp, speed: S.lab.speed, tab: S.lab.tab, fold: S.lab.fold,
            attach: S.lab.attach, frame: S.lab.frame, ivB: S.lab.ivB, vB: S.lab.vB },
          sound: S.sound, soundVol: S.soundVol, actLight: S.actLight, fntBig: S.fntBig,
          game: g ? {
            state: JSON.parse(JSON.stringify(g)),
            rng: g.rng ? g.rng.snapshot() : null,
            seed: S.seed,
            lastEv: S.lastEv || null,
            stamps: S.stamps || [],
            throwHist: (S.throwHist || []).slice(-60),
            maxPot: S.maxPot || 0, maxPotN: S.maxPotN || 0
          } : null
        };
        localStorage.setItem(LS.key, JSON.stringify(data));
      } catch (e) { /* storage unavailable — run without persistence */ }
    },
    load() {
      try { return JSON.parse(localStorage.getItem(LS.key) || 'null'); } catch (e) { return null; }
    },
    clear() { try { localStorage.removeItem(LS.key); } catch (e) { /* noop */ } }
  };
  let lastSaveTs = 0;
  function maybeSave() {
    const now = Date.now();
    if (now - lastSaveTs > 1500) { lastSaveTs = now; LS.save(); }
  }
  function applyTheme() {
    document.body.classList.toggle('evening', S.theme === 'evening');
    document.body.classList.toggle('gazet', S.theme === 'gazet');
    document.body.classList.toggle('daylight', S.theme === 'day');
  }
  /* «Крупный шрифт» (Мастерская): доступность — журнальные и строковые тексты
   * +1.5–2px через body.fnt-big; тумблер в гайке. Декорация, не логика. */
  function applyFontScale() { document.body.classList.toggle('fnt-big', !!S.fntBig); }

  /* Вычитка (Nov 27): иностранные города в музейных строках «издатель /
   * источник издания» пишутся на языке вкладки — дотошный историк не
   * прицепится к смеси «Fürth … Neurenberg» в одной карточке. Канон в
   * данных — немецкая форма (Fürth / Nürnberg); голландская и русская
   * подставляются при рендере. Голландские города (Амстердам, Бюссюм…)
   * в RU-вкладке транскрибируются, как в строках хроники. */
  const PLACE_MAP = {
    ru: [['Fürth', 'Фюрт'], ['Nürnberg', 'Нюрнберг'], ['Amsterdam', 'Амстердам'],
         ['Bussum', 'Бюссюм'], ['Leiden', 'Лейден'], ['Rotterdam', 'Роттердам'],
         ['Utrecht', 'Утрехт'], ['Arnhem', 'Арнем'], ['Kortrijk', 'Кортрейк'],
         ['— later ', '— позднее '], ['(per Horn 2024)', '(по Хорн 2024)']],
    nl: [['Nürnberg', 'Neurenberg']],
    en: [['Nürnberg', 'Nuremberg']]
  };
  function locPlaces(s) {
    if (!s) return s;
    const map = PLACE_MAP[T.getLang()] || null;
    if (!map) return s;
    let out = s;
    map.forEach(([a, b]) => { out = out.split(a).join(b); });
    return out;
  }
  /* дата/издатель из слоя данных могут быть строкой или {en,ru,nl} —
   * вычитка: в русской вкладке не должно быть «(occupation paper
   * rationing)» и «same wartime series (assumed)» вперемешку с Фюртом */
  function dataText(v) {
    if (v == null) return '';
    if (typeof v === 'object') return locPlaces(v[T.getLang()] || v.en || '');
    return locPlaces(String(v));
  }
  function pubText(e) {
    return e ? dataText(e.publisher) : '';
  }
  /* честный год на планшете партии и в рекламе газеты: «ca. 1890», «≈ 1874» */
  function edPlateTag(edId) {
    const cfg = E.EDITIONS[edId || S.editionId];
    return (cfg && cfg.plateTag) ? cfg.plateTag : 'ca. 1840';
  }

  /* ---------------- звук зала (М-04 · WebAudio-синтез) --------------------
   * Никаких файлов и запросов: только осцилляторы и шум. Включается в гайке,
   * громкость — слайдером там же (S.soundVol 0…1). Любая ошибка звука
   * не фатальна для партии. */
  const AU = {
    ctx: null,
    vol() {                       // М-04: слайдер громкости гасит все пики
      const v = (typeof S.soundVol === 'number') ? S.soundVol : 0.7;
      return Math.max(0, Math.min(1, v));
    },
    ensure() {
      if (!S.sound) return null;
      if (!AU.ctx) {
        try { AU.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AU.ctx = null; }
      }
      /* контекст заводится первым щелчком игрока; если браузер его уснул —
       * тихо будим, чтобы звук не пропадал посреди партии */
      if (AU.ctx && AU.ctx.state === 'suspended') { try { AU.ctx.resume(); } catch (e) { /* decorative */ } }
      return AU.ctx;
    },
    now() { const c = AU.ensure(); return c ? c.currentTime : 0; },
    env(g, t0, a, d, peak) {           // attack/decay envelope for a gain node
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(peak, t0 + a);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + d);
    },
    noise(t0, dur, freq, q, peak) {    // one bandpass noise burst
      const c = AU.ensure(); if (!c) return;
      const len = Math.max(1, Math.round(c.sampleRate * dur));
      const buf = c.createBuffer(1, len, c.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
      const src = c.createBufferSource(); src.buffer = buf;
      const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q || 1.2;
      const g = c.createGain(); AU.env(g, t0, 0.004, dur, peak * AU.vol());
      src.connect(f); f.connect(g); g.connect(c.destination);
      src.start(t0); src.stop(t0 + dur + 0.05);
    },
    ping(t0, freq, dur, peak, type) {  // one decaying oscillator
      const c = AU.ensure(); if (!c) return;
      const o = c.createOscillator(); o.type = type || 'sine'; o.frequency.value = freq;
      const g = c.createGain(); AU.env(g, t0, 0.003, dur, peak * AU.vol());
      o.connect(g); g.connect(c.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    },
    play(name) {
      if (!S.sound) return;
      try {
        const t0 = AU.now(); if (!t0 && t0 !== 0) return;
        if (name === 'dice') {          // rattle: a few dry knocks on wood
          [0, 0.055, 0.115, 0.185].forEach((dt, i) => AU.noise(t0 + dt, 0.05, 1900 + i * 420, 1.4, 0.09));
        } else if (name === 'gavel') {  // thud + click: the plate is struck
          AU.ping(t0, 92, 0.22, 0.16, 'sine');
          AU.noise(t0, 0.03, 2600, 1.1, 0.08);
        } else if (name === 'coin') {   // pennings: two bright pings
          AU.ping(t0, 2450, 0.13, 0.05); AU.ping(t0 + 0.07, 3170, 0.11, 0.04);
        } else if (name === 'page') {   // newspaper rustle: soft noise swell
          AU.noise(t0, 0.30, 950, 0.7, 0.045);
          AU.noise(t0 + 0.08, 0.22, 1500, 0.8, 0.035);
        } else if (name === 'card') {   // №25: шелест карты, вышедшей на витрину
          AU.noise(t0, 0.14, 2400, 0.9, 0.05);
          AU.noise(t0 + 0.045, 0.11, 3200, 1.1, 0.035);
        } else if (name === 'step') {   // «Дальше ▸»: quiet tick
          AU.noise(t0, 0.025, 1150, 2.0, 0.05);
        }
      } catch (e) { /* decorative — never fatal */ }
    }
  };

  /* ---------------- зерно оттиска (Wave S · О1) ----------------
   * Каждая партия — свой оттиск с каменного листа: seed партии задаёт
   * зерно бумаги (feTurbulence seed). Одна партия = один лист: зерно
   * стабильно при перерисовках и при восстановлении из сохранения;
   * НОВАЯ партия тянет новый оттиск. Без JS работает статический
   * фолбэк из CSS. Зерно — декорация: любые сбои не фатальны. */
  function grainTileURI(seed, kind) {
    const w = kind === 'body' ? 260 : 160;
    const bf = kind === 'body' ? 0.85 : 0.8;
    const fx = kind === 'body'
      ? "<feColorMatrix type='saturate' values='0'/>" +
        "<feComponentTransfer><feFuncA type='linear' slope='0.045'/></feComponentTransfer>"
      : "<feColorMatrix values='0 0 0 0 0.35 0 0 0 0 0.30 0 0 0 0 0.20 0 0 0 0.05 0'/>";
    const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='" + w + "' height='" + w + "'>" +
      "<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='" + bf +
      "' numOctaves='2' seed='" + seed + "' stitchTiles='stitch'/>" + fx +
      "</filter><rect width='" + w + "' height='" + w + "' filter='url(#n)'/></svg>";
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg).replace(/'/g, '%27') + '")';
  }
  function applyGrain(seed) {
    if (!seed) return;
    try {
      const r = document.documentElement.style;
      r.setProperty('--grain-body', grainTileURI(seed, 'body'));
      r.setProperty('--grain-plate', grainTileURI(seed, 'plate'));
    } catch (e) { /* decorative — never fatal */ }
  }

  /* ---------------- table tempo (v1.1) ----------------
   * Everything the eye should be able to follow is scheduled from this
   * map: the dice tumble, the money chips, the outcome hold between
   * throws, the bot «thinking» pause and the full-screen takeovers.
   * The engine stays untimed — pacing is a pure UI concern. */
  const PACE = {
    stately:  { think: 2600, hold: 3000, settle: 1350, tumble: 2.1, fx: 3200, chip: 1.9, auction: 1100 },
    measured: { think: 1350, hold: 1650, settle: 900,  tumble: 1.45, fx: 2150, chip: 1.4, auction: 620 },
    brisk:    { think: 700,  hold: 900,  settle: 600,  tumble: 0.9,  fx: 1200, chip: 0.95, auction: 400 },
    /* «По щелчку» (Dec 2026): тайминги анимации — как у «Размеренно»,
     * но каждый шаг хода (бросок бота, закрытие лота) ждёт щелчка
     * «Дальше ▸» — реплики и касса читаются без гонки. Движок не тронут. */
    manual:   { think: 1600, hold: 2000, settle: 1100, tumble: 1.45, fx: 2400, chip: 1.4, auction: 850 }
  };
  /* ---------------- дирижёр сцены (Wave M · Кино / Хроника / Тихо) --------
   * Сцена решает, СКОЛЬКО театра показывать; темп выше решает, СКОЛЬКО
   * длится ход. Кино: всё как задумано. Хроника: быстрее, полные афиши
   * уступают ленте дела (как кинохроника). Тихо: почти без движения —
   * кости встают сразу, деньги читаются цифрами в ленте. */
  const SCENE = {
    cinema:    { m: 1,    takeovers: true,  fly: true,  d3: true },
    chronicle: { m: 0.65, takeovers: false, fly: true,  d3: true },
    quiet:     { m: 0.5,  takeovers: false, fly: false, d3: false }
  };
  const sceneOf = () => SCENE[S.scene] || SCENE.cinema;
  /* тихие «чернила места» (Nov 2026): у каждого стула свой приглушённый
   * цвет — им подчёркнуты конторы владельца в оттиске и кромка кошелька.
   * Палитра каменная, под литографию: вохра, зелень, вино, сланец… */
  const SEAT_INKS = ['#8a6b3a', '#4c6b4e', '#7d4450', '#44607a', '#6b5a86', '#93604a', '#3d6e6e', '#8a5a2e'];
  function paceOf() {
    const base = PACE[S.pace] || PACE.measured;
    const m = sceneOf().m, out = {};
    Object.keys(base).forEach((k) => {
      const v = base[k] * m;
      out[k] = (k === 'tumble') ? Math.round(v * 100) / 100 : Math.round(v);
    });
    return out;
  }
  /* an honest «бросок ≈ N с» for the setup stage */
  function paceApprox(id) {
    const pc = PACE[id] || PACE.measured;
    return Math.max(2, Math.round((pc.think + pc.settle + pc.hold + 700 * pc.tumble) / 1000));
  }
  /* ---------------- темп «По щелчку»: стоп-кран партии (Dec 2026) --------
   * Пока темп = manual, каждый автоматический шаг насоса (бросок бота,
   * реплика, закрытие лота, автопропуск Приёмщика) ставится на полосу
   * «Дальше ▸» и ждёт щелчка. Исход броска после удара держится таймером
   * как обычно — щелчок не нужен на то, что и так уже прочитано. */
  let manualPending = null;
  function showGate() {
    const bar = $('#manualgate'); if (!bar) return;
    bar.innerHTML = '<button class="btn primary gatebtn" type="button">' + esc(t('pace.manual.next')) +
      '</button><span class="gate-hint">' + esc(t('pace.manual.hint')) + '</span>';
    bar.classList.add('on');
    const b = bar.querySelector('.gatebtn');
    b.title = t('pace.manual.nextT');
    b.onclick = () => {
      AU.play('step');              // Мастерская: тихий тик щелчка «Дальше»
      const fn = manualPending;
      manualPending = null;
      const bar2 = $('#manualgate');
      if (bar2) { bar2.classList.remove('on'); bar2.innerHTML = ''; }
      if (fn) fn();
    };
  }
  function hideGate() {
    manualPending = null;
    const bar = $('#manualgate');
    if (bar) { bar.classList.remove('on'); bar.innerHTML = ''; }
  }
  function armStep(fn, delay) {
    /* обычные темпы живут на setTimeout; «по щелчку» ставит шаг на кран */
    if (S.pace !== 'manual') return setTimeout(fn, delay);
    manualPending = fn;
    showGate();
    return null;
  }
  /* смена темпа при заложенном шаге: таймерные темпы отпускают шаг сами */
  function releasePending() {
    if (!manualPending) return;
    const fn = manualPending;
    manualPending = null;
    if (S.pace !== 'manual') setTimeout(fn, 0);
    else showGate();
  }
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* the money unit with correct number agreement (1 пеннинг / 2 пеннинга /
   * 5 пеннингов; en/nl only mark the singular) */
  function penningUnit(n) {
    const lang = T.getLang();
    if (lang !== 'ru') return (n === 1) ? 'penning' : 'penningen';
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return 'пеннинг';
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'пеннинга';
    return 'пеннингов';
  }
  /* the eyes unit with RU number agreement (1 очко / 2–4 очка / 5+ очков),
   * en/nl mark the singular — same trick as penningUnit, used by the
   * throw lines of the journal and the ticker */
  function ochkiUnit(n) {
    const lang = T.getLang();
    if (lang === 'ru') {
      const m10 = n % 10, m100 = n % 100;
      if (m10 === 1 && m100 !== 11) return 'очко';
      if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'очка';
      return 'очков';
    }
    if (lang === 'nl') return (n === 1) ? 'oog' : 'oogen';
    return (n === 1) ? 'eye' : 'eyes';
  }

  function defaultVariants(cfg) {
    return {
      trigger: cfg.boerenschroom.trigger,
      nietScope: cfg.nietScope,
      ontvangerDrawPerBlank: cfg.ontvangerDrawPerBlank,
      underdraw: cfg.endgame.underdraw,
      turnDir: cfg.turnDir,
      unsoldOfficial: cfg.unsoldOfficial || 'lapse',
      farmerUnwanted: cfg.farmerUnwanted || 'firstFree'
    };
  }
  function buildCfg() {
    const base = E.EDITIONS[S.editionId];
    const c = JSON.parse(JSON.stringify(base));
    c.boerenschroom.trigger = S.variants.trigger;
    c.nietScope = S.variants.nietScope;
    c.ontvangerDrawPerBlank = S.variants.ontvangerDrawPerBlank;
    c.endgame.underdraw = S.variants.underdraw;
    c.turnDir = S.variants.turnDir;
    c.unsoldOfficial = S.variants.unsoldOfficial;
    c.farmerUnwanted = S.variants.farmerUnwanted;
    return c;
  }

  /* ---------------- icons (inline SVG, engraved style) ---------------- */
  const ICONS = {
    scales: '<path d="M12 3v18M4 21h16M12 5l-6 3m6-3l6 3M6 8l-2.5 6a3 3 0 0 0 5 0L6 8zm12 0l-2.5 6a3 3 0 0 0 5 0L18 8z" fill="none" stroke="currentColor" stroke-width="1.4"/>',
    quill: '<path d="M5 19c6-1 10-4 13-9 1.5-2.6 2-5 1-6-2 0-5 1-7 3-3 3-5 7-7 12zm0 0l6-6" fill="none" stroke="currentColor" stroke-width="1.4"/>',
    chain: '<circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M6 20c1-4 3-6 6-6s5 2 6 6" fill="none" stroke="currentColor" stroke-width="1.4"/>',
    book: '<path d="M4 5c3-1.5 6-1.5 8 0 2-1.5 5-1.5 8 0v13c-3-1.5-6-1.5-8 0-2-1.5-5-1.5-8 0zM12 5v13" fill="none" stroke="currentColor" stroke-width="1.4"/>',
    helmet: '<path d="M5 18c0-6 2-11 7-11s7 5 7 11M5 18h14M9 18v-4m6 4v-4" fill="none" stroke="currentColor" stroke-width="1.4"/>',
    moneybag: '<path d="M9 7c-3 2-5 5-5 8 0 4 3 6 8 6s8-2 8-6c0-3-2-6-5-8M9 7l-1-3h8l-1 3M9 7h6" fill="none" stroke="currentColor" stroke-width="1.4"/>',
    plough: '<path d="M4 20l6-10m0 0c2-3 5-4 8-3l-2 5c-2 1-4 1-6-2zm-2 10h10" fill="none" stroke="currentColor" stroke-width="1.4"/>',
    pitchfork: '<path d="M12 21V8m0 0V4m-4 4V4m8 4V4M8 8h8m-4 13l-3-4m3 4l3-4" fill="none" stroke="currentColor" stroke-width="1.4"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" class="icon">' + (ICONS[name] || '') + '</svg>';
  }

  /* =================================================================
   * ENGRAVED VIGNETTES — one lithograph plate per card (№1–№8).
   * Line art with hatch shading, no defs/patterns (no id collisions).
   * ================================================================= */
  function vh(x, y, w, h, step, cls) {          // vertical hatch shading
    let s = '<g class="' + (cls || 'vig-hatch') + '">';
    for (let i = x + step / 2; i < x + w - 0.5; i += step) {
      s += '<line x1="' + i + '" y1="' + y + '" x2="' + i + '" y2="' + (y + h) + '"/>';
    }
    return s + '</g>';
  }
  /* fine-detail helpers for the portrait plates */
  function dl(x1, y1, x2, y2, cls) {            // one diagonal/detail stroke
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + (cls || 'thin') + '"/>';
  }
  function dot(x, y, r, cls) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 1) + '" class="' + (cls || 'dotf') + '"/>';
  }
  function ear(cx, cy, side) {                  // small side ear (side: -1|1)
    return '<path d="M' + cx + ' ' + cy + ' q' + (3.4 * side) + ' 1.6 ' + (2.6 * side) + ' 5" class="thin"/>';
  }
  /* =================================================================
   * LITHOGRAPH PORTRAITS v5 — «Финишная колода».
   * The round winners of the four card labs, locked plate by plate:
   *   №1 Advokaat     A4 «Облака»      + Af3 «Открытый кодекс»     + AL4 «Тень на скуле»
   *   №2 Klerk        K2 «Окно»        + Kf4 «Читает лист»         + KL5 «Каррикатура: библиофил»
   *   №3 Burgemeester B4 «Колонны»     + Bf4 «Трость»              + голова как в игре
   *   №4 Secretaris   S5 «Полки с досье» + Sf1 «Оригинал»          + SL5 «Каррикатура: длинное лицо»
   *   №5 Veldwachter  V9 «Забор и межевой камень» + Vf1 «Оригинал» + голова как в игре
   *   №6 Ontvanger    Ob5 «Дверь сейфа» + Or3 «Действие: сверка»   + голова как в игре
   *   №7 Bartel       T5 «Мельница»    + Tf2 «Цеп через плечо»     + TL1 «Мимика: здоровый смех»
   *   №8 Sijmen       C6 «Борозды»     + Cf1 «Оригинал»            + голова как в игре
   * Art area: x 12–88, y 12–98 (name band from y 99). The only def is
   * the mesh45 hatch pattern, registered in ensureDefs().
   * ================================================================= */
  /* ---------- the card-lab pen: shorthands (same output as the labs) ---------- */
  const L = (x1, y1, x2, y2, c) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${c ? ` class="${c}"` : ''}/>`;
  const P = (d, c, ex) => `<path d="${d}"${c ? ` class="${c}"` : ''}${ex || ''}/>`;
  const R = (x, y, w, h, c, ex) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${c ? ` class="${c}"` : ''}${ex || ''}/>`;
  const C = (cx, cy, r, c) => `<circle cx="${cx}" cy="${cy}" r="${r}"${c ? ` class="${c}"` : ''}/>`;
  const EL = (cx, cy, rx, ry, c, tr) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${tr ? ` transform="rotate(${tr} ${cx} ${cy})"` : ''}${c ? ` class="${c}"` : ''}/>`;
  const D = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 0.9}" class="dotf"/>`;

  /* ---------- background scenes (round-1 lab) ---------- */
  function cloud(cx, cy, w) {
    return P(`M${cx - w / 2} ${cy}` +
      ` a${(w * .13).toFixed(1)} ${(w * .11).toFixed(1)} 0 0 1 ${(w * .2).toFixed(1)} ${(-w * .05).toFixed(1)}` +
      ` a${(w * .15).toFixed(1)} ${(w * .13).toFixed(1)} 0 0 1 ${(w * .3).toFixed(1)} ${(-w * .09).toFixed(1)}` +
      ` a${(w * .13).toFixed(1)} ${(w * .11).toFixed(1)} 0 0 1 ${(w * .2).toFixed(1)} ${(w * .02).toFixed(1)}` +
      ` a${(w * .12).toFixed(1)} ${(w * .1).toFixed(1)} 0 0 1 ${(w * .3).toFixed(1)} ${(w * .12).toFixed(1)}` +
      ' Z') +
      L((cx - w * .28).toFixed(1), cy + 3, (cx + w * .08).toFixed(1), cy + 3, 'faint') +
      L((cx - w * .1).toFixed(1), cy + 5, (cx + w * .3).toFixed(1), cy + 5, 'faint');
  }
  function pilasters() {
    let s = L(22, 12, 78, 12) + L(22, 17, 78, 17, 'thin');
    for (let x = 25; x <= 73; x += 4.6) s += L(x, 13.5, x + 2.2, 13.5, 'faint');
    s += L(25, 17, 25, 70) + L(31, 17, 31, 70) + R(23.5, 17, 9, 4.5) + R(24.5, 21.5, 7, 2, 'thin') + R(23.5, 66, 9, 4) +
      L(27.5, 23.5, 27.5, 64, 'thin') + L(29.2, 23.5, 29.2, 64, 'faint') +
      L(69, 17, 69, 70) + L(75, 17, 75, 70) + R(67.5, 17, 9, 4.5) + R(68.5, 21.5, 7, 2, 'thin') + R(67.5, 66, 9, 4) +
      L(71.5, 23.5, 71.5, 64, 'thin') + L(73.2, 23.5, 73.2, 64, 'faint');
    return s;
  }
  function windowPane(x, y, w, h, o) {
    o = o || {};
    let s = '';
    if (o.arch) {
      s += P(`M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h} Z`) +
        P(`M${x + 1.8} ${y + h} V${y + w / 2 + 1} A${w / 2 - 1.8} ${w / 2 - 1.8} 0 0 1 ${x + w - 1.8} ${y + w / 2 + 1} V${y + h} Z`, 'thin') +
        L(x + w / 2, y + h / 2, x + w / 2, y + h, 'thin') + L(x, y + h / 2, x + w, y + h / 2, 'thin') +
        P(`M${x + w * .28} ${y + w / 4} L${x + w * .72} ${y + h * .32}`, 'faint');
    } else {
      s += R(x, y, w, h) + R(x + 1.6, y + 1.6, w - 3.2, h - 3.2, 'thin') +
        L(x + w / 2, y, x + w / 2, y + h) + L(x, y + h / 2, x + w, y + h / 2, 'thin');
    }
    s += R(x - 2.5, y + h, w + 5, 2.2);
    return s;
  }
  function book(x, y, w, h, tilt) {
    return R(x, y - h, w, h, '', tilt ? ` transform="rotate(${tilt} ${x + w / 2} ${y})"` : '') +
      L(x + 1.4, y - h + 1.2, x + 1.4, y - 1.2, 'thin') + D(x + w / 2, y - h + 2.2, .55);
  }
  function roll(cx, cy, r) { return C(cx, cy, r) + C(cx, cy, r * .38, 'thin') + L(cx - r, cy + r * .75, cx + r, cy + r * .75, 'thin'); }
  function shelf(x0, x1, y, items) {
    let s = L(x0, y, x1, y) + L(x0, y + 2, x1, y + 2, 'thin') +
      P(`M${x0 + 3} ${y + 2} l-2.2 4.5`, 'thin') + P(`M${x1 - 3} ${y + 2} l2.2 4.5`, 'thin');
    (items || []).forEach(it => {
      if (it[0] === 'b') s += book(it[1], y, it[2], it[3], it[4]);
      else if (it[0] === 'r') s += roll(it[1], y - it[2] - 1, it[2]);
      else if (it[0] === 'k') s += R(it[1], y - it[3], it[2], it[3]) + L(it[1] + 1.2, y - it[3] + 1, it[1] + it[2] - 1.2, y - 1.2, 'thin');
    });
    return s;
  }
  function tuft(x, y, s) {
    s = s || 1;
    return P(`M${x} ${y} l${(-2.2 * s).toFixed(1)} ${(-4.5 * s).toFixed(1)} M${x} ${y} l0 ${(-5.5 * s).toFixed(1)} M${x} ${y} l${(2.2 * s).toFixed(1)} ${(-4.5 * s).toFixed(1)}`, 'thin');
  }
  function bird(x, y) { return P(`M${x} ${y} q2.2 -2.8 4.4 0`, 'thin') + P(`M${x + 4.4} ${y} q2.2 -2.8 4.4 0`, 'thin'); }
  function fenceRun(x0, x1, y1, y2) {
    let s = L(x0, y1, x1, y1 - 1) + L(x0, y2, x1, y2 - 1);
    for (let x = x0 + 2; x <= x1 - 1; x += 9) s += L(x, y1 - 3, x, y2 + 4);
    return s;
  }
  function millAt(x, y) {
    return P(`M${x - 6} ${y} L${x - 3.2} ${y - 16} H${x + 3.2} L${x + 6} ${y} Z`) +
      P(`M${x - 3.8} ${y - 16} L${x} ${y - 19.8} L${x + 3.8} ${y - 16}`) +
      R(x - 1.4, y - 6, 2.8, 6) + D(x, y - 8.5, .6) +
      C(x, y - 21, 1.2) +
      L(x, y - 21, x - 7.4, y - 27.4, 'xt') + L(x, y - 21, x + 7.4, y - 14.6, 'xt') +
      L(x, y - 21, x - 7.4, y - 14.6, 'thin') + L(x, y - 21, x + 7.4, y - 27.4, 'thin') +
      L(x - 7.4, y - 27.4, x - 4.8, y - 24.8, 'thin') + L(x + 7.4, y - 27.4, x + 4.8, y - 24.8, 'thin');
  }
  function furrows(y) {
    return L(28, y, 12, 94) + L(42, y, 31, 94) + L(58, y, 54, 94) + L(86, y, 88, 94, 'thin') +
      tuft(20, y, 1) + tuft(70, y, 1.1) + tuft(80, y, .9) + tuft(36, y, .8);
  }
  function signpost() {
    return fenceRun(12, 40, 58, 64) +
      /* shifted left so the sign stays clear of the bottom-right corner stamp */
      P('M67 92 V78 Q67 75 70 75 H77 Q80 75 80 78 V92 Z') + L(67, 79, 80, 79, 'thin') +
      L(69, 82, 69, 89, 'faint') + L(73, 82, 73, 89, 'faint') + L(77, 82, 77, 89, 'faint') +
      tuft(63, 94, .9) + tuft(71, 94, 1);
  }
  /* 45° mesh shadow (light from the right) */
  function shadeSide(cx, cy, rx, ry) {
    const p1x = (cx - rx * 0.72).toFixed(1), p1y = (cy - ry * 0.62).toFixed(1);
    const p2x = (cx - rx * 0.86).toFixed(1), p2y = (cy + ry * 0.55).toFixed(1);
    const ix = (rx * 0.56).toFixed(1), iy = (ry * 0.62).toFixed(1);
    return P('M' + p1x + ' ' + p1y + ' A' + rx + ' ' + ry + ' 0 0 0 ' + p2x + ' ' + p2y +
      ' A' + ix + ' ' + iy + ' 0 0 1 ' + p1x + ' ' + p1y + ' Z', 'meshf45');
  }

  /* ---------- утверждённые действия — раунды 2–3, 1:1 из лабораторий ---------- */
  const A1TAIL =
    '<line x1="20" y1="94" x2="80" y2="94"/>' +
    '<rect x="21.5" y="85.5" width="12" height="8.5" class="vig-wood"/>' +
    '<line x1="23.5" y1="88.5" x2="32" y2="88.5"/><line x1="23.5" y1="91.5" x2="32" y2="91.5"/>';
  /* Af3 «Открытый кодекс» — №1 */
  const FG1 =
    '<path d="M31 62 Q33 55.5 41 54 L59 54 Q67 55.5 69 62 L72.5 94 H27.5 Z" class="vig-robe"/>' +
    '<path d="M41 54 L46 73 L50 67 M59 54 L54 73"/>' +
    '<rect x="46" y="56" width="3.4" height="9.5" class="vig-paper"/><rect x="52" y="56" width="3.4" height="9.5" class="vig-paper"/>' +
    '<path d="M50 62 L37 66 L37 78 L50 74 Z" class="vig-paper"/>' +
    '<path d="M50 62 L63 66 L63 78 L50 74 Z" class="vig-paper"/>' +
    '<path d="M50 62 V74"/>' +
    '<path d="M40 70 L47 67.8 M40 73.5 L47 71.3 M53 67.8 L60 70 M53 71.3 L60 73.5" class="thin"/>' +
    '<path d="M31 62 Q27 68 35.5 70.5"/><path d="M69 62 Q73 68 64.5 70.5"/>' +
    '<circle cx="37.5" cy="70.5" r="2.4" class="vig-skin"/><circle cx="62.5" cy="70.5" r="2.4" class="vig-skin"/>' +
    D(50, 80.5, 1.1) + D(50, 85.5, 1.1) + D(50, 90.5, 1.1) + A1TAIL;
  /* Kf4 «Читает лист» — №2 */
  const FG2 =
    /* table pulled right so its edge never touches the corner stamp/frame */
    '<path d="M22 67 L52 62 L84 72 L48 80 Z" class="vig-wood"/>' +
    '<path d="M22 67 V94 H48 V80" class="vig-wood"/>' +
    vh(25, 72, 21, 20, 6) +
    '<circle cx="60" cy="66.6" r="2.1" class="vig-accent"/>' +
    '<path d="M44 70 L58 66"/><path d="M58 66 L54.5 67 M58 66 L55.5 63.8" class="thin"/>' +
    '<path d="M28 54 L26 68 H48 L46 52" class="vig-robe"/>' +
    D(37, 56.5, 1) + D(37, 60.5, 1) + D(37, 64.5, 1) +
    '<rect x="50" y="42" width="14" height="17" class="vig-paper" transform="rotate(4 57 50.5)"/>' +
    '<path d="M52.5 47 L61 45.5 M53 51 L61.5 49.5 M53.5 55 L60 54" class="thin"/>' +
    '<path d="M30 58 Q37 58.5 47 55.5"/><path d="M46 55 Q51 54 56.5 54.6"/>' +
    '<circle cx="48.5" cy="55.8" r="2.1" class="vig-skin"/><circle cx="57" cy="55" r="2.1" class="vig-skin"/>' +
    /* engraving shadow: short strokes under the tabletop edge */
    '<path d="M56 70.6 L57.4 74.4 M61.5 71.6 L62.9 75.4 M67 72.7 L68.4 76.5 M72.5 73.7 L73.9 77.5" class="faint"/>';
  /* Bf4 «Трость» — №3 */
  const B3MAIN =
    '<path d="M27 64 Q30 55.5 40 53.5 L60 53.5 Q70 55.5 73 64 L75 94 H25 Z" class="vig-robe"/>' +
    '<path d="M40 53.5 L44 76 M60 53.5 L56 76"/>' +
    '<path d="M46.5 55 Q49.5 59 47 65 Q49.5 69 47.5 74 M53.5 55 Q50.5 59 53 65 Q50.5 69 52.5 74" class="thin"/>' +
    D(50, 80, 1.1) + D(50, 86, 1.1) + D(50, 91, 1.1) +
    '<circle cx="38" cy="60" r="1.5"/><circle cx="41.5" cy="64" r="1.5"/><circle cx="44.5" cy="68" r="1.5"/><circle cx="47" cy="71.5" r="1.5"/>' +
    '<circle cx="62" cy="61" r="1.4"/><circle cx="59.5" cy="64.5" r="1.4"/><circle cx="57" cy="68" r="1.4"/><circle cx="54.5" cy="71" r="1.4"/>' +
    '<ellipse cx="50" cy="77.5" rx="5.6" ry="6.6"/><circle cx="50" cy="77.5" r="3.6"/>' +
    '<path d="M50 74.9 L50.7 76.6 L52.5 76.6 L51.1 77.7 L51.6 79.5 L50 78.4 L48.4 79.5 L48.9 77.7 L47.5 76.6 L49.3 76.6 Z" class="vig-accent"/>';
  const B3TUCK = '<path d="M42 68 Q46 74 50 71.5"/><line x1="40.5" y1="67" x2="44" y2="68.6"/>';
  const FG3 =
    B3MAIN + B3TUCK +
    '<circle cx="66" cy="70.5" r="1.7" class="vig-ochref"/>' +
    '<path d="M66 72 V94"/>' +
    '<path d="M62 60 Q67.5 67 66.3 72.5"/>' +
    '<circle cx="66" cy="74.5" r="2.5" class="vig-skin"/>';
  /* Sf1 «Оригинал» — №4 */
  const S4MAIN =
    '<path d="M30 62 Q34 56.5 42 55.5 L58 55.5 Q66 56.5 70 62 L74 94 H26 Z" class="vig-robe"/>' +
    '<path d="M42 55.5 L44.5 80 M58 55.5 L55.5 80"/>' +
    '<path d="M45 58 H55 L56.5 94 H43.5 Z" class="vig-paper"/>' +
    D(50, 64, 1) + D(50, 70, 1) + D(50, 76, 1) + D(50, 82, 1) + D(50, 88, 1) +
    '<path d="M44 46.5 H47 V55 H44 Z M53 46.5 H56 V55 H53 Z" class="vig-paper"/>' +
    '<path d="M50 56.5 L44 53 L44 60.5 Z M50 56.5 L56 53 L56 60.5 Z" class="vig-paper"/>' +
    '<circle cx="50" cy="56.5" r="1.6" class="vig-accent"/>' +
    '<path d="M48.4 58.5 L46.5 66 M51.6 58.5 L53.5 66" class="thin"/>';
  const S4ARM =
    '<path d="M58 62 Q65 59.5 69 56"/><path d="M61 66 Q67 63.5 70 59.5"/>' +
    '<circle cx="69.8" cy="54.8" r="2.5" class="vig-skin"/>';
  const S4LETTER =
    '<path d="M62 31 L77 29.4 L80 49 L65.5 51.2 Z" class="vig-paper"/>' +
    '<path d="M62.5 32.6 L70.5 41 L78 33.1" class="thin"/>' +
    '<circle cx="70.8" cy="42.5" r="2.3" class="vig-accent"/>';
  const FG4 = S4MAIN + S4ARM + S4LETTER +
    /* soft wall shadow under the dossier shelf */
    vh(59, 31.5, 25, 6, 5.5, 'faint');
  /* Vf1 «Оригинал» — №5 */
  const V5A =
    '<path d="M28 60 Q31 54.5 39 53 L61 53 Q69 54.5 72 60 L75 94 H25 Z" class="vig-robe"/>' +
    '<path d="M43 51 L44 55 M57 51 L56 55"/>' +
    '<rect x="45.5" y="50.5" width="4" height="6" class="vig-paper"/><rect x="50.5" y="50.5" width="4" height="6" class="vig-paper"/>' +
    D(43.5, 62, 1) + D(43.5, 68.5, 1) + D(43.5, 75, 1) + D(43.5, 81.5, 1) +
    D(56.5, 62, 1) + D(56.5, 68.5, 1) + D(56.5, 75, 1) + D(56.5, 81.5, 1) +
    '<rect x="33" y="55" width="8" height="3.4" class="vig-wood"/><line x1="34.5" y1="58.4" x2="34.5" y2="61"/><line x1="37" y1="58.4" x2="37" y2="61"/><line x1="39.5" y1="58.4" x2="39.5" y2="61"/>' +
    '<rect x="59" y="55" width="8" height="3.4" class="vig-wood"/><line x1="60.5" y1="58.4" x2="60.5" y2="61"/><line x1="63" y1="58.4" x2="63" y2="61"/><line x1="65.5" y1="58.4" x2="65.5" y2="61"/>' +
    '<line x1="27" y1="73" x2="73" y2="73"/><rect x="47" y="71.4" width="6" height="3.2"/>';
  const V5RAISE =
    '<path d="M66 61 Q74 56 78.5 49"/><path d="M69 65 Q76 61 80 55"/>' +
    '<circle cx="79" cy="47.5" r="2.7" class="vig-skin"/>' +
    '<line x1="79" y1="45" x2="86" y2="30.5" class="xt"/>' +
    '<circle cx="86.4" cy="29.4" r="2.5"/>';
  const V5LEFT = '<path d="M32 61 Q28.5 71 32.5 80"/><circle cx="33" cy="81.5" r="2.5" class="vig-skin"/>';
  const FG5 = V5A + V5RAISE + V5LEFT;
  /* Or3 «Действие: сверка» — №6 (фон Ob5 «Дверь сейфа») */
  const O6ROBE =
    '<path d="M24 60 Q28 53.5 38 52 L50 52 Q60 53.5 64 60 L68 94 H20 Z" class="vig-robe"/>' +
    '<path d="M38 52 L32 78 M50 52 L54 78"/>' +
    '<path d="M37 56 H49 L50.5 78 H35.5 Z" class="vig-paper"/>' +
    D(43, 62, 1) + D(43, 67, 1) + D(43, 72, 1) +
    /* engraved shading on the cloak flanks (light from the right) */
    '<path d="M25.5 63 Q24.2 76 25 92 M28 61.5 Q26.8 76 27.6 92 M30.5 60.5 Q29.5 72 30 84" class="faint"/>' +
    '<path d="M65.5 62 Q66.8 76 66 92 M67.8 64 Q68.6 76 68 88" class="faint"/>';
  /* «Пенежный мешок» — instead of the unreadable vault-wheel (owner note:
   * «штурвал»): a heavy tied sack with an engraved penning on the belly
   * and two coins on the floor — the satire reads at a glance. */
  const O6BAG =
    '<path d="M70.5 33.5 L69.6 40 M77.5 33.5 L78.4 40" class="thin"/>' +
    '<path d="M69.6 40 Q74 43.2 78.4 40" class="thin"/>' +
    '<path d="M70 40.8 Q61.5 48.5 63.8 58 Q65.8 65.8 74 65.8 Q82.2 65.8 84.2 58 Q86.5 48.5 78 40.8"/>' +
    '<path d="M69.6 40 l-2.6 -1.7 M78.4 40 l2.6 -1.7"/>' +
    /* a stack of pennings on the belly (reads as money, not as an avatar) */
    EL(74, 51.8, 4.1, 1.35, '', '') + EL(74, 54, 4.1, 1.35, '', '') + EL(74, 56.2, 4.1, 1.35, '', '') +
    EL(74, 51.8, 2.3, .7, '', '') +
    /* cloth folds: light hatch on the left flank of the sack */
    '<path d="M66.8 46 Q65.2 53 66.2 61 M69.4 44 Q68 52 68.8 62" class="faint"/>' +
    /* faint wall hatching above the sack — cabinet wall of the office */
    '<path d="M68.5 29.5 L74.5 23.5 M74 30.5 L80 24.5 M79.5 31.5 L85.5 25.5 M84.5 32.5 L89.5 27.5" class="faint"/>' +
    '<line x1="61.5" y1="66.6" x2="86.5" y2="66.6" class="thin"/>' +
    EL(67.5, 67, 2.2, .85, '') + EL(87.7, 66.2, 2.2, .85, '');
  const FG6 =
    O6ROBE +
    '<g transform="rotate(-16 35 60)">' + R(29, 50, 12, 20, 'vig-paper') +
    P('M31.5 55.5 H38.5 M31.8 59 H38 M32.2 62.5 H37', 'thin') +
    C(35.5, 66.5, 1.4, 'vig-accent') + '</g>' +
    '<path d="M29 60 Q28.2 56 30.8 52.6"/><circle cx="31.6" cy="52.2" r="2.2" class="vig-skin"/>' +
    '<path d="M56 60 Q50 62.5 45.5 61.8"/><path d="M58.5 63 Q53 65 48.5 63.8"/>' +
    '<circle cx="44.2" cy="61.6" r="2.2" class="vig-skin"/>' +
    P('M42.6 61.2 L40.4 60.5', 'thin') +
    P('M41 57.8 L43 57.4 M40.6 59.2 L42.6 58.8', 'faint');
  /* Tf2 «Цеп через плечо» — №7 */
  const T7A =
    '<path d="M31 62 Q33 55.5 40 54 L60 54 Q67 55.5 69 62 L72.5 94 H27.5 Z" class="vig-robe"/>' +
    '<path d="M42.5 54.5 L41 94 M57.5 54.5 L59 94"/>' +
    '<path d="M42.5 55 H57.5 L59 94 H41 Z" class="vig-paper"/>' +
    D(50, 62, 1) + D(50, 70, 1) + D(50, 78, 1) + D(50, 86, 1) +
    '<rect x="45" y="73" width="9.5" height="8" class="thin" stroke-dasharray="1.8 1.6"/>';
  const FG7 =
    T7A +
    /* dorsvlegel: vertical at the right edge, leather head hanging from the
     * ring (as on the ca. 1890 leaf) — no longer crossing the hat/mill */
    '<path d="M67.8 94 L67.1 30.6" class="xt"/>' +
    '<circle cx="67" cy="29.2" r="1.15"/>' +
    '<path d="M67 30.3 Q65.8 31.2 65.6 32.9" class="thin"/>' +
    '<path d="M65.7 32.9 Q62.5 34.5 62.9 40.4 L64.2 50.6 Q64.7 52.9 66.4 52.1 Q67.5 41.9 66.6 33.3 Z" class="vig-ochref"/>' +
    '<path d="M65.7 32.9 Q62.5 34.5 62.9 40.4 L64.2 50.6 Q64.7 52.9 66.4 52.1 Q67.5 41.9 66.6 33.3 Z"/>' +
    '<path d="M56.5 55.5 Q61 56.4 65.5 57.4"/>' +
    '<circle cx="65.9" cy="57.6" r="2.7" class="vig-skin"/>';
  /* Cf1 «Оригинал» — №8 */
  const S8A =
    '<path d="M34 62 Q36 56.5 44 55 L60 55 Q68 56.5 70 62 L73 94 H31 Z" class="vig-robe"/>' +
    '<path d="M52 63 V94"/><line x1="45.5" y1="56.5" x2="44" y2="62"/><line x1="58.5" y1="56.5" x2="60" y2="62" class="thin"/>' +
    D(54.5, 68, 1) + D(54.5, 76, 1) + D(54.5, 84, 1) +
    '<path d="M45 54 H59 L52 63 Z" class="vig-accent"/>';
  const S8FORK =
    '<line x1="74" y1="94" x2="74" y2="34" class="xt"/>' +
    '<line x1="68" y1="34" x2="80" y2="34"/>' +
    '<line x1="68" y1="34" x2="67" y2="22"/><line x1="74" y1="34" x2="74" y2="20"/><line x1="80" y1="34" x2="81" y2="22"/>';
  const S8ARMS =
    '<path d="M62 63 Q67 62 69.8 58.5 M60.5 66 Q65 65 67.5 62.5"/>' +
    '<circle cx="71.5" cy="57" r="2.6" class="vig-skin"/>' +
    '<path d="M60 74 Q65.5 73 68.5 70.5 M58.5 77.5 Q63.5 76.5 66.5 74.5"/>' +
    '<circle cx="71" cy="69.5" r="2.6" class="vig-skin"/>';
  const FG8 = S8A +
    /* straw-hat hatching: three light lines inside the cone */
    '<path d="M47.8 31 Q52 29.2 56.2 31 M48.8 29.4 Q52 27.9 55.2 29.4 M49.8 27.9 Q52 26.8 54.2 27.9" class="faint"/>' +
    S8FORK + S8ARMS;

  /* ---------- утверждённые лица — раунд 4, 1:1 из лаборатории ---------- */
  const FSK1 = '<ellipse cx="50" cy="42" rx="7.5" ry="8.5" class="vig-skin"/>' + ear(42.5, 43, -1) + ear(57.5, 43, 1);
  const FHAT1 = '<path d="M42.5 40 Q40.5 45 43 50.5 Q44.5 52.5 46.5 51.5" class="hairf"/><path d="M57.5 40 Q59.5 45 57 50.5 Q55.5 52.5 53.5 51.5" class="hairf"/><path d="M43 37 Q50 30.5 57 37" class="hairf"/><circle cx="42" cy="46.5" r="2.1"/><circle cx="44.5" cy="50" r="1.9"/><circle cx="58" cy="46.5" r="2.1"/><circle cx="55.5" cy="50" r="1.9"/>';
  const FEAT1 = '<path d="M45 39.5 Q47 38.3 49 39.5 M51 39.5 Q53 38.3 55 39.5" class="thin"/>' +
    D(47, 41.6, .95) + D(53, 41.6, .95) +
    '<path d="M50 41.5 Q51.6 44.5 50 46.5" class="thin"/>' +
    '<path d="M46.5 51 Q50 53.6 53.5 51"/>' +
    '<path d="M47 55.5 Q50 57 53 55.5" class="thin"/>' +
    '<path d="M44 46.5 Q45 48.5 44.4 50" class="thin"/>';
  const FHAT2 = '<path d="M30.5 40 Q31.5 34 37 33 Q43.5 34 43.5 40 Z" class="hairf"/><path d="M31 37.5 Q30 35 31.5 33.2 M35 34.8 L34.5 32 M39 34.6 L39.8 32.2" class="thin"/>';
  const FHAT4 = '<path d="M43 37.5 Q43.5 31 50 30 Q56.5 31 57 37.5 L55 37 Q54 33 50 32.8 Q46 33 45 37 Z" class="hairf"/><line x1="52" y1="30.6" x2="51" y2="36" class="thin"/>';
  const FSK7 = '<ellipse cx="50" cy="41" rx="7.5" ry="8.5" class="vig-skin"/>' + ear(42.5, 42, -1) + ear(57.5, 42, 1);
  const FHAT7 = '<ellipse cx="50" cy="34" rx="13.5" ry="3.6" class="vig-ochref"/><path d="M43 33.5 Q43 25.5 50 24.5 Q57 25.5 57 33.5" class="vig-ochref"/><line x1="43.6" y1="31" x2="56.4" y2="31"/>';
  const STUB5 = D(45, 54.4, .6) + D(47.5, 55.8, .6) + D(50, 56.2, .6) + D(52.5, 55.8, .6) + D(55, 54.4, .6);
  /* MOLE7 removed (owner note: симметричные бородавки читались как
   * «роботизированные кружки») — stubble kept instead */
  const FACE = {
    1: /* AL4 «Тень на скуле» */
      FSK1 + FHAT1 + FEAT1 + shadeSide(50, 42, 7.5, 8.5) +
      '<path d="M50.6 47.3 q1.6 0.4 2.6 -0.1" class="faint"/>',
    2: /* KL5 «Каррикатура: библиофил» */
      '<ellipse cx="37" cy="44" rx="7.2" ry="8.4" class="vig-skin"/>' + ear(30, 45, -1) + FHAT2 +
      '<path d="M30.2 36.6 L29.2 34.4 M43.6 36.8 L45.2 34.8" class="thin"/>' +
      '<path d="M32.5 40.5 Q35 39.4 37 40.5 M39 40.5 Q41 39.4 43.5 40.5" class="thin"/>' +
      '<path d="M33 43 L37 44.2 M39 44.2 L43 43" class="thin"/>' +
      D(35.6, 44.5, 1.0) + D(41.2, 44.6, 1.0) +
      '<path d="M37 44.5 Q38.6 47 37 49.2" class="thin"/>' +
      '<circle cx="37" cy="52.7" r="1.85" class="thin"/>' +
      '<path d="M34.5 55 Q37 56.2 39.5 55" class="thin"/>',
    3: /* голова как в игре (REF) */
      '<ellipse cx="50" cy="40" rx="8" ry="8.5" class="vig-skin"/>' +
      ear(42, 41, -1) + ear(58, 41, 1) +
      /* stroke sideburns instead of the filled tufts — no more «headphones» */
      '<path d="M40.9 40.6 q.7 3.4 2.4 5.2 M59.1 40.6 q-.7 3.4 -2.4 5.2" class="thin"/>' +
      '<path d="M44 33.5 Q50 30.5 56 33.5" class="thin"/>' +
      '<path d="M44 39 L48 40 M52 40 L56 39" class="thin"/>' +
      D(46, 41.3, .95) + D(54, 41.3, .95) +
      '<path d="M49 41 Q52 44 50.2 46.8 Q49.2 48.4 50.8 48.4" class="thin"/>' +
      '<path d="M46 50.5 Q50 53.2 54 50.5"/>' +
      /* plump self-satisfied cheeks: soft strokes instead of the flat ochre
       * dots (owner note: «кружки как наушники») + bakkebaarden along the jaw */
      '<path d="M41.7 44.8 q1.5 1.7 1 3.8 M43.7 45.4 q.8 1.2 .5 2.6" class="faint"/>' +
      '<path d="M58.3 44.8 q-1.5 1.7 -1 3.8 M56.3 45.4 q-.8 1.2 -.5 2.6" class="faint"/>' +
      '<path d="M41.2 46.9 Q41.6 50 43.5 51.9 M58.8 46.9 Q58.4 50 56.5 51.9" class="thin"/>' +
      '<path d="M45 53 Q50 56.6 55 53 M46 55.6 Q50 58 54 55.6" class="thin"/>',
    4: /* SL5 «Каррикатура: длинное лицо» */
      '<ellipse cx="50" cy="40" rx="6.6" ry="9" class="vig-skin"/>' +
      ear(43, 41, -1) + ear(57, 41, 1) + FHAT4 +
      '<path d="M43 43 L43 47.5 M57 43 L57 47.5" class="thin"/>' +
      '<path d="M45.2 38.7 L49 39.3 M51 39.3 L54.8 38.7" class="thin"/>' +
      '<path d="M49.6 37.2 Q50.3 38.3 49.7 39.3" class="thin"/>' +
      D(47, 40.6, .95) + D(53, 40.6, .95) +
      '<path d="M50 40.3 Q51.4 43.6 50 46.3" class="thin"/>' +
      '<path d="M46 50 Q50 53.2 54 50"/>' +
      '<path d="M47 55 Q50 56.4 53 55" class="thin"/>',
    5: /* голова как в игре (REF) */
      '<ellipse cx="50" cy="40" rx="7.5" ry="8" class="vig-skin"/>' +
      ear(42.5, 41, -1) + ear(57.5, 41, 1) +
      '<path d="M43.5 26.5 H56.5 V33 H43.5 Z"/><ellipse cx="50" cy="26.5" rx="6.5" ry="2"/>' +
      '<path d="M41.5 33.5 Q50 37 58.5 33.5"/>' +
      '<circle cx="45.5" cy="29.6" r="1.9" class="vig-accent"/>' +
      '<path d="M43.5 42 Q42.4 47 44.2 51.5 L45.8 50.2 L45 42.6 Z" class="hairf"/>' +
      '<path d="M56.5 42 Q57.6 47 55.8 51.5 L54.2 50.2 L55 42.6 Z" class="hairf"/>' +
      '<path d="M45 38 L49 39.8 M55 38 L51 39.8" class="thin"/>' +
      D(47, 41.6, .95) + D(53, 41.6, .95) +
      '<path d="M50 41.8 Q51.6 44.8 50 46.8" class="thin"/>' +
      '<path d="M46.5 51.5 Q50 52.6 53.5 51.5"/>' +
      '<path d="M45.5 55 Q50 56.4 54.5 55" class="thin"/>',
    6: /* голова как в игре (REF) */
      '<ellipse cx="44" cy="38" rx="8.5" ry="9" class="vig-skin"/>' +
      ear(35.5, 39.5, -1) + ear(52.5, 39.5, 1) +
      /* sideburns as strokes instead of the filled pads (headphone look) */
      '<path d="M36 38.9 q.5 2.9 2 4.7 M51.9 38.9 q-.5 2.9 -2 4.7" class="thin"/>' +
      '<line x1="38" y1="33" x2="40" y2="30.2" class="thin"/><line x1="42" y1="32" x2="44" y2="29.4" class="thin"/>' +
      /* thick brows knotted down toward the bridge — greedy frown */
      '<path d="M36.6 33.2 Q39.4 33.4 42.2 35.2 L42.2 36.8 Q39.2 35.2 36.6 35 Z" class="hairf"/>' +
      '<path d="M51.4 33.2 Q48.6 33.4 45.8 35.2 L45.8 36.8 Q48.8 35.2 51.4 35 Z" class="hairf"/>' +
      '<path d="M38 38 Q40 39.8 42 38 M46 38 Q48 39.8 50 38" class="thin"/>' +
      D(40, 39, .85) + D(48, 39, .85) +
      '<path d="M38.6 40.7 Q40 41.6 41.5 40.8 M46.5 40.7 Q48 41.6 49.5 40.8" class="thin"/>' +
      '<path d="M43.5 38 Q45.6 42 44 45 Q43 46.6 45.2 46.6" class="thin"/>' +
      /* handlebar moustache + goatee — the face of the ca. 1890 Ontvanger */
      '<path d="M45.2 47.6 Q41.4 46.4 39.4 48.8 Q38.8 50.4 40.8 50.6 Q43.2 50.8 45.2 49.6 M44.8 47.6 Q48.6 46.4 50.6 48.8 Q51.2 50.4 49.2 50.6 Q46.8 50.8 44.8 49.6" class="thin"/>' +
      '<path d="M39.4 48.8 q-1.7 .9 -1.2 2.4 M50.6 48.8 q1.7 .9 1.2 2.4" class="thin"/>' +
      '<path d="M44 51.4 Q44.5 54 45.9 55.4 Q47.3 54 47.8 51.4" class="thin"/>' +
      '<circle cx="48" cy="38.8" r="3.7" class="thin"/><path d="M51.6 40.5 Q55 46 56 50.5" class="thin"/>' +
      '<path d="M38.2 50.2 Q41 54 43.6 55 M49.8 50.2 Q47 54 45.9 55.2" class="faint"/>',
    7: /* TL1 «Мимика: здоровый смех» */
      FSK7 + FHAT7 +
      '<path d="M44.4 38.6 Q46.5 37.2 48.6 38.4 M51.4 38.4 Q53.5 37.2 55.6 38.6" class="thin"/>' +
      '<path d="M45.1 41.7 Q46.8 40.1 48.5 41.5 M51.5 41.5 Q53.2 40.1 54.9 41.7" class="thin"/>' +
      '<path d="M50 41 Q51.6 44.5 50 46.5" class="thin"/>' +
      '<path d="M45.6 44.6 q1.7 1.1 3.3 .2 M51.3 44.6 q1.7 1.1 3.3 .2" class="thin"/>' +
      /* weary closed mouth with the clay pipe (as on the ca. 1890 leaf) */
      '<path d="M45.6 51.5 Q49.8 52.9 53.3 51.4" class="thin"/>' +
      '<path d="M53.1 51.8 L58.6 53.3" class="thin"/>' +
      '<path d="M58.3 53 L61.3 54 L60.5 57.4 L57.6 56.4 Z" class="vig-ochref"/>' +
      '<path d="M58.3 53 L61.3 54 L60.5 57.4 L57.6 56.4 Z"/>' +
      '<path d="M59.5 52.5 q2.3 -2.1 1.1 -4.6 q-1 -2.3 1.7 -4.1" class="thin"/>' +
      '<path d="M43.9 43.1 l-1.3 0.7 M56.1 43.1 l1.3 0.7" class="thin"/>' +
      STUB5,
    8: /* голова как в игре (REF) */
      '<ellipse cx="52" cy="41" rx="7.5" ry="8.5" class="vig-skin"/>' +
      ear(44.5, 42, -1) + ear(59.5, 42, 1) +
      '<path d="M45 33 Q45.5 26.5 52 25.5 Q58.5 26.5 59 33 Z" class="vig-robe"/>' +
      '<line x1="42.5" y1="33.8" x2="61.5" y2="33.8" class="xt"/>' +
      /* heavy angry brows: knotted down toward the bridge (pitchfork dreams) */
      '<path d="M44.6 36.4 Q47.4 36.8 49.9 39.4 L49.3 40.9 Q47 38.6 44.6 38.2 Z" class="hairf"/>' +
      '<path d="M59.4 36.4 Q56.6 36.8 54.1 39.4 L54.7 40.9 Q57 38.6 59.4 38.2 Z" class="hairf"/>' +
      D(47.5, 41.4, .95) + D(56.5, 41.4, .95) +
      '<path d="M52 41 Q53.6 44.5 52 46.5" class="thin"/>' +
      '<path d="M46 51 Q52 55.8 58 51"/><line x1="49" y1="51.8" x2="49" y2="53.8" class="thin"/><line x1="52" y1="52.6" x2="52" y2="54.6" class="thin"/><line x1="55" y1="51.8" x2="55" y2="53.8" class="thin"/>' +
      '<path d="M45 55 L46.5 53.6 M59 55 L57.5 53.6" class="thin"/>' +
      D(47, 57, .6) + D(50.5, 58, .6) + D(54.5, 57.6, .6) + D(57, 55.8, .6) +
      '<circle cx="62" cy="49.2" r="0.8"/>'
  };

  /* ---------- approved backgrounds (round-1 picks) ---------- */
  const BG = {
    1: cloud(27, 26, 20) + cloud(66, 30, 22) + cloud(20, 44, 14) + cloud(73, 48, 14) + L(34, 17, 44, 17, 'faint') + L(56, 18, 64, 18, 'faint'),
    2: windowPane(56, 14, 24, 26, { arch: true }),
    3: pilasters(),
    4: shelf(58, 86, 26, [['b', 59, 3.5, 9], ['b', 64, 4, 11], ['b', 69.5, 3.5, 8, 6], ['b', 74, 4, 10], ['r', 83, 2.4]]),
    5: signpost(),
    7: millAt(24, 52) + furrows(52),
    8: L(12, 52, 88, 52, 'thin') + furrows(52) + bird(20, 22) + bird(28, 18)
  };

  const VIG = {
    1: BG[1] + FG1 + FACE[1],
    2: BG[2] + FG2 + FACE[2],
    3: BG[3] + FG3 + FACE[3],
    4: BG[4] + FG4 + FACE[4],
    5: BG[5] + FG5 + FACE[5],
    6: O6BAG + FG6 + FACE[6],
    7: BG[7] + FG7 + FACE[7],
    8: BG[8] + FG8 + FACE[8]
  };
  /* corner stamps (v5.1): officials get a wax seal (seal-red), peasants a
   * wheat ear (field green) — camp affiliation reads at a glance (owner note:
   * «принадлежность к бюрократам или пахарям считывается мгновенно»).
   * The paper halo lets the stamp sit OVER the scene without collisions. */
  function waxSeal(x, y) {
    let s = '<g class="stmp stmp-seal" transform="translate(' + x + ',' + y + ')">';
    s += '<circle r="5.9" class="stmp-halo"/>';
    const N = 10, R2 = 3.15, AR = 1.1;
    let d = '';
    for (let i = 0; i <= N; i++) {
      const a = (i % N) * 2 * Math.PI / N - Math.PI / 2;
      const px = (Math.cos(a) * R2).toFixed(2), py = (Math.sin(a) * R2).toFixed(2);
      d += (i ? ' A' + AR + ' ' + AR + ' 0 0 1 ' : 'M') + px + ' ' + py;
    }
    s += '<path d="' + d + ' Z" class="stmp-wax"/>';
    s += '<circle r="2" class="stmp-core"/>';
    s += '<path d="M0 -3 L0 -1.2 M0 1.2 L0 3 M-3 0 L-1.2 0 M1.2 0 L3 0 M-2.1 -2.1 L-1 -1 M1 -1 L2.1 -2.1 M-2.1 2.1 L-1 1 M1 1 L2.1 2.1"/>';
    return s + '</g>';
  }
  function wheatEar(x, y) {
    let s = '<g class="stmp stmp-wheat" transform="translate(' + x + ',' + y + ')">';
    s += '<circle r="5.9" class="stmp-halo"/>';
    s += '<line x1="0" y1="5.2" x2="0" y2="-1.9"/>';
    s += '<path d="M0 -1.9 L-1.2 -4.5 M0 -1.9 L1.2 -4.5 M0 -1.9 L0 -5.1" class="stmp-awn"/>';
    s += EL(-1.45, 2.7, 1.35, .62, 'stmp-grain', 30) + EL(1.45, 2.7, 1.35, .62, 'stmp-grain', -30) +
         EL(-1.45, .35, 1.35, .62, 'stmp-grain', 30) + EL(1.45, .35, 1.35, .62, 'stmp-grain', -30) +
         EL(-1.3, -1.9, 1.25, .58, 'stmp-grain', 30) + EL(1.3, -1.9, 1.25, .58, 'stmp-grain', -30);
    return s + '</g>';
  }
  function stamps4(n) {
    const f = n >= 7 ? wheatEar : waxSeal;
    return f(15.5, 15.5) + f(84.5, 15.5) + f(15.5, 92) + f(84.5, 92);
  }
  function vignette(n) {
    const c = E.CARDS[n - 1];
    if (!c) return '';
    /* «Буры»: raster plates with the frame, corner stamps and name band
     * baked in — the game draws no chrome over them (owner: «вкуснее
     * векторов», прогоны №1–2, №5 с жезлем, ломающим рамку). */
    if (S.cardArt === 'bury' && window.BSBury && BSBury.FULL[n]) {
      return '<img class="vig-img bury" src="' + BSBury.FULL[n] + '" alt="' + esc(c.nl) + '">';
    }
    const SHORT = { 6: 'Ontvanger', 7: 'Bartel', 8: 'Sijmen' };
    const nm = SHORT[n] || c.nl;
    /* long names auto-shrink so the band number never touches the caption */
    const nmCls = nm.length >= 12 ? ' vig-nm-xl' : nm.length >= 9 ? ' vig-nm-lg' : '';
    /* two plate sets: the lithograph portraits and the symbolic medallions */
    const art = (S.cardArt === 'symbolic') ? symArt(n) : VIG[n];
    if (!art) return '';
    return '<svg viewBox="0 0 100 122" class="vig">' +
      '<rect x="2.5" y="2.5" width="95" height="117" class="vig-plate" filter="url(#bsgrain)"/>' +
      '<rect x="6.5" y="6.5" width="87" height="109" class="vig-in"/>' +
      '<rect x="9.5" y="9.5" width="81" height="103" class="vig-in2"/>' +
      '<g class="vig-l">' + art + '</g>' +
      stamps4(n) +
      '<rect x="6.5" y="99" width="87" height="16.5" class="vig-band"/>' +
      '<text x="12" y="110.8" class="vig-no">' + n + '</text>' +
      '<text x="56" y="110.8" text-anchor="middle" class="vig-name' + nmCls + '">' + nm + '</text>' +
      '</svg>';
  }
  /* bare scene cropped as an icon (card chips, compare tables, tooltip) */
  function iconVig(n) {
    if (S.cardArt === 'bury' && window.BSBury && BSBury.THUMB[n]) {
      return '<img class="icon vigicon vigicon-img" src="' + BSBury.THUMB[n] + '" alt="">';
    }
    if (S.cardArt === 'symbolic' || !VIG[n]) return icon(E.CARDS[n - 1] ? E.CARDS[n - 1].icon : '');
    return '<svg viewBox="12 12 76 86" class="icon vigicon"><g class="vig-l">' + VIG[n] + '</g></svg>';
  }
  /* =================================================================
   * SYMBOLIC SET v1 — «Символы»: one uniform composition for all eight
   * cards — a ticked medallion ring, the role glyph in the middle, a
   * ground line with a light hatch. Two inks: officials (№1–6) in the
   * seal-red, peasants (№7–8) in the field-green. Same art area as the
   * litho plates, so the frame, band and layout stay identical.
   * ================================================================= */
  function symArt(n) {
    const c = E.CARDS[n - 1];
    const ink = n >= 7 ? 'sym-g' : 'sym-r';
    let s = '<g class="sym ' + ink + '">';
    for (let a = 0; a < 24; a++) {
      const rad = a * 15 * Math.PI / 180;
      const x1 = (50 + Math.cos(rad) * 33.5).toFixed(1), y1 = (46 + Math.sin(rad) * 33.5).toFixed(1);
      const x2 = (50 + Math.cos(rad) * 36.5).toFixed(1), y2 = (46 + Math.sin(rad) * 36.5).toFixed(1);
      s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="sym-tick"/>';
    }
    s += '<circle cx="50" cy="46" r="31" class="sym-ring1"/>' +
         '<circle cx="50" cy="46" r="27" class="sym-ring2"/>' +
         '<g transform="translate(31,27) scale(1.58)">' + (ICONS[c.icon] || '') + '</g>' +
         '</g>';
    s += '<line x1="16" y1="90" x2="84" y2="90"/>' +
         vh(16, 92.5, 68, 5, 5, 'sym-hatch') +
         fleuron(22, 90) + fleuron(78, 90);
    return s;
  }

  /* ---------------- scene art: pot bowl, pawn, coin, seal, laurel ----------------
   * №2 «Касса-чаша»: the bowl carries a real STACK of pennings — one
   * engraved coin per ~12 in the pot, capped at 7. Dec-2026 fix: the old
   * slots scattered coins that floated detached above the rim (the user
   * read them as a broken «swirl») — now the pile is a centered pyramid
   * that grows OUT of the bowl and stays attached at every level. */
  const POT_COIN_SLOTS = [
    [45, 29],                      // first coin sits in the bowl
    [37, 29], [53, 29],            // bottom row fills the rim
    [41, 24], [49, 24],            // middle row
    [45, 19],                      // top row
    [45, 13]                       // peak — the bowl is full
  ];
  function potBowlSvg(pot) {
    const n = Math.max(0, Math.min(POT_COIN_SLOTS.length, Math.ceil((pot || 0) / 12)));
    let coins = '';
    POT_COIN_SLOTS.slice(0, n).forEach(p => {
      coins += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="7" ry="3" class="potcoin"/>' +
        '<ellipse cx="' + p[0] + '" cy="' + (p[1] - 0.7) + '" rx="4.4" ry="1.7" class="potcoin2"/>';
    });
    return '<svg viewBox="0 0 90 62" class="potbowl">' +
      coins +
      '<ellipse cx="45" cy="31" rx="30" ry="5.5" class="potline"/>' +
      '<path d="M15 31 Q19 50 45 50 Q71 50 75 31 Q60 36 45 36 Q30 36 15 31 Z" class="potbody"/>' +
      '<path d="M37 50 L35 56 L55 56 L53 50" class="potline"/>' +
      vh(24, 36, 42, 10, 5, 'pot-hatch') +
      '</svg>';
  }
  function pawnSvg() {
    return '<svg viewBox="0 0 24 24" class="pawn" aria-hidden="true">' +
      '<circle cx="12" cy="7.5" r="3.6"/>' +
      '<path d="M9.2 11.5 L7.5 17 L16.5 17 L14.8 11.5 Z"/>' +
      '<path d="M6.5 19 L17.5 19 L18.5 21.5 L5.5 21.5 Z"/></svg>';
  }
  /* №7 «Пеннинг-гравюра»: the coin is a real penning — brass body from the
   * shared gradient, an engraved rim ring, a profile bust and the year —
   * kin to the coins scattered on the lithograph itself. */
  function penningCoinSvg(cls) {
    return '<svg viewBox="0 0 20 20" class="coin penning' + (cls ? ' ' + cls : '') + '" aria-hidden="true">' +
      '<circle cx="10" cy="10" r="8.4" class="pn-body"/>' +
      '<circle cx="10" cy="10" r="6.7" class="pn-rim"/>' +
      '<circle cx="9.3" cy="7.6" r="2" class="pn-head"/>' +
      '<path d="M6.6 13.1 Q9.3 9.9 12 13.1" class="pn-bust"/>' +
      '<text x="10" y="17.3" text-anchor="middle" class="pn-year">1840</text>' +
      '</svg>';
  }
  function coinSvg() { return penningCoinSvg(); }
  function sealSvg() {
    return '<svg viewBox="0 0 24 24" class="orn" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9" class="sealbody"/>' +
      '<path d="M12 6.6 L13.5 10 L17.4 10 L14.4 12.4 L15.5 16 L12 13.9 L8.5 16 L9.6 12.4 L6.6 10 L10.5 10 Z" class="sealstar"/></svg>';
  }
  function dieMiniSvg() {
    return '<svg viewBox="0 0 24 24" class="orn" aria-hidden="true">' +
      '<rect x="3" y="3.5" width="18" height="18" rx="4" class="die-mini-body"/>' +
      '<circle cx="8.5" cy="9" r="1.9" class="die-mini-pip"/><circle cx="15.5" cy="9" r="1.9" class="die-mini-pip"/>' +
      '<circle cx="8.5" cy="15.5" r="1.9" class="die-mini-pip"/><circle cx="15.5" cy="15.5" r="1.9" class="die-mini-pip"/></svg>';
  }
  function laurelSide() {
    let s = '<path d="M40 86 C38 62 30 38 16 12" class="laurel-stem"/>';
    [[37, 76, -25], [34, 62, -40], [29, 48, -55], [23, 34, -65], [17, 22, -75], [42, 84, -12]].forEach(p => {
      s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="6.5" ry="2.5" transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')" class="laurel-leaf"/>';
    });
    return s;
  }
  function laurelSvg(side) {
    return '<svg viewBox="0 0 52 96" class="laurel" aria-hidden="true">' +
      (side === 'r' ? '<g transform="translate(52,0) scale(-1,1)">' + laurelSide() + '</g>' : laurelSide()) +
      '</svg>';
  }
  function mastOrn() {
    const die = (x, rot, letter) =>
      '<g transform="translate(' + x + ',12) rotate(' + rot + ')">' +
      '<rect x="-8.5" y="-8.5" width="17" height="17" rx="4" class="orn-die"/>' +
      (letter
        ? '<text x="0" y="4.5" text-anchor="middle" class="orn-letter">' + letter + '</text>'
        : '<circle cx="-3.4" cy="-3.4" r="1.7" class="orn-pip"/><circle cx="3.4" cy="3.4" r="1.7" class="orn-pip"/><circle cx="0" cy="0" r="1.7" class="orn-pip"/>') +
      '</g>';
    return '<svg viewBox="0 0 260 24" class="mastorn" aria-hidden="true">' +
      '<line x1="4" y1="12" x2="102" y2="12" class="orn-line"/>' +
      '<line x1="158" y1="12" x2="256" y2="12" class="orn-line"/>' +
      die(116, -12, 'B') + die(144, 10, 'S') + '</svg>';
  }

  /* shared SVG defs: lithographic stone-paper grain (referenced as #bsgrain) */
  function ensureDefs() {
    if ($('#bsdefs')) return;
    const d = el('div', '');
    d.id = 'bsdefs';
    d.style.cssText = 'position:absolute;top:0;left:0;width:0;height:0;overflow:hidden';
    d.innerHTML =
      '<svg width="0" height="0" aria-hidden="true"><defs>' +
      '<filter id="bsgrain" x="-8%" y="-8%" width="116%" height="116%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/>' +
      '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0.40  0 0 0 0 0.34  0 0 0 0 0.22  0 0 0 0.07 0" result="tint"/>' +
      '<feComposite in="SourceGraphic" in2="tint" operator="over"/>' +
      '</filter>' +
      '<pattern id="mesh45" width="4.6" height="4.6" patternUnits="userSpaceOnUse">' +
      '<path d="M0 4.6 L4.6 0" class="meshln"/>' +
      '</pattern>' +
      '<radialGradient id="pengrad" cx="34%" cy="30%" r="80%">' +
      '<stop offset="0%" stop-color="#e6cd85"/>' +
      '<stop offset="55%" stop-color="#c19a3d"/>' +
      '<stop offset="100%" stop-color="#8a6a1c"/>' +
      '</radialGradient>' +
      '</defs></svg>';
    document.body.appendChild(d);
  }

  /* ---------------- dice SVG v3 — engraved bone dice, real thickness,
   * more symbols on every face (fleurons, hat/quill, struck coin) ---------- */
  function pipSvg(n) {
    const P = { 1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[30, 30], [50, 50], [70, 70]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]], 5: [[30, 30], [70, 30], [50, 50], [30, 70], [70, 70]], 6: [[30, 28], [70, 28], [30, 50], [70, 50], [30, 72], [70, 72]] };
    return (P[n] || []).map(p =>
      '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" class="pip"/>' +
      '<circle cx="' + (p[0] - 2.6) + '" cy="' + (p[1] - 2.6) + '" r="2.4" class="pip-hl"/>').join('');
  }
  /* tiny engraved fleuron for the corners of a number face */
  function fleuron(x, y) {
    return '<path d="M' + x + ' ' + (y - 3.2) + ' L' + (x + 2.6) + ' ' + y + ' L' + x + ' ' + (y + 3.2) + ' L' + (x - 2.6) + ' ' + y + ' Z" class="fleuron"/>';
  }
  /* B-face: farmer's hat glyph — the Boer is who trembles */
  function hatGlyph(x, y) {
    return '<g class="glyph"><path d="M' + (x - 9) + ' ' + y + ' Q' + x + ' ' + (y - 10) + ' ' + (x + 9) + ' ' + y + '"/>' +
      '<line x1="' + (x - 12) + '" y1="' + y + '" x2="' + (x + 12) + '" y2="' + y + '"/></g>';
  }
  /* S-face: quill glyph — the Secretaris writes it all down */
  function quillGlyph(x, y) {
    return '<g class="glyph"><path d="M' + (x - 8) + ' ' + (y + 6) + ' Q' + (x - 2) + ' ' + (y - 9) + ' ' + (x + 9) + ' ' + (y - 6) + '"/>' +
      '<path d="M' + (x - 8) + ' ' + (y + 6) + ' Q' + (x - 3) + ' ' + (y + 2) + ' ' + (x + 1) + ' ' + (y - 1) + '"/></g>';
  }
  /* niet-face: a struck-through coin — the tax that eats the purse */
  function coinStrike(x, y) {
    return '<g class="glyph"><circle cx="' + x + '" cy="' + y + '" r="5.5"/>' +
      '<line x1="' + (x - 4) + '" y1="' + (y + 4) + '" x2="' + (x + 4) + '" y2="' + (y - 4) + '"/></g>';
  }
  /* (side pips removed — dice are flat 2D plates now) */
  function dieFaceSvg(v, rest) {
    /* v4: FLAT 2D die — one engraved face, no fake side walls, no cast
     * shadow ellipse. Litho print offset is left to CSS drop-shadow only. */
    let inner;
    if (v === 'B' || v === 'S') {
      /* v1.3.1: the glyph sits INSIDE the cart, centred over the letter —
       * in the corner it read as a stray mark (owner: «кости кривовато») */
      inner =
        (v === 'B' ? hatGlyph(50, 39) : quillGlyph(50, 34)) +
        '<ellipse cx="50" cy="53" rx="27" ry="30" class="die-cart"/>' +
        '<ellipse cx="50" cy="53" rx="22" ry="25" class="die-cart2"/>' +
        '<text x="50" y="68" text-anchor="middle" class="die-letter">' + v + '</text>' +
        fleuron(17, 80) + fleuron(83, 80);
    } else if (v === 'niet') {
      inner = vh(20, 20, 60, 62, 7, 'die-hatch') +
        '<path d="M50 37 L62 50 L50 63 L38 50 Z" class="die-nietx"/>' +
        coinStrike(76, 27) +
        '<text x="50" y="81" text-anchor="middle" class="die-niet">niet</text>';
    } else {
      inner = pipSvg(v) +
        fleuron(17, 17) + fleuron(83, 17) + fleuron(17, 83) + fleuron(83, 83);
    }
    /* v1.3.2: печатный наклон — детерминированный, по значению грани.
     * Прежний Math.random() на каждую перерисовку заставлял кости
     * «плясать» при каждом pump-цикле и выглядел кривой вёрсткой. */
    const DIE_TILT = { B: -1.4, S: 1.6, niet: 1.1, 1: -0.9, 2: 1.2, 3: -0.7, 4: 0.8, 5: -1.3, 6: 1 };
    const tilt = DIE_TILT[v] != null ? DIE_TILT[v] : 0;
    const rot = rest && tilt ? ' transform="rotate(' + tilt + ' 50 50)"' : '';
    return '<svg viewBox="0 0 100 100" class="die">' +
      '<g' + rot + '>' +
      '<rect x="3.5" y="3.5" width="93" height="93" rx="19" class="die-face"/>' +
      '<rect x="12" y="12" width="76" height="76" rx="12" class="die-facein"/>' +
      inner + '</g>' +
      '</svg>';
  }
  /* short engraved readout of the throw result (chip next to the dice) */
  function diceReadout(ev) {
    const g = S.g; if (!g) return '';
    const nameOf = (i) => (g.players[i] ? g.players[i].name : '');
    const hasB = (ev.db === 'B' || ev.ds === 'B');
    const hasS = (ev.db === 'S' || ev.ds === 'S');
    let key = 'dice.niet', params = {};
    switch (ev.kind) {
      case 'officialDraws': key = 'dice.officialDraws'; params = { name: roleName(g.cfg, hasB ? 3 : 4), n: ev.eyes }; break;
      case 'throwerDraws': key = 'dice.throwerDraws'; params = { player: nameOf(ev.thrower), n: ev.eyes }; break;
      case 'farmerTax': {
        const TN = g.cfg.taxNames || { b: 'grond', s: 'grond' };
        const w = hasB ? TN.b : TN.s;
        key = w === 'dijk' ? 'dice.farmerTaxDijk' : (w === 'personeel' ? 'dice.farmerTaxPers' : 'dice.farmerTax');
        params = { name: nameOf(EN.holder(g, hasB ? 7 : 8)) }; break;
      }
      case 'personeel': key = 'dice.personeel'; params = { player: nameOf(ev.thrower) }; break;
      case 'boerenschroom': key = 'dice.boerenschroom'; params = {}; break;
      case 'endgameStart': key = 'dice.endgameStart'; params = {}; break;
      case 'advocaatFee': key = 'dice.advocaatFee'; params = {}; break;
      case 'klerkFee': key = 'dice.klerkFee'; params = {}; break;
      case 'underdraw': key = 'dice.underdraw'; params = { player: nameOf(ev.thrower), n: ev.eyes }; break;
      case 'potWon': key = 'dice.potWon'; params = { player: nameOf(ev.thrower) }; break;
    }
    return '<span class="dice-kind k-' + ev.kind + '">' + t(key, params) + '</span>';
  }

  function cardMini(cardNum, cfg) {
    const c = E.CARDS[cardNum - 1];
    const name = roleName(cfg, cardNum);
    return '<span class="cardmini" data-card="' + cardNum + '" title="' + c.nl + '"><b>' + cardNum + '</b>' + iconVig(cardNum) + '<i>' + name + '</i></span>';
  }
  function roleName(cfg, n) {
    const c = E.CARDS[n - 1];
    if (cfg.id === 'spear-spier-1918') {
      const m = { 2: 'Schrijver', 5: 'Omroeper', 7: 'Bart', 8: 'Sijmen' };
      return m[n] || c.nl;
    }
    return c.nl;
  }

  /* =================================================================
   * ACTS («действа») — the party staged as a theatre play. Every phase
   * change drops a playbill band into the table panel: act number, title
   * and the VERBATIM article of the leaf that introduces the phase
   * (Act III quotes Art. 6 — the passage over the last pennings). The
   * band stays visible (development of the play at a glance) and
   * re-animates on each act change; restored games resume silently.
   * ================================================================= */
  const ACT_NUM = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' };
  function currentActNum(g) {
    if (!g) return 1;
    if (g.phase === 'over') return 4;
    if (g.endgame) return 3;
    if (g.phase === 'play') return 2;
    return 1;                                   // both auction phases
  }
  function renderActBand(act, animate) {
    const band = $('#actband'); if (!band) return;
    const g = S.g, lang = T.getLang();
    const QI = { 1: 1, 2: 2, 3: 5 };            // Art. index quoted per act
    let inner = '<div class="act-ribbon">';
    [1, 2, 3, 4].forEach(i => {
      inner += '<span class="act-chip' + (i === act ? ' cur' : i < act ? ' past' : '') + '">' + ACT_NUM[i] + '</span>';
      if (i < 4) inner += '<span class="act-sep">·</span>';
    });
    inner += '</div>';
    /* 16:9 без скролла: афиша — одна строка; статья листа — по клику */
    inner += '<div class="act-head">' +
      '<span class="act-kicker">' + t('act.kicker') + ' ' + ACT_NUM[act] + '</span>' +
      '<h3 class="act-title">' + t('act.' + act + '.title') + '</h3></div>';
    /* the top rule carries the same act — the analytics header */
    const ttl = $('#lb-titletext'); if (ttl) ttl.textContent = t('act.' + act + '.title');
    const actEl = $('#lb-act'); if (actEl) actEl.textContent = t('act.kicker') + ' ' + ACT_NUM[act] + ' ·';
    if (act === 4 && g && g.phase === 'over') {
      inner += '<p class="act-quote">' + t('act.finaleText', { player: g.players[g.winner] ? g.players[g.winner].name : '' }) + '</p>';
    } else if (QI[act] != null) {
      /* the verbatim article: hidden in the one-line playbill, one click
       * unfolds it (16:9 без скролла, Nov 2026) */
      const tr = (RULES_TRANSLATED[lang] || [])[QI[act]];
      inner += '<div class="act-quote-wrap" data-open="0" title="' + t('act.quoteFold') + '">' +
        '<div class="foldable">' +
          '<p class="act-quote"><span class="act-qn">Art. ' + (QI[act] + 1) + '.</span>' + RULES_NL[QI[act]][1] + '</p>' +
          (tr && lang !== 'nl' ? '<p class="act-qt">' + tr + '</p>' : '') +
        '</div>' +
        '<span class="foldhint"><b>▼ Art. ' + (QI[act] + 1) + '</b> · ' + esc(t('act.quoteFold')) + '</span></div>';
    }
    band.className = 'actband act-' + act + (animate ? ' swap' : '');
    band.innerHTML = inner;
    /* «свет действа» (Мастерская): амбиентная подсветка сцены знает акт */
    document.body.dataset.act = String(act);
    band.onclick = (e) => {
      const w = e.target.closest('.act-quote-wrap');
      if (w) w.dataset.open = (w.dataset.open === '1') ? '0' : '1';
    };
  }
  function maybeActChange(g) {
    if (!g) return;
    const act = currentActNum(g);
    if (S.actShown !== act) { S.actShown = act; renderActBand(act, true); }
  }

  /* =================================================================
   * SCREENS
   * ================================================================= */
  function render() {
    const app = $('#app');
    app.innerHTML = '';
    document.body.dataset.pace = S.pace;      // CSS reads the table tempo too
    document.body.dataset.scene = S.scene;    // CSS reads the scene director too
    document.body.classList.toggle('actlight-on', !!S.actLight);   // Мастерская: свет действа
    applyFontScale();                         // Мастерская: крупный шрифт
    document.body.classList.toggle('explain-on', !!S.explain);   // E2: контент гаснет под толкованием
    ensureDefs();
    app.appendChild(topBar());
    const main = el('main', 'main');
    if (S.tab === 'timeline') main.appendChild(timelineScreen());
    else if (S.tab === 'lab') main.appendChild(labScreen());
    else if (S.tab === 'rules') main.appendChild(rulesScreen());
    else if (S.tab === 'cast') main.appendChild(castScreen());
    else if (S.tab === 'about') main.appendChild(aboutScreen());
    else if (S.tab === 'vest') main.appendChild(vestibuleScreen());   // Волна 5 №1: вестибюль достижим и при живой партии
    else if (S.g) main.appendChild(gameScreen());
    else main.appendChild(S.setup.open ? setupScreen() : vestibuleScreen());
    app.appendChild(main);
    /* на столе партии и в гардеробе футер убран — строгие 16:9 без прокрутки
     * (источники остаются в зале «О проекте» и в шапке) */
    if (!(S.tab === 'game' && (S.g || S.setup.open))) app.appendChild(footer());
    hideTip();
    postRender();          // populate dynamic panels AFTER main is in the DOM
    wireTooltips();
    maybeSave();
  }

  /* panels are built detached; re-fill them once attached to the document */
  function postRender() {
    if (S.tab === 'game' && S.g) {
      syncRail();
      renderPlayers(); renderGazFilters(); renderLog(); renderControls();
      renderStamps();
      showDice(S.lastEv || null);
      /* «по щелчку»: после любой перерисовки возвращаем заложенный шаг на кран */
      if (S.pace === 'manual' && manualPending) showGate();
      /* the act band: animate only a fresh game (S.actShown === 0) or a
       * real act change; a restored game (null) resumes silently */
      const act = currentActNum(S.g);
      renderActBand(act, S.actShown !== act && S.actShown !== null);
      S.actShown = act;
    } else if (S.tab === 'lab') {
      /* the lab is attached by now: draw the cabinet instruments and
       * restore the last trial state (works mid-run too) */
      buildInstruments();
      if (S.lab.cab) restoreCab();
      if (S.lab.protocol && !S.lab.running) showVerdict(S.lab.protocol);
      if (S.lab.res) renderLabResult(S.lab.res);
    }
    /* Wave U «лента вкладок»: на телефоне лента скроллится — активная
     * вкладка сама доезжает в зону видимости, иначе «О проекте» не видна */
    const strip = $('#tabs');
    if (strip) {
      const act = $('.tabbtn.active', strip);
      if (act && strip.scrollWidth > strip.clientWidth + 4) {
        strip.scrollLeft = Math.max(0, act.offsetLeft - (strip.clientWidth - act.offsetWidth) / 2);
      }
    }
  }

  /* залы музея: у каждой сферы свой номер (гравируется в табличках) */
  const HALL_NO = ['01', '02', '03', '04', '05', '06'];
  /* ================================================================
   * МУЗЕЙНАЯ СИСТЕМА · каркас N2 «таблички залов в одну строку»
   * Одна строка-шапка: слева вывеска BOERENSCHROOM., справа — залы
   * табличками (01…06); активная табличка чёрная с красной точкой.
   * Под ней — служебная строка: зал · название · инвентарный номер,
   * языки и свет зала. Никаких правых колонок и планов этажа.
   * ================================================================ */
  function topBar() {
    const ids = [['game', 'tab.game'], ['timeline', 'tab.timeline'], ['rules', 'tab.rules'], ['cast', 'tab.cast'], ['lab', 'tab.lab'], ['about', 'tab.about']];
    const bar = el('header', 'mzt');
    /* вывеска */
    const brand = el('button', 'mzt-brand');
    brand.innerHTML = 'BOERENSCHROOM<i>.</i>';
    brand.title = t('app.subtitle');
    brand.setAttribute('aria-label', t('app.title'));
    brand.onclick = () => {
      /* Волна 5 №1: при живой партии вывеска ведёт в вестибюль — там плашка
       * «Идёт партия» с честным составом и красной кнопкой возврата.
       * Без партии вывеска ведёт за стол, как раньше. */
      if (S.g && S.g.phase !== 'over' && S.tab === 'game') S.tab = 'vest';
      else S.tab = 'game';
      render(); maybeSave();
    };
    bar.appendChild(brand);
    /* залы табличками — лента живёт в #tabs (постскролл на телефоне) */
    const tabs = el('nav', 'mzt-nav tabs');
    tabs.id = 'tabs';
    ids.forEach(([id, key], i) => {
      const b = el('button', 'tabbtn' + (S.tab === id ? ' active' : ''));
      b.title = t(key + '.tip');
      b.setAttribute('aria-label', t(key) + ' — ' + t(key + '.tip'));
      b.innerHTML = '<i class="hall-no" aria-hidden="true">' + HALL_NO[i] + '</i>' +
        '<span class="hall-nm">' + t(key) + '</span>';
      b.onclick = () => { S.tab = id; render(); maybeSave(); };
      tabs.appendChild(b);
    });
    bar.appendChild(tabs);
    /* служебная строка: «Зал NN · название» слева, языки и свет справа */
    const sub = el('div', 'mzs');
    const hallIdx = ids.findIndex(([id]) => id === S.tab);
    const hallNoOf = (S.tab === 'vest') ? '00' : HALL_NO[hallIdx];
    const ctxKey = (S.tab === 'vest') ? 'hall.ctx.about'
      : (S.tab === 'game' && !S.g) ? (S.setup.open ? 'hall.ctx.game' : 'hall.ctx.about') : 'hall.ctx.' + S.tab;
    sub.appendChild(el('span', 'mzs-hall',
      '<b>' + t('hall.word') + ' ' + hallNoOf + '</b> · ' + t(ctxKey)));
    sub.appendChild(el('span', 'mzs-inv', t('hall.inv', { tag: edPlateTag() })));
    const langs = el('div', 'langs mzs-langs');
    /* E2 «толковый ярлык»: круглый «?» в служебной строке — раскрывает
     * карточку-толкование зала без модального окна; контент гаснет */
    const exBtn = el('button', 'langbtn explainbtn', t('expl.q'));
    exBtn.title = t('expl.cap');
    exBtn.setAttribute('aria-label', t('expl.cap'));
    exBtn.onclick = (e) => {
      e.stopPropagation();
      const key = explainKey();
      S.explain = (S.explain === key) ? null : key;
      render(); maybeSave();
    };
    langs.appendChild(exBtn);
    T.langs.forEach(l => {
      const b = el('button', 'langbtn' + (T.getLang() === l ? ' active' : ''), l.toUpperCase());
      b.onclick = () => { T.setLang(l); render(); maybeSave(); };
      langs.appendChild(b);
    });
    /* ГАЙКА-НАСТРОЙКИ (волна 4 · замена кнопки темы): свет зала,
     * подсказка первого хода, реплики ботов — всё в одном попапе;
     * новый свет добавляется строкой в SETTINGS_THEMES */
    const gearBtn = el('button', 'langbtn gearbtn' + (S.gearOpen ? ' on' : ''),
      /* ровная гайка (Nov 2026): симметричный зубчатый путь (8 зубцов,
       * отверстие через evenodd) — прежний рукописный путь «косил». */
      '<svg viewBox="0 0 24 24" class="gear-ic" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.48.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87a.49.49 0 0 0 .12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.01-1.58zM12 15.6a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2z"/></svg>' +
      '<span class="gear-word">' + t('gear.title') + '</span>');
    gearBtn.title = t('gear.tip');
    gearBtn.onclick = (e) => { e.stopPropagation(); S.gearOpen = !S.gearOpen; render(); };
    langs.appendChild(gearBtn);
    sub.appendChild(langs);
    const wrap = el('div', 'mtop');
    wrap.appendChild(bar);
    wrap.appendChild(sub);
    if (S.gearOpen) wrap.appendChild(buildGearPop());
    if (S.explain) wrap.appendChild(buildExplainCard());
    return wrap;
  }

  /* E2: содержимое ярлыка зависит от зала и состояния стола */
  function explainKey() {
    if (S.tab !== 'game') return 'expl.' + S.tab;
    if (!S.g) return S.setup.open ? 'expl.setup' : 'expl.game.new';
    if (S.g.phase === 'over') return 'expl.game.over';
    if (S.g.phase === 'auction-officials' || S.g.phase === 'auction-farmers') return 'expl.game.auction';
    return 'expl.game.play';
  }
  function buildExplainCard() {
    const key = S.explain;
    const card = el('div', 'explaincard');
    card.id = 'explaincard';
    let ex = '';
    if (key === 'expl.game.auction' && t('expl.game.auction.ex') !== 'expl.game.auction.ex') ex = t('expl.game.auction.ex');
    if (key === 'expl.game.play' && t('expl.game.play.ex') !== 'expl.game.play.ex') ex = t('expl.game.play.ex');
    card.innerHTML =
      '<div class="ex-head"><i>' + esc(t('expl.cap')) + '</i><b>' + esc(t('hall.ctx.' + S.tab)) + '</b></div>' +
      '<div class="ex-body">' + esc(t(key)) + '</div>' +
      (ex ? '<div class="ex-sample">' + esc(ex) + '</div>' : '') +
      '<div class="ex-foot"><button class="btn small ex-ok">' + esc(t('expl.ok')) + '</button></div>';
    card.querySelector('.ex-ok').onclick = () => { S.explain = null; render(); maybeSave(); };
    return card;
  }
  /* ГАЙКА: попап настроек. Темы — строка в SETTINGS_THEMES; тумблеры —
   * checkbox + подпись. Клик мимо и Esc закрывают (см. boot). */
  const SETTINGS_THEMES = [['gazet', 'theme.gazet'], ['day', 'theme.day'], ['evening', 'theme.evening']];
  function buildGearPop() {
    const pop = el('div', 'gearpop');
    pop.id = 'gearpop';
    pop.appendChild(el('div', 'gp-title', t('gear.title')));
    /* свет зала */
    const lg = el('div', 'gp-row');
    lg.appendChild(el('span', 'gp-lab', t('gear.light')));
    const chips = el('div', 'gp-chips');
    SETTINGS_THEMES.forEach(([id, key]) => {
      const c = el('button', 'gp-chip' + (S.theme === id ? ' on' : ''), t(key));
      c.onclick = (e) => { e.stopPropagation(); S.theme = id; applyTheme(); render(); maybeSave(); };
      chips.appendChild(c);
    });
    lg.appendChild(chips);
    pop.appendChild(lg);
    /* тумблеры */
    const mkToggle = (checked, labKey, subKey, fn) => {
      const row = el('label', 'gp-toggle');
      const cb = el('input', 'gp-cb'); cb.type = 'checkbox'; cb.checked = checked;
      cb.onchange = () => { fn(cb.checked); render(); maybeSave(); };
      row.appendChild(cb);
      const txt = el('span', 'gp-txt');
      txt.appendChild(el('b', '', t(labKey)));
      txt.appendChild(el('i', '', t(subKey)));
      row.appendChild(txt);
      row.onclick = (e) => { if (e.target !== cb) { e.preventDefault(); cb.checked = !cb.checked; cb.onchange(); } };
      return row;
    };
    pop.appendChild(mkToggle(S.tourOn, 'gear.tour', 'gear.tourSub', v => {
      S.tourOn = v;
      if (v && !S.tourDone && S.g && S.g.phase === 'auction-officials' && S.g.throws === 0) S.tourLive = true;
    }));
    pop.appendChild(mkToggle(S.replicaOn, 'gear.replica', 'gear.replicaSub', v => { S.replicaOn = v; }));
    /* ---- «Мастерская» волна: принятые тумблеры (М-04/05/06) ---- */
    pop.appendChild(mkToggle(S.sound, 'gear.sound', 'gear.soundSub', v => { S.sound = v; if (v) AU.play('coin'); }));
    /* М-04: слайдер громкости — живой, слышен сразу на пробном звоне */
    const volRow = el('div', 'gp-vol');
    const volLab = el('span', 'gp-vol-lab', t('gear.soundVol'));
    const volVal = el('span', 'gp-vol-val', Math.round(AU.vol() * 100) + '%');
    const vol = el('input');
    vol.type = 'range'; vol.min = '0'; vol.max = '100'; vol.step = '5';
    vol.value = String(Math.round(AU.vol() * 100));
    vol.setAttribute('aria-label', t('gear.soundVol'));
    vol.oninput = () => { S.soundVol = vol.value / 100; volVal.textContent = vol.value + '%'; };
    vol.onchange = () => { S.sound = true; AU.play('coin'); };
    volRow.appendChild(volLab); volRow.appendChild(vol); volRow.appendChild(volVal);
    pop.appendChild(volRow);
    pop.appendChild(mkToggle(S.actLight, 'gear.actlight', 'gear.actlightSub', v => {
      S.actLight = v; document.body.classList.toggle('actlight-on', !!v);
    }));
    pop.appendChild(mkToggle(S.fntBig, 'gear.fnt', 'gear.fntSub', v => { S.fntBig = v; applyFontScale(); }));
    /* сброс тура: «показать снова» — вернёт стрелки на живой стол */
    const again = el('button', 'gp-again', '↺ ' + t('gear.tourAgain'));
    again.onclick = (e) => {
      e.stopPropagation();
      S.tourDone = false; S.tourLive = !!(S.g && S.g.phase === 'auction-officials' && S.g.throws === 0);
      render(); maybeSave();
    };
    pop.appendChild(again);
    const done = el('button', 'gp-done', t('gear.done'));
    done.onclick = (e) => { e.stopPropagation(); S.gearOpen = false; render(); maybeSave(); };
    pop.appendChild(done);
    return pop;
  }

  /* ================================================================
   * ВЕСТИБЮЛЬ M1 «афиша · типографика на всю стену»: вывеска —
   * главный экспонат, два действия, маршрут залов мелкой строкой,
   * печать B·S в углу. Никакого иного контента — воздух.
   * ================================================================ */
  function vestibuleScreen() {
    const s = el('section', 'screen vestibule');
    const v = el('div', 'vest');
    v.appendChild(el('div', 'vest-kick', t('vest.kick')));
    v.appendChild(el('h2', 'vest-title', 'BOERENSCHROOM<i>.</i>'));
    v.appendChild(el('div', 'vest-sub', t('app.subtitle')));
    /* Волна 5 №1 «Идёт партия»: сохранение живёт, но путь к нему был
     * неочевиден — теперь у живой партии есть плашка на вестибюле с
     * честным составом, изданием и ходом, и красная кнопка возврата. */
    if (S.g && S.g.phase !== 'over') {
      const g = S.g;
      const names = g.players.map(p => p.name);
      const lineup = names.slice(0, 2).join(' · ') + (names.length > 2 ? ' +' + (names.length - 2) : '');
      const bots = g.players.filter(p => p.kind === 'bot').length;
      const edId = g.editionId || S.editionId;
      const ed = E.EDITIONS[edId];
      const plq = el('div', 'vest-live');
      plq.innerHTML =
        '<span class="vl-dot"></span><span class="vl-cap">' + esc(t('vest.live')) + '</span>' +
        '<span class="vl-line"><b>' + esc(lineup) + '</b>' +
        (bots ? ' <i class="vl-bot">· ' + bots + ' ' + esc(t('setup.bot')) + '</i>' : '') +
        ' · ' + esc(ed ? ed.title : '') + ' · ' + esc(edPlateTag(edId)) +
        ' · ' + esc(t('t1.throwNo', { n: g.throws })) + '</span>' +
        '<span class="vl-sub">' + esc(t('vest.liveSub')) + '</span>' +
        '<button class="btn primary vest-live-btn">' + esc(t('vest.liveBtn')) + '</button>';
      plq.querySelector('.vest-live-btn').onclick = () => { S.tab = 'game'; render(); maybeSave(); };
      v.appendChild(plq);
    }
    v.appendChild(el('div', 'vest-perf'));
    const acts = el('div', 'vest-acts');
    const start = el('button', 'btn primary big waxseal vestcta', t('vest.cta'));
    start.onclick = () => { S.setup.open = true; render(); maybeSave(); };
    acts.appendChild(start);
    const labBtn = el('button', 'btn vestghost', t('vest.lab'));
    labBtn.onclick = () => { S.tab = 'lab'; render(); maybeSave(); };
    acts.appendChild(labBtn);
    v.appendChild(acts);
    v.appendChild(el('div', 'vest-hint', t('vest.ctaHint')));
    /* маршрут залов мелкой строкой внизу — тот же список, что в шапке */
    const halls = el('div', 'vest-halls');
    const HALL_KEYS = [['game', 'tab.game'], ['timeline', 'tab.timeline'], ['rules', 'tab.rules'], ['cast', 'tab.cast'], ['lab', 'tab.lab'], ['about', 'tab.about']];
    HALL_NO.forEach((no, i) => {
      const sp = el('button', 'vest-hall');
      sp.innerHTML = '<b>' + no + '</b> ' + t(HALL_KEYS[i][1]);
      sp.onclick = () => { S.tab = HALL_KEYS[i][0]; render(); maybeSave(); };
      halls.appendChild(sp);
    });
    v.appendChild(halls);
    v.appendChild(el('div', 'vest-seal sealSvg-holder', sealSvg()));
    s.appendChild(v);
    return s;
  }

  function footer() {
    const f = el('footer', 'footer');
    f.innerHTML = '<span>Boerenschroom · digital reconstruction · ' +
      '<a href="https://www.lakenhal.nl/en/collection/5824" target="_blank" rel="noopener">Lakenhal 5824</a> · ' +
      '<a href="https://www.spellenlab.be/speldatabase/45235" target="_blank" rel="noopener">spellenlab 45235</a> · ' +
      'Fred Horn, AGPI Quarterly Vol. 8 No. 1 (2024)</span>';
    return f;
  }

  /* ---------------- setup ----------------
   * Волна 3: «Коридор» (v1.3) заменён гардеробом G2 «конторская
   * ведомость» — см. setupScreen() ниже. Пресеты стола (№26) живут
   * над гроссбухом; чипы-строки (chipRow) остались для экранов,
   * где выбор идёт «кнопками» (лаборатория, правила). */
  function chipRow(items, cur, onpick) {
    const row = el('div', 'chiprow selrow');
    items.forEach(([id, label, hint]) => {
      const b = el('button', 'chip' + (cur === id ? ' active' : ''), label);
      if (hint) b.title = hint;
      b.onclick = () => { clearPreset(); onpick(id); };
      row.appendChild(b);
    });
    return row;
  }
  /* №26 «ПРОФИЛИ ПАРТИИ» — presets in the corridor: one click fills all
   * five steps with a sensible setting — the seal is the only thing left
   * to do. Any manual change drops the preset mark (honest UI). */
  const PRESETS = [
    ['family', () => {
      S.cardArt = 'bury'; S.pace = 'measured'; S.botDifficulty = 'normal';
      S.players = [
        { name: 'Jan', kind: 'human' }, { name: 'Griet', kind: 'human' },
        { name: 'Bot Karel', kind: 'bot' }, { name: 'Bot Neel', kind: 'bot' }
      ];
    }],
    ['museum', () => {
      S.cardArt = 'bury'; S.pace = 'stately'; S.botDifficulty = 'hard';
      S.players = [
        { name: 'Jan', kind: 'human' }, { name: 'Bot Karel', kind: 'bot' },
        { name: 'Bot Neel', kind: 'bot' }, { name: 'Bot Wieke', kind: 'bot' }
      ];
    }],
    ['duel', () => {
      S.cardArt = 'bury'; S.pace = 'brisk'; S.botDifficulty = 'normal';
      S.players = [
        { name: 'Jan', kind: 'human' }, { name: 'Griet', kind: 'human' }
      ];
    }],
    ['tour', () => {
      S.cardArt = 'bury'; S.pace = 'brisk'; S.botDifficulty = 'hard';
      S.players = [
        { name: 'Jan', kind: 'human' }, { name: 'Griet', kind: 'human' },
        { name: 'Bot Karel', kind: 'bot' }, { name: 'Bot Neel', kind: 'bot' },
        { name: 'Bot Wieke', kind: 'bot' }, { name: 'Bot Teun', kind: 'bot' },
        { name: 'Bot Maart', kind: 'bot' }, { name: 'Bot Jorin', kind: 'bot' }
      ];
    }]
  ];
  function applyPreset(id) {
    const def = PRESETS.find(p => p[0] === id);
    if (!def) return;
    def[1]();
    S.variants = defaultVariants(E.EDITIONS[S.editionId]);
    S.setup.done = { edition: true, art: true, table: true, company: true, variants: true };
    S.setup.preset = id;
    render();
    maybeSave();
  }
  function clearPreset() { if (S.setup && S.setup.preset) { S.setup.preset = null; render(); } }
  /* =================================================================
   * Волна 5 №10+№11 · лестница изданий и «что изменится».
   * edDiffRows(aId, bId) — честная разница двух изданий по данным слоя
   * данных: кошелёк, триггер Б. С., чтение «нет», подати крестьян, роли.
   * Один и тот же строитель работает в двух залах: в гардеробе (2–3
   * строки под лестницей) и на стене свидетелей (полный ящик сравнения).
   * ================================================================= */
  const edPocketTxt = (c) => c.pocketPool ? c.pocketPool + ' ÷ N' : String(c.pocket || 50);
  function edTaxLabel(c) {
    if (!c.taxNames) return '—';
    if (c.taxNames.b === 'dijk') return t('set2.taxDijk');
    if (c.taxNames.s === 'personeel') return t('set2.taxPers');
    return '—';
  }
  function edDiffRows(aId, bId, keepSame) {
    const A = E.EDITIONS[aId], B = E.EDITIONS[bId];
    if (!A || !B) return [];
    const rows = [];
    /* keepSame=true: ящик на стене показывает ВСЕ чтения — совпадающие
     * тоже (серым), разница подсвечивается; гардероб берёт только разницу */
    const push = (k, va, vb) => { if (keepSame || String(va) !== String(vb)) rows.push({ k: k, va: va, vb: vb }); };
    push('set2.kPocket', edPocketTxt(A), edPocketTxt(B));
    push('set2.kTrigger', t('variant.trigger.' + A.boerenschroom.trigger), t('variant.trigger.' + B.boerenschroom.trigger));
    push('set2.kNiet', t('variant.nietScope.' + A.nietScope), t('variant.nietScope.' + B.nietScope));
    push('set2.kTax', edTaxLabel(A), edTaxLabel(B));
    /* роли: первые две честные разницы имён (дрейф уже посчитан в данных) */
    const rd = [];
    E.CARDS.forEach(c => {
      const na = (A.roles || [])[c.n - 1] || c.nl;
      const nb = (B.roles || [])[c.n - 1] || c.nl;
      if (na !== nb && rd.length < 2) rd.push(na + ' → ' + nb);
    });
    if (rd.length) rows.push({ k: 'set2.kRoles', va: rd.join(' · '), vb: '' });
    return rows;
  }
  /* №11: наполнить блок диффа. prevId = прежний выбор (или null — тогда
   * короткий ряд «кто есть кто» без сравнения) */
  function fillEdDiff(box, prevId, curId) {
    box.innerHTML = '';
    if (prevId) {
      const rows = edDiffRows(prevId, curId);
      box.appendChild(el('div', 'eddiff-cap', t('set2.edDiff')));
      if (!rows.length) { box.appendChild(el('div', 'eddiff-row dim', t('set2.diffNone'))); return; }
      rows.slice(0, 3).forEach(r => {
        const line = el('div', 'eddiff-row');
        line.innerHTML = '<span class="ek">' + esc(t(r.k)) + '</span>' +
          '<span class="ev">' + esc(r.vb || r.va) + (r.vb ? ' <i>← ' + esc(r.va) + '</i>' : '') + '</span>';
        box.appendChild(line);
      });
    } else {
      const c = E.EDITIONS[curId];
      if (!c) return;
      const facts = [t('set2.kPocket') + ': ' + edPocketTxt(c),
        t('set2.kTrigger') + ': ' + t('variant.trigger.' + c.boerenschroom.trigger)];
      const tx = edTaxLabel(c);
      if (tx !== '—') facts.push(t('set2.kTax') + ': ' + tx);
      box.appendChild(el('div', 'eddiff-row dim', facts.join(' · ')));
    }
  }
  function presetRow() {
    const wrap = el('div', 'presetzone');
    wrap.appendChild(el('div', 'presetcap', t('preset.title')));
    const grid = el('div', 'presets');
    PRESETS.forEach(([id]) => {
      const b = el('button', 'preset' + (S.setup.preset === id ? ' on' : ''),
        '<b>' + t('preset.' + id) + '</b><span>' + t('preset.' + id + '.sub') + '</span>');
      b.onclick = () => applyPreset(id);
      grid.appendChild(b);
    });
    wrap.appendChild(grid);
    return wrap;
  }
  /* ================================================================
   * ГАРДЕРОБ С1 «билетная касса» (волна 3.5): каждое место за столом —
   * билет с перфорацией — латунный круг с номером, имя рукописью,
   * место и касса на отрывной части; бот — билет на серой бумаге
   * с чёрным кругом. Справа — «правила зала» бланком: издание с
   * этикеткой-фотографией из фонда, темп и сцена — чипами (красота
   * вернулась, ни один select не потерян), боты · сид отдельным
   * бланком, внизу — спорные места, колода и сургуч старта.
   * Весь гардероб виден на 16:9 целиком, без прокрутки.
   * ================================================================ */
  function setupScreen() {
    const s = el('section', 'screen setup');
    const cfgBase = E.EDITIONS[S.editionId];
    if (!S.players.length) {
      S.players = [
        { name: 'Jan', kind: 'human' },
        { name: 'Griet', kind: 'human' },
        { name: 'Bot Karel', kind: 'bot' },
        { name: 'Bot Neel', kind: 'bot' }
      ];
    }
    S.variants = Object.keys(S.variants).length ? S.variants : defaultVariants(cfgBase);
    if (!S.setup.preset) S.setup.preset = null;

    s.appendChild(presetRow());

    const grid = el('div', 'c1grid');

    /* —— билетная книга: состав стола —— */
    const book = el('div', 'sframe c1-left');
    const pocket = (EN.pocketOf ? EN.pocketOf(cfgBase, S.players.length) : (cfgBase.pocket || 50));
    book.appendChild(el('div', 'c1-hd',
      '<span><i class="c1-star">★</i>' + t('set2.book') + ' · <b>' + dataText(cfgBase.date) +
      (cfgBase.homebrew ? ' ★' : cfgBase.recon ? ' ◻' : '') + '</b></span>' +
      '<span>' + t('set2.bookSub', { n: pocket }) + '</span>'));
    /* v1.3.2: пять и больше билетов — в две колонки (компакт-режим CSS),
     * иначе «Турнир на восьмерых» уводит ведомость под сгиб 16:9 */
    const tk = el('div', 'c1-tk' + (S.players.length > 5 ? ' dense' : ''));
    S.players.forEach((p, i) => {
      const tr = el('div', 'c1-ticket' + (p.kind === 'bot' ? ' bot' : ''));
      tr.appendChild(el('span', 'no', String(i + 1).padStart(2, '0')));
      const nm = el('span', 'nm');
      const name = el('input', 'tin'); name.value = p.name; name.maxLength = 14;
      name.setAttribute('aria-label', t('set2.name') + ' ' + (i + 1));
      name.oninput = () => { p.name = name.value; S.setup.done.company = true; S.setup.preset = null; };
      nm.appendChild(name);
      tr.appendChild(nm);
      const selw = el('span', 'sel');
      selw.appendChild(el('span', 'glab', t('set2.role')));
      const kind = el('select', 'gsel');
      [['human', 'set2.seat.human'], ['bot', 'set2.seat.bot']].forEach(([v, k]) => {
        const o = el('option', '', t(k)); o.value = v; if (p.kind === v) o.selected = true;
        kind.appendChild(o);
      });
      kind.onchange = () => { p.kind = kind.value; S.setup.done.company = true; S.setup.preset = null; render(); };
      selw.appendChild(kind);
      tr.appendChild(selw);
      tr.appendChild(el('span', 'cash',
        '<span class="k">' + t('set2.purse') + '</span><span class="v">' + pocket + '</span>'));
      if (S.players.length > 2) {
        const del = el('button', 'x', '✕');
        del.title = t('setup.removePlayer');
        del.onclick = () => { S.players.splice(i, 1); S.setup.done.company = true; S.setup.preset = null; render(); };
        tr.appendChild(del);
      } else {
        tr.appendChild(el('span', 'x dim', '·'));
      }
      tk.appendChild(tr);
    });
    if (S.players.length < 8) {
      const add = el('button', 'c1-add', t('set2.addSeat'));
      add.onclick = () => {
        S.players.push({ name: 'Speler ' + (S.players.length + 1), kind: 'human' });
        S.setup.done.company = true; S.setup.preset = null; render();
      };
      tk.appendChild(add);
    }
    book.appendChild(tk);
    grid.appendChild(book);

    /* —— правый рельс: бланки кассы —— */
    const rail = el('div', 'c1-right');

    /* бланк I · правила зала: издание. Волна 5 №10: вместо сухого select —
     * лестница изданий 1874 → наши дни: клик по году выбирает свидетеля,
     * где стоит партия видно сразу. №11: под лестницей честный дифф
     * «что изменится» против прежнего выбора. */
    const fEd = el('div', 'sframe c1-box');
    fEd.appendChild(el('div', 'hd', '<b>' + t('set2.rulesHall') + '</b><span>' +
      (cfgBase.homebrew ? '★ homebrew' : cfgBase.recon ? '◻ recon' : '✦ ' + dataText(cfgBase.date)) + '</span>'));
    /* все играбельные издания слоя данных (8): TL знает не все —
     * homebrew 2026 и Horn 2024 живут только в E.EDITIONS */
    const playables = Object.keys(E.EDITIONS).map(id => {
      const c = E.EDITIONS[id];
      const yr = (String(c.plateTag || '').match(/\d{4}/) || [null])[0];
      return { ed: id, year: yr ? +yr : null, approx: /^≈/.test(String(c.plateTag || '')), title: c.title };
    }).filter(e => e.year != null).sort((a, b) => a.year - b.year);
    const minY = playables.length ? playables[0].year : 1874;
    const maxY = playables.length ? playables[playables.length - 1].year : 2026;
    const edStrip = el('div', 'edstrip');
    edStrip.title = t('set2.edTimelineHint');
    edStrip.setAttribute('aria-label', t('set2.edTimeline'));
    let esHtml = '<span class="es-cap">' + esc(t('set2.edTimeline')) + '</span><div class="es-rail">';
    playables.forEach((e, ei) => {
      const pos = ((e.year - minY) / Math.max(1, maxY - minY)) * 100;
      const on = e.ed === S.editionId;
      /* близкие годы (1915/1918, 2024/2026) — подписи зигзагом */
      const up = (ei % 2) ? ' dn' : ' up';
      esHtml += '<button class="es-dot' + up + (on ? ' on' : '') + '" style="left:' + pos.toFixed(2) + '%"' +
        ' data-ed="' + e.ed + '" title="' + esc(e.title) + '">' +
        '<i>' + (e.approx ? '≈' : '') + e.year + '</i><b></b></button>';
    });
    esHtml += '</div>';
    edStrip.innerHTML = esHtml;
    $$('.es-dot', edStrip).forEach(b => {
      b.onclick = () => {
        const id = b.dataset.ed;
        if (id === S.editionId) return;
        S.setup.edPrev = S.editionId;      // №11: дифф против прежнего выбора
        S.editionId = id;
        S.variants = defaultVariants(E.EDITIONS[id]);
        S.setup.done.edition = true;
        S.setup.preset = null;
        render();
      };
    });
    fEd.appendChild(edStrip);
    /* №11 «дифф издания»: 2–3 строки честной разницы с прежним выбором */
    const diffBox = el('div', 'eddiff');
    fillEdDiff(diffBox, S.setup.edPrev && S.setup.edPrev !== S.editionId ? S.setup.edPrev : null, S.editionId);
    fEd.appendChild(diffBox);
    const edTL = (window.BSTimeline || TL).EDITIONS.find(e => e.playable === S.editionId);
    const edImg = edTL && edTL.images ? edTL.images.find(id => G.ITEMS[id]) : null;
    if (edImg) {
      fEd.appendChild(el('div', 'c1-etag',
        '<img src="' + G.ITEMS[edImg].src + '" alt="' + esc(edTL.title) + '" loading="lazy" decoding="async">' +
        '<span class="tt">' + esc(edTL.title) + '<i>' + esc(edTL.holding) + '</i></span>'));
    }
    const provCls = cfgBase.homebrew ? ' prov-homebrew' : cfgBase.recon ? ' prov-recon' : '';
    fEd.appendChild(el('div', 'provline' + provCls,
      (cfgBase.homebrew ? '★ ' + t('setup.homebrewNote') : cfgBase.recon ? '◻ ' + t('setup.reconNote') : '✦ ' + t('setup.archiveNote'))));
    fEd.appendChild(el('div', 'sourceline', locPlaces(cfgBase.source)));
    /* «Буры» — единственный вид карт (владелец: «косметика, не выносим в
     * настройки»). Запасные комплекты никуда не делись, но переключаются
     * только из консоли: BSDebug.art('litho') | BSDebug.art('symbolic'). */
    rail.appendChild(fEd);

    /* бланк II · партия: темп и сцена — чипами печатной краски */
    const fP = el('div', 'sframe c1-box');
    fP.appendChild(el('div', 'hd', '<b>' + t('set2.party') + '</b><span>' +
      t('pace.' + S.pace) + ' · ' + t('scene.' + S.scene) + '</span>'));
    const mkChips = (label, cur, opts, onpick) => {
      const w = el('div', 'c1-chips');
      w.appendChild(el('span', 'glab', label));
      const row = el('div', 'gchips');
      opts.forEach(([v, txt, hint]) => {
        const c = el('button', 'gchip' + (cur === v ? ' on' : ''), txt);
        if (hint) c.title = hint;
        c.onclick = () => onpick(v);
        row.appendChild(c);
      });
      w.appendChild(row);
      return w;
    };
    fP.appendChild(mkChips(t('pace.label'), S.pace,
      [['stately', t('pace.stately')], ['measured', t('pace.measured')], ['brisk', t('pace.brisk')], ['manual', t('pace.manual')]],
      v => { S.pace = v; S.setup.done.table = true; render(); maybeSave(); }));
    fP.appendChild(mkChips(t('scene.label'), S.scene,
      [['cinema', t('scene.cinema')], ['chronicle', t('scene.chronicle')], ['quiet', t('scene.quiet')]],
      v => { S.scene = v; S.setup.done.table = true; document.body.dataset.scene = v; render(); maybeSave(); }));
    rail.appendChild(fP);

    /* бланк III · боты · сид */
    const fB = el('div', 'sframe c1-box');
    fB.appendChild(el('div', 'hd', '<b>' + t('set2.botsSeed') + '</b><span>' +
      t('diff.' + S.botDifficulty) + ' · ' + S.seed + '</span>'));
    const mkSel = (label, cur, opts, onpick) => {
      const w = el('div', 'g2-fw');
      w.appendChild(el('label', '', label));
      const se = el('select', 'input g2-sel');
      opts.forEach(([v, txt]) => { const o = el('option', '', txt); o.value = v; if (cur === v) o.selected = true; se.appendChild(o); });
      se.onchange = () => onpick(se.value);
      w.appendChild(se);
      return w;
    };
    fB.appendChild(mkSel(t('setup.difficulty'), S.botDifficulty,
      [['easy', t('diff.easy')], ['normal', t('diff.normal')], ['hard', t('diff.hard')]],
      v => { S.botDifficulty = v; S.setup.done.table = true; render(); maybeSave(); }));
    /* сид: «новый на каждую партию» или точный повтор */
    const seedRow = el('div', 'g2-seed');
    const seed = el('input', 'g2-seedin'); seed.type = 'number'; seed.value = S.seed;
    seed.setAttribute('aria-label', t('setup.seed'));
    seed.oninput = () => { S.seed = parseInt(seed.value, 10) || 1; if (S.seedAuto) { S.seedAuto = false; autoChk.checked = false; fB.querySelector('.hd span').textContent = t('diff.' + S.botDifficulty) + ' · ' + S.seed; } };
    const seedDice = el('button', 'g2-seedbtn', '🎲');
    seedDice.title = t('setup.seedDice');
    seedDice.onclick = () => {
      S.seed = 1 + ((Math.random() * 999998) | 0);
      seed.value = S.seed;
      S.seedAuto = false; autoChk.checked = false;
      fB.querySelector('.hd span').textContent = t('diff.' + S.botDifficulty) + ' · ' + S.seed;
      maybeSave();
    };
    const autoChk = el('input', 'g2-seedauto'); autoChk.type = 'checkbox'; autoChk.id = 'seedauto-inp'; autoChk.checked = S.seedAuto;
    autoChk.onchange = () => {
      S.seedAuto = autoChk.checked;
      if (S.seedAuto) { S.seed = 1 + ((Math.random() * 999998) | 0); seed.value = S.seed; }
      fB.querySelector('.hd span').textContent = t('diff.' + S.botDifficulty) + ' · ' + S.seed;
      maybeSave();
    };
    seedRow.appendChild(seed);
    seedRow.appendChild(seedDice);
    const autoLbl = el('label', 'g2-autolbl');
    autoLbl.appendChild(autoChk);
    autoLbl.appendChild(el('span', '', t('setup.seedAuto')));
    seedRow.appendChild(autoLbl);
    fB.appendChild(seedRow);
    /* «пояснение на месте»: что делает галочка нового сида */
    fB.appendChild(el('div', 'dim g2-note', t('setup.seedNote')));
    /* и на что влияет уровень ботов */
    fB.appendChild(el('div', 'dim g2-note', t('setup.tableNote')));
    rail.appendChild(fB);

    /* бланк IV · спорные места (семь переключателей — до старта) */
    const fV = el('details', 'sframe g2-vars g2-fold');
    fV.appendChild(el('summary', '', '<span>' + t('set2.variants') + '</span><b>№1–№7</b>'));
    const vgrid = el('div', 'g2-vgrid');
    vgrid.appendChild(variantSelect('variant.trigger', 'trigger', { bothLetters: 'variant.trigger.bothLetters', letteredNiet: 'variant.trigger.letteredNiet' }));
    vgrid.appendChild(variantSelect('variant.nietScope', 'nietScope', { doubleBlank: 'variant.nietScope.doubleBlank', anyNiet: 'variant.nietScope.anyNiet' }));
    vgrid.appendChild(variantSelect('variant.turnDir', 'turnDir', { clockwise: 'variant.turnDir.clockwise', anticlockwise: 'variant.turnDir.anticlockwise' }));
    vgrid.appendChild(variantCheck('variant.ontvangerDrawPerBlank', 'ontvangerDrawPerBlank'));
    vgrid.appendChild(variantCheck('variant.underdraw', 'underdraw'));
    vgrid.appendChild(variantSelect('variant.unsold', 'unsoldOfficial', { lapse: 'variant.unsold.lapse', firstFree: 'variant.unsold.firstFree' }));
    vgrid.appendChild(variantSelect('variant.farmers', 'farmerUnwanted', { firstFree: 'variant.farmers.firstFree', lapse: 'variant.farmers.lapse' }));
    fV.appendChild(vgrid);
    rail.appendChild(fV);

    /* старт + кат: колода и кости по требованию */
    const fS = el('div', 'g2-start');
    const stage = el('details', 'sframe g2-stage');
    stage.appendChild(el('summary', '', t('set2.stageShow')));
    const stin = el('div', 'g2-stagein');
    stin.appendChild(el('div', 'stage-deckcap', t('office.title')));
    const deck = el('div', 'officetable stagedeck');
    for (let n = 1; n <= 8; n++) {
      deck.appendChild(el('div', 'ot-slot',
        '<span class="ot-no">' + n + '</span>' + iconVig(n) + '<span class="ot-own">' + esc(roleName(cfgBase, n)) + '</span>'));
    }
    stin.appendChild(deck);
    const sd = el('div', 'stagedie');
    sd.innerHTML = dieFaceSvg('B', false) + dieFaceSvg('S', false);
    stin.appendChild(sd);
    stin.appendChild(el('div', 'dim',
      (S.pace === 'manual') ? t('pace.approxManual') : t('pace.approx', { s: paceApprox(S.pace) })));
    stin.appendChild(el('div', 'stage-note', t('setup.stageNote')));
    stage.appendChild(stin);
    const sealrow = el('div', 'g2-sealrow');
    const seal = el('button', 'btn primary big waxseal', '<b>' + t('setup.start') + '</b>');
    seal.onclick = startGame;
    sealrow.appendChild(seal);
    fS.appendChild(sealrow);
    fS.appendChild(stage);
    rail.appendChild(fS);

    grid.appendChild(rail);
    s.appendChild(grid);
    return s;
  }

  function variantSelect(labelKey, key, opts) {
    const w = el('label', 'vrow');
    w.appendChild(el('span', 'vlabel', gloss(t(labelKey))));
    const sel = el('select', 'input');
    Object.keys(opts).forEach(v => {
      const o = el('option', '', t(opts[v])); o.value = v;
      if (S.variants[key] === v) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = () => { S.variants[key] = sel.value; if (S.setup) S.setup.done.variants = true; S.setup.preset = null; render(); };
    w.appendChild(sel);
    return w;
  }
  /* пеннинг-переключатель вместо нативного чекбокса: монетка въезжает
   * в сургучную дорожку, состояние подписано словами — галочку не видно,
   * но и «пустого» состояния быть не может */
  function variantCheck(labelKey, key) {
    const w = el('label', 'vrow');
    w.appendChild(el('span', 'vlabel', gloss(t(labelKey))));
    const on = !!S.variants[key];
    const c = el('button', 'vswitch' + (on ? ' on' : ''));
    c.type = 'button';
    c.setAttribute('aria-pressed', on ? 'true' : 'false');
    c.appendChild(el('span', 'knob'));
    c.appendChild(el('span', 'vst', t(on ? 'setup.on' : 'setup.off')));
    c.onclick = () => { S.variants[key] = !S.variants[key]; if (S.setup) S.setup.done.variants = true; S.setup.preset = null; render(); };
    w.appendChild(c);
    return w;
  }

  /* ---------------- game start ---------------- */
  function startGame() {
    /* галочка «новый сид на каждую партию»: партии не повторяются.
     * Сняли галочку и вписали номер — партия повторится в точности. */
    if (S.seedAuto) S.seed = 1 + ((Math.random() * 999998) | 0);
    S.cfg = buildCfg();
    S.cfg.botDifficulty = S.botDifficulty;   // fixed for the whole party
    S.ev = EN.roleEV(S.cfg, S.players.length, 6000, S.seed);
    S.g = EN.createGame(S.cfg, S.players, S.seed);
    S.g.editionId = S.editionId;             // маркер «идёт партия» на стене хронологии
    cancelAuctionClose();                    // no stale lot-close from the previous party
    hideGate();                              // no stale «Дальше ▸» from the previous party
    S.lastEv = null; S.lastEvShown = null;   // no stale readout from a previous game
    S.actShown = 0;                          // 0 = fresh game → Act I animates
    S.outcomeUntil = 0; S.lastLedger = null; S.vicShown = false;
    S.logAll = false; S.logFilter = 'all';
    /* lab 3 pack: a fresh party starts with a clean chronicle */
    S.stamps = []; S.throwHist = [];
    S.maxPot = S.g.pot; S.maxPotN = 0;
    S.botSay = null; S.speechLast = null;
    /* E3: тур первого хода — только в первой партии, если включён в гайке */
    S.tourLive = S.tourOn && !S.tourDone;
    /* каждая партия — новый оттиск: seed тянет своё зерно бумаги */
    S.grainSeed = 1 + ((Math.random() * 8999) | 0);
    applyGrain(S.grainSeed);
    S.tab = 'game';
    render();
    maybeSave();
    setTimeout(pump, 350);
  }

  /* leave the current game and return to the table (setup) */
  function exitGame() {
    if (pumpTimer) { clearTimeout(pumpTimer); pumpTimer = null; }
    cancelAuctionClose();
    hideGate();
    if (vicTimer) { clearTimeout(vicTimer); vicTimer = null; }
    $$('.victory').forEach(x => x.remove());
    S.g = null; S.lastEv = null; S.outcomeUntil = 0; S.lastLedger = null; S.vicShown = false; S.tab = 'game';
    S.stamps = []; S.throwHist = []; S.maxPot = 0; S.maxPotN = 0;
    S.botSay = null; S.speechLast = null;
    S.setup.open = true;               // после партии — сразу в гардероб (состав сохранён)
    render();
    maybeSave();
  }

  /* ---------------- game screen ----------------
   * «Аналитика» (итог лаборатории): шапка-линейка с темпом и
   * компактными счётчиками, доска слева (контора, действа, кости,
   * лента дела, бросок), справа рельс с вкладками
   * КОШЕЛЬКИ / ХРОНИКА («Ящик») / БРОСОКИ и подвалом-сводкой. */
  const RAIL_TABS = [['wallets', 'rail.wallets'], ['chron', 'rail.chronicle'], ['throws', 'rail.throws']];
  /* ================================================================
   * Т1 «сцена одного действия» (волна 3.5): на столе живёт ТОЛЬКО
   * текущее действие — кикер-строка (действо · вопрос · лот), сама
   * сцена (витрина на аукционе, кости и контора в круге), строка
   * кнопок, и внизу тикер — ОДНА строка хроники хода. Справа тонкая
   * рейка: три счёта, кошельки, две тихие кнопки. «Миллион событий»
   * сокращается до одного действия плюс тикер. Красный — только
   * действие и «вы здесь». Хроника партии — в ящике рейки.
   * ================================================================ */
  function gameScreen() {
    const g = S.g;
    const s = el('section', 'screen game');
    const grid = el('div', 'gamegrid');
    const main = el('div', 'lb-main tablepanel');

    /* режиссёрский поручень: темп · сцена · выход (тихие инструменты,
     * в Т1 живут в одной строке над сценой, справа) */
    const top = el('div', 'lb-top');
    /* table tempo: the party follows the eye — three reading speeds + «по щелчку» */
    const pacesel = el('div', 'pacesel');
    pacesel.title = t('pace.label');
    [['stately', 'pace.stately'], ['measured', 'pace.measured'], ['brisk', 'pace.brisk'], ['manual', 'pace.manual']].forEach(([id, key]) => {
      const pb = el('button', 'pacebtn' + (S.pace === id ? ' active' : ''), t(key));
      pb.title = t('pace.' + id + '.hint');
      pb.onclick = () => {
        S.pace = id; document.body.dataset.pace = id;
        render(); maybeSave();
        releasePending();               // заложенный шаг переезжает в новый темп
      };
      pacesel.appendChild(pb);
    });
    top.appendChild(pacesel);
    /* дирижёр сцены: сколько театра показывать (Wave M · Кино/Хроника/Тихо) */
    const scenesel = el('div', 'scenesel');
    scenesel.title = t('scene.label') + ' · ' + t('scene.note');
    [['cinema', 'scene.cinema'], ['chronicle', 'scene.chronicle'], ['quiet', 'scene.quiet']].forEach(([id, key]) => {
      const sb = el('button', 'scenebtn' + (S.scene === id ? ' active' : ''), t(key));
      sb.title = t(key + '.hint');
      sb.onclick = () => { S.scene = id; document.body.dataset.scene = id; render(); maybeSave(); };
      scenesel.appendChild(sb);
    });
    top.appendChild(scenesel);
    const exit = el('button', 'btn small exitbtn', '× ' + t('game.exit'));
    exit.title = t('game.exitTitle');
    exit.onclick = exitGame;
    top.appendChild(exit);
    main.appendChild(top);

    const mid = el('div', 'lb-mid');

    /* the stage: offices, acts, dice, ledger, controls, ticker */
    const board = el('div', 'lb-board');
    /* Т1 кикер: «действие I · аукцион должностей · ваша ставка?» справа —
     * «лот 5 из 8». Наполняется в renderKick() при каждой перерисовке. */
    const kick = el('div', 't1kick');
    kick.id = 't1kick';
    board.appendChild(kick);
    /* T3 «витрина ставок»: лот за стеклом, ставки — ярлыки на стекле.
     * Заполняется в renderShowcase() на время аукционов; вне аукциона
     * витрина пуста и скрыта (body[data-auction="1"]). */
    const show = el('div', 'showcase');
    show.id = 'showcase';
    board.appendChild(show);
    /* E3 «тур первого хода»: три пунктирные стрелки на живом экране —
     * только первая партия, гаснет после первого действия (или кнопкой).
     * Появится в postRender, когда видно состояние старта торга. */
    const tour = el('div', 'tourstrip');
    tour.id = 'tourstrip';
    board.appendChild(tour);
    const ot = el('div', 'officetable');
    ot.id = 'officetable';
    board.appendChild(ot);
    /* №6 «штамп хода»: the throw chronicle grows in the office corner */
    const stamps = el('div', 'stampstrip');
    stamps.id = 'stampstrip';
    board.appendChild(stamps);
    /* the playbill band (acts) — content is filled in postRender(),
     * when the panel is actually attached to the document.
     * (Act III carries the endgame announcement in red ink — the old
     * endbanner is superseded by it.) */
    const ab = el('div', 'actband');
    ab.id = 'actband';
    board.appendChild(ab);
    /* dice area — W1 «полоса броска» (волна 4): слева вертикальная мерная
     * линейка D2 (уровень налога), в центре полоса броска с рамкой —
     * кости на подставке никогда не меняют высоту полосы, справа — итог
     * броска голосом 1840-го + подсказка Space/Enter. Аукцион прячет всё. */
    const diceWrap = el('div', 'dicearea d2');
    diceWrap.id = 'dicearea';
    /* дубль кассы снят (Nov 2026): крупная касса d2-pot повторяла счёт
     * рейки — центр полосы дышит, счёт один (в рейке, сверху справа). */
    diceWrap.innerHTML =
      '<aside class="d2-scale" id="d2scale"><div class="d2-sh"></div><div class="d2-marks"></div></aside>' +
      '<div class="w1band"><div class="w1-dice" id="d2-center">' +
        '<div class="dicepast" id="dicepast"></div></div>' +
        '<aside class="w1-res" id="w1res"></aside></div>';
    board.appendChild(diceWrap);
    /* ledger ribbon: the throw's money story (juice layer) */
    const ledger = el('div', 'ledger');
    ledger.id = 'ledger';
    board.appendChild(ledger);
    /* №4 «мысль бота» + №5 «реплика персонажа» — ONE news band at the
     * BOTTOM of the board (Nov 2026, owner note: the old top fly-over
     * covered the lots). Reserved height keeps the controls from jumping. */
    const bz = el('div', 'botzone');
    bz.id = 'botzone';
    board.appendChild(bz);
    /* темп «По щелчку» (Dec 2026): полоса «Дальше ▸» между мыслью бота
     * и кнопками хода; вне ручного темпа стоит пустой — ноль высоты. */
    const mgate = el('div', 'manualgate');
    mgate.id = 'manualgate';
    board.appendChild(mgate);
    /* auction controls / roll controls / outcome card */
    const ctl = el('div', 'controls');
    ctl.id = 'controls';
    board.appendChild(ctl);
    /* WAVE S · О1 «Литографский планшет»: подпись оттиска под нижней
     * кромкой «печатной платы» — музейный ярлык, один для всех языков
     * (как само имя игры: голландский лист, латинская нумерация).
     * Вычитка Nov 27: год — честный, от ВЫБРАННОГО издания («ca. 1890»,
     * «≈ 1874»), а не постоянный 1840: дотошный член комиссии спрашивает,
     * откуда 1840 на поле 1890 года. */
    board.appendChild(el('div', 'plate-caption',
      '<span class="pc-pl">Pl.&thinsp;I</span><span class="pc-sep"> &middot; </span>' +
      '<i>De speeltafel</i><span class="pc-sep"> &middot; </span>' +
      'Boerenschroom<span class="pc-sep"> &middot; </span>' + esc(edPlateTag((S.g && S.g.editionId) || S.editionId))));
    /* Т1 тикер: одна строка хроники хода под сценой; вся партия — в ящике */
    const tick = el('div', 't1-tick');
    tick.id = 'turntick';
    board.appendChild(tick);
    mid.appendChild(board);

    /* the rail: Т1 рейка — счёты, кошельки, тихие кнопки */
    const rail = el('div', 'lb-rail');
    /* три счёта вверху рейки: касса · налог · бросок */
    const strip = el('div', 'strip');
    strip.id = 'statusstrip';
    rail.appendChild(strip);
    const tabs = el('div', 'lbtabs');
    RAIL_TABS.forEach(([id, key]) => {
      const b = el('button', '', t(key));
      b.dataset.rail = id;
      b.onclick = () => {
        S.railTab = id;
        if (id === 'chron') S.logOpen = true;   // a deliberate read: pull the drawer out
        syncRail(); applyLogFold(); maybeSave();
      };
      tabs.appendChild(b);
    });
    rail.appendChild(tabs);

    /* tab 1 · wallets — the portrait cards */
    const paneW = el('div', 'railpane');
    paneW.id = 'rail-wallets';
    const ptable = el('div', 'ptable');
    ptable.id = 'ptable';
    paneW.appendChild(ptable);
    rail.appendChild(paneW);

    /* tab 2 · chronicle — Х1 «газетный лист» + J1 «три слоя журнала»:
     * слой 1 — вехи (всегда), слой 2 — строки вехи по клику, слой 3 —
     * полный гроссбух по кнопке. Переключатель слоёв сверху, фильтры
     * строф живут в гроссбухе. */
    const paneC = el('div', 'railpane');
    paneC.id = 'rail-chron';
    const gaz = el('div', 'gazhead');
    gaz.innerHTML = '<div class="gz-kick">' + esc(t('gaz.head')) + '</div>' +
      '<div class="gz-name">Boerenschroom Gazet</div>' +
      '<div class="gz-tools"><span class="gz-no" id="gazno"></span>' +
      '<button class="gz-copy" id="gzcopy" title="' + esc(t('log.copy')) + '">' + copyGlyph() + esc(t('log.copy')) + '</button></div>';
    paneC.appendChild(gaz);
    const gzBtn = gaz.querySelector('#gzcopy');
    if (gzBtn) gzBtn.onclick = () => copyChronicle(gzBtn);
    const logmodes = el('div', 'logmodes');
    logmodes.id = 'logmodes';
    [['mile', 'log.view.mile'], ['full', 'log.view.full']].forEach(([id, key]) => {
      const b = el('button', 'logmodebtn' + ((S.logMode || 'mile') === id ? ' on' : ''), t(key));
      b.dataset.mode = id;
      b.onclick = () => { S.logMode = id; S.mileOpen = null; syncLogMode(); renderLog(); maybeSave(); };
      logmodes.appendChild(b);
    });
    paneC.appendChild(logmodes);
    const gfilters = el('div', 'gazfilters');
    gfilters.id = 'gazfilters';
    paneC.appendChild(gfilters);
    const lg = el('div', 'logpanel');
    const lghead = el('div', 'loghead');
    lghead.appendChild(el('span', 'db-title', t('log.title')));
    const logcount = el('span', 'logcount', '0');
    logcount.id = 'logcount';
    lghead.appendChild(logcount);
    const loglast = el('span', 'log-last', '…');
    loglast.id = 'loglast';
    lghead.appendChild(loglast);
    const lfold = el('button', 'logfoldbtn', '▾');
    lfold.title = t('log.fold');
    lfold.onclick = () => {
      S.logOpen = !logOpenAuto();
      applyLogFold();
      maybeSave();
    };
    lghead.appendChild(lfold);
    lghead.onclick = (e) => { if (e.target.closest('.logfoldbtn')) return; lfold.onclick(); };
    lg.appendChild(lghead);
    const logbox = el('div', 'logbox');
    logbox.id = 'logbox';
    lg.appendChild(logbox);
    paneC.appendChild(lg);
    const rslot = el('div', 'replayslot');
    rslot.id = 'replayslot';
    paneC.appendChild(rslot);
    paneC.appendChild(el('div', 'dim rephint', t('rep.hint')));
    rail.appendChild(paneC);

    /* tab 3 · throws — the leaf's throw table (quick reference) */
    const paneT = el('div', 'railpane');
    paneT.id = 'rail-throws';
    paneT.appendChild(el('div', 'railcap', t('rail.throwsCap')));
    const tm = el('div', 'throwmap railtm');
    const TN = (g && g.cfg && g.cfg.taxNames) || { b: 'grond', s: 'grond' };
    E.THROWMAP.forEach(r => {
      const kindKey = r.kind === 'farmerB' ? (TN.b === 'dijk' ? 'bartelPaysD' : 'bartelPays')
                    : r.kind === 'farmerS' ? (TN.s === 'personeel' ? 'sijmenPaysP' : 'sijmenPays')
                    : ({ boerenschroom: 'boerenschroom', personeel: 'personeel', burgemeester: 'officialDraws', secretaris: 'officialDraws', plain: 'throwerDraws', blankPlusEyes: 'throwerDraws' }[r.kind]);
      tm.appendChild(el('div', 'tmrow',
        '<span class="tm-dice">' + dieFaceSmall(r.db) + dieFaceSmall(r.ds) + '</span>' +
        '<span class="tm-kind">' + t('log.' + kindKey) + '</span>'));
    });
    paneT.appendChild(tm);
    rail.appendChild(paneT);

    /* Т1 тихие кнопки рейки: контора (показать на аукционе) и лист правил.
     * Nov 2026: переключатель перерисовывает стол — подглядка показывает
     * сетку конторы даже тогда, когда в ленте живёт «круг хода». */
    const ghosts = el('div', 't1-ghosts');
    const deckBtn = el('button', 'sdr' + (S.deckPeek ? ' on' : ''), t('t1.deckTag'));
    deckBtn.title = t('office.title');
    deckBtn.onclick = () => {
      S.deckPeek = !S.deckPeek;
      document.body.classList.toggle('deck-peek', !!S.deckPeek);
      render();
      maybeSave();
    };
    ghosts.appendChild(deckBtn);
    const rulesBtn = el('button', 'sdr', t('t1.rulesTag'));
    rulesBtn.title = t('hall.ctx.rules');
    rulesBtn.onclick = () => { S.tab = 'rules'; render(); maybeSave(); };
    ghosts.appendChild(rulesBtn);
    rail.appendChild(ghosts);

    /* the rail foot: Т1 «Ход 12 · размеренно · кино» */
    const foot = el('div', 'lb-foot');
    foot.appendChild(el('div', 'railfoot', '<span id="railfoot"></span>'));
    rail.appendChild(foot);

    mid.appendChild(rail);
    main.appendChild(mid);
    grid.appendChild(main);
    s.appendChild(grid);
    const fx = el('div', 'fxlayer');
    fx.id = 'fxlayer';
    s.appendChild(fx);
    /* №34 «большая кнопка хода»: the phone's thumb rail — a fixed bar
     * OUTSIDE #controls (the e2e driver and keyboard flow keep their own
     * buttons); CSS shows it on phones only. */
    const bigact = el('div', 'bigact');
    bigact.id = 'bigact';
    s.appendChild(bigact);
    syncRail();
    refreshStrip(g);
    renderKick(g);
    renderPlayers();
    renderGazFilters();
    renderLog();
    renderControls();
    return s;
  }
  function syncRail() {
    const tab = S.railTab || 'wallets';
    $$('.lbtabs button').forEach(b => b.classList.toggle('on', b.dataset.rail === tab));
    [['wallets', '#rail-wallets'], ['chron', '#rail-chron'], ['throws', '#rail-throws']].forEach(([id, sel]) => {
      const p = $(sel); if (p) p.classList.toggle('on', tab === id);
    });
    syncLogMode();
  }
  /* J1: класс mile/full на панели хроники — CSS гасит фильтры строф в вехах */
  function syncLogMode() {
    const pane = $('#rail-chron'); if (!pane) return;
    pane.classList.toggle('mile', (S.logMode || 'mile') !== 'full');
    $$('#logmodes .logmodebtn').forEach(b => b.classList.toggle('on', b.dataset.mode === (S.logMode || 'mile')));
  }

  /* ================================================================
   * E3 «тур первого хода» (волна 4): три пунктирные коробки над живым
   * столом — лот · ставка · кости. Только первая партия и только пока
   * торг не начался; первое действие (кнопка/Space) гасит тур навсегда;
   * тумблер и сброс — в гайке настроек.
   * ================================================================ */
  function tourShouldShow(g) {
    return !!(S.tourOn && S.tourLive && !S.tourDone && g && S.tab === 'game' &&
      g.phase === 'auction-officials' && g.throws === 0 && g.auction &&
      Object.keys(g.auction.bids || {}).length === 0);
  }
  function renderTour() {
    const box = $('#tourstrip'); if (!box) return;
    const g = S.g;
    if (!tourShouldShow(g)) {
      /* первое действие за столом (любой сид) или конец тура: гаснет навсегда */
      if (box.classList.contains('show')) dismissTour();
      box.innerHTML = '';
      box.classList.remove('show');
      document.body.classList.remove('tour-on');
      return;
    }
    const TOUR_BOXES = [['tour.b1', 'tour.b1.t'], ['tour.b2', 'tour.b2.t'], ['tour.b3', 'tour.b3.t']];
    box.innerHTML = '<span class="tour-cap">' + esc(t('tour.cap')) + '</span>' +
      TOUR_BOXES.map(([lab, txt], i) =>
        '<div class="tourbox"><span class="tourbadge">' + (i + 1) + '</span>' +
        '<b>' + esc(t(lab)) + '</b><i>' + esc(t(txt)) + '</i></div>').join('') +
      '<button class="btn primary tour-ok">' + esc(t('tour.dismiss')) + '</button>';
    box.querySelector('.tour-ok').onclick = () => dismissTour(true);
    box.classList.add('show');
    document.body.classList.add('tour-on');   // 16:9: сцена жмётся, пока тур открыт
  }
  function dismissTour(byHand) {
    S.tourLive = false; S.tourDone = true;
    const box = $('#tourstrip');
    if (box && box.classList.contains('show')) {
      box.classList.add('out');
      setTimeout(() => { if (box.parentNode) renderTour(); }, 400);
    }
    maybeSave();
  }

  /* Т1 кикер: «действие I · аукцион должностей · ваша ставка?» | «лот 5 из 8».
   * Перерисовывается при каждом контроле — вопрос и лот всегда живые. */
  function renderKick(g) {
    const k = $('#t1kick'); if (!k || !g) return;
    const act = currentActNum(g);
    let q, right;
    if (g.phase === 'auction-officials') { q = t('t1.q.bid'); right = t('t1.lotOf', { n: g.auction.card }); }
    else if (g.phase === 'auction-farmers') { q = t('t1.q.claim'); right = t('t1.lotOf', { n: g.auction.card }); }
    else if (g.phase === 'over') { q = t('t1.q.curtain'); right = t('t1.throwNo', { n: g.throws }); }
    else { q = t('t1.q.roll'); right = t('t1.throwNo', { n: g.throws }); }
    k.innerHTML =
      '<span class="tk-act">' + esc(t('act.kicker')) + ' ' + ACT_NUM[act] + ' · ' + esc(t('act.' + act + '.title')) + '</span>' +
      '<b class="tk-q">' + esc(q) + '</b>' +
      '<span class="tk-lot">' + esc(right) + '</span>';
  }

  /* Т1 тикер: ОДНА строка хроники хода под сценой. Nov 2026: свежая
   * запись — первой и чернилами (строка отвечает «что происходит
   * сейчас»), прошлые — следом, блеклым; вся партия — по кнопке в ящике
   * рейки. Собирается DOM-узлами (textContent) — имена игроков не
   * ломают строку. */
  function renderTicker() {
    const tk = $('#turntick'); if (!tk) return;
    const g = S.g;
    tk.innerHTML = '';
    if (!g) return;
    tk.appendChild(el('b', '', t('t1.tick')));
    const sp = el('span', 'tk-line');
    const tail = g.log.slice(-4).reverse();
    if (!tail.length) sp.appendChild(el('span', 'dim', '…'));
    tail.forEach((e, i) => {
      if (i) sp.appendChild(el('i', 'tk-sep', ' · '));
      const seg = el('span', i === 0 ? 'tk-now' : 'tk-old');
      seg.innerHTML = journalGloss(esc(fmtLog(g, e)));        // E1: сноски и в тикере
      sp.appendChild(seg);
    });
    tk.appendChild(sp);
    const all = el('button', 'tick-all', t('t1.tickAll'));
    all.onclick = () => { S.railTab = 'chron'; S.logOpen = true; syncRail(); applyLogFold(); maybeSave(); };
    tk.appendChild(all);
  }

  /* show/hide the dice block: nothing to read during the auctions,
   * smaller dice once the process over the last pennings begins */
  function updateDiceAreaState(g) {
    const box = $('#dicearea'); if (!box) return;
    box.classList.toggle('inauction', g.phase === 'auction-officials' || g.phase === 'auction-farmers');
    box.classList.toggle('endgame', !!g.endgame);
  }

  function refreshStrip(g) {
    const strip = $('#statusstrip'); if (!strip) return;
    const potChanged = (typeof strip.dataset.pot === 'string') && (+strip.dataset.pot !== g.pot);
    /* компактный счётчик (итог лаборатории): миска + число, в один ряд.
     * «Мастерская»: трёхзначный банк получает класс wide — цифра дышит,
     * а не вылезает за краешек чаши. №20: число дотягивает до нового
     * значения коротким отсчётом. */
    strip.innerHTML =
      '<div class="stat stat-pot' + (g.pot >= 100 ? ' wide' : '') + (potChanged ? ' bump' : '') + '">' + potBowlSvg(g.pot) +
        '<span class="stat-col"><span class="stat-n" id="potnum"></span><span class="stat-l">' + t('play.pot') + '</span></span></div>' +
      '<div class="stat"><span class="stat-orn">' + sealSvg() + '</span><span class="stat-col"><span class="stat-n">' + g.taxLevel + '</span><span class="stat-l">' + t('play.taxLevel') + '</span></span></div>' +
      '<div class="stat"><span class="stat-orn">' + dieMiniSvg() + '</span><span class="stat-col"><span class="stat-n">' + g.throws + '</span><span class="stat-l">' + t('play.round') + '</span></span></div>';
    strip.dataset.pot = g.pot;
    tickNum($('#potnum'), TICK.pot, g.pot);
    TICK.pot = g.pot;
  }
  /* №20 «анимация денег»: монетки летят (juice), теперь и числа
   * дотягивают: касса и кошельки коротко отсчитывают старое → новое.
   * В сцене «Тихо» числа стоят честно сразу. */
  const TICK = { pot: null, purse: {} };
  function tickNum(elm, from, to, ms) {
    if (!elm) return;
    if (from == null || from === to || S.scene === 'quiet') { elm.textContent = String(to); return; }
    const D = ms || Math.max(240, Math.min(520, 160 + 26 * Math.abs(to - from)));
    const t0 = performance.now();
    const step = (now) => {
      if (!elm.parentNode) return;
      const k = Math.min(1, (now - t0) / D);
      const eased = 1 - Math.pow(1 - k, 3);
      elm.textContent = String(Math.round(from + (to - from) * eased));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* №18 «портреты в зрителях»: у места без карт — свой Бур из колоды
   * (призрачный оттиск, приглушённый чернилами места), а не одинаковая
   * пешка. Сразу видно, кто есть кто, ещё до раздачи. */
  function seatPortrait(p) {
    const n = ((p.i % 8) + 1);
    if (window.BSBury && BSBury.THUMB[n]) {
      return '<img class="seatport" src="' + BSBury.THUMB[n] + '" alt="" data-seat="' + p.i + '">';
    }
    return pawnSvg();
  }

  function renderPlayers() {
    const g = S.g; if (!g) return;
    refreshStrip(g);
    renderTurnRibbon();
    const box = $('#ptable'); if (!box) return;
    box.innerHTML = '';
    /* live places: purses sorted, seats stable — a chip shows the current
     * rank so the eye always knows who is ahead without re-flowing rows.
     * «Карточка с портретом» (итог лаборатории): бюст из колоды — старшая
     * карта игрока, рядом кошель, ниже карты. */
    const order = g.players.slice().sort((a, b) => b.purse - a.purse).map(p => p.i);
    g.players.forEach(p => {
      const active = (p.i === g.turn && g.phase !== 'over');
      const row = el('div', 'prow-g' + (active ? ' active' : ''));
      row.dataset.pidx = p.i;
      row.style.setProperty('--seat', SEAT_INKS[p.i % SEAT_INKS.length]);   // чернила места: оттиск ↔ кошелёк
      const port = p.cards.length ? iconVig(p.cards[0]) : seatPortrait(p);   // №18
      const cards = p.cards.length ? p.cards.map(c => cardMini(c, g.cfg)).join(' ') : '<span class="dim">—</span>';
      const isWinner = g.phase === 'over' && p.i === g.winner;
      const isPotTaker = g.phase === 'over' && p.i === g.potTaker && !isWinner;
      const rank = order.indexOf(p.i) + 1;
      const dStart = p.purse - (g.startPurse != null ? g.startPurse : 0);
      const delta = dStart ? '<span class="prow-delta ' + (dStart > 0 ? 'pos' : 'neg') + '">' + sign(dStart) + '</span>' : '';
      const botTag = (p.kind === 'bot') ? '<span class="botchip">' + esc(t('setup.bot')) + ' · ' + t('diff.' + ((g.cfg && g.cfg.botDifficulty) || 'normal')) + '</span>' : '';
      row.innerHTML =
        '<div class="pc-port">' + port + '</div>' +
        '<div class="pc-main">' +
          '<div class="prow-name"><span class="rankchip">' + rank + '</span><span class="prow-nm">' + esc(p.name) + '</span>' + botTag +
          (active ? '<span class="manicule">☞</span>' : '') +
          (isWinner ? '<span class="crown"> ♛</span>' : '') +
          (isPotTaker ? '<span class="pottag"> · pot ·</span>' : '') + '</div>' +
          '<div class="prow-cards">' + cards + '</div>' +
        '</div>' +
        '<div class="pc-cash"><span class="prow-purse">' + coinSvg() + '<b class="pv"></b></span>' + delta + '</div>';
      applyFlash(row, p.i, row);
      box.appendChild(row);
      /* №20: кошелёк не щёлкает скачком — короткий отсчёт старого → нового */
      tickNum(row.querySelector('.pv'), TICK.purse[p.i], p.purse);
      TICK.purse[p.i] = p.purse;
    });
    /* the rail foot: Т1 — «Ход 12 · размеренно · кино» (кошельки — в ящике рейки) */
    const rf = $('#railfoot');
    if (rf) rf.innerHTML = '<b>' + esc(t('t1.turnFoot', { n: g.throws })) + '</b> · ' +
      esc(t('pace.' + S.pace)) + ' · ' + esc(t('scene.' + S.scene));
  }

  /* ---- «круг хода» (Nov 2026): лента ПЕРСОН вместо ленты контор.
   * Прежний ряд из 8 контор в фазе бросков читался серым шумом: номера
   * лотов не совпадают с порядком хода, и «что сейчас происходит» не
   * видно. Теперь ячейка = место за столом, места идут в порядке
   * бросков (по солнцу): бюст, имя, кошель с приростом, должности —
   * ярлыки с номерами карт. Маникула и красная рамка ведут метателя
   * (красный — только действие и «вы здесь»), у следующего — тихое
   * «далее». Аукцион прячет ленту целиком (вместо неё витрина ставок),
   * в финале у победителя — корона. ---- */
  function renderTurnRibbon() {
    const g = S.g; if (!g) return;
    const box = $('#officetable'); if (!box) return;
    const auction = (g.phase === 'auction-officials' || g.phase === 'auction-farmers');
    /* подсмотр колоды («контора · 8 карт») на аукционе: в этом режиме
     * показываем прежнюю сетку конторы — восемь слотов с виньетками */
    if (auction && S.deckPeek) {
      box.classList.remove('turnribbon');
      box.classList.remove('playing');
      let dh = '';
      for (let n2 = 1; n2 <= 8; n2++) {
        const h2 = EN.holder(g, n2);
        const own2 = (h2 != null) ? esc(g.players[h2].name) : t('office.lot');
        const seat2 = (h2 != null) ? (h2 % SEAT_INKS.length) : -1;
        dh += '<div class="ot-slot' + (h2 != null ? ' taken' : '') + '"' +
          (seat2 >= 0 ? ' style="--seat:' + SEAT_INKS[seat2] + '"' : '') +
          ' title="' + esc(roleName(g.cfg, n2)) + '">' +
          '<span class="ot-no">' + n2 + '</span>' + iconVig(n2) +
          '<span class="ot-own">' + own2 + '</span>' +
          '<span class="ot-role">' + esc(roleName(g.cfg, n2)) + '</span>' +
          '<span class="ot-seat"></span></div>';
      }
      box.innerHTML = dh;
      return;
    }
    box.classList.add('turnribbon');
    const playPhase = (g.phase === 'play' || g.phase === 'endgame');
    box.classList.toggle('playing', playPhase);
    const dir = (g.cfg.turnDir === 'anticlockwise') ? -1 : 1;   // OQ-28
    const nSeat = g.players.length;
    const start = (g.startPurse != null) ? g.startPurse : 0;
    /* ---- «Афиша момента» (Мастерская): слева — большая карточка «сейчас
     * на сцене»: что происходит, кто действует, подать и банк. Серый ряд
     * персон перестаёт быть единственным ответом на вопрос «а что
     * вообще происходит?» — теперь он читается первым, глазами. ---- */
    const actor = g.players[g.turn] || null;
    let stageWhat, stageMeta, stageIcon;
    if (g.phase === 'over') {
      stageWhat = t('stage.curtain');
      stageMeta = (g.winner != null && g.players[g.winner]) ? t('stage.winner', { player: g.players[g.winner].name }) : '';
      stageIcon = dieMiniSvg();
    } else if (g.phase === 'endgame') {
      stageWhat = t('stage.endg');
      stageMeta = actor ? t('stage.actorRoll', { player: actor.name }) : '';
      stageIcon = dieMiniSvg();
    } else {
      stageWhat = t('stage.roll');
      stageMeta = t('stage.taxPot', { tax: g.taxLevel, pot: g.pot });
      stageIcon = dieMiniSvg();
    }
    const stageBot = (actor && actor.kind === 'bot') ? '<i class="ts-bot">' + esc(t('setup.bot')) + '</i>' : '';
    let html = '<div class="tr-stage"' + (actor ? ' style="--seat:' + SEAT_INKS[actor.i % SEAT_INKS.length] + '"' : '') + '>' +
      '<span class="ts-cap">' + esc(t('stage.now')) + '</span>' +
      '<span class="ts-what"><span class="ts-ico">' + stageIcon + '</span>' + esc(stageWhat) + '</span>' +
      (actor ? '<b class="ts-who"><span class="manicule">☞</span> ' + esc(actor.name) + stageBot + '</b>' : '') +
      '<span class="ts-meta">' + esc(stageMeta) + '</span>' +
      '</div>';
    g.players.forEach(p => {
      const cur = playPhase && p.i === g.turn;
      const after = playPhase && !cur && p.i === ((g.turn + dir + nSeat) % nSeat);
      const dStart = p.purse - start;
      const delta = dStart ? '<span class="prow-delta tr-delta ' + (dStart > 0 ? 'pos' : 'neg') + '">' + sign(dStart) + '</span>' : '';
      const chips = p.cards.length
        ? p.cards.slice().sort((a, b) => a - b).map(c =>
            '<span class="tr-chip" title="' + esc(roleName(g.cfg, c)) + '">' + c + '</span>').join('')
        : '<span class="tr-none">' + esc(t('ribbon.none')) + '</span>';
      const bot = (p.kind === 'bot') ? '<span class="tr-bot">' + esc(t('setup.bot')) + '</span>' : '';
      const port = p.cards.length ? iconVig(p.cards[0]) : seatPortrait(p);
      const meta = cur
        ? '<span class="tr-here"><span class="manicule tr-mani">☞</span>' + esc(t('ribbon.throwing')) + '</span>'
        : after ? '<span class="tr-after">' + esc(t('ribbon.next')) + '</span>'
        : '<span class="tr-seat">' + (p.i + 1) + '</span>';
      const crown = (g.phase === 'over' && p.i === g.winner) ? '<span class="crown"> ♛</span>' : '';
      html += '<div class="tr-slot' + (cur ? ' here' : '') + (after ? ' after' : '') + '"' +
        ' style="--seat:' + SEAT_INKS[p.i % SEAT_INKS.length] + '"' +
        ' title="' + esc(t('ribbon.title')) + '">' +
        '<span class="tr-meta">' + meta + '</span>' +
        '<div class="tr-who">' + port +
          '<span class="tr-nm" title="' + esc(p.name) + '">' + esc(p.name) + crown + bot + '</span>' +
          '<span class="tr-cash">' + coinSvg() + '<b class="pv" data-seat="' + p.i + '"></b>' + delta + '</span>' +
        '</div>' +
        '<div class="tr-cards">' + chips + '</div>' +
        '</div>';
    });
    box.innerHTML = html;
    box.querySelectorAll('.pv[data-seat]').forEach(b => {
      const i = +b.dataset.seat;
      tickNum(b, TICK.purse[i], g.players[i].purse);
      TICK.purse[i] = g.players[i].purse;
    });
  }

  /* ---- the journal (v1.2): a compact feed, not a ledger dump ----
   * shows the last 14 throws by default with an upward expander; on
   * phones the whole panel folds behind the chevron in its head. */
  function logOpenAuto() {
    if (S.logOpen === true) return true;
    if (S.logOpen === false) return false;
    return false;   /* «Ящик»: свёрнут, пока его не вытянешь */
  }
  function applyLogFold(panel) {
    const lg = panel || $('.logpanel'); if (!lg) return;
    const open = logOpenAuto();
    lg.classList.toggle('closed', !open);
    const btn = lg.querySelector('.logfoldbtn');
    if (btn) { btn.textContent = open ? '▾' : '▸'; btn.title = open ? t('log.fold') : t('log.unfold'); }
  }
  const LOG_RECENT = 14;
  /* one formatted line for both the list and the drawer's summary bar */
  function fmtLog(g, entry) {
    const nameOf = (v) => (typeof v === 'number' && g.players[v]) ? g.players[v].name : v;
    const p = Object.assign({}, entry.params);
    if ('player' in p) p.player = nameOf(p.player);
    if ('to' in p) p.to = (p.to === 'pot') ? t('play.pot').toLowerCase() : nameOf(p.to);
    if ('announcer' in p) p.announcer = nameOf(p.announcer);
    if ('official' in p && typeof p.official === 'number') p.official = roleName(g.cfg, p.official);
    /* 1942 tax names: the wartime sheet renames the farmers' taxes */
    const TN = (g.cfg && g.cfg.taxNames) || { b: 'grond', s: 'grond' };
    const lkey = entry.key === 'bartelPays' ? (TN.b === 'dijk' ? 'log.bartelPaysD' : 'log.bartelPays')
               : entry.key === 'sijmenPays' ? (TN.s === 'personeel' ? 'log.sijmenPaysP' : 'log.sijmenPays')
               : entry.key;
    /* RU agreement of the eyes (1 очко / 2 очка / 5 очков) — throw lines */
    if (lkey === 'throwerDraws' || lkey === 'officialDraws') p.ochki = ochkiUnit(+p.amount || 0);
    /* журнал живёт в словаре под «log.*»; голый ключ — фолбэк для старых
     * записей (волна 3: без него строки журнала печатались ключом) */
    const prefixed = t('log.' + lkey, p);
    return (prefixed !== 'log.' + lkey) ? prefixed : t(lkey, p);
  }
  /* =================================================================
   * №13 «ГАЗЕТНАЯ КОЛОНКА» — the chronicle reads like a front page:
   * big events (B.S., the pot swept, the process begun, a lot closed)
   * come as СAPS headlines over a thick rule; ordinary throws stay
   * telegraph lines with dotted rules.
   * №14 «ФИЛЬТРЫ-СТРОФЫ» — chips above the column: everything / taxes /
   * B.S. / auction / draws. One click rebuilds the column.
   * №15 «РЕПЛЕЙ ХОДА» — a click on any throw line shows the table as it
   * stood: purses and pot before → after (from the throw snapshots).
   * ================================================================= */
  const GAZ_FILTERS = [['all', 'log.f.all'], ['taxes', 'log.f.taxes'], ['schroom', 'log.f.schroom'], ['auction', 'log.f.auction'], ['draws', 'log.f.draws']];
  /* =================================================================
   * №26 «ИКОНКИ В ХРОНИКЕ» — молоток / монета / сургуч / колос / перо
   * вместо однообразного текста: строка просматривается глазами, не
   * читается. Мелкие печатные глифы 12px, класс lg-* красит их в цвет
   * строки; глиф ставится и в вехах (слой 1), и в гроссбухе (слой 3).
   * ================================================================= */
  const LOG_GLYPH = {
    officialSold: 'gavel', officialFree: 'gavel', officialLapse: 'gavel', gameOver: 'gavel',
    throwerDraws: 'coin', officialDraws: 'coin', ontvangerDraws: 'coin',
    underdraw: 'coin', underdrawNone: 'coin', ante: 'coin', potWon: 'coin',
    personeel: 'seal', personeelAll: 'seal', bartelPays: 'seal', sijmenPays: 'seal',
    farmerTax: 'seal', boerenschroom: 'seal',
    farmerAssigned: 'wheat', farmerClaimStart: 'wheat', farmerUnwanted: 'wheat',
    endgameStart: 'quill', advocaatFee: 'quill', klerkFee: 'quill', klerkAllFee: 'quill'
  };
  function logGlyphOf(key) { return logGlyph(LOG_GLYPH[key] || null); }
  function logGlyph(kind) {
    if (!kind) return '';
    const W = '<svg class="lg-ic" viewBox="0 0 16 16" aria-hidden="true">';
    if (kind === 'gavel') return W +
      '<g class="lg-fill"><rect x="7.4" y="1.8" width="6.4" height="3.1" rx="1" transform="rotate(45 10.6 3.35)"/></g>' +
      '<g class="lg-stroke"><rect x="2.9" y="9.6" width="7.6" height="1.7" rx=".85" transform="rotate(45 6.7 10.45)"/><line x1="3.4" y1="14" x2="7.2" y2="14"/></g></svg>';
    if (kind === 'coin') return W +
      '<g class="lg-stroke"><circle cx="8" cy="8" r="5.4"/><circle cx="8" cy="8" r="2.1"/></g></svg>';
    if (kind === 'seal') return W +
      '<g class="lg-fill"><circle cx="8" cy="8" r="6"/></g>' +
      '<g class="lg-cut"><circle cx="8" cy="8" r="2.2"/><path d="M8 4.2 V3 M8 12 V13 M4.2 8 H3 M12 8 H13"/></g></svg>';
    if (kind === 'wheat') return W +
      '<g class="lg-stroke"><line x1="8" y1="14" x2="8" y2="6"/><path d="M8 6 L5.6 3.4 M8 6 L10.4 3.4 M8 6 V2.6"/>' +
      '<path d="M8 10.6 L5.5 9.2 M8 10.6 L10.5 9.2 M8 8.2 L5.5 6.8 M8 8.2 L10.5 6.8"/></g></svg>';
    if (kind === 'quill') return W +
      '<g class="lg-stroke"><path d="M2.8 13.2 C5.6 9.6 9.2 5.6 13.9 2.1 C12.6 7.3 9.5 10.9 4.6 13.1 Z"/><line x1="2.8" y1="13.2" x2="1.7" y2="14.5"/></g></svg>';
    return '';
  }
  /* №27 «копировать хронику»: одна кнопка в шапке газеты — весь журнал
   * падает в буфер простыми строками, для споров «кто вчера выиграл». */
  function copyGlyph() {
    return '<svg class="lg-ic" viewBox="0 0 16 16" aria-hidden="true"><g class="lg-stroke">' +
      '<rect x="5.4" y="5.4" width="8" height="8" rx="1.2"/><path d="M10.6 3 H4.2 A1.2 1.2 0 0 0 3 4.2 V10.6"/></g></svg>';
  }
  function copyChronicle(btn) {
    const g = S.g; if (!g) return;
    const lines = ['BOERENSCHROOM — ' + t('rail.chronicle') + ' · ' + (g.editionId || S.editionId) +
      ' · ' + t('setup.seed') + ' ' + S.seed];
    g.log.forEach((e, i) => lines.push((i + 1) + '. ' + fmtLog(g, e)));
    const txt = lines.join('\n');
    const oldHtml = btn.innerHTML;
    const done = () => {
      btn.classList.add('ok');
      btn.textContent = t('log.copied');
      setTimeout(() => { btn.classList.remove('ok'); btn.innerHTML = oldHtml; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done, () => fallbackCopy(txt, done));
    } else fallbackCopy(txt, done);
  }
  const FILTER_KEYS = {
    taxes: ['personeel', 'personeelAll', 'bartelPays', 'sijmenPays', 'advocaatFee', 'klerkFee', 'klerkAllFee'],
    schroom: ['boerenschroom'],
    auction: ['auctionStart', 'officialSold', 'officialLapse', 'officialFree', 'farmerClaimStart', 'farmerAssigned', 'farmerUnwanted'],
    draws: ['throwerDraws', 'officialDraws', 'ontvangerDraws', 'underdraw', 'underdrawNone', 'ante']
  };
  const HEADLINE_KEYS = ['boerenschroom', 'endgameStart', 'potWon', 'officialSold', 'farmerAssigned', 'gameOver', 'officialLapse'];
  function renderGazFilters() {
    const box = $('#gazfilters'); if (!box) return;
    box.innerHTML = '';
    GAZ_FILTERS.forEach(([id, key]) => {
      const b = el('button', 'gzchip' + ((S.logFilter || 'all') === id ? ' on' : ''), t(key));
      b.onclick = () => { S.logFilter = id; renderGazFilters(); renderLog(); };
      box.appendChild(b);
    });
  }
  /* =================================================================
   * J1 «ТРИ СЛОЯ ЖУРНАЛА» (волна 4): слой 1 — вехи (сделки, «Б. С.»,
   * касса — всегда видно), слой 2 — детали вехи по клику (строки между
   * вехами), слой 3 — полный гроссбух (прежний список + фильтры строф).
   * E1 «сноска на полях»: термины глоссария подчёркнуты красным
   * пунктиром прямо в строках — наведение/тап открывает сноску.
   * ================================================================= */
  const MILE_KEYS = ['ante', 'officialSold', 'officialLapse', 'officialFree', 'farmerClaimStart',
    'farmerAssigned', 'farmerUnwanted', 'boerenschroom', 'endgameStart', 'potWon', 'gameOver'];
  const MILE_HOT = ['boerenschroom', 'potWon', 'gameOver'];
  function renderMilestones(g, box) {
    const mileIdx = [];
    g.log.forEach((e, li) => { if (MILE_KEYS.indexOf(e.key) >= 0) mileIdx.push(li); });
    if (!mileIdx.length) {
      box.innerHTML = '<div class="logline dim">' + esc(t('log.mile.empty')) + '</div>';
      return;
    }
    mileIdx.forEach((li, k) => {
      const entry = g.log[li];
      const h = histFor(li);
      const chip = h ? t('t1.throwNo', { n: h.n }) : '·';
      const row = el('div', 'jmile' + (MILE_HOT.indexOf(entry.key) >= 0 ? ' hot' : '') +
        (S.mileOpen === li ? ' open' : ''));
      const l1 = el('div', 'jm-l1');
      l1.innerHTML = '<span class="jm-dot"></span>' +
        '<span class="jm-ic">' + logGlyphOf(entry.key) + '</span>' +   // №26: тип события виден глазом
        '<span class="jm-txt">' + journalGloss(esc(fmtLog(g, entry))) + '</span>' +
        '<span class="jm-tm">' + esc(chip) + '</span>';
      l1.title = t('log.mile.hint');
      l1.onclick = () => { S.mileOpen = (S.mileOpen === li) ? null : li; renderLog(); };
      row.appendChild(l1);
      if (S.mileOpen === li) {
        const next = (k + 1 < mileIdx.length) ? mileIdx[k + 1] : g.log.length;
        const sub = el('div', 'jm-sub');
        let had = false;
        for (let i = li + 1; i < next; i++) {
          const sl = el('div', 'jm-sl');
          sl.innerHTML = journalGloss(esc(fmtLog(g, g.log[i])));
          sub.appendChild(sl);
          had = true;
        }
        if (!had) sub.innerHTML = '<span class="dim jm-sl">·</span>';
        row.appendChild(sub);
      }
      box.appendChild(row);
    });
    /* слой 3 одной кнопкой: гроссбух целиком, фильтры строф рядом */
    const gross = el('button', 'logmode-gross', t('log.gross', { n: g.log.length }));
    gross.onclick = () => { S.logMode = 'full'; S.mileOpen = null; syncLogMode(); renderLog(); maybeSave(); };
    box.appendChild(gross);
    box.scrollTop = box.scrollHeight;
  }
  function renderLog() {
    const g = S.g; if (!g) return;
    const box = $('#logbox'); if (!box) return;
    renderTicker();               // Т1: тикер под сценой читает тот же журнал
    applyLogFold();
    syncLogMode();
    const cnt = $('#logcount');
    if (cnt) cnt.textContent = g.log.length;
    /* шапка выпуска: № выпуска = число записей (газета растёт с партией) */
    const gno = $('#gazno');
    if (gno) gno.textContent = t('gaz.no', { n: g.log.length });
    /* the drawer bar: count + pot + the last event, one line */
    const lastEl = $('#loglast');
    if (lastEl) {
      const entry = g.log[g.log.length - 1];
      lastEl.textContent = entry ? fmtLog(g, entry) : '…';
    }
    box.innerHTML = '';
    /* J1 слой 1: вехи — по умолчанию; полный гроссбух — по переключателю */
    if ((S.logMode || 'mile') !== 'full') { renderMilestones(g, box); return; }
    /* a stanza filter reads the WHOLE column (the idea: «one click and the
     * column rebuilds» — the recent-14 window would hide most of it) */
    const filtered = S.logFilter && S.logFilter !== 'all';
    let shown = (filtered || S.logAll) ? g.log.slice() : g.log.slice(Math.max(0, g.log.length - LOG_RECENT));
    if (filtered) {
      const keys = FILTER_KEYS[S.logFilter] || [];
      shown = shown.filter(e => keys.indexOf(e.key) >= 0);
    }
    if (!shown.length) {
      box.innerHTML = '<div class="logline dim">' + esc(t('log.f.empty')) + '</div>';
      return;
    }
    /* the expander sits on TOP: expanding grows upward, the newest entry
     * stays pinned by the autoscroll below (a stanza filter already reads
     * the whole column — no expander needed there) */
    const total = g.log.length;
    if (!filtered && S.logAll && total > LOG_RECENT) {
      const less = el('button', 'logmore', t('log.recent'));
      less.onclick = () => { S.logAll = false; renderLog(); };
      box.appendChild(less);
    } else if (!filtered && !S.logAll && total > LOG_RECENT) {
      const more = el('button', 'logmore', t('log.all', { n: total }));
      more.onclick = () => { S.logAll = true; renderLog(); };
      box.appendChild(more);
    }
    shown.forEach((entry, idx, arr) => {
      const isHead = HEADLINE_KEYS.indexOf(entry.key) >= 0;
      const line = el('div', 'logline ' + (isHead ? 'headline' : 'tele') + ' log-' + entry.key +
        (idx === arr.length - 1 ? ' newline' : ''));
      line.dataset.li = g.log.indexOf(entry);
      line.title = t('rep.hint');
      line.innerHTML = logGlyphOf(entry.key) + journalGloss(esc(fmtLog(g, entry)));   // №26 + E1
      line.onclick = () => openReplay(+line.dataset.li);
      box.appendChild(line);
    });
    box.scrollTop = box.scrollHeight;
  }

  /* =================================================================
   * №1 «КОСТИ-КУБИК В 3D» — the throw becomes an event: two real cubes
   * tumble with a run-up and land on the thrown face. The face layouts
   * mirror the HISTORICAL split dice (OQ-17): DIE_B = [B,1,2,3,niet,niet],
   * DIE_S = [S,4,5,6,niet,niet] — keep in sync with engine.js. The letters
   * sit in a letterpress frame, red ink, like the bone dice of 1918.
   * The pace map still owns the timing: tumble = seconds of flight.
   * ================================================================= */
  const DIE_B_FACES = ['B', 1, 2, 3, 'niet', 'niet'];
  const DIE_S_FACES = ['S', 4, 5, 6, 'niet', 'niet'];
  /* the orientation that brings face i to the front: [rotateX, rotateY] */
  const D3_ROTS = [[0, 0], [0, -90], [0, 180], [0, 90], [-90, 0], [90, 0]];
  /* the die rests slightly turned, like a real bone cube on the table —
   * the thrown face stays dominant while the edges give the volume */
  const D3_REST = [-12, 20];   /* v1.3.2: мягче покой — кубы не наезжают углами и меньше «косятся» */
  function d3FaceHTML(v) {
    if (v === 'B' || v === 'S') return '<span class="d3cf d3let">' + v + '</span>';
    if (v === 'niet') return '<span class="d3cf d3niet">niet</span>';
    return '<span class="d3cf d3num">' + v + '</span>';
  }
  function dieCubeHTML(which) {
    const faces = which === 0 ? DIE_B_FACES : DIE_S_FACES;
    /* face 0 front · 1 right · 2 back · 3 left · 4 top · 5 bottom */
    const T = ['translateZ(var(--d3h))', 'rotateY(90deg) translateZ(var(--d3h))',
      'rotateY(180deg) translateZ(var(--d3h))', 'rotateY(-90deg) translateZ(var(--d3h))',
      'rotateX(90deg) translateZ(var(--d3h))', 'rotateX(-90deg) translateZ(var(--d3h))'];
    let s = '<span class="d3stage" id="d' + (which + 1) + 'stage"><span class="d3cube" id="d' + (which + 1) + '">';
    faces.forEach((v, i) => { s += '<span class="d3slot" style="transform:' + T[i] + '">' + d3FaceHTML(v) + '</span>'; });
    return s + '</span></span>';
  }
  function dieCubePose(cube, faceArr, val, animSec) {
    if (!cube) return;
    const idx = faceArr.indexOf(val);
    const R = D3_ROTS[idx >= 0 ? idx : 0];
    if (animSec > 0) {
      /* a run-up: one full extra turn pair, then settle on the face
       * (plus the resting tilt — the cube never stops face-on flat) */
      const turns = 1 + ((Math.random() * 2) | 0);
      cube.style.transitionDuration = '0s';
      cube.style.transform = 'rotateX(' + (360 * turns) + 'deg) rotateY(' + (24 + 360 * turns) + 'deg)';
      void cube.offsetWidth;                   // commit the start pose
      cube.style.transitionDuration = animSec.toFixed(2) + 's';
      cube.style.transform = 'rotateX(' + (R[0] + D3_REST[0] + 360 * (turns + 1)) + 'deg) rotateY(' +
        (R[1] + D3_REST[1] + 360 * (turns + 1)) + 'deg)';
    } else {
      cube.style.transitionDuration = '0s';
      cube.style.transform = 'rotateX(' + (R[0] + D3_REST[0]) + 'deg) rotateY(' + (R[1] + D3_REST[1]) + 'deg)';
    }
  }
  /* dice panel: two 3D cubes tumble on every NEW throw, hold the thrown
   * faces otherwise; the second die lands slightly later — a real throw
   * never drops both cubes at once. W1 «полоса броска»: кости в центре
   * полосы, итог — в правой колонке (w1res), высота полосы постоянна. */
  function showDice(ev) {
    if (ev) AU.play('dice');       // Мастерская: треск костей на подставке
    const box = $('#d2-center'); if (!box) return;
    renderBandRes(ev);
    renderDicePast();              // №22: последние броски мелкими парами у подставки
    updateDiceAreaState(S.g || { phase: 'play', endgame: false });
    const isNew = !!ev && (ev !== S.lastEvShown);
    if (isNew) S.lastEvShown = ev;
    /* rebuild the pair ONLY on a new throw or when the cubes are gone.
     * v1.3.3 fix: each throw called showDice twice (once before, once after
     * the money juice) — the second call rebuilt the DOM and killed the
     * tumble mid-flight, so the cubes never visibly spun. A same-event
     * re-render now leaves the running cubes alone. */
    const alive = !!(box.querySelector('#d1') && box.querySelector('#d2'));
    if (isNew || !alive) {
      const past = box.querySelector('#dicepast');   // №22: штампики не пропадают
      box.innerHTML = '<div class="dice-pair" id="dpair">' + dieCubeHTML(0) + dieCubeHTML(1) + '</div>';
      if (past) box.appendChild(past);
    }
    if (!ev) {
      dieCubePose($('#d1'), DIE_B_FACES, 'B', 0);
      dieCubePose($('#d2'), DIE_S_FACES, 'S', 0);
      return;
    }
    if (!isNew && alive) return;   /* same event: let the cubes finish their run-up */
    const pc = paceOf();
    /* hold the previous orientation first — then, if this is a NEW throw,
     * release the brake: the cubes tumble with the tempo of the table.
     * Scene «Тихо» keeps the brake on: faces swap without a run-up. */
    const canTumble = isNew && sceneOf().d3;
    dieCubePose($('#d1'), DIE_B_FACES, ev.db, canTumble ? 0.62 * pc.tumble : 0);
    dieCubePose($('#d2'), DIE_S_FACES, ev.ds, canTumble ? 0.62 * pc.tumble * 1.14 : 0);
    if (!isNew) return;
    const dp = $('#dpair');
    if (!dp) return;
    dp.style.animationDuration = (0.62 * pc.tumble) + 's';   // the toss arc matches the tempo
    dp.classList.add('toss');
    setTimeout(() => { if (document.body.contains(dp)) dp.classList.add('settle'); }, Math.round(620 * pc.tumble));
    setTimeout(() => dp && dp.classList.remove('toss', 'settle'), Math.round(920 * pc.tumble) + 320);
  }
  /* W1 правая колонка полосы: «бросок №3 · BOT NEEL · Σ 5 · берёт 5 из
   * кассы · касса 110 → 105 · SPACE — тоже бросок». Перерисовывается и
   * после того, как деньги легли (juice), — движение кассы честное.
   * Вычитка Nov 27: прежнее «БРОСАЕТ …» в центре сталкивалось с плашкой
   * «БРОСАЕТ» на ленте хода (там — кто метнёт СЛЕДУЮЩИМ); теперь в центре
   * прошлый бросок с номером, а на ленте — «следующий ход». Подсказка
   * SPACE·ENTER прячется, когда партия завершена (Занавес). */
  function renderBandRes(ev) {
    const res = $('#w1res'); if (!res) return;
    if (!ev) { res.innerHTML = '<span class="wb-idle">…</span>'; return; }
    const g = S.g;
    const throwerName = g && g.players[ev.thrower] ? g.players[ev.thrower].name : '';
    const sum = (ev.eyes > 0 ? 'Σ ' + ev.eyes : '· niet ·');
    let potMove = '';
    const h = (S.throwHist || []).length ? S.throwHist[S.throwHist.length - 1] : null;
    if (h && h.n === g.throws && h.potB !== h.potA) potMove = '<span class="wb-pot">' +
      esc(t('band.potmove', { a: h.potB, b: h.potA })) + '</span>';
    const over = !!(g && g.phase === 'over');
    res.innerHTML =
      '<span class="wb-by">' + esc(t('dice.by', { player: throwerName, n: g ? g.throws : 0 })) + '</span>' +
      '<span class="wb-sum">' + sum + '</span>' +
      '<span class="wb-kind">' + diceReadout(ev) + '</span>' +
      potMove +
      (over ? '' : '<span class="wb-hint">' + esc(t('band.hint')) + '</span>');
  }

  /* ================================================================
   * D2 «шкала податей · вертикальная мерная линейка» (волна 3):
   * в центре доски остаётся пустое пространство для костей и анимаций,
   * слева — мерная линейка уровня налога (единственный честный «круг»
   * движка: подать растёт с каждым B.S.). Прибор тихий: красный — только
   * «здесь». Касса живёт в рейке справа (дубль снят Nov 2026).
   * ================================================================ */
  function renderD2(g) {
    const scale = $('#d2scale');
    const marks = scale ? scale.querySelector('.d2-marks') : null;
    if (scale && marks && g) {
      const sh = scale.querySelector('.d2-sh');
      if (sh) sh.textContent = t('d2.scale', { n: g.taxLevel });
      const top = Math.max(g.taxLevel + 1, 8);
      let html = '';
      for (let n = top; n >= 1; n--) {
        const pos = (1 - (n - 1) / (top - 1)) * 92;
        html += '<div class="d2-mk' + (n === g.taxLevel ? ' on' : '') + '" style="top:' + pos.toFixed(1) + '%">' +
          (n === g.taxLevel ? '<b>' + n + '</b>' + esc(t('d2.here')) : n) + '</div>';
      }
      marks.innerHTML = html;
      /* заметка живёт ВНЕ слоя меток: внутри .d2-marks она легла поверх
       * верхних делений («буквы в буквы», фикс Nov 2026). Здесь же
       * .d2-scale — флекс-колонка, margin-top:auto прижимает её к низу. */
      let note = scale.querySelector('.d2-note');
      if (!note) { note = el('div', 'd2-note'); scale.appendChild(note); }
      note.textContent = t('d2.rises');
    }
    /* касса дублировалась: счёт в рейке (statusstrip) и этот блок.
     * Дубль снят (Nov 2026): рейка — единственный счётчик кассы. */
  }

  /* ================================================================
   * T3 «витрина ставок · ярлыки на стекле» (волна 3): на время аукциона
   * лот переставляется в витрину — карта за стеклом, каждая ставка —
   * картонный ярлык «Имя · сумма», пас — серый ярлык. Под стеклом —
   * этикетка лота с описью ставок. Живее таблицы: новую ставку видно
   * физически повисшим ярлыком.
   * ================================================================ */
  function renderShowcase(g) {
    const sc = $('#showcase'); if (!sc) return;
    const a = g && g.auction;
    if (!a || (g.phase !== 'auction-officials' && g.phase !== 'auction-farmers')) { sc.innerHTML = ''; S.showCard = null; return; }
    /* №25: новый лот — короткий шелест карты на витрине (тумблер звука
     * в гайке распоряжает всем; сбой звука никогда не фатален) */
    if (a.card !== S.showCard) { S.showCard = a.card; AU.play('card'); }
    const card = E.CARDS[a.card - 1];
    const src = (g.phase === 'auction-officials') ? (a.bids || {}) : (a.claims || {});
    const passed = a.passed || [];
    /* ярлыки: по порядку ставок; у чиновника лидер — высшая ставка,
     * у крестьян «лидер» — самое малое требование (его карта и уйдёт).
     * У крестьян ярлык говорит «просит N» — это компенсация ИЗ кассы,
     * а не цена покупки (owner note: ставки читались как покупка). */
    const isFarmerLot = (g.phase === 'auction-farmers');
    const entries = Object.keys(src).map(Number);
    const claimsArr = entries.map(idx => src[idx] || 0);
    const minClaim = claimsArr.length ? Math.min.apply(null, claimsArr) : 0;
    /* много мест за столом — витрина ужимается (16:9 без скролла) */
    const many = g.players.length >= 7 || (entries.length + passed.length) >= 6;
    let tags = '';
    entries.forEach(idx => {
      const p = g.players[idx];
      if (!p) return;
      const lead = isFarmerLot ? ((src[idx] || 0) === minClaim && claimsArr.length > 1) : (a.highestBy === idx);
      const amt = isFarmerLot
        ? esc(t('sc.claimWord', { n: src[idx] || 0 }))
        : esc((src[idx] || 0) + ' ' + penningUnit(src[idx] || 0));
      tags += '<span class="sc-tag' + (lead ? ' lead' : '') + '" style="--rot:' + (((idx * 37) % 7) - 3) + 'deg">' +
        '<b>' + esc(p.name) + ' · ' + amt + '</b></span>';
    });
    passed.forEach(idx => {
      const p = g.players[idx];
      if (!p) return;
      tags += '<span class="sc-tag pass" style="--rot:' + (((idx * 23) % 5) - 2) + 'deg">' +
        esc(p.name) + ' · ' + esc(t('sc.passWord')) + '</span>';
    });
    if (!tags) tags = '<span class="sc-none dim">' + esc(t('sc.none')) + '</span>';
    /* опись в этикетке лота: чиновники — ставки по старшинству,
     * крестьяне — требования по возрастанию (меньше всех — выше в списке) */
    const leadFirst = entries.slice().sort((x, y) => isFarmerLot
      ? ((src[x] || 0) - (src[y] || 0))
      : ((src[y] || 0) - (src[x] || 0)));
    let reg = '';
    leadFirst.forEach(idx => {
      const nm = esc(g.players[idx] ? g.players[idx].name : '—');
      reg += '<div class="sc-ln"><span>' + nm + '</span>' +
        '<span class="amt">' + (isFarmerLot
          ? esc(t('sc.claimWord', { n: src[idx] || 0 }))
          : esc((src[idx] || 0) + ' ' + penningUnit(src[idx] || 0))) + '</span></div>';
    });
    passed.forEach(idx => {
      reg += '<div class="sc-ln"><span class="dim">' + esc(g.players[idx] ? g.players[idx].name : '—') + '</span>' +
        '<span class="dim">' + esc(t('sc.passWord')) + '</span></div>';
    });
    sc.innerHTML =
      '<div class="sc-vit' + (many ? ' many' : '') + (!isFarmerLot ? ' ladder-on' : '') + '">' +
        '<div class="sc-main">' +
          '<div class="sc-glass">' +
            '<div class="slab sc-slab"><span>' + esc(t('sc.glass')) + '</span><b>' + esc(t(S.cardArt === 'bury' ? 'sc.lot.bury' : S.cardArt === 'symbolic' ? 'sc.lot.sym' : 'sc.lot', { n: a.card })) + '</b></div>' +
            '<div class="sc-art">' + vignette(a.card) + '</div>' +
            '<div class="sc-body"><h3>' + esc(roleName(g.cfg, a.card)) + '</h3>' +
              '<div class="sc-nl">' + esc(t('auction.lot', { n: a.card })) +
                (a.kind === 'farmer' ? ' · ' + esc(t('play.taxLevel')) + ' ' + g.taxLevel : '') + '</div>' +
              '<p class="sc-quote">' + card.nlText + '</p>' +
              (a.kind === 'farmer' ? '<div class="sc-farmnote">' + esc(t('sc.farmNote')) + '</div>' : '') +
            '</div>' +
            '<div class="sc-tags">' + tags + '</div>' +
          '</div>' +
          /* опись снята: ярлыки на стекле и есть живой список ставок (16:9) */
          '<div class="sc-label"><div class="k">' + esc(t('sc.vitrine')) + '</div>' +
            '<div class="k dim">' + esc(isFarmerLot ? t('sc.claimsLedger') : t('lad.step5')) + '</div></div>' +
        '</div>' +
        /* B2 «лестница цен»: справа от лота — ступени торга; текущая залита
         * красным, пасы помнят свою цену, потолок — верхняя ступень */
        (!isFarmerLot ? buildLadder(g, a) : '') +
      '</div>';
  }

  /* ================================================================
   * B2 «ЛЕСТНИЦА ЦЕН» (волна 4): история торгов — ступени по 5 пеннингов
   * справа от лота. Данные — из честного следа движка (a.trail, v1.4.0):
   * кто встал на ступень ({pl, v}), кто пасанул и при какой цене
   * ({pl, pass, at}); потолок — самый полный кошелёк тех, кто ещё может
   * торговаться. Высота лестницы ограничена: далёкие ступени помечаются
   * .far и прячутся на узких экранах CSS-ом.
   * ================================================================ */
  function ladderEV(g, card) {
    /* та же оценка, которой пользуются боты (botOfficialBid), без шума:
     * «доход должности ≈» — честная цифра лаборатора на месте торга */
    const ev = S.ev || EN.roleEV(g.cfg, g.players.length, 4000, S.seed);
    const horizon = Math.max(30, Math.min(70, Math.round((g.pot || 120) / 2.8)));
    const endgameTail = (g.cfg.endgame && g.cfg.endgame.underdraw) ? false : true;
    let v = 2;
    switch (card) {
      case 3: v = ev.burgemeester * horizon; break;
      case 4: v = ev.secretaris * horizon; break;
      case 6: v = ev.ontvanger * horizon; break;
      case 5: v = ev.veldwachter * horizon * 1.2; break;
      case 1: v = 3 + ev.avgEyes * 0.4 + (endgameTail ? 6 : 2); break;
      case 2: v = 2 + ev.avgBlanks * 0.5 + (endgameTail ? 2 : 1);
        if (g.cfg.endgame && g.cfg.endgame.klerkAllPay) v += (g.players.length - 1) * 0.8;
        break;
    }
    return Math.round(v);
  }
  function buildLadder(g, a) {
    const step = 5;
    const nameOf = (i) => g.players[i] ? g.players[i].name : '—';
    const eligible = g.players.filter(p => a.passed.indexOf(p.i) < 0 && !EN.isLockedBid(g, a.card, p.i));
    const pool = eligible.length ? eligible : g.players.slice();
    const richest = pool.slice().sort((x, y) => y.purse - x.purse)[0];
    const top = Math.max(step, Math.ceil(Math.max(richest ? richest.purse : 0, a.highest) / step) * step);
    const standBy = {};
    Object.keys(a.bids || {}).forEach(k => {
      const v = a.bids[k] | 0;
      (standBy[v] = standBy[v] || []).push(nameOf(+k));
    });
    const passAt = {};
    (a.trail || []).forEach(tr => {
      if (tr.pass && tr.at > 0) {
        const p = Math.max(step, Math.min(top, Math.round(tr.at / step) * step));
        (passAt[p] = passAt[p] || []).push(nameOf(tr.pl));
      }
    });
    let rows = '';
    for (let v = top; v >= step; v -= step) {
      const isCur = (v === a.highest);
      const stood = standBy[v] || [];
      const gone = passAt[v] || [];
      const far = Math.abs(v - a.highest) > 15 ? ' far' : '';
      let who = '';
      if (isCur) who = '<b>' + esc(t('lad.cur')) + '</b>';
      else if (stood.length) who = esc(stood.join(', '));
      else if (gone.length) who = '<i>' + esc(t('lad.passAt', { player: gone.join(', '), n: v })) + '</i>';
      const ceil = (v === top && richest) ? '<u>' + esc(t('lad.ceiling', { player: richest.name })) + '</u>' : '';
      const start = (v === step) ? '<u>' + esc(t('lad.start')) + '</u>' : '';
      rows += '<div class="lstep' + (isCur ? ' cur' : '') + ((ceil || start) ? ' labeled' : '') + far + '">' +
        '<span class="p">' + v + '</span><span class="bar"></span>' +
        '<span class="who">' + who + (ceil || start ? (who ? ' · ' : '') + (ceil || start) : '') + '</span></div>';
    }
    return '<aside class="sc-ladder"><div class="lad-cap"><b>' + esc(t('lad.cap')) + '</b><span>' + esc(t('lad.step5')) + '</span></div>' +
      '<div class="lad-steps">' + rows + '</div></aside>';
  }

  /* =================================================================
   * THROW JUICE («громкая партия») — every throw is a little theatre act:
   *   · ledger ribbon under the dice — compact «who gained what and why»;
   *   · floating +/− chips over the purses and the pot bowl (delayed until
   *     the dice settle, so the eye reads dice → money);
   *   · player rows and the card that fired flash (gain gold / loss red);
   *   · tiers: quiet → nothing at all; minor → the above;
   *     endgameStart → red act line; boerenschroom → full-screen red stamp
   *     takeover + table shake; potWon → golden finale;
   *   · after the settle the controls hold an OUTCOME card until the next
   *     turn starts — nothing is lost between throws.
   * Amounts are ALWAYS computed from purse/pot diffs (engine stays the
   * single source of truth); log entries added during the throw only
   * supply the «why» labels. UI-only — the engine is untouched.
   * ================================================================= */
  /* flash state survives renderPlayers() rebuilds within its window
   * (the pump re-renders on the pace timers, the CSS flash lasts 0.9 s) */
  const FLASH = {}, CARD_FLASH = {};
  function moneySnap(g) {
    return { pot: g.pot, purses: g.players.map(p => p.purse), logLen: g.log.length };
  }
  function sign(d) { return (d > 0 ? '+' : '\u2212') + Math.abs(d); }
  function holderIdx(g, n) { const h = EN.holder(g, n); return (h == null) ? null : h; }   // EN.holder returns the player INDEX
  function potName() { return t('play.pot').toLowerCase(); }

  function buildLedger(g, snap) {
    const nameOf = (i) => (typeof i === 'number' && g.players[i]) ? g.players[i].name : potName();
    const office = (n) => roleName(g.cfg, n);
    const items = [], cards = [], arcs = [];
    let tier = 'quiet';
    const addCard = (n) => { if (n != null && !cards.some(c => c.n === n)) { const h = holderIdx(g, n); if (h != null) cards.push({ n, h }); } };
    const addArc = (from, to, n) => { if (n > 0 && arcs.length < 4 && to != null && from != null && from !== to) arcs.push({ from, to, n }); };
    g.log.slice(snap.logLen).forEach(e => {
      const p = e.params || {};
      switch (e.key) {
        case 'throwerDraws':
          items.push({ tok: [['pos', p.amount]], key: 'led.throwerDraws', prm: { player: nameOf(p.player) } });
          addArc('pot', p.player, p.amount); break;
        case 'officialDraws':
          items.push({ tok: [['pos', p.amount]], key: 'led.officialDraws', prm: { office: office(p.official), player: nameOf(p.player) }, card: p.official });
          addArc('pot', holderIdx(g, p.official), p.amount); break;
        case 'ontvangerDraws':
          items.push({ tok: [['pos', p.amount]], key: 'led.ontvangerDraws', prm: { office: office(6) }, card: 6 });
          addArc('pot', holderIdx(g, 6), p.amount); break;
        case 'personeel':
        case 'bartelPays':
        case 'sijmenPays': {
          const TN = g.cfg.taxNames || { b: 'grond', s: 'grond' };
          const lk = e.key === 'personeel' ? 'led.personeel'
                   : e.key === 'bartelPays' ? (TN.b === 'dijk' ? 'led.dijkTax' : 'led.groundTax')
                   : (TN.s === 'personeel' ? 'led.personeel' : 'led.groundTax');
          const toName = (p.to === 'pot') ? potName() : nameOf(p.to);
          const toks = [['neg', p.amount]];
          if (p.to !== 'pot') toks.push(['pos', p.amount]);
          items.push({
            tok: toks,
            key: lk,
            prm: { player: nameOf(p.player), tax: p.tax, to: toName },
            card: e.key === 'personeel' ? 6 : (e.key === 'bartelPays' ? 7 : 8)
          });
          addArc(p.player, p.to, p.amount); break;
        }
        case 'advocaatFee':
          items.push({ tok: [['neg', p.amount], ['pos', p.amount]], key: 'led.advocaatFee', prm: { player: nameOf(p.player), office: office(1) }, card: 1 });
          addArc(p.player, holderIdx(g, 1), p.amount); break;
        case 'klerkFee':
          items.push({ tok: [['neg', p.amount], ['pos', p.amount]], key: 'led.klerkFee', prm: { player: nameOf(p.player), office: office(2) }, card: 2 });
          addArc(p.player, holderIdx(g, 2), p.amount); break;
        case 'underdraw':
          items.push({ tok: [['pos', p.amount]], key: 'led.underdraw', prm: { player: nameOf(p.player) } });
          addArc('pot', p.player, p.amount); break;
        case 'underdrawNone':
          items.push({ dim: true, key: 'led.underdrawNone', prm: { player: nameOf(p.player) } }); break;
        case 'personeelAll':
          /* 1965: the whole table pays the Receiver a flat penning */
          items.push({ tok: [['pos', p.amount]], key: 'led.personeelAll', prm: { office: office(6), n: (p.payers || []).length }, card: 6 });
          (p.payers || []).forEach(pi => addArc(pi, holderIdx(g, 6), 1)); break;
        case 'klerkAllFee':
          /* 1965 endgame: the whole table pays the Klerk a flat penning */
          items.push({ tok: [['pos', p.amount]], key: 'led.klerkAll', prm: { office: office(2), n: (p.payers || []).length }, card: 2 });
          (p.payers || []).forEach(pi => addArc(pi, holderIdx(g, 2), 1)); break;
        case 'boerenschroom':
          tier = 'schroom';
          /* the fee is collected by the ANNOUNCER (Veldwachter), not the thrower */
          items.push({ schroom: true, tok: [['pos', p.fee]], key: 'led.schroom',
            prm: { n: p.taxLevel, player: (p.announcer != null ? nameOf(p.announcer) : nameOf(p.player)), fee: p.fee }, card: 5 }); break;
        case 'endgameStart':
          if (tier === 'quiet') tier = 'endg';
          items.push({ endg: true, key: 'led.endgame' }); break;
        case 'potWon':
          tier = 'finale';
          items.push({ finale: true, tok: [['pos', Math.max(p.pot || 0, 0)]], key: 'led.potWon', prm: { player: nameOf(p.player) } });
          addArc('pot', p.player, p.pot || 0); break;
      }
    });
    items.forEach(it => { if (it.tok) it.tok = it.tok.filter(tk => tk && tk[1] > 0); if (it.card != null) addCard(it.card); });
    const deltas = g.players.map((pl, i) => ({ i, d: pl.purse - snap.purses[i] }));
    const potDelta = g.pot - snap.pot;
    if (tier === 'quiet' && (deltas.some(x => x.d !== 0) || potDelta !== 0 || items.some(it => it.tok && it.tok.length))) tier = 'minor';
    return { tier, items, cards, deltas, potDelta, arcs };
  }

  function renderLedger(led) {
    const box = $('#ledger'); if (!box) return;
    /* Nov 2026 (owner: «событий миллион»): лента денег — только для громких
     * событий (Boerenschroom, эндшпиль, финал). Обычный ход читается в
     * карточке исхода и разлетающихся монетах; хроника — в газете. */
    if (!led || led.tier === 'quiet' || led.tier === 'minor') { box.innerHTML = ''; return; }
    let html = '';
    if (led.potDelta !== 0) {
      html += '<div class="led-headpot"><span class="ld-amt ' + (led.potDelta > 0 ? 'pos' : 'neg') + '">' + sign(led.potDelta) +
        '</span><span>' + t('led.potWord') + ' → ' + S.g.pot + '</span></div>';
    }
    led.items.forEach(it => {
      const cls = it.schroom ? ' schroom' : it.finale ? ' finale' : it.endg ? ' endg' : it.dim ? ' dimline' : '';
      let line = '<div class="led-line' + cls + '">';
      (it.tok || []).forEach(tk => { line += '<span class="ld-amt ' + tk[0] + '">' + (tk[0] === 'pos' ? '+' : '\u2212') + tk[1] + '</span>'; });
      line += '<span class="ld-txt">' + (it.key ? t(it.key, it.prm || {}) : '') + '</span></div>';
      html += line;
    });
    box.innerHTML = html;
  }

  /* =================================================================
   * №2 «КАССА-ЧАША» — the delta reads as PHYSICS: pennings fly between
   * the pot bowl and the purses (bowl → purse on draws, purse → bowl on
   * taxes and bids, purse → purse on personal payments). Brass coins,
   * a staggered flight, honest amounts (always the moneySnap diffs).
   * ================================================================= */
  function coinFlights(led) {
    if (!sceneOf().fly) return;              // «Тихо»: the ledger tells it in numbers
    const layer = $('#fxlayer'); if (!layer || !led) return;
    const bowl = $('#statusstrip .stat-pot'); if (!bowl) return;
    AU.play('coin');               // Мастерская: звон пеннингов в полёте
    const bRect = bowl.getBoundingClientRect();
    if (bRect.width < 4) return;
    const purseRect = (i) => {
      const elx = $('.prow-g[data-pidx="' + i + '"] .prow-purse');
      if (!elx) return null;
      const r = elx.getBoundingClientRect();
      return (r.width > 4 && r.height > 4) ? r : null;
    };
    let flights = 0;
    const fly = (fromR, toR, k) => {
      const n = Math.min(k, 5, 9 - flights);
      for (let j = 0; j < n; j++) {
        const c = el('span', 'flycoin');
        const x0 = fromR.left + fromR.width / 2 - 6, y0 = fromR.top + fromR.height / 2 - 6;
        c.style.left = Math.round(x0) + 'px';
        c.style.top = Math.round(y0) + 'px';
        c.style.setProperty('--dx', Math.round(toR.left + toR.width / 2 - 6 - x0) + 'px');
        c.style.setProperty('--dy', Math.round(toR.top + toR.height / 2 - 6 - y0) + 'px');
        c.style.animationDelay = (j * 0.07) + 's';
        c.style.animationDuration = (0.72 * paceOf().chip) + 's';
        layer.appendChild(c);
        setTimeout(() => c.remove(), 720 * paceOf().chip + j * 70 + 500);
        flights++;
      }
    };
    const gainers = led.deltas.filter(d => d.d > 0), payers = led.deltas.filter(d => d.d < 0);
    if (led.potDelta < 0) {
      gainers.forEach(g => { const r = purseRect(g.i); if (r) fly(bRect, r, Math.max(1, Math.ceil(Math.abs(g.d) / 2))); });
    } else if (led.potDelta > 0) {
      payers.forEach(p => { const r = purseRect(p.i); if (r) fly(r, bRect, Math.max(1, Math.ceil(Math.abs(p.d) / 2))); });
    } else if (payers.length && gainers.length) {
      const r1 = purseRect(payers[0].i), r2 = purseRect(gainers[0].i);
      if (r1 && r2) fly(r1, r2, Math.max(1, Math.round(Math.abs(payers[0].d))));
    }
  }

  /* =================================================================
   * №8 «ЛИНИИ ДОЛГА» — REMOVED Nov 2026 (owner: «пускай лучше деньги без
   * линии летят»): the red arcs over the board spoiled the table. The
   * flying coins (№2) tell the same story. buildLedger still collects
   * the arc data so the feature can return with one call.
   * ================================================================= */

  /* =================================================================
   * №5 «РЕПЛИКА ПЕРСОНАЖА» — a character speaks over the board for a
   * couple of seconds: the 1840 Dutch original with a translation
   * underneath. Never blocks anything (pointer-events: none), replaces
   * itself instead of stacking, repeats of the same phrase are throttled.
   * ================================================================= */
  const SPEECH_MAP = {
    boerenschroom: { nl: 'Duizend gifts! De belasting rijst tot {n}!', key: 'speech.schroom', card: 5 },
    personeel: { nl: 'Het Personeel moet betaald worden!', key: 'speech.personeel', card: 6 },
    bartelPays: { nl: 'Bartel, betaal! De grondlasten rijzen!', key: 'speech.bartel', card: 7 },
    sijmenPays: { nl: 'Arm als een kerkmuis — en nog betalen!', key: 'speech.sijmen', card: 8 },
    officialDraws: { nl: 'Den pot voedt den Heer {office}!', key: 'speech.official', card: null },
    potWon: { nl: 'Het spel is uit — den pot is leeg!', key: 'speech.potWon', card: null },
    endgameStart: { nl: 'Het proces over de laatste penningen begint!', key: 'speech.endg', card: 1 },
    farmerAssigned: { nl: 'Den boer voor den minsten eisch!', key: 'speech.farmer', card: null },
    officialSold: { nl: 'Wie geeft meer? — verpacht!', key: 'speech.sold', card: 3 },
    bartelPaysDijk: { nl: 'Bartel, betaal! De dijklasten rijzen!', key: 'speech.bartelDijk', card: 7 }
  };
  const SPEECH_PRIORITY = ['boerenschroom', 'potWon', 'endgameStart', 'officialSold', 'farmerAssigned', 'bartelPays', 'sijmenPays', 'personeel', 'officialDraws'];
  function speechScan(g, fromLen, opts) {
    if (!g) return;
    const o = opts || {};
    const range = g.log.slice(fromLen);
    const hit = SPEECH_PRIORITY.map(k => range.find(e => e.key === k)).find(Boolean);
    if (!hit) return;
    let def = SPEECH_MAP[hit.key];
    /* 1942: the wartime sheet renames Bartel's tax to the dike due */
    if (hit.key === 'bartelPays' && g.cfg.taxNames && g.cfg.taxNames.b === 'dijk')
      def = SPEECH_MAP.bartelPaysDijk;
    if (!def) return;
    const now = Date.now();
    if (S.speechLast && S.speechLast.key === hit.key && now - S.speechLast.at < 12000) return;
    /* the big takeover screens already carry these headlines */
    if (hit.key === 'boerenschroom' && o.schroomPoster) return;
    if (hit.key === 'potWon' && o.finale) return;
    S.speechLast = { key: hit.key, at: now };
    const p = hit.params || {};
    const params = {
      n: p.taxLevel != null ? p.taxLevel : '',
      office: (p.official != null) ? roleName(g.cfg, p.official) : (def.card ? roleName(g.cfg, def.card) : ''),
      player: (typeof p.player === 'number' && g.players[p.player]) ? g.players[p.player].name : ''
    };
    const speaker = (def.card != null && g.players[holderIdx(g, def.card)]) ? g.players[holderIdx(g, def.card)].name : (params.player || params.office || '');
    speechFX(speaker, def.nl, params);
  }
  function speechFX(speaker, nl, params) {
    $$('.speechfx').forEach(x => x.remove());
    /* Nov 2026: the speech lands in the bottom news band (#botzone), in
     * flow — nothing flies over the lots any more. Fixed overlay only as
     * the fallback for screens without the band. */
    const zone = $('#botzone');
    const nlTxt = nl.replace(/\{(\w+)\}/g, (m, k) => (params && params[k] != null && params[k] !== '') ? params[k] : '');
    const d = el('div', 'speechfx',
      '<span class="sp-who">' + esc(speaker) + '</span>' +
      '<span class="sp-nl">«' + esc(nlTxt) + '»</span>' +
      '<span class="sp-tr">' + esc(speechTr(nl, params)) + '</span>');
    if (zone) {
      /* the speech OWNS the band: the bot's thought steps out for the
       * duration (renderBotZone skips a zone with a living .speechfx) */
      zone.innerHTML = '';
      zone.appendChild(d);
    } else {
      const layer = $('#fxlayer'); if (!layer) return;
      const board = document.querySelector('.lb-board');
      const bRect = board ? board.getBoundingClientRect() : null;
      if (bRect && bRect.width > 60) {
        d.style.left = Math.round(bRect.left + bRect.width / 2) + 'px';
        d.style.top = Math.round(bRect.top + 6) + 'px';
      } else {
        d.style.left = '50vw'; d.style.top = '86px';
      }
      layer.appendChild(d);
    }
    const dur = Math.round(Math.max(2100, paceOf().fx * 0.6));
    setTimeout(() => d.classList.add('out'), dur);
    setTimeout(() => d.remove(), dur + 450);
  }
  /* the translated line: pick the i18n phrase by which nl original fired */
  function speechTr(nl, params) {
    for (const k of Object.keys(SPEECH_MAP)) {
      if (SPEECH_MAP[k].nl === nl) return t(SPEECH_MAP[k].key, params || {});
    }
    return nl;
  }

  /* =================================================================
   * №6 «ШТАМП ХОДА» — every throw is stamped into the office corner:
   * «12 · НИЕТ ПЕРСОНАЭЛЬ». By the finale the corner has grown into a
   * chronicle strip worth rereading. Travels with the save.
   * ================================================================= */
  const STAMP_LABEL = {
    throwerDraws: 'st.throwerDraws', officialDraws: 'st.officialDraws',
    personeel: 'st.personeel', farmerTax: 'st.farmerTax', farmerTaxDijk: 'st.farmerTaxDijk', farmerTaxPers: 'st.farmerTaxPers', boerenschroom: 'st.schroom',
    endgameStart: 'st.endg', potWon: 'st.potWon', underdraw: 'st.underdraw',
    advocaatFee: 'st.advocaat', klerkFee: 'st.klerk', ontvangerDraws: 'st.ontvanger', none: 'st.niet'
  };
  function pushStamp(ev) {
    const g = S.g; if (!g || !ev) return;
    /* 1942: the wartime sheet renames the farmers' taxes — stamp them verbatim */
    let k = ev.kind || 'none';
    if (k === 'farmerTax' && g.cfg.taxNames) {
      const tn = g.cfg.taxNames;
      if ((ev.db === 'B' || ev.ds === 'B') && tn.b === 'dijk') k = 'farmerTaxDijk';
      else if ((ev.db === 'S' || ev.ds === 'S') && tn.s === 'personeel') k = 'farmerTaxPers';
    }
    S.stamps.push({ n: g.throws, k: k, e: ev.eyes || 0 });
    if (S.stamps.length > 60) S.stamps.shift();
    renderStamps();
  }
  function renderStamps() {
    const box = $('#stampstrip'); if (!box) return;
    const list = S.stamps.slice(-16);
    box.innerHTML = list.map(s =>
      '<span class="stampchip k-' + s.k + '">' + s.n + ' · ' + esc(t(STAMP_LABEL[s.k] || 'st.niet')) +
      (s.e ? ' ' + s.e : '') + '</span>').join('');
    box.scrollLeft = box.scrollWidth;
  }
  /* №22 «штампики последних бросков»: три последних броска мелкими
   * парами костей прямо у подставки кубиков — рейку открывать не надо.
   * Полная хроника — полосой штампов в углу конторы (№6). */
  function renderDicePast() {
    const box = $('#dicepast'); if (!box) return;
    const list = (S.throwHist || []).slice(-3).reverse();
    box.innerHTML = list.map(h =>
      '<span class="dp-chip" title="' + esc(t('t1.throwNo', { n: h.n })) + '">' +
      dieFaceSmall(h.db) + dieFaceSmall(h.ds) + '</span>').join('');
  }

  /* =================================================================
   * №17 «МОЛОТОК АУКЦИОНА» — when a lot closes, the gavel drops on the
   * plate: a small «ПРОДАНО!» stamp and one honest thud of the table.
   * ================================================================= */
  const HAMMER_KEYS = ['officialSold', 'officialFree', 'farmerAssigned'];
  function hammerScan(g, fromLen) {
    if (!g || !g.log) return false;
    return g.log.slice(fromLen).some(e => HAMMER_KEYS.indexOf(e.key) >= 0);
  }
  function hammerFX() {
    /* anchored to the lot plate but attached OUTSIDE #controls — the next
     * renderControls() wipes its own subtree and would erase an overlay
     * living inside it (the gavel never showed otherwise) */
    const layer = $('#fxlayer'); if (!layer) return;
    const pc = paceOf();
    const anchor = document.querySelector('.auctioncard .plate')   /* старая карточка лота */
      || document.querySelector('.sc-glass')                       /* Т1: стекло витрины над лотом */
      || document.querySelector('.auctioncard')
      || document.querySelector('#controls');
    if (!anchor) return;
    const r = anchor.getBoundingClientRect();
    if (r.width < 10) return;
    AU.play('gavel');              // Мастерская: стук молотка
    const ov = el('div', 'hammerfx',
      '<svg viewBox="0 0 84 66" class="gavel" aria-hidden="true">' +
        '<g class="gv-arc">' +
          '<path d="M62 10 q9 -6 19 -5"/>' +
          '<path d="M64 18 q10 -3 18 -1"/>' +
        '</g>' +
        '<g class="gv-head" transform="rotate(-30 36 26)">' +
          '<rect class="gv-handle" x="33.6" y="24" width="5.2" height="22" rx="2.4"/>' +
          '<rect class="gv-knob" x="30" y="44.6" width="12.4" height="6.2" rx="2.8"/>' +
          '<rect class="gv-barrel" x="14" y="13" width="40" height="14" rx="3.4"/>' +
          '<path class="gv-shade" d="M22 14.6 q3.4 5.4 0 10.8 M30 14.6 q3.4 5.4 0 10.8 M38 14.6 q3.4 5.4 0 10.8"/>' +
          '<rect class="gv-cap" x="9.6" y="11.4" width="7" height="17.2" rx="2"/>' +
          '<rect class="gv-cap" x="51.4" y="11.4" width="7" height="17.2" rx="2"/>' +
        '</g>' +
        '<g class="gv-sparks">' +
          '<path d="M28 47 L24 52"/><path d="M36 48 L36 54"/><path d="M44 47 L48 52"/>' +
        '</g>' +
        '<g class="gv-block">' +
          '<rect class="gv-btop" x="13" y="47" width="32" height="7" rx="2"/>' +
          '<rect class="gv-bbase" x="10" y="54" width="38" height="6" rx="1.8"/>' +
        '</g>' +
      '</svg>' +
      '<span class="hv-stamp">' + esc(t('auction.sold')) + '</span>');
    ov.style.left = Math.round(r.left) + 'px';
    ov.style.top = Math.round(r.top) + 'px';
    ov.style.width = Math.round(r.width) + 'px';
    ov.style.height = Math.round(r.height) + 'px';
    layer.appendChild(ov);
    const tp = document.querySelector('.tablepanel');
    if (tp) { tp.classList.remove('thud'); void tp.offsetWidth; tp.classList.add('thud'); setTimeout(() => tp.classList.remove('thud'), 380 * pc.tumble); }
    setTimeout(() => ov.classList.add('out'), Math.round(720 * pc.tumble));
    setTimeout(() => ov.remove(), Math.round(720 * pc.tumble) + 460);
  }

  /* =================================================================
   * №15 «РЕПЛЕЙ ХОДА» — every throw leaves a snapshot: purses and pot
   * before/after. A click on a gazette line shows the table AS IT STOOD.
   * Snapshots travel in the save (last 60).
   * ================================================================= */
  function pushHist(g, snapBefore, ev) {
    if (!g || !ev) return;
    S.throwHist.push({
      n: g.throws, k: ev.kind || 'none', db: ev.db, ds: ev.ds, pl: ev.thrower,
      lp: snapBefore.logLen, lq: g.log.length,
      bp: snapBefore.purses.slice(), ap: g.players.map(p => p.purse),
      potB: snapBefore.pot, potA: g.pot
    });
    if (S.throwHist.length > 60) S.throwHist.shift();
  }
  function histFor(li) {
    return (S.throwHist || []).find(h => li >= h.lp && li < h.lq) || null;
  }
  function openReplay(li) {
    const g = S.g; if (!g) return;
    const slot = $('#replayslot'); if (!slot) return;
    slot.innerHTML = '';
    const h = histFor(li);
    if (!h) {
      const none = el('div', 'replaycard dim', esc(t('rep.none')));
      slot.appendChild(none);
      setTimeout(() => none.remove(), 2400);
      return;
    }
    const rows = g.players.map(pl => {
      const b = h.bp[pl.i], a = h.ap[pl.i], d = a - b;
      if (!d) return '';
      return '<div class="rep-row"><span class="rep-name">' + esc(pl.name) + '</span>' +
        '<span class="rep-val">' + b + ' → <b class="' + (d > 0 ? 'pos' : 'neg') + '">' + a + '</b> <i class="' + (d > 0 ? 'pos' : 'neg') + '">(' + sign(d) + ')</i></span></div>';
    }).join('');
    const card = el('div', 'replaycard',
      '<div class="rep-head"><span class="rep-dice">' + dieFaceSmall(h.db) + dieFaceSmall(h.ds) + '</span>' +
        '<b>' + esc(t('rep.title', { n: h.n })) + '</b>' +
        '<button class="rep-x" title="×">×</button></div>' +
      (rows ? rows : '<div class="rep-row dim">' + esc(t('rep.none')) + '</div>') +
      '<div class="rep-row rep-pot"><span class="rep-name">' + esc(t('rep.pot')) + '</span>' +
        '<span class="rep-val">' + h.potB + ' → <b class="' + (h.potA < h.potB ? 'neg' : 'pos') + '">' + h.potA + '</b> <i>' + sign(h.potA - h.potB) + '</i></span></div>');
    card.querySelector('.rep-x').onclick = () => card.remove();
    slot.appendChild(card);
    if (slot.scrollIntoView) try { slot.scrollIntoView({ block: 'nearest' }); } catch (e) { /* old browsers */ }
  }

  /* the pot's golden depth, for the victory quartet (№20) */
  function updateMaxPot(g) {
    if (!g) return;
    if (g.pot > (S.maxPot || 0)) { S.maxPot = g.pot; S.maxPotN = g.throws; }
  }

  function spawnChips(led) {
    const layer = $('#fxlayer'); if (!layer || !led) return;
    const dur = Math.round(1200 * paceOf().chip);
    const mk = (x, y, d, cls) => {
      const c = el('span', 'fxchip ' + cls, sign(d));
      c.style.left = Math.round(x) + 'px'; c.style.top = Math.round(y) + 'px';
      c.style.animationDuration = (dur / 1000) + 's';
      layer.appendChild(c);
      setTimeout(() => c.remove(), dur);
    };
    if (led.potDelta !== 0) {
      const st = $('#statusstrip .stat-pot');
      if (st) {
        const r = st.getBoundingClientRect();
        if (r.width > 4 && r.height > 4) {
          /* «Мастерская»: фишка суммы живёт ПОД чашей, а не на ней —
           * цифра и миска кассы всегда читаются целиком */
          mk(r.left + r.width / 2, r.top + r.height + 3, led.potDelta, 'pot ' + (led.potDelta > 0 ? 'pos' : 'neg'));
        }
      }
    }
    led.deltas.forEach(dl => {
      if (!dl.d) return;
      const purse = $('.prow-g[data-pidx="' + dl.i + '"] .prow-purse');
      if (!purse) return;
      const r = purse.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) return;   // the wallet pane is behind a tab — skip
      /* Вычитка Nov 27: фишка вставала прямо на строку кошелька и гасила
       * баланс (−1 поверх «26», +1 закрыла «3»). Теперь она встаёт СЛЕВА
       * от кошелька, на той же строке: деньги всегда читаются целиком. */
      mk(r.left - 22, r.top + r.height / 2 - 12, dl.d, dl.d > 0 ? 'pos' : 'neg');
    });
  }

  function flashRows(led) {
    const now = Date.now();
    led.deltas.forEach(dl => {
      if (!dl.d) return;
      FLASH[dl.i] = { until: now + 1000, cls: dl.d > 0 ? 'flash-gain' : 'flash-loss' };
      const row = $('.prow-g[data-pidx="' + dl.i + '"]');
      if (!row) return;
      row.classList.remove('flash-gain', 'flash-loss');
      void row.offsetWidth;                    // restart the CSS animation
      row.classList.add(FLASH[dl.i].cls);
    });
    (led.cards || []).forEach(c => {
      CARD_FLASH[c.n] = { until: now + 1100, h: c.h };
      const mini = $('.prow-g[data-pidx="' + c.h + '"] .cardmini[data-card="' + c.n + '"]');
      if (!mini) return;
      mini.classList.remove('played');
      void mini.offsetWidth;
      mini.classList.add('played');
    });
  }
  /* called from renderPlayers for every rebuilt row: keeps the glow alive */
  function applyFlash(row, pidx, box) {
    const now = Date.now();
    const f = FLASH[pidx];
    if (f && now < f.until) row.classList.add(f.cls);
    Object.keys(CARD_FLASH).forEach(n => {
      const cf = CARD_FLASH[n];
      if (now >= cf.until || cf.h !== pidx) return;
      const mini = box.querySelector('.cardmini[data-card="' + n + '"]');
      if (mini) mini.classList.add('played');
    });
  }

  function fxOverlay(cls, html, holdMs, scale) {
    $$('.schroomfx, .goldfx').forEach(x => x.remove());   // never stack two takeovers
    const ov = el('div', cls, html);
    if (scale) ov.style.setProperty('--fxscale', scale);   // slows every beat with the table tempo
    document.body.appendChild(ov);
    setTimeout(() => ov.classList.add('out'), holdMs);
    setTimeout(() => ov.remove(), holdMs + 500);
    return ov;
  }
  function schroomFX(led) {
    if (!sceneOf().takeovers) return;        // «Хроника/Тихо»: the poster yields to the ledger line
    const g = S.g; if (!g) return;
    const pc = paceOf();
    const it = led.items.find(x => x.schroom);
    const fee = (it && it.prm && it.prm.fee) || 0;
    const feeHtml = fee > 0 && it && it.prm ? '<div class="sc-fee">' +
      esc(t('fx.schroomFee', { player: it.prm.player, fee: fee })) + '</div>' : '';
    /* «Афиша» (итог лаборатории): плакат выезжает из-за нижней кромки —
     * двухъярусная типографика + счётчик эскалации. Медленнее прежнего. */
    const count = (g.schroomEvents || 1);
    fxOverlay('schroomfx',
      '<div class="sc-poster">' +
        '<div class="sc-title"><b>BOEREN&ndash;</b><b>SCHROOM!</b></div>' +
        '<div class="sc-sub">' + esc(t('fx.schroomSub', { n: (it && it.prm) ? it.prm.n : g.taxLevel })) + '</div>' +
        feeHtml +
        '<div class="sc-count">' + esc(t('fx.schroomCount', { n: count })) + '</div>' +
      '</div>', Math.round(Math.max(pc.fx, 2200) * 1.3), pc.tumble);
    const tp = $('.tablepanel');
    if (tp) { tp.classList.remove('shake'); void tp.offsetWidth; tp.classList.add('shake'); setTimeout(() => tp.classList.remove('shake'), 650 * pc.tumble); }
    const dp = $('#dpair');
    if (dp) { dp.classList.add('doom'); setTimeout(() => dp.classList.remove('doom'), pc.fx); }
  }
  function finaleFX() {
    if (!sceneOf().takeovers) return;        // «Хроника/Тихо»: no golden curtain — the result card suffices
    const pc = paceOf();
    fxOverlay('goldfx', '<div class="gold-stamp">' + t('fx.finale') + '</div>', Math.round(pc.fx * 0.8), pc.tumble);
  }

  function juice(ev, snap) {
    const g = S.g; if (!g || !ev || !snap) return;
    Object.keys(FLASH).forEach(k => delete FLASH[k]);
    Object.keys(CARD_FLASH).forEach(k => delete CARD_FLASH[k]);
    const led = buildLedger(g, snap);
    S.lastLedger = led;
    renderLedger(led);
    updateMaxPot(g);
    pushStamp(ev);
    /* the character's line rides with the throw's log entries */
    speechScan(g, snap.logLen, { schroomPoster: led.tier === 'schroom', finale: led.tier === 'finale' });
    S.speechMark = g.log.length;               // pump's watermark skips consumed lines
    if (led.tier === 'quiet') return;          // «если ничего — то ничего»
    const pc = paceOf();
    if (led.tier === 'schroom') setTimeout(() => schroomFX(led), Math.round(pc.settle * 0.8));
    else if (led.tier === 'finale') setTimeout(finaleFX, Math.round(pc.settle * 0.85));
    setTimeout(() => { spawnChips(led); flashRows(led); }, pc.settle);
    /* the money physics lands after the dice settle — coins fly WITHOUT
     * lines now (Nov 2026, owner: «деньги без линии»); debt arcs removed */
    setTimeout(() => { coinFlights(led); }, Math.round(pc.settle * 0.9));
  }

  /* ---------------- controls (auction + throws) ---------------- */
  /* the post-throw hold: while the outcome is fresh the controls area
   * shows WHAT just happened (thrower, Σ, the money story) instead of
   * the next turn — the eye keeps up with the table */
  function outcomeAlive() {
    return !!(S.outcomeUntil && S.lastEv && Date.now() < S.outcomeUntil);
  }
  function outcomeCard() {
    const g = S.g, led = S.lastLedger, ev = S.lastEv;
    const box = el('div', 'outcome');
    if (!ev || !led) return box;
    const p = g.players[ev.thrower];
    const sum = (ev.eyes > 0 ? 'Σ ' + ev.eyes : 'niet');
    let chips = '';
    led.deltas.forEach(d => {
      if (d.d && g.players[d.i]) chips += '<span class="oc-chip ' + (d.d > 0 ? 'pos' : 'neg') + '">' +
        esc(g.players[d.i].name) + ' ' + sign(d.d) + '</span>';
    });
    if (led.potDelta) chips += '<span class="oc-chip potch">' + esc(potName()) + ' ' + sign(led.potDelta) + '</span>';
    box.innerHTML =
      '<div class="oc-head"><span class="oc-thrower">' + esc(p ? p.name : '') + '</span>' +
      '<span class="oc-sum">' + sum + '</span></div>' +
      '<div class="oc-kind">' + diceReadout(ev) + '</div>' +
      (chips ? '<div class="oc-deltas">' + chips + '</div>' : '');
    return box;
  }
  /* =================================================================
   * №3 «КОМПАС ХОДА» — the table sits in a circle: the «met de zon om»
   * needle walks the seating and shows whose turn it is (and who is
   * next). In hot-seat it answers «а кто сейчас?» without reading names.
   * ================================================================= */
  function turnCompass(g) {
    const n = g.players.length;
    if (n < 2) return el('span', '');
    let dots = '';
    for (let i = 0; i < n; i++) {
      const a = (-90 + 360 * i / n) * Math.PI / 180;
      const x = (50 + 46 * Math.cos(a)).toFixed(1), y = (50 + 46 * Math.sin(a)).toFixed(1);
      dots += '<span class="cseat' + (i === g.turn ? ' cur' : '') + (g.players[i].kind === 'bot' ? ' bot' : '') +
        '" style="left:' + x + '%;top:' + y + '%" title="' + esc(g.players[i].name) + '"></span>';
    }
    const nxt = g.players[(g.turn + (g.cfg && g.cfg.turnDir === 'anticlockwise' ? n - 1 : 1)) % n];
    const w = el('div', 'compassrow');
    w.innerHTML =
      '<span class="compass" aria-hidden="true"><span class="cring">' + dots + '</span>' +
      '<span class="chand" style="transform:rotate(' + Math.round(g.turn * 360 / n) + 'deg)"></span></span>' +
      '<span class="ctext"><b>' + esc(g.players[g.turn].name) + '</b>' +
      '<i>' + esc(t('compass.next', { player: nxt.name })) + '</i>' +
      '<i class="mot">' + esc(t('compass.sunwise')) + '</i></span>';
    return w;
  }

  /* =================================================================
   * №4 «МЫСЛЬ БОТА» + J2 «РЕПЛИКИ БОТОВ» (волна 4): пока бот прикидывает —
   * бегущие точки; когда действие упало — короткая голландская реплика
   * с переводом-сноской и честной пометкой действия. Реплика живёт до
   * следующего действия, никогда не перекрывает кнопки, выключается в
   * гайке (S.replicaOn). Голоса: dorps · zuinig · fier · listig.
   * ================================================================= */
  const REP_VOICES = ['dorps', 'zuinig', 'fier', 'listig'];
  const REP_VOICE_BY_NAME = { karel: 'dorps', neel: 'zuinig', wieke: 'fier', maart: 'listig', teun: 'dorps', jorin: 'zuinig' };
  function repVoiceOf(name) {
    const nm = String(name || '').toLowerCase();
    for (const k of Object.keys(REP_VOICE_BY_NAME)) if (nm.indexOf(k) >= 0) return REP_VOICE_BY_NAME[k];
    let h = 0;
    for (let i = 0; i < nm.length; i++) h = (h * 31 + nm.charCodeAt(i)) >>> 0;
    return REP_VOICES[h % REP_VOICES.length];
  }
  function repPhrase(voice, act, n) {
    /* act: bid | pass | claim | skip — по две фразы на ставку, по одной на прочее */
    const variants = (act === 'bid') ? ['bid1', 'bid2'] : [act];
    const pick = variants[(Math.random() * variants.length) | 0];
    const nlKey = 'rep.' + voice + '.' + pick + '.nl';
    const nlTxt = t(nlKey);
    if (!nlKey || nlTxt === nlKey) return null;
    const tr = (T.getLang() === 'nl') ? '' : t('rep.' + voice + '.' + pick, { n: n != null ? n : '' });
    return { nl: nlTxt.replace(/\{n\}/g, n != null ? n : ''), tr: tr.replace(/\{n\}/g, n != null ? n : '') };
  }
  function renderBotZone() {
    const z = $('#botzone'); if (!z) return;
    /* a living character line owns the band — don't stomp it (the pump
     * repaints controls often; the speech removes itself after its run) */
    if (z.querySelector('.speechfx')) return;
    const g = S.g;
    const p = g ? g.players[g.turn] : null;
    const thinking = p && p.kind === 'bot' && g.phase !== 'over';
    const say = (S.botSay && Date.now() < S.botSay.until) ? S.botSay : null;
    if (!thinking && !say) { z.innerHTML = ''; return; }
    if (say && say.replica) {
      /* J2: реплика бота — аватар, действие, голландский оригинал, перевод */
      z.innerHTML = '<div class="botbubble resolved replica">' +
        '<span class="rep-av">' + esc((say.who || '?').charAt(0).toUpperCase()) + '</span>' +
        '<span class="rep-main"><span class="who">' + esc(say.who) +
          (say.chip ? ' <i class="rep-chip">' + say.chip + '</i>' : '') + '</span>' +
          '<span class="rep-nl">«' + esc(say.text) + '»</span>' +
          (say.tr ? '<span class="rep-tr">' + esc(say.tr) + '</span>' : '') +
        '</span></div>';
      return;
    }
    z.innerHTML =
      '<div class="botbubble' + (say ? ' resolved' : '') + '">' +
      '<span class="who">' + esc(say ? say.who : p.name) + '</span>' +
      (say ? '' : '<span class="bdots"><i></i><i></i><i></i></span><span class="bquill" title="' + esc(t('bot.thinking')) + '">' + botQuill() + '</span>') +
      '<span class="btxt">' + (say ? say.text : esc(t('bot.thinking'))) + '</span></div>';
  }
  /* №17 «бот думает»: перо в правой стороне мысли — не бегущие точки
   * одни, а честный инструмент: бот взвешивает ставку пером из досье. */
  function botQuill() {
    return '<svg viewBox="0 0 16 16" class="lg-ic" aria-hidden="true">' +
      '<path d="M2.8 13.2 C5.6 9.6 9.2 5.6 13.9 2.1 C12.6 7.3 9.5 10.9 4.6 13.1 Z"/>' +
      '<line x1="2.8" y1="13.2" x2="1.7" y2="14.5"/></svg>';
  }
  function botResolved(g, who, text) {
    S.botSay = { who, text, until: Date.now() + replicaLife() };
    renderBotZone();
  }
  /* J2: реплика к действию бота — поверх честной пометки, никогда не
   * перекрывает кнопки (живёт в нижней полосе новостей) */
  function botReplica(g, p, act, n) {
    if (!S.replicaOn) return;
    const ph = repPhrase(repVoiceOf(p.name), act, n);
    if (!ph) return;
    const chipKey = { bid: 'bot.bid', claim: 'bot.claim', pass: 'bot.pass', skip: 'bot.skip' }[act] || null;
    const chip = act === 'bid' ? t('bot.bid', { bid: n })
      : act === 'claim' ? t('bot.claim', { claim: n })
      : chipKey ? t(chipKey) : '';
    S.botSay = { who: p.name, replica: true, text: ph.nl, tr: ph.tr, chip: esc(chip),
      until: Date.now() + replicaLife() };
    renderBotZone();
  }
  /* сколько живёт реплика: в «Неторопливо» — заметно дольше (Dec 2026:
   * прежние ~1.6 с не давали прочитать фразу), в «По щелчку» — до
   * следующего шага партии, гонки нет по определению */
  function replicaLife() {
    if (S.pace === 'manual') return 1e12;                    // до следующего действия
    return Math.max(2400, Math.round(paceOf().fx * 1.15));   // ≈ 2.4–3.7 с
  }

  /* =================================================================
   * №34 «БОЛЬШАЯ КНОПКА ХОДА» — the phone rail: the context of the turn
   * is always under the thumb — «Бросить», «Ставка 12», «Хочу за 4».
   * The rail only shows; the button decides. Lives OUTSIDE #controls.
   * ================================================================= */
  function renderBigAct() {
    const bar = $('#bigact'); if (!bar) return;
    bar.innerHTML = '';
    bar.classList.remove('show');
    const g = S.g;
    if (!g || g.phase === 'over' || S.tab !== 'game') return;
    if (outcomeAlive()) return;
    const p = g.players[g.turn];
    if (!p || p.kind !== 'human') return;
    let primary = null, secondary = null;
    if (g.phase === 'play') {
      primary = { label: t('play.roll'), fn: humanThrow };
    } else if (g.phase === 'auction-officials') {
      const a = g.auction;
      /* OQ-37 (1965): the Receiver-card holder is barred from klerk/veldwachter */
      const locked = EN.isLockedBid(g, a.card, p.i);
      const step = (p.purse >= a.highest + 5) ? 5 : 1;
      if (!locked && a.highest + step <= p.purse) {
        primary = { label: t('auction.bid', { n: a.highest + step }), fn: () => { EN.bidOfficial(g, p.i, a.highest + step); EN.advanceTurn(g); pump(); } };
      }
      secondary = { label: t('auction.pass'), fn: () => { EN.passOfficial(g, p.i); EN.advanceTurn(g); pump(); } };
    } else if (g.phase === 'auction-farmers' && p.cards.indexOf(6) < 0) {
      const cl = Math.max(0, Math.round(EN.farmerBurden(g.cfg, g.pot) * Math.max(1, g.taxLevel || 1)));
      primary = { label: t('auction.claim', { n: cl }), fn: () => { EN.claimFarmer(g, p.i, cl); EN.advanceTurn(g); pump(); } };
      secondary = { label: t('auction.claimSkip'), fn: () => { EN.skipFarmer(g, p.i); EN.advanceTurn(g); pump(); } };
    }
    if (!primary && !secondary) return;
    if (primary) {
      const pb = el('button', 'btn primary bag-main', '<span class="ctx">' + esc(t('bigact.ctx')) + '</span><b>' + esc(primary.label) + '</b>');
      pb.onclick = () => { if (S.tourLive) dismissTour(); primary.fn(); };
      bar.appendChild(pb);
    }
    if (secondary) {
      const sb = el('button', 'btn bag-alt', esc(secondary.label));
      sb.onclick = secondary.fn;
      bar.appendChild(sb);
    }
    bar.classList.add('show');
  }

  /* ================================================================
   * Волна 5 · стол: честная иерархия и безопасные руки.
   * kbdChip — видимые метки клавиш (№16: 1/2/3 — ставки, SPC — бросок,
   * P — пас, ↵ — своя ставка); armDanger — подтверждение опасного
   * действия на месте (№23), плашкой прямо на кнопке, не confirm().
   * ================================================================ */
  function kbdChip(k) { return '<i class="kbd">' + k + '</i>'; }
  function armDanger(btn, msgHtml, fn) {
    if (btn.dataset.armed) { delete btn.dataset.armed; btn.classList.remove('danger'); fn(); return; }
    btn.dataset.armed = '1';
    btn.classList.add('danger');
    const old = btn.innerHTML;
    btn.innerHTML = msgHtml;
    const disarm = () => {
      delete btn.dataset.armed;
      btn.classList.remove('danger');
      btn.innerHTML = old;
      document.removeEventListener('click', onDoc, true);
      clearTimeout(tm);
    };
    const onDoc = (ev) => {
      if (btn.contains(ev.target)) return;      // второй щелчок по самой кнопке — исполняет
      disarm();
    };
    const tm = setTimeout(() => { if (btn.dataset.armed) disarm(); }, 6500);
    setTimeout(() => document.addEventListener('click', onDoc, true), 0);
  }

  function renderControls() {
    const g = S.g;
    const box = $('#controls'); if (!box) return;
    box.innerHTML = '';
    box.classList.remove('playact');   // ставится заново только в фазе бросков
    /* the bot's mind and the phone rail follow every control repaint */
    renderBotZone();
    renderBigAct();

    /* музейные приборы волны 3: витрина ставок (T3) и шкала податей (D2).
     * body[data-auction] прячет контору и кости на время аукциона. */
    const auctionPhase = (g.phase === 'auction-officials' || g.phase === 'auction-farmers');
    document.body.dataset.auction = auctionPhase ? '1' : '';
    /* v1.3.2: исход на сцене — компакт-режим прячет дублирующую плашку бота */
    document.body.dataset.outcome = (!auctionPhase && outcomeAlive()) ? '1' : '';
    updateDiceAreaState(g);
    renderKick(g);
    renderD2(g);
    renderShowcase(g);
    renderTour();                               // E3: тур живёт, пока торг не начался

    if (g.phase === 'over') { renderResult(box); return; }

    if (!auctionPhase && outcomeAlive()) { box.appendChild(outcomeCard()); return; }

    if (g.phase === 'auction-officials') {
      const a = g.auction;
      /* лот и цитата живут в витрине (T3) — controls держат только торги,
       * иначе раздача не влезает в 16:9 без скролла (owner note).
       * Чей ход показывает компас; подсказка о ничьих — в титуле строки. */
      const cur = a.highestBy != null ? t('auction.current', { bid: a.highest, player: g.players[a.highestBy].name }) : t('auction.noBids');
      const cb = el('div', 'curbid', t('auction.official', { n: a.card, name: roleName(g.cfg, a.card) }) + ' · ' + cur);
      cb.title = t('auction.tieHint');
      box.appendChild(cb);
      box.appendChild(turnCompass(g));

      const p = g.players[g.turn];
      const isBot = p.kind === 'bot';
      /* чей ход показывает компас — дублирующая строка снята (16:9)
       * Волна 5 №15: три честные группы вместо восьми равноправных кнопок:
       * СТАВКИ (шаги) · СВОЯ СТАВКА (поле + главная красная) · ПАС.
       * №16: у каждой — видимые метки клавиш. №23: крупная ставка и пас
       * при крупной ставке подтверждаются плашкой на месте. */
      if (!isBot) {
        const btns = el('div', 'btnrow ctlgrid');
        if (EN.isLockedBid(g, a.card, p.i)) {
          /* 1965: the human holds the Ontvanger — this lot is closed to him */
          box.appendChild(el('div', 'dim tiehint', gloss(t('auction.locked'))));
          const grpP = el('div', 'ctlgrp g-pass');
          grpP.appendChild(el('span', 'ctlcap', t('ctl.capPass')));
          const pass = el('button', 'btn', t('auction.pass') + kbdChip('P'));
          pass.onclick = () => { if (S.tourLive) dismissTour(); EN.passOfficial(g, p.i); EN.advanceTurn(g); pump(); };
          grpP.appendChild(pass);
          btns.appendChild(grpP);
        } else {
          const grpB = el('div', 'ctlgrp g-bids');
          grpB.appendChild(el('span', 'ctlcap', t('ctl.capBids')));
          [1, 5, 10].forEach(step => {
            const b = el('button', 'btn small', t('auction.bid', { n: a.highest + step }) + kbdChip({ 1: '1', 5: '2', 10: '3' }[step] || ''));
            b.disabled = a.highest + step > p.purse;
            b.title = t('auction.kbd', { k: { 1: '1', 5: '2', 10: '3' }[step] || '' });
            b.onclick = () => { if (S.tourLive) dismissTour(); EN.bidOfficial(g, p.i, a.highest + step); EN.advanceTurn(g); pump(); };
            grpB.appendChild(b);
          });
          btns.appendChild(grpB);
          const grpC = el('div', 'ctlgrp g-custom');
          grpC.appendChild(el('span', 'ctlcap', t('ctl.capCustom')));
          const inp = el('input', 'input bidin'); inp.type = 'number'; inp.min = 0; inp.placeholder = t('auction.bidCustom');
          const ok = el('button', 'btn primary', t('auction.bidOk') + kbdChip('↵'));
          ok.disabled = true;
          inp.oninput = () => { ok.disabled = !(+inp.value > a.highest && +inp.value <= p.purse); };
          ok.onclick = () => {
            if (S.tourLive) dismissTour();
            const n = +inp.value;
            /* №23: ставка больше половины кошелька — подтверждение на месте */
            if (n > p.purse / 2 && !ok.dataset.armed) {
              armDanger(ok, esc(t('ctl.confirmBid', { n: n })) + ' <b>' + esc(t('ctl.yes')) + '</b>',
                () => { EN.bidOfficial(g, p.i, n); EN.advanceTurn(g); pump(); });
              return;
            }
            EN.bidOfficial(g, p.i, n); EN.advanceTurn(g); pump();
          };
          grpC.appendChild(inp); grpC.appendChild(ok);
          btns.appendChild(grpC);
          const grpP = el('div', 'ctlgrp g-pass');
          grpP.appendChild(el('span', 'ctlcap', t('ctl.capPass')));
          const pass = el('button', 'btn', t('auction.pass') + kbdChip('P'));
          pass.title = t('auction.kbd', { k: 'P' });
          pass.onclick = () => {
            if (S.tourLive) dismissTour();
            /* №23: пас, когда торговля дошла до половины вашего кошелька —
             * тоже шаг, который честно перепроверить */
            if (a.highest > 0 && a.highest > p.purse / 2 && !pass.dataset.armed) {
              armDanger(pass, esc(t('ctl.confirmPass', { n: a.highest })) + ' <b>' + esc(t('ctl.yes')) + '</b>',
                () => { EN.passOfficial(g, p.i); EN.advanceTurn(g); pump(); });
              return;
            }
            EN.passOfficial(g, p.i); EN.advanceTurn(g); pump();
          };
          grpP.appendChild(pass);
          btns.appendChild(grpP);
        }
        box.appendChild(btns);
        /* подсказка лаборатора (B2): доход должности ≈ и цена вашей ставки
         * против неё — той же строкой, что обещала сцена B2, без нового ряда */
        const evV = ladderEV(g, a.card);
        const mine = (a.bids && a.bids[p.i] != null) ? a.bids[p.i] : null;
        const mineTxt = mine == null ? '' : ' · ' + esc(
          mine > evV ? t('lad.over', { n: mine, d: mine - evV }) : t('lad.under', { n: mine, d: evV - mine }));
        const evn = box.querySelector('.lad-evnote');
        if (evn) evn.textContent = esc(t('lad.ev', { name: roleName(g.cfg, a.card), ev: evV })) + mineTxt;
        else box.appendChild(el('div', 'dim lad-evnote', esc(t('lad.ev', { name: roleName(g.cfg, a.card), ev: evV })) + mineTxt));
      }
      return;
    }

    if (g.phase === 'auction-farmers') {
      const a = g.auction;
      box.appendChild(el('div', 'curbid', t('auction.claimHeading', { n: a.card, name: roleName(g.cfg, a.card) })));
      box.appendChild(turnCompass(g));
      const p = g.players[g.turn];
      const isBot = p.kind === 'bot';
      const ontvanger = p.cards.indexOf(6) >= 0;
      if (ontvanger) box.appendChild(el('div', 'turnline dim', 'NB: ' + p.name + ' — Ontvanger (Art. 2)'));
      if (!isBot && !ontvanger) {
        box.appendChild(el('div', 'dim', gloss(t('auction.claimHint', { pot: g.pot }))));
        const btns = el('div', 'btnrow');
        const inp = el('input', 'input bidin'); inp.type = 'number'; inp.min = 0;
        inp.value = Math.max(0, Math.round(EN.farmerBurden(g.cfg, g.pot) * Math.max(1, g.taxLevel || 1)));
        const ok = el('button', 'btn primary', t('auction.claim', { n: '' }));
        ok.onclick = () => { if (S.tourLive) dismissTour(); EN.claimFarmer(g, p.i, Math.max(0, +inp.value || 0)); EN.advanceTurn(g); pump(); };
        const skip = el('button', 'btn', t('auction.claimSkip'));
        skip.onclick = () => { if (S.tourLive) dismissTour(); EN.skipFarmer(g, p.i); EN.advanceTurn(g); pump(); };
        btns.appendChild(inp); btns.appendChild(ok); btns.appendChild(skip);
        box.appendChild(btns);
      }
      return;
    }

    /* play / endgame */
    const p = g.players[g.turn];
    const isBot = p.kind === 'bot';
    updateDiceAreaState(g);
    /* Вычитка Nov 27 (Фото 4): кнопка броска жила под компасом, справа же
     * пустовало. Теперь #controls — одна строка: компас слева, большая
     * кнопка справа, ровно под правой колонкой полосы броска (итог →
     * действие, взгляд не мотается через стол). */
    box.classList.add('playact');
    box.appendChild(turnCompass(g));
    /* «Ходит: …» дублирует компас — строка снята, остаётся кнопка (16:9) */
    if (!isBot) {
      const b = el('button', 'btn primary big rollbtn', '<b>' + esc(t('play.roll')) + '</b>' + kbdChip('SPC'));
      b.title = t('play.rollHint');
      b.onclick = () => { humanThrow(); };
      box.appendChild(b);
    }
  }

  function renderResult(box) {
    const g = S.g, tl = EN.tally(g);
    box.innerHTML = '';
    const r = el('div', 'result');
    const wname = g.players[tl.winner].name;
    r.appendChild(el('div', 'result-head',
      laurelSvg('l') +
      '<h3 class="result-title">' + t('result.winner', { player: wname }) + '</h3>' +
      laurelSvg('r')));
    if (tl.potTaker != null && tl.potTaker !== tl.winner) {
      r.appendChild(el('div', 'result-pottaker', t('result.potTaker', { player: g.players[tl.potTaker].name })));
    }
    r.appendChild(el('div', 'dim result-note', t('result.ruleNote')));
    const table = el('table', 'rtable');
    table.innerHTML = '<tr><th>' + t('result.player') + '</th><th>' + t('result.purse') + '</th><th>' + t('result.cards') + '</th></tr>';
    tl.ranking.forEach((row, idx) => {
      const tr = el('tr', idx === 0 ? 'first' : '');
      const potTag = (row.wonPot && idx !== 0) ? '<span class="pottag"> · pot ·</span>' : '';
      tr.innerHTML = '<td>' + (idx + 1) + '. ' + row.name + (idx === 0 ? ' ♛' : '') + potTag + '</td><td>' + row.purse + '</td><td>' +
        (row.cards.length ? row.cards.map(c => cardMini(c, g.cfg)).join(' ') : '—') + '</td>';
      table.appendChild(tr);
    });
    r.appendChild(table);
    r.appendChild(el('div', 'statline',
      t('result.throws') + ': ' + tl.throws + ' · ' +
      t('result.schroom') + ': ' + tl.schroom + ' · ' +
      t('result.taxes') + ': ' + tl.stats.taxesPaid + ' · ' +
      t('result.taxLevel') + ': ' + tl.taxLevel));
    const btns = el('div', 'btnrow');
    const again = el('button', 'btn primary', t('result.again'));
    again.onclick = () => {
      $$('.victory').forEach(x => x.remove());   // never leave the curtain over the next screen
      S.g = null; S.tab = 'game'; render();
    };
    const curtain = el('button', 'btn', t('result.curtain'));
    curtain.title = t('vic.sub', {
      purse: (EN.tally(g).ranking[0] ? EN.tally(g).ranking[0].purse : 0),
      unit: penningUnit(EN.tally(g).ranking[0] ? EN.tally(g).ranking[0].purse : 0)
    });
    curtain.onclick = () => victoryOverlay(EN.tally(g));   // re-open the curtain after «К столу»
    const toLab = el('button', 'btn', t('result.lab'));
    toLab.onclick = () => { S.tab = 'lab'; render(); };
    const toMenu = el('button', 'btn', t('game.exit'));
    toMenu.onclick = exitGame;
    btns.appendChild(again); btns.appendChild(curtain); btns.appendChild(toLab); btns.appendChild(toMenu);
    r.appendChild(btns);
    box.appendChild(r);
  }

  /* =================================================================
   * VICTORY — a proper curtain, chess.com-style: the play ends with a
   * dedicated full-screen result card over the darkened table: laurels
   * and the crown, the ranking with purse bars (from the starting
   * stake), the cards each player ended with, four stat tiles, and the
   * three buttons every party needs: rematch / inspect the table / new
   * game. Opens after the golden finale has had its moment; a restored
   * finished game re-opens it too.
   * ================================================================= */
  let vicTimer = null;
  function scheduleVictory() {
    if (S.vicShown) return;
    if (vicTimer) clearTimeout(vicTimer);
    vicTimer = setTimeout(() => {
      vicTimer = null;
      const g = S.g;
      if (!g || g.phase !== 'over' || S.tab !== 'game' || S.vicShown) return;
      victoryOverlay(EN.tally(g));
    }, Math.max(1700, paceOf().fx * 0.85));
  }
  function victoryOverlay(tl) {
    const g = S.g; if (!g) return;
    $$('.victory').forEach(x => x.remove());
    S.vicShown = true;
    const ov = el('div', 'victory');
    const wname = (tl.winner != null && g.players[tl.winner]) ? g.players[tl.winner].name : '—';
    const start = (g.startPurse != null) ? g.startPurse : 0;
    const wr = tl.ranking[0];
    /* F1 «Передовица газеты» (волна 4): конец партии — полоса вечернего
     * выпуска «De Schroomcourant»: корона-заголовок, статья из честных
     * фактов партии, квартетка справа, факсимильная реклама и три кнопки.
     * Никаких новых данных — та же партия, другой голос. */
    const potLine = (tl.potTaker != null && g.players[tl.potTaker])
      ? t('vic.potTaker', { player: g.players[tl.potTaker].name })
      : t('vic.potNone');
    const quartet = victoryQuartet(tl);
    ov.innerHTML =
      '<div class="vic-card pap">' +
        '<div class="pmast"><span class="pap-name">DE SCHROOMCOURANT</span>' +
          '<span class="pap-date">' + esc(t('pap.date', { n: tl.throws })) + '</span></div>' +
        '<div class="pap-orn">✦ ✦ ✦</div>' +
        '<h2 class="pap-head">' + esc(t('vic.title', { player: wname })) + '</h2>' +
        '<p class="pap-deck">' + esc(t('vic.sub', { purse: (wr ? wr.purse : 0), unit: penningUnit(wr ? wr.purse : 0) })) + '. ' +
          esc(potLine) + '</p>' +
        '<div class="pap-cols">' +
          '<div class="pap-art"><div class="pap-colcap">' + esc(t('pap.col')) + '</div>' +
            papArticle(g, tl) + '</div>' +
          (quartet ? '<div class="pap-quart">' + quartet + '</div>' : '') +
        '</div>' +
        '<div class="pap-ad">' + esc(t('pap.ad', { year: (edPlateTag(g.editionId || S.editionId).match(/\d{4}/) || ['1840'])[0] })) + '</div>' +
        '<div class="vic-btns">' +
          '<button class="btn primary" id="vic-rematch">' + t('vic.rematch') + '</button>' +
          '<button class="btn" id="vic-totable">' + t('vic.totable') + '</button>' +
          '<button class="btn" id="vic-newgame">' + t('vic.newgame') + '</button>' +
        '</div>' +
        '<div class="vic-extra">' +
          '<button class="btn small" id="vic-csv">' + t('vic.protocol') + '</button>' +
          '<button class="btn small" id="vic-copy">' + t('vic.protocolCopy') + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(ov);
    AU.play('page');                            // М-04: шелест свежего выпуска
    const stem = 'boerenschroom-протокол-' + ((S.g && S.g.editionId) || S.editionId) + '-seed' + S.seed;
    $('#vic-csv').onclick = () => downloadFile(stem + '.csv', '\ufeff' + gameProtocolCsv(g, tl), 'text/csv');
    $('#vic-copy').onclick = function () {
      const txt = gameProtocolCsv(g, tl);
      const ok = () => { this.textContent = t('vic.copied'); setTimeout(() => { this.textContent = t('vic.protocolCopy'); }, 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, () => fallbackCopy(txt, true));
      else fallbackCopy(txt, true);
    };
    $('#vic-rematch').onclick = () => {
      $$('.victory').forEach(x => x.remove());
      S.seed = Math.floor(Math.random() * 99991) + 7;   // a fresh party, the same company
      startGame();
    };
    $('#vic-totable').onclick = () => { ov.remove(); maybeSave(); };
    $('#vic-newgame').onclick = () => { $$('.victory').forEach(x => x.remove()); exitGame(); };
  }
  /* F1: статья передовицы — только факты этой партии из журнала и снапшотов.
   * Каждый абзац собирается шаблоном i18n; чего не случилось — того нет. */
  function papArticle(g, tl) {
    const nameOf = (i) => (typeof i === 'number' && g.players[i]) ? g.players[i].name : '';
    const unitOf = (n) => penningUnit(n);
    const ps = [];
    /* ante + торговля должностями */
    const ante = g.log.find(e => e.key === 'ante');
    const solds = g.log.filter(e => e.key === 'officialSold');
    if (ante || solds.length) {
      const stake = ante && ante.params ? ante.params.stake : null;
      ps.push('<p>' + esc(t('pap.p1', { stake: stake != null ? stake : '—', lots: solds.length })) + '</p>');
    }
    /* самая дорогая сделка вечера */
    let best = null;
    solds.forEach(e => { if (!best || (e.params.price | 0) > (best.params.price | 0)) best = e; });
    if (best) {
      const pr = best.params.price | 0;
      ps.push('<p>' + esc(t('pap.p2', { card: best.params.card, name: roleName(g.cfg, best.params.card),
        price: pr, unit: unitOf(pr), player: nameOf(best.params.player) })) + '</p>');
    }
    /* крестьянские карты */
    const farm = g.log.filter(e => e.key === 'farmerAssigned');
    if (farm.length) ps.push('<p>' + esc(t('pap.farm', { n: farm.length })) + '</p>');
    /* налоговый круг */
    if (tl.schroom > 0) {
      ps.push('<p>' + (nameOf(tl.winner)
        ? esc(t('pap.p3', { s: tl.schroom, lvl: tl.taxLevel, player: nameOf(tl.winner) }))
        : esc(t('pap.p3b', { s: tl.schroom, lvl: tl.taxLevel }))) + '</p>');
    }
    /* финальный удар */
    const won = g.log.find(e => e.key === 'potWon');
    if (won) ps.push('<p>' + esc(t('pap.p4', { player: nameOf(won.params.player), pot: won.params.pot != null ? won.params.pot : tl.stats.finalPot != null ? tl.stats.finalPot : '' })) + '</p>');
    if (!ps.length) ps.push('<p>' + esc(t('vic.potNone')) + '</p>');
    return ps.join('');
  }
  /* Мастерская: протокол партии — та же честная бухгалтерия, что в лабе:
   * мета (издание, сид, состав), сделки торгов и все броски со снапшотами
   * кошельков и банка. Скачивается CSV и копируется в буфер из газеты. */
  function gameProtocolCsv(g, tl) {
    const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
    const L = ['section,item,value'];
    const put = (a, b, v) => L.push(q(a) + ',' + q(b) + ',' + v);
    put('party', 'edition', (S.g && S.g.editionId) || S.editionId);
    put('party', 'seed', S.seed);
    put('party', 'engine', EN.ENGINE_VERSION);
    put('party', 'throws', g.throws);
    put('party', 'winner', tl.winner != null ? g.players[tl.winner].name : '—');
    put('party', 'winner purse', tl.ranking[0] ? tl.ranking[0].purse : '');
    put('party', 'final pot', g.pot);
    put('party', 'tax level', g.taxLevel);
    put('party', 'schroom events', tl.schroom);
    g.players.forEach(p => put('players', p.name + ' · seat ' + (p.i + 1), p.kind + ' · ' + p.purse));
    (S.maxPot != null) && put('party', 'deepest pot', S.maxPot + ' @ throw ' + S.maxPotN);
    g.log.forEach((e, i) => {
      if (e.key === 'officialSold') put('auction', 'lot ' + e.params.card, 'sold to ' + g.players[e.params.player].name + ' for ' + e.params.price);
      if (e.key === 'officialFree') put('auction', 'lot ' + e.params.card, 'free to ' + (e.params.player != null ? g.players[e.params.player].name : '—'));
      if (e.key === 'officialLapse') put('auction', 'lot ' + e.params.card, 'lapsed');
      if (e.key === 'farmerAssigned') put('farmers', 'card ' + e.params.card, (e.params.player != null ? g.players[e.params.player].name : '—') + ' · claim ' + e.params.claim + ' · comp ' + e.params.compensation);
      if (e.key === 'boerenschroom') put('schroom', 'event ' + (i + 1), 'tax level ' + e.params.taxLevel);
    });
    (S.throwHist || []).forEach(h => {
      const row = h.ap.map((v, i) => g.players[i].name + '=' + v).join(' · ');
      put('throw ' + h.n, h.db + '+' + h.ds + ' ' + h.k, 'pot ' + h.potB + '\u2192' + h.potA + ' · ' + row);
    });
    return L.join('\r\n');
  }

  /* №20 «КВАРТЕТКА ИТОГОВ» — four fact-cards of the party, kin to the
   * card quartets: the most generous throw, the chief taxpayer, the pot's
   * golden depth and the dearest office of the auction. Every figure comes
   * from the recorded log — nothing is guessed. Вычитка Nov 27: прежние
   * «самый крупный бросок» и «рекорд одного броска» печатались как
   * близнецы (одна и та же сделка) — дубль снят, квартетка честно
   * собирается из четырёх разных фактов. Cards without data (resumed
   * older saves) are simply not printed; the tax-circle card fills in. */
  function victoryQuartet(tl) {
    const g = S.g; if (!g) return '';
    const hist = S.throwHist || [];
    const nameOf = (i) => (typeof i === 'number' && g.players[i]) ? g.players[i].name : null;
    const cards = [];
    let bestDraw = null;
    hist.forEach(h => {
      const d = h.potB - h.potA;
      if (d > 0 && (!bestDraw || d > bestDraw.d)) bestDraw = { d, n: h.n, by: h.pl };
    });
    if (bestDraw && nameOf(bestDraw.by)) {
      cards.push(
        '<div class="vic-q"><b>' + t('vic.q1v', { d: bestDraw.d, unit: penningUnit(bestDraw.d), player: esc(nameOf(bestDraw.by)), n: bestDraw.n }) + '</b>' +
        '<span>' + t('vic.q1') + '</span></div>');
    }
    /* главный налогоплательщик: подати (подушное + поземельные) по журналу */
    const taxPaid = {};
    (g.log || []).forEach(e => {
      const p = e.params || {};
      if (e.key === 'personeel' || e.key === 'bartelPays' || e.key === 'sijmenPays') {
        if (p.player != null) taxPaid[p.player] = (taxPaid[p.player] || 0) + (p.amount || 0);
      } else if (e.key === 'personeelAll' && Array.isArray(p.payers)) {
        p.payers.forEach(i => { taxPaid[i] = (taxPaid[i] || 0) + 1; });
      }
    });
    let bigTax = null;
    Object.keys(taxPaid).forEach(i => { if (bigTax == null || taxPaid[i] > taxPaid[bigTax]) bigTax = i; });
    if (bigTax != null && taxPaid[bigTax] > 0 && nameOf(+bigTax)) {
      cards.push(
        '<div class="vic-q"><b>' + t('vic.qtxv', { d: taxPaid[bigTax], unit: penningUnit(taxPaid[bigTax]), player: esc(nameOf(+bigTax)) }) + '</b>' +
        '<span>' + t('vic.qtx') + '</span></div>');
    }
    if (S.maxPot > 0) {
      cards.push(
        '<div class="vic-q"><b>' + t('vic.q4v', { n: S.maxPot, unit: penningUnit(S.maxPot), m: S.maxPotN || 0 }) + '</b>' +
        '<span>' + t('vic.q4') + '</span></div>');
    }
    /* самая дорогая должность вечера — по сделкам торгов */
    let bestSale = null;
    (g.log || []).forEach(e => {
      if (e.key === 'officialSold' && (!bestSale || (e.params.price | 0) > (bestSale.params.price | 0))) bestSale = e;
    });
    if (bestSale) {
      const pr = bestSale.params.price | 0;
      cards.push(
        '<div class="vic-q"><b>' + t('vic.qoffv', { n: bestSale.params.card, price: pr, unit: penningUnit(pr) }) + '</b>' +
        '<span>' + t('vic.qoff') + '</span></div>');
    }
    if (tl.taxLevel > 1 || tl.schroom > 0) {
      cards.push(
        '<div class="vic-q"><b>' + t('vic.q2v', { n: tl.taxLevel, s: tl.schroom }) + '</b>' +
        '<span>' + t('vic.q2') + '</span></div>');
    }
    if (cards.length < 2) return '';          // a quartet needs its cards
    return '<div class="vic-dash-k">' + t('vic.quartet') + '</div>' +
      '<div class="vic-quartet">' + cards.slice(0, 4).join('') + '</div>';
  }

  /* ---------------- the pump: drives bots + humans ----------------
   * v1.1 cadence: throw → dice settle → money lands → OUTCOME hold
   * (the controls show what just happened) → next player's banner →
   * bot «thinks» → next throw. Everything reads off the PACE map. */
  let pumpTimer = null;
  function outcomeHoldLeft() {
    return S.outcomeUntil ? Math.max(0, S.outcomeUntil - Date.now()) : 0;
  }
  function pump() {
    if (pumpTimer) { clearTimeout(pumpTimer); pumpTimer = null; }
    const g = S.g; if (!g) return;
    const pc = paceOf();
    const mark = g.log.length;                 // what was new when this pump cycle began
    /* lots closed between pumps (any seat, bot or human): the gavel and
     * the character's line fire here; throw lines were consumed by juice */
    const sFrom = (S.speechMark == null) ? mark : Math.min(S.speechMark, mark);
    speechScan(g, sFrom);
    S.speechMark = mark;
    const hFrom = (S.hamMark == null) ? mark : Math.min(S.hamMark, mark);
    if (hammerScan(g, hFrom)) hammerFX();
    S.hamMark = mark;
    /* №19: лот ушёл боту — короткая живая реплика победителя (J2-голосом) */
    const wFrom = (S.wonMark == null) ? mark : Math.min(S.wonMark, mark);
    const wonLine = g.log.slice(wFrom).find(e => e.key === 'officialSold' &&
      typeof e.params.player === 'number' && g.players[e.params.player] && g.players[e.params.player].kind === 'bot');
    if (wonLine) botReplica(g, g.players[wonLine.params.player], 'won');
    S.wonMark = mark;
    updateMaxPot(g);
    renderPlayers(); renderLog(); renderControls();
    maybeActChange(g);
    maybeSave();

    if (g.phase === 'over') { showDice(S.lastEv || null); scheduleVictory(); return; }

    const p = g.players[g.turn];

    if (g.phase === 'auction-officials' || g.phase === 'auction-farmers') {
      if (p.kind === 'bot') {
        pumpTimer = armStep(() => {
          if (g.phase === 'auction-officials') {
            const a = g.auction;
            const bid = EN.botOfficialBid(g, S.ev, p.i, a.card, a.highest);
            if (bid == null || bid <= a.highest) {
              EN.passOfficial(g, p.i);
              botResolved(g, p.name, esc(t('bot.pass')));
              botReplica(g, p, 'pass');                       // J2: реплика перекрывает метку
            } else {
              EN.bidOfficial(g, p.i, bid);
              botResolved(g, p.name, esc(t('bot.bid', { bid })));
              botReplica(g, p, 'bid', bid);
            }
          } else {
            const a = g.auction;
            if (p.cards.indexOf(6) >= 0) {
              EN.skipFarmer(g, p.i);
              botResolved(g, p.name, esc(t('bot.skip')));
              botReplica(g, p, 'skip');
            } else {
              const cl = EN.botFarmerClaim(g, S.ev, p.i);   // null = «niet nodig» (difficulty)
              if (cl == null) {
                EN.skipFarmer(g, p.i);
                botResolved(g, p.name, esc(t('bot.skip')));
                botReplica(g, p, 'skip');
              } else {
                EN.claimFarmer(g, p.i, cl);
                botResolved(g, p.name, esc(t('bot.claim', { claim: cl })));
                botReplica(g, p, 'claim', cl);
              }
            }
          }
          EN.advanceTurn(g);
          closeAuctionIfDue();
          pump();
        }, pc.auction);
      } else {
        /* human: for farmer phase auto-advance if Ontvanger (NB).
         * The skip must ALSO advance the turn — otherwise the seat
         * loops on itself forever while the others wait to submit. */
        if (g.phase === 'auction-farmers' && p.cards.indexOf(6) >= 0) {
          pumpTimer = armStep(() => { EN.skipFarmer(g, p.i); EN.advanceTurn(g); closeAuctionIfDue(); pump(); }, pc.auction + 120);
        }
        /* officials: humans wait for input; but auto-close when everyone acted.
         * The close timer is DEDICATED: a fast clicker re-arms pumpTimer on
         * every click, which would postpone the close forever — a lot must
         * fall on schedule no matter how fast the seats click. */
        if (g.phase === 'auction-officials' && g.auction.done.length >= g.players.length) {
          armAuctionClose(g, 'official', pc.auction);
        }
        if (g.phase === 'auction-farmers' && g.auction.submitted.length >= g.players.length) {
          armAuctionClose(g, 'farmer', pc.auction);
        }
      }
      return;
    }

    /* play phase */
    if (p.kind === 'bot') {
      /* hold the last outcome on the table before the next throw;
       * a quiet «ничего → ничего» throw gets only a short hold.
       * «По щелчку»: бросок бота ждёт «Дальше ▸» — исход предыдущего
       * держится таймером как обычно (щелчок не нужен на прочитанное). */
      pumpTimer = armStep(() => {
        const snap = moneySnap(g);
        const ev = EN.doThrow(g);
        S.lastEv = ev;
        S.botSay = null;
        renderLog(); renderPlayers(); showDice(ev);
        juice(ev, snap);                        // ledger + tier BEFORE the controls read it
        pushHist(g, snap, ev);                  // the replay snapshot (№15)
        showDice(ev);                           // W1: движение кассы докатилось в полосу
        const hold = (S.lastLedger && S.lastLedger.tier === 'quiet') ? Math.round(pc.settle * 0.6) : pc.hold;
        if (g.phase !== 'over') S.outcomeUntil = Date.now() + pc.settle + hold;
        renderControls();
        if (g.phase !== 'over') pumpTimer = setTimeout(pump, pc.settle + hold);
        else { renderPlayers(); renderLog(); renderControls(); maybeActChange(g); scheduleVictory(); }
      }, Math.max(pc.think, outcomeHoldLeft()));
    } else {
      showDice(S.lastEv || null);
    }
  }

  function closeAuctionIfDue() {
    const g = S.g, a = g.auction;
    if (!a) return;
    if (a.kind === 'official' && a.done.length >= g.players.length) EN.closeOfficialAuction(g);
    if (a.kind === 'farmer' && a.submitted.length >= g.players.length) EN.closeFarmerClaim(g);
  }

  /* the dedicated lot-close timer: armed once, never re-armed by clicks;
   * cancelled when the party is left or the lot closed itself meanwhile.
   * «По щелчку» (Dec 2026): закрытие лота тоже ставится на «Дальше ▸». */
  let aucCloseTimer = null;
  function armAuctionClose(g, kind, delay) {
    if (S.pace === 'manual') {
      armStep(() => {
        const cur = S.g;
        if (!cur || !cur.auction || cur.phase === 'over') { pump(); return; }
        if (cur.auction.kind === 'official') EN.closeOfficialAuction(cur);
        else if (cur.auction.kind === 'farmer') EN.closeFarmerClaim(cur);
        pump();
      }, delay);
      return;
    }
    if (aucCloseTimer) return;
    aucCloseTimer = setTimeout(() => {
      aucCloseTimer = null;
      const cur = S.g;
      if (!cur || !cur.auction || cur.phase === 'over') { pump(); return; }
      if (cur.auction.kind === 'official') EN.closeOfficialAuction(cur);
      else if (cur.auction.kind === 'farmer') EN.closeFarmerClaim(cur);
      pump();
    }, delay);
  }
  function cancelAuctionClose() {
    if (aucCloseTimer) { clearTimeout(aucCloseTimer); aucCloseTimer = null; }
  }

  function humanThrow() {
    const g = S.g;
    const pc = paceOf();
    const snap = moneySnap(g);
    const ev = EN.doThrow(g);
    S.lastEv = ev;
    S.botSay = null;
    showDice(ev); renderLog(); renderPlayers();
    juice(ev, snap);                            // ledger + tier BEFORE the controls read it
    pushHist(g, snap, ev);                      // the replay snapshot (№15)
    showDice(ev);                               // W1: итог + касса {a} → {b} в полосе
    const hold = (S.lastLedger && S.lastLedger.tier === 'quiet') ? Math.round(pc.settle * 0.6) : pc.hold;
    if (g.phase !== 'over') S.outcomeUntil = Date.now() + pc.settle + hold;
    renderControls();
    maybeActChange(g);
    maybeSave();
    if (g.phase !== 'over') pumpTimer = setTimeout(pump, pc.settle + hold);
    else { renderControls(); scheduleVictory(); }
  }

  /* ---------------- lab v4 — «Научный стол» (Wave L2) ----------------
   * Главный опыт I (равновесие ролей) стоит на витрине с сухой научной
   * кнопкой (сургуч снят). Под катом — дальнейшие опыты II–V, каждый с
   * тумблером «на базе основного опыта»: рамка серии (издание, стол,
   * объём, сид-основы) наследуется от выполненного Опыта I, поэтому вся
   * серия считается на одних и тех же партиях. Каждый выполненный опыт
   * сам дописывает протокол в реестр (localStorage): вкладка «Протоколы»
   * собирает сводный лист — JSON / CSV / печать / импорт — и умеет
   * сравнивать два прогона дельта-таблицей. Строгий вывод о разнице
   * правил даёт парный Опыт IV: оба плеча на одних сидах (+i·7919).
   * Формальные гипотезы H₀/H₁, решение по 95% ДИ; приборы те же:
   * одометр, доска Гальтона, лента сходимости (Уилсон), тикер. Без штампов. */
  const NS_SVG = 'http://www.w3.org/2000/svg';
  let GAL_EDGES = [9, 18, 27, 36, 45];   // границы корзин кошелька: доли стартового кошелька издания
  const LAB_HYP = {
    h1: { num: 'I', kind: 'share', rejDir: 'below' },
    h2: { num: 'II', kind: 'first', rejDir: 'above' },
    h3: { num: 'III', kind: 'paired', rejDir: 'below' },
    h4: { num: 'IV', kind: 'pairedGen', rejDir: 'none' },   /* сравнение правил: A против выбранного плеча B */
    h5: { num: 'V', kind: 'pairedGen', rejDir: 'none' }     /* сложность ботов: normal против выбранной */
  };
  const gbin = (p) => { let i = 0; while (i < 5 && p >= GAL_EDGES[i]) i++; return i; };
  const galLabels = () => {
    const out = [];
    for (let i = 0; i < 6; i++) {
      if (i === 0) out.push('0–' + (GAL_EDGES[0] - 1));
      else if (i < 5) out.push(GAL_EDGES[i - 1] + '–' + (GAL_EDGES[i] - 1));
      else out.push(GAL_EDGES[4] + '+');
    }
    return out;
  };
  const fmtInt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202F');
  const pct1 = (x) => (100 * x).toFixed(1) + '%';
  function svgEl(tag, attrs) {
    const e = document.createElementNS(NS_SVG, tag);
    Object.keys(attrs || {}).forEach(k => e.setAttribute(k, attrs[k]));
    return e;
  }
  let LAB_RUNS = 0;                    // сквозная нумерация протоколов опыта
  let CAB = null;                      // живые ссылки приборов (перестраиваются при render)

  /* — реестр протоколов: сводный лист серии опытов (localStorage, cap 24) —
   * запись: { runId, hyp, ts, attach, config:{...}, protocol:{...}, res:{...} }.
   * Импорт доклеивает записи из сводного листа другой машины (перенумерация). */
  const REG_LS = 'boerenschroom.labreg.v1', REG_CAP = 24;
  let REG = null;
  function loadLabReg() {
    if (REG) return REG;
    try { REG = JSON.parse(localStorage.getItem(REG_LS) || '[]'); } catch (e) { REG = []; }
    if (!Array.isArray(REG)) REG = [];
    REG.forEach(r => { if (r && r.runId > LAB_RUNS) LAB_RUNS = r.runId; });
    return REG;
  }
  function saveLabReg() {
    try { localStorage.setItem(REG_LS, JSON.stringify(REG || [])); } catch (e) { /* storage unavailable */ }
  }
  function regAdd(rec) {
    loadLabReg().push(rec);
    while (REG.length > REG_CAP) REG.shift();
    saveLabReg();
  }
  function regRemove(runId) {
    loadLabReg();
    REG = REG.filter(r => r.runId !== runId);
    saveLabReg();
  }

  function labScreen() {
    const s = el('section', 'screen lab');
    const panel = el('div', 'panel');
    panel.appendChild(el('h2', 'panel-title', t('lab.heading')));

    /* — вкладки лаборатории: опыт · протоколы · методика —
     * опыт продолжается под вкладками: переключение безопасно в любой момент,
     * приборы перерисуются из снапшота S.lab.cab при возврате */
    const tabRow = el('div', 'labtabs');
    [['run', 'lab.tabRun'], ['reg', 'lab.tabReg'], ['how', 'lab.tabHow']].forEach(pair => {
      const b = el('button', 'labtab' + ((S.lab.tab || 'reg') === pair[0] ? ' active' : ''), t(pair[1]));
      b.onclick = () => { S.lab.tab = pair[0]; render(); };
      tabRow.appendChild(b);
    });
    panel.appendChild(tabRow);

    if ((S.lab.tab || 'reg') === 'how') {           /* вкладка-методика */
      panel.appendChild(buildHowPanel());
      s.appendChild(panel);
      return s;
    }
    if ((S.lab.tab || 'reg') === 'reg') {           /* вкладка-реестр: сводный лист */
      panel.appendChild(buildRegistryPanel());
      s.appendChild(panel);
      return s;
    }

    panel.appendChild(el('p', 'dim', t('lab.intro')));

    /* — Wave L2.5 «приборная панель»: run-вкладка разложена на три зоны —
     * top (гипотеза, рамка, запуск), rig (приборы и вердикт — липкая
     * колонка на широких экранах), bot (шторка опытов II–V). На узких
     * экранах зоны складываются в прежний порядок: top → rig → bot. */
    const dash = el('div', 'labdash');
    const dashLft = el('div', 'labcol-lft');
    const dashTop = el('div', 'labcol-top');
    const dashRig = el('div', 'labcol-rig');
    const rigIn = el('div', 'labrig-in');
    const dashBot = el('div', 'labcol-bot');
    dashRig.appendChild(rigIn);

    /* — главный опыт I: гипотеза равновесия, без выбора — */
    const H1 = LAB_HYP.h1;
    const mainCard = el('div', 'galhyp main');
    mainCard.appendChild(el('span', 'hn', t('lab.hypnum') + ' ' + H1.num + ' · ' + t('lab.h1.short')));
    mainCard.appendChild(el('span', 'gt', t('lab.h1.title')));
    mainCard.appendChild(el('span', 'gh0', 'H₀: ' + t('lab.h1.h0')));
    mainCard.appendChild(el('span', 'gh0', 'H₁: ' + t('lab.h1.h1')));
    dashTop.appendChild(mainCard);

    /* — стол опыта: издание, объём, боты, триггер, темп опыта —
     * этот стол задаёт РАМКУ СЕРИИ: Опыт I запоминает её, дальнейшие
     * опыты (кат ниже) по тумблеру наследуют издание, стол, объём и сид */
    const form = el('div', 'labform');
    const ed = el('select', 'input');
    Object.keys(E.EDITIONS).forEach(id => {
      const o = el('option', '', E.EDITIONS[id].title); o.value = id;
      if (id === S.lab.editionId || (!S.lab.editionId && id === S.editionId)) o.selected = true;
      ed.appendChild(o);
    });
    S.lab.editionId = ed.value;
    ed.onchange = () => { S.lab.editionId = ed.value; };
    const games = el('input', 'input'); games.type = 'number'; games.value = S.lab.games || 2000; games.min = 100; games.max = 50000; games.step = 100;
    games.oninput = () => { S.lab.games = +games.value; };
    const npl = el('input', 'input'); npl.type = 'number'; npl.value = S.lab.nPlayers || 4; npl.min = 2; npl.max = 8;
    npl.oninput = () => { S.lab.nPlayers = +npl.value; };
    /* Boerenschroom trigger override: the 1874 booklet reads "een Niet … met
     * B en S" (letteredNiet, taxes climb fast — peasants collapse), the
     * 1890/1918 leaves read "B. S." (bothLetters, rare). A/B it here —
     * Опыт III pins BOTH readings itself; Опыт IV compares A против B. */
    const trig = el('select', 'input');
    [['edition', 'lab.trigEdition'], ['letteredNiet', 'lab.trigLettered'], ['bothLetters', 'lab.trigBoth']].forEach(pair => {
      const o = el('option', '', t(pair[1])); o.value = pair[0];
      if ((S.lab.trigger || 'edition') === pair[0]) o.selected = true;
      trig.appendChild(o);
    });
    trig.onchange = () => { S.lab.trigger = trig.value; };
    const spd = el('select', 'input');
    [[1, 'lab.spd1'], [100, 'lab.spd100'], [9999, 'lab.spdmax']].forEach(pair => {
      const o = el('option', '', t(pair[1])); o.value = pair[0];
      if ((S.lab.speed || 100) === pair[0]) o.selected = true;
      spd.appendChild(o);
    });
    spd.onchange = () => { S.lab.speed = +spd.value; };
    form.appendChild(wrap(t('setup.edition'), ed));
    form.appendChild(wrap(t('lab.games'), games));
    form.appendChild(wrap(t('lab.players'), npl));
    form.appendChild(wrap(t('lab.trigger'), trig));
    form.appendChild(wrap(t('lab.speed'), spd));
    dashTop.appendChild(form);

    /* — сухая научная кнопка опыта (сургуч снят, Wave L2) — */
    const sealrow = el('div', 'galsealrow');
    const run = el('button', 'labrunbtn', S.lab.running ? t('lab.g.busy') : t('lab.run'));
    run.disabled = !!S.lab.running;
    run.onclick = () => runLab('h1');
    sealrow.appendChild(run);
    sealrow.appendChild(el('span', 'galsealhint', S.lab.running ? t('lab.sealhintbusy') : gloss(t('lab.sealhint'))));
    dashTop.appendChild(sealrow);
    const prog = el('div', 'progress'); prog.id = 'labprog';
    if (S.lab.running && S.lab.progPct) prog.textContent = t('lab.running', { pct: S.lab.progPct });
    dashTop.appendChild(prog);

    /* — приборная панель кабинета (липкая колонка на широких экранах) — */
    rigIn.appendChild(buildCabinet());
    rigIn.appendChild(buildVerdictBox());
    const out = el('div', 'labout'); out.id = 'labout';
    rigIn.appendChild(out);

    /* — кат: дальнейшие опыты II–V (по требованию, с тумблером базы) — */
    dashBot.appendChild(buildFold());
    dashLft.appendChild(dashTop); dashLft.appendChild(dashBot);
    dash.appendChild(dashLft); dash.appendChild(dashRig);
    panel.appendChild(dash);
    s.appendChild(panel);
    return s;
  }
  /* — вкладка «Как считается»: методика опыта — те же формулы, что исполняет
   * движок (wilson в engine.js, сиды seed + i·7919 в simulate) — для статьи
   * и для всех, кто хочет сверить цифры протокола с теорией. */
  const HOW_TABS = [
    ['mc', 2, 1],      /* машина опыта: чанки реального движка, сиды партий */
    ['acc', 2, 2],     /* доля побед p̂ и её точность: интервал Уилсона */
    ['dec', 2, 2],     /* решение об H₀: критерий отклонения, парный опыт */
    ['series', 2, 1],  /* Wave L2: рамка серии, тумблер «на базе основного опыта» */
    ['cmp', 2, 2],     /* Wave L2: сравнения — дельта сводных vs строгий парный */
    ['sheet', 2, 1],   /* Wave L2: сводный лист — JSON, CSV, печать, импорт */
    ['gal', 2, 1],     /* доска Гальтона: границы корзин кошелька */
    ['conv', 2, 2],    /* лента сходимости: ошибка ∝ 1/√k */
    ['assum', 2, 0]    /* допущения и границы: боты, темп, runaways */
  ];
  function buildHowPanel() {
    /* Wave L2.5 «шпаргалка»: липкое оглавление методики слева (на узких
     * экранах — горизонтальная лента плашек сверху); клик переносит к
     * разделу, разделы получают якоря howsec-0…8. */
    const w = el('div', 'howwrap');
    w.appendChild(el('p', 'dim howlead', t('lab.how.lead')));
    const toc = el('nav', 'howtoc');
    toc.appendChild(el('span', 'howtoc-t', t('lab.how.toc')));
    const body = el('div', 'howbody');
    HOW_TABS.forEach((sec, i) => {
      const box = el('section', 'howsec');
      box.id = 'howsec-' + i;
      const h = el('h4', 'howsec-h');
      h.appendChild(el('span', 'hownum', String(i + 1)));
      h.appendChild(el('span', '', t('lab.how.' + sec[0] + '.t')));
      box.appendChild(h);
      for (let j = 1; j <= sec[1]; j++) box.appendChild(el('p', 'howp', t('lab.how.' + sec[0] + '.p' + j)));
      for (let j = 1; j <= sec[2]; j++) box.appendChild(el('div', 'howf', t('lab.how.' + sec[0] + '.f' + j)));
      body.appendChild(box);
      const a = el('a', 'howtoc-a');
      a.href = '#howsec-' + i;
      a.appendChild(el('span', 'hownum', String(i + 1)));
      a.appendChild(el('span', '', t('lab.how.' + sec[0] + '.t')));
      a.onclick = (ev) => {
        ev.preventDefault();
        const tgt = document.getElementById('howsec-' + i);
        if (tgt) tgt.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      toc.appendChild(a);
    });
    w.appendChild(toc);
    w.appendChild(body);
    w.appendChild(el('p', 'howfoot', t('lab.how.foot')));
    return w;
  }

  function wrap(label, node) { const w = el('label', 'vrow'); w.appendChild(el('span', 'vlabel', label)); w.appendChild(node); return w; }

  /* — приборы: разметка (перестраивается при каждом render) — */
  function buildCabinet() {
    const cab = el('div', 'galcab');
    const top = el('div', 'galcab-top');
    const odo = el('span', 'galodo'); odo.id = 'galodo';
    top.appendChild(odo);
    ['galgP', 'galgCI', 'galgPu'].forEach(id => { const g = el('span', 'galgauge'); g.id = id; top.appendChild(g); });
    cab.appendChild(top);
    const mid = el('div', 'galcab-mid');
    const bGal = el('div', 'galbox');
    bGal.appendChild(el('h4', '', t('lab.g.galTitle')));
    bGal.appendChild(svgEl('svg', { id: 'galSvg', viewBox: '0 0 330 322', width: '330', height: '322' }));
    bGal.appendChild(el('p', 'dim galcap', t('lab.g.galCap')));
    const bCv = el('div', 'galbox galboxwide');
    const ah = (S.lab.hyp || 'h1');
    bCv.appendChild(el('h4', '', t(ah === 'h2' ? 'lab.g.convTitleH2'
      : ah === 'h4' ? 'lab.g.convTitleH4' : ah === 'h5' ? 'lab.g.convTitleH5' : 'lab.g.convTitle')));
    bCv.appendChild(svgEl('svg', { id: 'convSvg', viewBox: '0 0 560 200', width: '560', height: '200' }));
    const cap = el('p', 'dim galcap'); cap.id = 'galconvCap';
    bCv.appendChild(cap);
    mid.appendChild(bGal); mid.appendChild(bCv);
    cab.appendChild(mid);
    const tick = el('div', 'galtick');
    tick.innerHTML = '<span class="tl">' + t('lab.g.tickLabel') + '</span><span id="galtickText">' + t('lab.g.idle') + '</span>';
    cab.appendChild(tick);
    return cab;
  }
  function buildVerdictBox() {
    const ver = el('div', 'galver'); ver.id = 'galver';
    return ver;
  }
  function buildInstruments() {
    CAB = null;
    const g = $('#galSvg'), cv = $('#convSvg'), odo = $('#galodo');
    if (!g || !cv || !odo) return;
    /* доска Гальтона: колышки, желоба, колонки */
    g.innerHTML = '';
    const PEGY = [58, 98, 138, 178, 218], X0 = 165, SP = 46;
    for (let row = 0; row < 5; row++) {
      for (let i = 0; i <= row; i++) {
        g.appendChild(svgEl('circle', { cx: X0 + (i - row / 2) * SP, cy: PEGY[row], r: 3, fill: 'rgba(138,122,98,.9)' }));
      }
    }
    const balls = svgEl('g', {});
    g.appendChild(balls);
    const bars = [], blabels = [];
    for (let i = 0; i < 6; i++) {
      const x = X0 + (i - 2.5) * SP;
      const r = svgEl('rect', {
        x: x - SP / 2 + 2, width: SP - 4, y: 300, height: 0,
        fill: i >= 2 ? 'rgba(65,96,63,.72)' : 'rgba(158,50,38,.55)'
      });
      g.appendChild(r); bars.push(r);
      g.appendChild(svgEl('line', { x1: x - SP / 2, x2: x - SP / 2, y1: 244, y2: 300, stroke: '#8a7a62', 'stroke-width': 1.2 }));
      const lb = svgEl('text', { x: x, y: 314, 'text-anchor': 'middle', 'font-size': 10, fill: '#54483c' });
      lb.textContent = galLabels()[i];
      g.appendChild(lb); blabels.push(lb);
    }
    g.appendChild(svgEl('line', { x1: 8, x2: 322, y1: 300, y2: 300, stroke: '#2b2520', 'stroke-width': 1.6 }));
    /* лента сходимости: сетка 0–70%, линия p̂, серый ДИ, p₀ */
    cv.innerHTML = '';
    for (let v = 0; v <= 70; v += 10) {
      const y = 172 - v * 2;
      cv.appendChild(svgEl('line', { x1: 36, x2: 550, y1: y, y2: y,
        stroke: v === 50 ? 'rgba(138,122,98,.5)' : 'rgba(138,122,98,.2)', 'stroke-width': 1 }));
      const tx = svgEl('text', { x: 4, y: y + 4, 'font-size': 10, fill: '#54483c' });
      tx.textContent = v + '%';
      cv.appendChild(tx);
    }
    const p0ln = svgEl('line', { x1: 36, x2: 550, y1: 172, y2: 172,
      stroke: 'rgba(158,50,38,.75)', 'stroke-width': 1.4, 'stroke-dasharray': '6 5', visibility: 'hidden' });
    cv.appendChild(p0ln);
    const p0tx = svgEl('text', { x: 548, 'text-anchor': 'end', 'font-size': 10, fill: '#9e3226', 'font-style': 'italic' });
    cv.appendChild(p0tx);
    const base = svgEl('polyline', { fill: 'none', stroke: '#8a7a62', 'stroke-width': 1.8, points: '', visibility: 'hidden' });
    cv.appendChild(base);
    const band = svgEl('polygon', { fill: 'rgba(84,72,60,.18)', points: '' });
    cv.appendChild(band);
    const line = svgEl('polyline', { fill: 'none', stroke: '#9e3226', 'stroke-width': 2.2, 'stroke-linejoin': 'round', points: '' });
    cv.appendChild(line);
    /* одометр: пять гравированных ячеек */
    odo.innerHTML = '';
    for (let i = 0; i < 5; i++) odo.appendChild(el('span', 'dgt', '0'));
    odo.appendChild(el('span', 'dlab', t('lab.g.odoLab')));
    const cap = $('#galconvCap');
    if (cap) cap.textContent = t('lab.g.convCap');
    CAB = { bars, blabels, balls, p0ln, p0tx, base, band, line, odo };
  }
  /* границы корзин — доли стартового кошелька ИЗДАНИЯ ОПЫТА (не формы):
   * кат-опыты на рамке основного опыта считаются по его изданию */
  function galBinSetup(edId, nplArg) {
    const cfg = E.EDITIONS[edId || S.lab.editionId];
    if (!cfg) return GAL_EDGES;
    const npl = Math.min(8, Math.max(2, nplArg || S.lab.nPlayers || 4));
    const stake = Array.isArray(cfg.stake) ? cfg.stake[0] : cfg.stake;
    const s0 = Math.max(4, EN.pocketOf(cfg, npl) - stake);
    return [0.4, 0.8, 1.2, 1.6, 2.2].map(k => Math.round(k * s0));
  }
  function galRefreshLabels(edId, npl) {
    GAL_EDGES = galBinSetup(edId, npl);
    if (CAB) galLabels().forEach((l, i) => { CAB.blabels[i].textContent = l; });
  }
  const galY = (p) => Math.max(8, Math.min(184, 172 - p * 200));
  const galX = (k, len) => 36 + (len <= 1 ? 0 : k / (len - 1)) * 514;

  function drawConv(st) {
    if (!CAB) return;
    const pts = st.pts || [];
    const line = [], up = [], dn = [];
    pts.forEach((q, k) => {
      const x = galX(k, pts.length).toFixed(1);
      line.push(x + ',' + galY(q.p).toFixed(1));
      up.push(x + ',' + galY(q.hi).toFixed(1));
      dn.push(x + ',' + galY(q.lo).toFixed(1));
    });
    CAB.line.setAttribute('points', line.join(' '));
    CAB.band.setAttribute('points', up.concat(dn.reverse()).join(' '));
    if (st.p0 != null) {
      const y = galY(st.p0).toFixed(1);
      CAB.p0ln.setAttribute('y1', y); CAB.p0ln.setAttribute('y2', y);
      CAB.p0ln.setAttribute('visibility', 'visible');
      CAB.p0tx.setAttribute('y', Math.max(12, parseFloat(y) - 5).toFixed(1));
      CAB.p0tx.textContent = 'p₀ = ' + Math.round(st.p0 * 100) + '%';
    } else {
      CAB.p0ln.setAttribute('visibility', 'hidden');
      CAB.p0tx.textContent = '';
    }
    const bs = st.ptsB || [];
    if (bs.length > 1) {
      CAB.base.setAttribute('points', bs.map((q, k) => galX(k, bs.length).toFixed(1) + ',' + galY(q.p).toFixed(1)).join(' '));
      CAB.base.setAttribute('visibility', 'visible');
    } else CAB.base.setAttribute('visibility', 'hidden');
    const cap = $('#galconvCap');
    if (cap) cap.textContent = st.hyp === 'h3' ? t('lab.g.convCapH3')
      : (st.hyp === 'h2' ? t('lab.g.convCapH2')
      : st.hyp === 'h4' ? t('lab.g.convCapH4')
      : st.hyp === 'h5' ? t('lab.g.convCapH5') : t('lab.g.convCap'));
  }
  function drawGauges(st) {
    if (!CAB) return;
    const s = ('00000' + Math.min(99999, st.games)).slice(-5);
    for (let i = 0; i < 5; i++) CAB.odo.children[i].textContent = s.charAt(i);
    const gP = $('#galgP'), gCI = $('#galgCI'), gPu = $('#galgPu');
    if (gP) gP.innerHTML = t('lab.g.p') + ' <b>' + pct1(st.p || 0) + '</b>';
    if (gCI) gCI.innerHTML = t('lab.g.ci') + ' <b>[' + pct1(st.lo || 0) + '; ' + pct1(st.hi || 0) + ']</b>';
    if (gPu) gPu.innerHTML = t('lab.g.purse') + ' <b>' + (st.balls ? (st.purseSum / st.balls).toFixed(1) : '—') + '</b>';
  }
  function drawBars(st) {
    if (!CAB) return;
    const max = Math.max(1, Math.max.apply(null, st.bins));
    for (let i = 0; i < 6; i++) {
      const h = st.bins[i] ? 6 + st.bins[i] / max * 46 : 0;
      CAB.bars[i].setAttribute('y', 300 - h);
      CAB.bars[i].setAttribute('height', h);
    }
  }
  function drawTicker(st) {
    const tx = $('#galtickText'); if (!tx) return;
    const r = st.lastRec;
    if (!r) { tx.textContent = t('lab.g.idle'); return; }
    tx.innerHTML = '<b>№' + fmtInt(r.no) + '</b> · ' + t('lab.g.thrUnit') + ' ' + r.throws + ' · ' +
      t('lab.g.purses') + ' ' + r.purses.join(' / ') + ' · ' + t('lab.g.boer') +
      ' <span class="' + (r.net >= 0 ? 'win' : 'lose') + '">' + (r.net > 0 ? '+' : '') + r.net + '</span>';
  }
  function dropBall(idx, count, bins) {
    if (!CAB || !CAB.balls) return;
    const PEGY = [58, 98, 138, 178, 218], X0 = 165, SP = 46, SHIFT = 23;
    const c = svgEl('circle', { r: 4.6, fill: '#9e3226' });
    CAB.balls.appendChild(c);
    /* трасса честная: idx правых падений и (5−idx) левых, порядок перемешан —
       финальная точка попадает ровно в центр колонки idx */
    const dirs = [];
    for (let i = 0; i < idx; i++) dirs.push(-SHIFT);
    for (let i = 0; i < 5 - idx; i++) dirs.push(SHIFT);
    for (let i = dirs.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; const tmp = dirs[i]; dirs[i] = dirs[j]; dirs[j] = tmp; }
    let x = X0;
    const kf = [{ transform: 'translate(' + x + 'px,26px)', offset: 0 }];
    for (let row = 0; row < 5; row++) {
      x += dirs[row];
      kf.push({ transform: 'translate(' + x + 'px,' + (PEGY[row] + 9) + 'px)', offset: (row + 1) / 6 });
    }
    const max = Math.max(1, Math.max.apply(null, bins));
    const top = 300 - (6 + count / max * 46) - 4;
    const bx = X0 + (idx - 2.5) * SP;
    kf.push({ transform: 'translate(' + bx + 'px,' + top + 'px)', offset: 0.94 });
    kf.push({ transform: 'translate(' + bx + 'px,' + top + 'px)', opacity: 0, offset: 1 });
    const an = c.animate(kf, { duration: 700, easing: 'linear' });
    an.onfinish = () => c.remove();
  }
  function restoreCab() {
    const c = S.lab.cab; if (!c || !CAB) return;
    drawGauges(c); drawConv(c); drawBars(c); drawTicker(c);
  }

  /* — протокол опыта (без штампов): только числа и решение — */
  function buildProtocol(P) {
    const H = LAB_HYP[P.hyp], key = 'lab.' + P.hyp;
    const lines = [], txt = [];
    const push = (cls, html, plain) => {
      lines.push('<div class="' + cls + '">' + html + '</div>');
      txt.push(plain != null ? plain : String(html).replace(/<[^>]+>/g, ''));
    };
    push('gv-k', t('lab.p.title', { n: P.runId, num: H.num }));
    push('gv-t', '<b>' + t(key + '.title') + '</b> · ' + t('lab.p.nline', { n: fmtInt(P.n), seed: P.seed, ed: P.editionTitle }));
    push('gv-h', '<b>H₀:</b> ' + t(key + '.h0'), 'H0: ' + t(key + '.h0'));
    push('gv-h', '<b>H₁:</b> ' + t(key + '.h1'), 'H1: ' + t(key + '.h1'));
    if (P.paired) {
      const q = P.paired;
      let seg = 'p̂<sub>A</sub> = <b>' + pct1(P.p) + '</b> · p̂<sub>B</sub> = ' + pct1(q.baseP || 0) +
        ' · Δ = <b>' + ((q.dbar || 0) >= 0 ? '+' : '') + (100 * (q.dbar || 0)).toFixed(1) + '</b> ' + t('lab.p.pp') +
        ' · 95% ' + t('lab.p.ciw') + ' Δ [' + (100 * (q.lo || 0)).toFixed(1) + '; ' + (100 * (q.hi || 0)).toFixed(1) + ']';
      if (q.dpur != null) {
        seg += '<br>Δ ' + t('lab.p.pursed') + ' = <b>' + (q.dpur >= 0 ? '+' : '') + q.dpur.toFixed(1) + '</b> ' +
          ' · 95% [' + (q.dpurLo != null ? q.dpurLo.toFixed(1) : '—') + '; ' + (q.dpurHi != null ? q.dpurHi.toFixed(1) : '—') + ']';
      }
      push('gv-n', seg);
    } else {
      push('gv-n', 'p̂ = <b>' + pct1(P.p) + '</b> · 95% ' + t('lab.p.ci') + ' [' + pct1(P.lo) + '; ' + pct1(P.hi) + ']' +
        ' · p₀ = ' + Math.round(P.p0 * 100) + '%');
    }
    const decKey = H.kind === 'pairedGen' ? (P.rej ? 'lab.p.diffyes' : 'lab.p.diffno')
      : (P.rej ? 'lab.p.rej' : 'lab.p.keep');
    push('gv-d', '<b>' + t(decKey) + '</b>');
    const f = {
      p: pct1(P.p), pa: pct1(P.p), lo: pct1(P.lo), hi: pct1(P.hi),
      purse: P.purseAvg != null ? P.purseAvg.toFixed(1) : '—',
      start: P.start != null ? P.start : '—',
      dpp: ((P.p - (P.p0 || 0)) * 100).toFixed(1),
      pb: pct1(P.paired ? P.paired.baseP : 0),
      ddpp: (100 * (P.paired ? P.paired.dbar : 0)).toFixed(1),
      dlo: P.paired ? (100 * (P.paired.lo || 0)).toFixed(1) : '0.0',
      dhi: P.paired ? (100 * (P.paired.hi || 0)).toFixed(1) : '0.0',
      dpur: P.paired && P.paired.dpur != null ? ((P.paired.dpur >= 0 ? '+' : '') + P.paired.dpur.toFixed(1)) : '—'
    };
    push('gv-h gvfind', t(key + (P.rej ? '.vyes' : '.vno'), f));
    push('gv-m', t(key + '.metric') + ' · ' + t('lab.p.repro', { v: EN.ENGINE_VERSION }));
    return { lines, txt };
  }
  function showVerdict(P) {
    const ver = $('#galver'); if (!ver) return;
    const bp = buildProtocol(P);
    ver.innerHTML = bp.lines.join('');
    const btns = el('div', 'gv-btns');
    const stem = 'boerenschroom-protocol-' + P.runId + '-' + P.editionId + '-n' + P.n;
    const mk = (label, fn) => { const b = el('button', 'btn', label); b.onclick = fn; return b; };
    btns.appendChild(mk(t('lab.export'), () => downloadFile(stem + '.json',
      JSON.stringify({ protocol: P, lab: S.lab.res }, null, 2), 'application/json')));
    btns.appendChild(mk(t('lab.exportCsv'), () => downloadFile(stem + '.csv',
      '\ufeff' + protocolCsv(P, S.lab.res), 'text/csv')));
    btns.appendChild(mk(t('lab.p.png'), () => ribbonPng(P)));
    const cpBtn = mk(t('lab.p.copy'), () => copyProtocol(P, cpBtn));
    btns.appendChild(cpBtn);
    ver.appendChild(btns);
    ver.classList.add('open');
  }
  function protocolCsv(P, m) {
    const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
    const L = ['section,item,value'];
    const put = (a, b, v) => L.push(q(a) + ',' + q(b) + ',' + v);
    put('protocol', 'experiment', LAB_HYP[P.hyp].num + ' ' + t('lab.' + P.hyp + '.title'));
    put('protocol', 'edition', P.editionId);
    put('protocol', 'seed base', P.seed);
    put('protocol', 'games n', P.n);
    put('protocol', 'phat', (P.p || 0).toFixed(4));
    put('protocol', 'ci95 lo', (P.lo || 0).toFixed(4));
    put('protocol', 'ci95 hi', (P.hi || 0).toFixed(4));
    put('protocol', 'p0', P.p0 != null ? P.p0 : '');
    put('protocol', 'decision', P.rej ? 'H0 rejected' : 'H0 not rejected');
    if (m && m.paired) {
      put('paired', 'delta', m.paired.dbar.toFixed(4));
      put('paired', 'delta ci lo', m.paired.lo.toFixed(4));
      put('paired', 'delta ci hi', m.paired.hi.toFixed(4));
      put('paired', 'base share', m.paired.baseP.toFixed(4));
    }
    ['farmerWinRate', 'farmerLastRate', 'farmerAvgFinal', 'officialAvgFinal', 'throwsAvg',
      'farmerCompAvg', 'farmerTaxAvg', 'farmerNetAvg', 'endgameRate'].forEach(k => {
      if (m && m[k] != null) put('lab', k, typeof m[k] === 'number' ? m[k].toFixed(4) : m[k]);
    });
    return L.join('\r\n');
  }
  function copyProtocol(P, btn) {
    const txt = buildProtocol(P).txt.join('\n');
    const ok = () => {
      if (!btn) return;
      const old = btn.textContent;
      btn.textContent = t('lab.p.copied');
      setTimeout(() => { btn.textContent = old; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, () => fallbackCopy(txt, ok));
    else fallbackCopy(txt, ok);
  }
  function fallbackCopy(txt, ok) {
    try {
      const ta = document.createElement('textarea');
      ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta); ok();
    } catch (e) { /* clipboard unavailable */ }
  }
  function ribbonPng(P) {
    const cv = $('#convSvg'); if (!cv) return;
    try {
      const xml = new XMLSerializer().serializeToString(cv);
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas'); c.width = 1120; c.height = 480;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#f7f1df'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 30, 1120, 400);
        ctx.fillStyle = '#2b2520'; ctx.font = '700 26px Georgia, serif';
        ctx.fillText('Boerenschroom · ' + t('lab.' + P.hyp + '.title') + ' · n = ' + P.n, 24, 42);
        ctx.font = 'italic 20px Georgia, serif'; ctx.fillStyle = '#54483c';
        ctx.fillText('p̂ = ' + pct1(P.p) + ' · 95% [' + pct1(P.lo) + '; ' + pct1(P.hi) + '] · ' +
          t(P.rej ? 'lab.p.rej' : 'lab.p.keep'), 24, 470);
        downloadFile('boerenschroom-ribbon-' + P.runId + '.png', c.toDataURL('image/png'), 'image/png');
      };
      img.onerror = () => { /* decorative export — never fatal */ };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
    } catch (e) { /* decorative export — never fatal */ }
  }

  /* — прогон опыта: чанки реального движка + приборы —
   * hyp задаётся явно ('h1' — витрина, 'h2'…'h5' — кат). Рамка серии:
   * кат-опыт с включённым тумблером «на базе основного опыта» наследует
   * издание/стол/объём/сид выполненного Опыта I — вся серия на одних партиях. */
  function runLab(hypKey) {
    if (S.lab.running) return;
    const hyp = hypKey || S.lab.hyp || 'h1';
    const H = LAB_HYP[hyp];
    if (!H) return;
    S.lab.hyp = hyp;
    S.lab.running = true;
    /* база опыта: рамка основного опыта или текущая форма */
    const frameOk = S.lab.frame && S.lab.frame.editionId && E.EDITIONS[S.lab.frame.editionId];
    const frame = (hyp !== 'h1' && S.lab.attach && S.lab.attach[hyp] !== false && frameOk) ? S.lab.frame : null;
    const edId = frame ? frame.editionId : S.lab.editionId;
    const npl = frame ? frame.nPlayers : Math.min(8, Math.max(2, S.lab.nPlayers || 4));
    const games = frame ? frame.games : Math.min(50000, Math.max(100, S.lab.games || 2000));
    const seed = frame ? frame.seed : (S.seed || 1840);
    const trig = frame ? (frame.trigger || 'edition') : (S.lab.trigger || 'edition');
    const base = E.EDITIONS[edId];
    const effTrig = (tt) => (tt && tt !== 'edition') ? tt
      : (base.boerenschroom && base.boerenschroom.trigger) || 'bothLetters';
    const mkTrig = (tt) => {
      const c = JSON.parse(JSON.stringify(base));
      if (tt && tt !== 'edition') {
        c.boerenschroom = c.boerenschroom || { effect: 'taxLevel+1', announcer: 5 };
        c.boerenschroom.trigger = tt;
      }
      return c;
    };
    /* плечо A: рамка/форма; для Опыта V — «Деловые» боты */
    const cfg1 = mkTrig(trig);
    if (hyp === 'h5') cfg1.botDifficulty = 'normal';
    let cfgL = cfg1, cfgB = null;
    if (H.kind === 'paired') {
      /* Опыт III: каноническое A/B чтения оговорки — оба плеча pinned */
      cfgL = mkTrig('letteredNiet');
      cfgB = mkTrig('bothLetters');
    } else if (hyp === 'h4') {
      /* Опыт IV: A против выбранного плеча B — тот же триггер запрещён */
      const trigB = S.lab.ivB || 'bothLetters';
      if (effTrig(trig) === effTrig(trigB)) {
        S.lab.running = false;
        const prog0 = $('#labprog');
        if (prog0) prog0.textContent = t('lab.h4.same');
        return;
      }
      cfgB = mkTrig(trigB);
    } else if (hyp === 'h5') {
      /* Опыт V: «Деловые» (normal) против выбранной рассудительности */
      cfgB = mkTrig(trig);
      cfgB.botDifficulty = S.lab.vB || 'hard';
    }
    const speed = S.lab.speed || 100;
    const startPurse = (() => {
      const stake = Array.isArray(base.stake) ? base.stake[0] : base.stake;
      return Math.max(0, EN.pocketOf(base, npl) - stake);
    })();
    galRefreshLabels(edId, npl);
    const CHUNK = speed === 1 ? 12 : (speed === 100 ? 60 : 2000);
    const DELAY = speed === 1 ? 110 : (speed === 100 ? 45 : 0);
    S.lab.progPct = 0;
    [].slice.call(document.querySelectorAll('.labrunbtn')).forEach((b) => { b.disabled = true; });
    const mainBtn = document.querySelector('.galsealrow .labrunbtn');
    if (mainBtn) mainBtn.textContent = t('lab.g.busy');
    const ver = $('#galver');
    if (ver) { ver.classList.remove('open'); ver.innerHTML = ''; }
    buildInstruments();
    /* на узких экранах приборы стоят ниже шторки — после запуска из
     * шторки сами подводим их к глазам */
    if (window.matchMedia && window.matchMedia('(max-width: 1100px)').matches) {
      const cab = document.querySelector('.galcab');
      if (cab) setTimeout(() => cab.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    }
    const st = {
      hyp, kind: H.kind,
      p0: H.kind === 'first' ? 1 / npl : (H.kind === 'share' ? 0.5 : null),
      games: 0, win: 0, purseSum: 0, balls: 0,
      bins: [0, 0, 0, 0, 0, 0], pts: [], ptsB: [],
      dsum: 0, dsum2: 0, dn: 0, baseWin: 0, baseN: 0,
      dpsum: 0, dpsum2: 0, dpn: 0,
      lastRec: null, newRecs: [],
      speed, npl, seed, editionId: edId, done: 0,
      runId: ++LAB_RUNS
    };
    const parts = [], partsB = [];
    function batchUpdate() {
      const n = st.games;
      const w = EN.wilson(st.win, n);
      st.p = n ? st.win / n : 0; st.lo = w[0]; st.hi = w[1];
      st.pts.push({ p: st.p, lo: st.lo, hi: st.hi });
      if (H.kind === 'paired' || H.kind === 'pairedGen') st.ptsB.push({ p: st.baseN ? st.baseWin / st.baseN : 0 });
      drawGauges(st); drawConv(st); drawBars(st); drawTicker(st);
      /* шарик за кошелёк крестьянина из свежих партий (кино-режимы) */
      if (st.speed !== 9999) {
        const balls = [];
        st.newRecs.slice(0, 2).forEach(r => r.purses.forEach(p => balls.push(p)));
        balls.slice(0, 4).forEach((p, i) => setTimeout(() => dropBall(gbin(p), st.bins[gbin(p)], st.bins), i * 90));
      }
      /* снапшот: вкладки можно переключать посреди опыта */
      S.lab.cab = {
        hyp: st.hyp, p0: st.p0, games: st.games, p: st.p, lo: st.lo, hi: st.hi,
        bins: st.bins.slice(), pts: st.pts.slice(), ptsB: st.ptsB.slice(),
        purseSum: st.purseSum, balls: st.balls, lastRec: st.lastRec
      };
    }
    function step() {
      const off = st.done;
      const n = Math.min(CHUNK, games - off);
      st.newRecs = [];
      const buf = [];
      let mi = 0;
      parts.push(EN.simulate(cfgL, npl, n, (seed + off * 7919) >>> 0, null, (rec) => {
        rec.no = off + mi + 1; mi++;
        st.games++; st.win += H.kind === 'first' ? rec.first : rec.win;
        st.purseSum += rec.purses.reduce((a, b) => a + b, 0);
        st.balls += rec.purses.length;
        rec.purses.forEach(p => { st.bins[gbin(p)]++; });
        st.lastRec = rec; st.newRecs.push(rec);
        if (H.kind === 'paired' || H.kind === 'pairedGen') buf.push(rec);
      }, off));
      if (H.kind === 'paired' || H.kind === 'pairedGen') {
        let li = 0;
        partsB.push(EN.simulate(cfgB, npl, n, (seed + off * 7919) >>> 0, null, (rec) => {
          const recA = buf[li++] || { win: 0, purses: [0] };
          const d = recA.win - rec.win;
          st.dsum += d; st.dsum2 += d ? 1 : 0; st.dn++;
          st.baseWin += rec.win; st.baseN++;
          /* парная разница среднего кошелька крестьянина (для Опытов IV/V) */
          if (H.kind === 'pairedGen') {
            const pa = recA.purses.reduce((a, b) => a + b, 0) / (recA.purses.length || 1);
            const pb = rec.purses.reduce((a, b) => a + b, 0) / (rec.purses.length || 1);
            const dd = pa - pb;
            st.dpsum += dd; st.dpsum2 += dd * dd; st.dpn++;
          }
        }, off));
      }
      st.done = off + n;
      S.lab.progPct = Math.round(100 * st.done / games);
      const prog = $('#labprog');
      if (prog) prog.textContent = t('lab.running', { pct: S.lab.progPct });
      batchUpdate();
      if (st.done < games) setTimeout(step, DELAY);
      else finishLab();
    }
    function finishLab() {
      const m = mergeLab(parts, games, cfg1);
      if (H.kind === 'pairedGen') m.base = mergeLab(partsB, games, cfgB);
      /* решение опыта: интервал против p₀, Δ против нуля (парные), Δ ≠ 0 (IV/V) */
      let rej;
      if (H.kind === 'paired' || H.kind === 'pairedGen') {
        const dn = st.dn, dbar = dn ? st.dsum / dn : 0;
        const varD = dn > 1 ? Math.max(0, (st.dsum2 - dn * dbar * dbar) / (dn - 1)) : 0;
        const se = Math.sqrt(varD / (dn || 1));
        const dlo = dbar - 1.96 * se, dhi = dbar + 1.96 * se;
        m.paired = { dn, dbar, lo: dlo, hi: dhi, baseP: st.baseN ? st.baseWin / st.baseN : 0 };
        if (H.kind === 'pairedGen' && st.dpn) {
          const dbar2 = st.dpsum / st.dpn;
          const varD2 = st.dpn > 1 ? Math.max(0, (st.dpsum2 - st.dpn * dbar2 * dbar2) / (st.dpn - 1)) : 0;
          const se2 = Math.sqrt(varD2 / st.dpn);
          m.paired.dpur = dbar2;
          m.paired.dpurLo = dbar2 - 1.96 * se2;
          m.paired.dpurHi = dbar2 + 1.96 * se2;
        }
        rej = H.kind === 'paired' ? (dhi < 0) : (dhi < 0 || dlo > 0);   // III: Δ<0 · IV/V: Δ≠0
      } else if (H.rejDir === 'above') rej = st.lo > st.p0;
      else rej = st.hi < st.p0;
      S.lab.running = false;
      S.lab.res = m;
      S.lab.protocol = {
        hyp, runId: st.runId, n: st.games, p: st.p, lo: st.lo, hi: st.hi,
        p0: st.p0, rej, seed, editionId: st.editionId,
        /* год издания всегда в подписи: «1918 · Boerenschroom (Bavaria)» */
        editionTitle: (EDITION_YEAR[st.editionId] ? EDITION_YEAR[st.editionId] + ' · ' : '') + base.title,
        start: startPurse,
        purseAvg: st.balls ? st.purseSum / st.balls : null,
        paired: m.paired || null
      };
      /* рамка серии: Опыт I запоминает базу для «на базе основного опыта» */
      if (hyp === 'h1') {
        S.lab.frame = { editionId: edId, nPlayers: npl, games, seed, trigger: trig };
      }
      /* реестр протоколов: каждый выполненный опыт дописывает сводный лист */
      regAdd({
        runId: st.runId, hyp, ts: new Date().toISOString(),
        attach: hyp === 'h1' ? false : !!frame,
        config: {
          editionId: edId,
          editionTitle: (EDITION_YEAR[edId] ? EDITION_YEAR[edId] + ' · ' : '') + base.title,
          nPlayers: npl, games, seed,
          trigger: H.kind === 'paired' ? 'letteredNiet' : trig,
          triggerB: hyp === 'h4' ? (S.lab.ivB || 'bothLetters') : undefined,
          diffA: hyp === 'h5' ? 'normal' : undefined,
          diffB: hyp === 'h5' ? (S.lab.vB || 'hard') : undefined,
          base: hyp === 'h1' ? 'form' : (frame ? 'frame' : 'form')
        },
        protocol: S.lab.protocol, res: m
      });
      [].slice.call(document.querySelectorAll('.labrunbtn')).forEach((b) => { b.disabled = false; });
      const mainBtn2 = document.querySelector('.galsealrow .labrunbtn');
      if (mainBtn2) mainBtn2.textContent = t('lab.run');
      const prog = $('#labprog');
      if (prog) prog.textContent = t('lab.g.done');
      showVerdict(S.lab.protocol);
      renderLabResult(m);
      maybeSave();
    }
    step();
  }
  function mergeLab(parts, games, cfg) {
    const m = { games, edition: cfg.id, winByRole: {}, roles: (cfg.roles || []).slice() };
    /* count-type metrics: plain sum over chunks */
    ['farmerLast', 'farmerBothBottom', 'farmerBelowStart', 'farmerWin', 'runaways'].forEach(k => {
      m[k] = parts.reduce((a, p) => a + (p[k] || 0), 0);
    });
    /* per-game averages / rates: weight by chunk size */
    ['ontvangerIncomeAvg', 'taxesAvg', 'schroomAvg', 'throwsAvg', 'endgameRate',
      'taxLevelEnd', 'farmerAvgFinal', 'officialAvgFinal',
      'farmerCompAvg', 'farmerTaxAvg', 'farmerNetAvg',
      'farmerNetShortAvg', 'farmerNetLongAvg', 'farmerNetLongShare'].forEach(k => {
      m[k] = parts.reduce((a, p) => a + (p[k] || 0) * p.games, 0) / games;
    });
    m.farmerLastRate = m.farmerLast / games;
    m.farmerBothBottomRate = m.farmerBothBottom / games;
    m.farmerBelowStartRate = m.farmerBelowStart / games;
    m.farmerWinRate = m.farmerWin / games;
    m.throwsHist = {};
    parts.forEach(p => Object.keys(p.throwsHist || {}).forEach(k => { m.throwsHist[k] = (m.throwsHist[k] || 0) + p.throwsHist[k]; }));
    parts.forEach(p => Object.keys(p.winByRole || {}).forEach(k => { m.winByRole[k] = (m.winByRole[k] || 0) + p.winByRole[k]; }));
    /* per-card holder stats + winner profile */
    m.holderGames = {}; m.holderWins = {}; m.purseSum = {}; m.winnerCardsHist = {};
    parts.forEach(p => {
      Object.keys(p.holderGames || {}).forEach(k => { m.holderGames[k] = (m.holderGames[k] || 0) + p.holderGames[k]; });
      Object.keys(p.holderWins || {}).forEach(k => { m.holderWins[k] = (m.holderWins[k] || 0) + p.holderWins[k]; });
      Object.keys(p.purseSum || {}).forEach(k => { m.purseSum[k] = (m.purseSum[k] || 0) + p.purseSum[k]; });
      Object.keys(p.winnerCardsHist || {}).forEach(k => { m.winnerCardsHist[k] = (m.winnerCardsHist[k] || 0) + p.winnerCardsHist[k]; });
    });
    m.winnerCardsAvg = Object.keys(m.winnerCardsHist)
      .reduce((a, k) => a + k * m.winnerCardsHist[k], 0) / (games || 1);
    return m;
  }
  function renderLabResult(m) {
    const out = $('#labout'); if (!out) return;
    out.innerHTML = '';
    /* импортированные записи хранят только метрики: протокол показан выше,
     * а детальные таблицы требуют полных данных прогона */
    if (!m || !m.holderGames) return;
    const grid = el('div', 'labgrid');
    const pct = (x) => (100 * x).toFixed(1) + '%';
    const add = (label, val) => { const c = el('div', 'labcell'); c.innerHTML = '<div class="labval">' + val + '</div><div class="lablab">' + label + '</div>'; grid.appendChild(c); };
    add(t('lab.metric.farmerLast'), pct(m.farmerLastRate));
    add(t('lab.metric.farmerBothBottom'), pct(m.farmerBothBottomRate));
    add(t('lab.metric.farmerBelowStart'), pct(m.farmerBelowStartRate));
    add(t('lab.metric.farmerAvgFinal'), m.farmerAvgFinal.toFixed(1));
    add(t('lab.metric.officialAvgFinal'), m.officialAvgFinal.toFixed(1));
    add(t('lab.metric.ontvangerIncome'), m.ontvangerIncomeAvg.toFixed(1));
    add(t('lab.metric.schroomAvg'), m.schroomAvg.toFixed(2));
    add(t('lab.metric.throwsAvg'), m.throwsAvg.toFixed(0));
    add(t('lab.metric.endgameRate'), pct(m.endgameRate));
    if (m.runaways) add(t('lab.metric.runaways'), m.runaways + ' · ' + pct(m.runaways / Math.max(1, m.games)));
    out.appendChild(el('div', 'dim', 'n = ' + m.games + (m.runaways ? ' (+' + m.runaways + ' runaway)' : '') + ' · ' + m.edition));
    if (m.paired) out.appendChild(el('div', 'dim', gloss(t('lab.pairedNote', {
      pb: pct1(m.paired.baseP), d: (100 * m.paired.dbar).toFixed(1)
    }))));
    out.appendChild(grid);

    /* ---- farmer money flows: why the peasants win/lose ---- */
    const flow = el('div', 'winssec');
    flow.appendChild(el('h3', 'gal-title', t('lab.farmerNet')));
    const fchips = el('div', 'winschips');
    fchips.appendChild(el('span', 'winschip', '<b>+' + (m.farmerCompAvg || 0).toFixed(1) + '</b> ' + t('lab.farmerComp')));
    fchips.appendChild(el('span', 'winschip', '<b>−' + (m.farmerTaxAvg || 0).toFixed(1) + '</b> ' + t('lab.farmerTax')));
    const netv = (m.farmerNetAvg || 0);
    fchips.appendChild(el('span', 'winschip' + (netv < 0 ? ' boer' : ''), '<b>' + (netv > 0 ? '+' : '') + netv.toFixed(1) + '</b> ' + t('lab.farmerNet')));
    const shv = (m.farmerNetShortAvg || 0), lv = (m.farmerNetLongAvg || 0);
    fchips.appendChild(el('span', 'winschip', '<b>' + (shv > 0 ? '+' : '') + shv.toFixed(1) + '</b> ' + t('lab.farmerShort')));
    fchips.appendChild(el('span', 'winschip' + (lv < 0 ? ' boer' : ''), '<b>' + (lv > 0 ? '+' : '') + lv.toFixed(1) + '</b> ' + t('lab.farmerLong')));
    flow.appendChild(fchips);
    flow.appendChild(el('div', 'dim', t('lab.farmerFlowCap')));
    out.appendChild(flow);

    /* ---- WHO WINS? per-card holder statistics (lab v2) ---- */
    const winsSec = el('div', 'winssec');
    winsSec.appendChild(el('h3', 'gal-title', t('lab.byCard')));
    winsSec.appendChild(el('div', 'dim', t('lab.byCardCap')));

    /* summary chips: the farmer's chances, winner profile */
    const chips = el('div', 'winschips');
    const chip = (label, val, cls) => {
      chips.appendChild(el('span', 'winschip' + (cls ? ' ' + cls : ''),
        '<b>' + val + '</b> ' + label));
    };
    chip(t('lab.farmerWin'), pct(m.farmerWinRate || 0), 'boer');
    chip(t('lab.winnerCards'), (m.winnerCardsAvg || 0).toFixed(2));
    winsSec.appendChild(chips);

    /* the table: one row per card №1–№8 */
    const tbl = el('table', 'cardwins');
    tbl.innerHTML = '<tr><th>' + t('lab.cardHead') + '</th><th>' + t('lab.winHead') + '</th><th>' +
      t('lab.purseHead') + '</th><th></th></tr>';
    const roles = m.roles || [];
    /* bars are on an ABSOLUTE 0–100 % scale — the leader is NOT stretched
     * to full width; 100 % = “wins every game it was held” */
    for (let c = 1; c <= 8; c++) {
      const hg = m.holderGames[c] || 0;
      const hw = m.holderWins[c] || 0;
      const rate = hg ? hw / hg : 0;
      const avgPurse = hg ? (m.purseSum[c] || 0) / hg : null;
      const roleName = roles[c - 1] || (E.CARDS[c - 1] ? E.CARDS[c - 1].nl : '№' + c);
      const isBoer = c >= 7;
      const w = Math.min(100, 100 * rate);
      const tr = el('tr', isBoer ? 'boer-row' : '');
      tr.innerHTML =
        '<td class="cw-card"><span class="cw-n' + (isBoer ? ' boer' : '') + '">№' + c + '</span> ' +
        '<span class="cw-role">' + roleName + '</span></td>' +
        '<td class="cw-rate">' + (hg ? pct(rate) : '—') + (hg ? '<span class="cw-sub"> (' + hw + '/' + hg + ')</span>' : '') + '</td>' +
        '<td class="cw-purse">' + (avgPurse != null ? avgPurse.toFixed(1) : '—') + '</td>' +
        '<td class="cw-bar"><span class="winbar-track"><span class="winbar-fill' + (isBoer ? ' boer' : '') + '" style="width:' + w + '%"></span></span></td>';
      tbl.appendChild(tr);
    }
    const tblScroll = el('div', 'tablescroll');
    tblScroll.appendChild(tbl);
    winsSec.appendChild(tblScroll);
    winsSec.appendChild(el('div', 'dim', t('lab.byCardLegend')));
    out.appendChild(winsSec);

    /* canvas: distribution of game length (throws per game) */
    if (m.throwsHist && Object.keys(m.throwsHist).length) {
      const chart = el('div', 'labchartwrap');
      chart.appendChild(el('h3', 'gal-title', t('lab.histTitle')));
      const cv = el('canvas', 'labhist');
      cv.width = 860; cv.height = 220;
      chart.appendChild(cv);
      chart.appendChild(el('div', 'dim', t('lab.histCap', { n: m.games })));
      out.appendChild(chart);
      drawThrowsHist(cv, m.throwsHist);
    }

    const btns = el('div', 'btnrow');
    const exp = el('button', 'btn', t('lab.export'));
    exp.onclick = () => downloadFile(
      'boerenschroom-lab-' + m.edition + '-n' + m.games + '.json',
      JSON.stringify(m, null, 2), 'application/json');
    const csv = el('button', 'btn', t('lab.exportCsv'));
    csv.onclick = () => {
      const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
      const lines = ['metric,value'];
      ['games', 'farmerLastRate', 'farmerBothBottomRate', 'farmerBelowStartRate',
        'farmerAvgFinal', 'officialAvgFinal', 'ontvangerIncomeAvg', 'taxesAvg',
        'schroomAvg', 'throwsAvg', 'endgameRate', 'taxLevelEnd',
        'farmerCompAvg', 'farmerTaxAvg', 'farmerNetAvg',
        'farmerNetShortAvg', 'farmerNetLongAvg', 'farmerNetLongShare'].forEach(k => {
        lines.push(q(k) + ',' + (typeof m[k] === 'number' ? m[k] : q(m[k])));
      });
      Object.keys(m.winByRole).sort().forEach(k => lines.push(q('wins ' + k) + ',' + m.winByRole[k]));
      for (let c = 1; c <= 8; c++) {
        const hg = m.holderGames[c] || 0;
        lines.push(q('holder wins card' + c) + ',' + (m.holderWins[c] || 0));
        lines.push(q('holder games card' + c) + ',' + hg);
        lines.push(q('holder avg purse card' + c) + ',' + (hg ? ((m.purseSum[c] || 0) / hg).toFixed(2) : ''));
      }
      lines.push(q('farmer win rate') + ',' + (m.farmerWinRate || 0).toFixed(4));
      lines.push(q('winner cards avg') + ',' + (m.winnerCardsAvg || 0).toFixed(3));
      Object.keys(m.throwsHist || {}).sort((a, b) => a - b).forEach(k => lines.push(q('hist throws=' + k) + ',' + m.throwsHist[k]));
      downloadFile('boerenschroom-lab-' + m.edition + '-n' + m.games + '.csv',
        '\ufeff' + lines.join('\r\n'), 'text/csv');
    };
    btns.appendChild(exp); btns.appendChild(csv);
    out.appendChild(btns);
  }

  function drawThrowsHist(cv, hist) {
    const ctx = cv.getContext('2d');
    const W = cv.width, H = cv.height;
    const dpr = window.devicePixelRatio || 1;
    if (dpr !== 1) { cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr); cv.style.width = W + 'px'; cv.style.height = H + 'px'; }
    const keys = Object.keys(hist).map(Number).sort((a, b) => a - b);
    const x0 = 46, x1 = W - 16, y1 = H - 34, y0 = 12;
    const lo = Math.max(0, keys[0] - 2), hi = keys[keys.length - 1] + 2;
    const maxV = Math.max.apply(null, keys.map(k => hist[k]));
    const ink = getComputedStyle(document.body).getPropertyValue('--ink').trim() || '#2b2520';
    const green = getComputedStyle(document.body).getPropertyValue('--green').trim() || '#41603f';
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = ink; ctx.fillStyle = ink;
    ctx.lineWidth = 1;
    /* axes */
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
    /* y ticks */
    ctx.font = '11px Georgia, serif'; ctx.textAlign = 'right';
    [0, maxV / 2, maxV].forEach(v => {
      const y = y1 - (y1 - y0) * v / maxV;
      ctx.fillText(String(Math.round(v)), x0 - 5, y + 4);
      ctx.strokeStyle = ink; ctx.globalAlpha = 0.25;
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
      ctx.globalAlpha = 1;
    });
    /* bars */
    const bw = (x1 - x0) / (hi - lo + 1);
    ctx.fillStyle = green;
    keys.forEach(k => {
      const x = x0 + (k - lo) * bw;
      const h = (y1 - y0) * hist[k] / maxV;
      ctx.fillRect(x + 1, y1 - h, Math.max(1.5, bw - 2), h);
    });
    /* x labels */
    ctx.fillStyle = ink; ctx.textAlign = 'center';
    [lo, Math.round((lo + hi) / 2), hi].forEach(k => {
      ctx.fillText(String(k), x0 + (k - lo) * bw, y1 + 16);
    });
    ctx.textAlign = 'left';
    ctx.fillText(t('lab.histX'), x1 - 70, y1 + 30);
  }

  function downloadFile(name, content, type) {
    const a = document.createElement('a');
    if (typeof content === 'string' && content.slice(0, 5) === 'data:') a.href = content;   // PNG и др. готовые data-URL
    else a.href = URL.createObjectURL(new Blob([content], { type: type }));
    a.download = name;
    a.click();
  }

  /* ---------------- Wave L2: кат «Дальнейшие опыты» II–V ---------------- */
  const FOLD_EXPS = ['h2', 'h3', 'h4', 'h5'];
  function buildFold() {
    const w = el('div', 'foldwrap');
    const bar = el('button', 'foldbar');
    bar.type = 'button';
    bar.appendChild(el('span', 'fb-t', t('lab.fold.title')));
    const reg = loadLabReg();
    const doneN = FOLD_EXPS.filter(h => reg.some(r => r.hyp === h)).length;
    bar.appendChild(el('span', 'fb-n', t('lab.fold.count', { n: doneN, total: FOLD_EXPS.length })));
    bar.appendChild(el('span', 'fb-ch', S.lab.fold ? '▸' : '▾'));
    bar.onclick = () => { S.lab.fold = !S.lab.fold; render(); };
    w.appendChild(bar);
    if (S.lab.fold) return w;
    const body = el('div', 'foldbody');
    FOLD_EXPS.forEach(h => body.appendChild(buildFoldCard(h)));
    w.appendChild(body);
    w.appendChild(el('p', 'dim foldnote', t('lab.fold.note')));
    return w;
  }
  function buildFoldCard(h) {
    const H = LAB_HYP[h];
    const card = el('div', 'foldcard');
    const head = el('div', 'fc-head');
    head.appendChild(el('span', 'fc-num', H.num));
    const ht = el('div', 'fc-tt');
    ht.appendChild(el('span', 'fc-title', t('lab.' + h + '.title')));
    ht.appendChild(el('span', 'fc-short', t('lab.' + h + '.short')));
    head.appendChild(ht);
    card.appendChild(head);
    card.appendChild(el('p', 'fc-h0', 'H₀: ' + t('lab.' + h + '.h0')));
    /* тумблер «на базе основного опыта»: рамка серии от Опыта I */
    const fr = S.lab.frame;
    const on = S.lab.attach && S.lab.attach[h] !== false;
    const attRow = el('label', 'fc-attach' + (fr ? '' : ' noframe'));
    const att = el('input'); att.type = 'checkbox'; att.checked = on;
    if (!fr) att.disabled = true;
    att.onchange = () => { S.lab.attach[h] = att.checked; maybeSave(); };
    attRow.appendChild(att);
    attRow.appendChild(el('span', '', t(fr ? 'lab.fold.attach' : 'lab.fold.noframe')));
    card.appendChild(attRow);
    /* плечо B для строгих парных опытов IV/V */
    if (h === 'h4' || h === 'h5') {
      const bRow = el('label', 'vrow fc-brow');
      bRow.appendChild(el('span', 'vlabel', t(h === 'h4' ? 'lab.h4.b' : 'lab.h5.b')));
      const bs = el('select', 'input');
      const opts = h === 'h4'
        ? [['letteredNiet', 'lab.trigLettered'], ['bothLetters', 'lab.trigBoth'], ['edition', 'lab.trigEdition']]
        : [['hard', 'lab.h5.hard'], ['easy', 'lab.h5.easy']];
      const cur = h === 'h4' ? (S.lab.ivB || 'bothLetters') : (S.lab.vB || 'hard');
      opts.forEach(pair => {
        const o = el('option', '', t(pair[1])); o.value = pair[0];
        if (cur === pair[0]) o.selected = true;
        bs.appendChild(o);
      });
      bs.onchange = () => { if (h === 'h4') S.lab.ivB = bs.value; else S.lab.vB = bs.value; };
      bRow.appendChild(bs);
      card.appendChild(bRow);
      card.appendChild(el('p', 'fc-note', t(h === 'h4' ? 'lab.h4.note' : 'lab.h5.note')));
    }
    /* последний протокол этого опыта — короткая строка статуса */
    const rec = loadLabReg().filter(r => r.hyp === h).sort((a, b) => b.runId - a.runId)[0];
    if (rec && rec.protocol) {
      const q = rec.protocol;
      const isGen = H.kind === 'pairedGen';
      const stat = q.paired
        ? 'Δ = ' + ((100 * q.paired.dbar) >= 0 ? '+' : '') + (100 * q.paired.dbar).toFixed(1) + ' ' + t('lab.p.pp') +
          ' [' + (100 * q.paired.lo).toFixed(1) + '; ' + (100 * q.paired.hi).toFixed(1) + ']'
        : 'p̂ = ' + pct1(q.p) + ' [' + pct1(q.lo) + '; ' + pct1(q.hi) + ']';
      const dec = t(isGen ? (q.rej ? 'lab.p.diffyes' : 'lab.p.diffno') : (q.rej ? 'lab.p.rej' : 'lab.p.keep'));
      card.appendChild(el('p', 'fc-last', t('lab.fold.last', { n: rec.runId }) + ' ' + stat + ' · ' + dec));
    }
    const btnRow = el('div', 'fc-btnrow');
    const rb = el('button', 'labrunbtn small', t('lab.fold.run'));
    rb.disabled = !!S.lab.running;
    rb.onclick = () => runLab(h);
    btnRow.appendChild(rb);
    card.appendChild(btnRow);
    return card;
  }

  /* ---------------- Wave L2: вкладка «Протоколы» — сводный лист ---------------- */
  /* метрики прогона для листа/сравнения: округление до 4 знаков */
  function metricsOf(m) {
    if (!m) return null;
    const o = {};
    ['games', 'farmerWinRate', 'farmerAvgFinal', 'officialAvgFinal', 'farmerNetAvg',
      'farmerCompAvg', 'farmerTaxAvg', 'taxesAvg', 'ontvangerIncomeAvg', 'throwsAvg',
      'schroomAvg', 'endgameRate', 'farmerLastRate', 'farmerBelowStartRate',
      'farmerBothBottomRate', 'taxLevelEnd', 'winnerCardsAvg'
    ].forEach(k => { if (m[k] != null) o[k] = Math.round(m[k] * 1e4) / 1e4; });
    if (m.runaways) o.runaways = m.runaways;
    return o;
  }
  function sheetJson() {
    return JSON.stringify({
      sheet: 'boerenschroom-lab-sheet', version: 1,
      engine: EN.ENGINE_VERSION, exportedAt: new Date().toISOString(),
      lang: T.getLang(),
      series: loadLabReg().map(rec => ({
        runId: rec.runId, hyp: rec.hyp,
        num: LAB_HYP[rec.hyp] ? LAB_HYP[rec.hyp].num : rec.hyp,
        ts: rec.ts, attach: rec.attach,
        config: rec.config || {},
        protocol: rec.protocol || null,
        metrics: metricsOf(rec.res),
        metricsB: (rec.res && rec.res.base) ? metricsOf(rec.res.base) : null
      }))
    }, null, 2);
  }
  function sheetCsv() {
    const q = (s) => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"';
    const COLS = ['runId', 'exp', 'title', 'ts', 'attach', 'edition', 'nPlayers', 'games', 'seed',
      'triggerA', 'triggerB', 'diffA', 'diffB', 'n', 'phat', 'ciLo', 'ciHi', 'p0', 'decision',
      'farmerWinRate', 'farmerAvgFinal', 'officialAvgFinal', 'farmerNetAvg', 'taxesAvg',
      'ontvangerIncomeAvg', 'throwsAvg', 'schroomAvg', 'endgameRate', 'pairedDelta', 'pairedLo', 'pairedHi'];
    const L = [COLS.join(',')];
    loadLabReg().forEach(rec => {
      const P = rec.protocol || {}, c = rec.config || {};
      const row = {
        runId: rec.runId, exp: LAB_HYP[rec.hyp] ? LAB_HYP[rec.hyp].num : rec.hyp,
        title: t('lab.' + rec.hyp + '.title'), ts: rec.ts,
        attach: rec.attach ? 'frame' : 'own',
        edition: c.editionId, nPlayers: c.nPlayers, games: c.games, seed: c.seed,
        triggerA: c.trigger, triggerB: c.triggerB, diffA: c.diffA, diffB: c.diffB,
        n: P.n, phat: P.p != null ? P.p.toFixed(4) : '',
        ciLo: P.lo != null ? P.lo.toFixed(4) : '', ciHi: P.hi != null ? P.hi.toFixed(4) : '',
        p0: P.p0 != null ? P.p0 : '', decision: P.rej ? 'H0 rejected' : 'H0 not rejected',
        pairedDelta: P.paired ? P.paired.dbar.toFixed(4) : '',
        pairedLo: P.paired ? P.paired.lo.toFixed(4) : '', pairedHi: P.paired ? P.paired.hi.toFixed(4) : ''
      };
      const mo = metricsOf(rec.res) || {};
      Object.keys(mo).forEach(k => { row[k] = typeof mo[k] === 'number' ? mo[k] : mo[k]; });
      L.push(COLS.map(k => q(row[k] != null ? row[k] : '')).join(','));
    });
    return L.join('\r\n');
  }
  /* ================================================================
   * L3 «журнал реставратора · протоколы как главный экспонат» (волна 3):
   * главный экран лаборатории — конторская книга протоколов (опыт,
   * параметры, Δ, вердикт), справа — компактный бланк запуска и
   * сводный лист. Инструменты и методика живут на своих вкладках:
   * система не вывалена сразу, но инструментарий под рукой.
   * ================================================================ */
  function buildRegistryPanel() {
    const w = el('div', 'regpanel l3');
    const reg = loadLabReg();
    const grid = el('div', 'l3-mid');

    /* —— журнал протоколов: главный экспонат —— */
    const book = el('div', 'sframe l3-book');
    book.appendChild(el('div', 'slab l3-slab', '<span>' + esc(t('lab.reg.lead', { n: reg.length })) + '</span>' +
      '<b>' + reg.length + '</b>'));
    if (!reg.length) {
      book.appendChild(el('div', 'dim regempty l3-empty', t('lab.reg.empty')));
    } else {
      const scr = el('div', 'tablescroll');
      const tbl = el('table', 'regtable');
      tbl.innerHTML = '<tr><th>' + t('lab.reg.col.run') + '</th><th>' + t('lab.reg.col.exp') + '</th><th>' +
        t('lab.reg.col.base') + '</th><th>' + t('lab.reg.col.res') + '</th><th>' + t('lab.reg.col.dec') + '</th><th></th></tr>';
      reg.slice().sort((a, b) => b.runId - a.runId).forEach(rec => {
        const P = rec.protocol || {}, c = rec.config || {};
        const H = LAB_HYP[rec.hyp] || { num: '?' };
        const isGen = H.kind === 'pairedGen';
        const tr = el('tr', '');
        const res = P.paired
          ? 'Δ ' + ((100 * P.paired.dbar) >= 0 ? '+' : '') + (100 * P.paired.dbar).toFixed(1) + t('lab.p.pp') +
            ' [' + (100 * P.paired.lo).toFixed(1) + '; ' + (100 * P.paired.hi).toFixed(1) + ']'
          : 'p̂ ' + pct1(P.p) + ' [' + pct1(P.lo) + '; ' + pct1(P.hi) + ']';
        tr.innerHTML =
          '<td class="rr-num">№' + rec.runId + '</td>' +
          '<td>' + H.num + ' · ' + esc(t('lab.' + rec.hyp + '.title')) +
            '<br><span class="rr-att">' + esc(t(rec.attach ? 'lab.reg.attached' : 'lab.reg.own')) + '</span></td>' +
          '<td><b>' + esc(edLabel(c.editionId)) + '</b> · ' + (c.nPlayers || '—') + ' ' + esc(t('lab.players')) +
            ' · n = ' + fmtInt(P.n || 0) + '<br><span class="rr-att">' +
            esc(t('lab.reg.seedline', { seed: c.seed || '—' })) +
            (c.trigger && c.trigger !== 'edition' ? ' · ' + c.trigger : '') +
            (c.triggerB && c.triggerB !== 'edition' ? ' → ' + c.triggerB : '') +
            (c.diffB ? ' · ' + c.diffA + '→' + c.diffB : '') + '</span></td>' +
          '<td>' + res + '</td>' +
          '<td class="rr-dec ' + (P.rej ? 'yes' : 'no') + '">' + esc(t(isGen ? (P.rej ? 'lab.p.diffyes' : 'lab.p.diffno') : (P.rej ? 'lab.p.rej' : 'lab.p.keep'))) + '</td>' +
          '<td></td>';
        const td = tr.lastChild;
        const bShow = el('button', 'minibtn', t('lab.reg.show'));
        bShow.onclick = () => {
          S.lab.hyp = rec.hyp; S.lab.protocol = rec.protocol; S.lab.res = rec.res;
          S.lab.tab = 'run'; render();
        };
        const bDel = el('button', 'minibtn', '✕');
        bDel.title = t('lab.reg.del');
        bDel.onclick = () => { regRemove(rec.runId); render(); };
        td.appendChild(bShow); td.appendChild(document.createTextNode(' ')); td.appendChild(bDel);
        tbl.appendChild(tr);
      });
      scr.appendChild(tbl);
      book.appendChild(scr);
      book.appendChild(buildCompareBox());
    }
    grid.appendChild(book);

    /* —— правая колонка: бланк запуска + сводный лист —— */
    const frm = el('div', 'l3-frm');
    const blank = el('div', 'sframe l3-blank');
    blank.appendChild(el('div', 'slab', '<span>' + esc(t('lab.reg.blank')) + '</span><b>' + t('lab.h1.short') + '</b>'));
    const form = el('div', 'labform l3form');
    const ed = el('select', 'input');
    Object.keys(E.EDITIONS).forEach(id => {
      const o = el('option', '', E.EDITIONS[id].title); o.value = id;
      if (id === S.lab.editionId || (!S.lab.editionId && id === S.editionId)) o.selected = true;
      ed.appendChild(o);
    });
    S.lab.editionId = ed.value;
    ed.onchange = () => { S.lab.editionId = ed.value; };
    const games = el('input', 'input'); games.type = 'number'; games.value = S.lab.games || 2000; games.min = 100; games.max = 50000; games.step = 100;
    games.oninput = () => { S.lab.games = +games.value; };
    const npl = el('input', 'input'); npl.type = 'number'; npl.value = S.lab.nPlayers || 4; npl.min = 2; npl.max = 8;
    npl.oninput = () => { S.lab.nPlayers = +npl.value; };
    const spd = el('select', 'input');
    [[1, 'lab.spd1'], [100, 'lab.spd100'], [9999, 'lab.spdmax']].forEach(pair => {
      const o = el('option', '', t(pair[1])); o.value = pair[0];
      if ((S.lab.speed || 100) === pair[0]) o.selected = true;
      spd.appendChild(o);
    });
    spd.onchange = () => { S.lab.speed = +spd.value; };
    const row1 = el('div', 'l3row'); row1.appendChild(wrap(t('setup.edition'), ed));
    const row2 = el('div', 'l3row');
    row2.appendChild(wrap(t('lab.games'), games));
    row2.appendChild(wrap(t('lab.players'), npl));
    row2.appendChild(wrap(t('lab.speed'), spd));
    form.appendChild(row1); form.appendChild(row2);
    blank.appendChild(form);
    const runRow = el('div', 'galsealrow');
    const run = el('button', 'labrunbtn', S.lab.running ? t('lab.g.busy') : t('lab.reg.runShort'));
    run.disabled = !!S.lab.running;
    run.onclick = () => runLab('h1');
    runRow.appendChild(run);
    blank.appendChild(runRow);
    if (S.lab.running) {
      const prog = el('div', 'progress'); prog.id = 'labprog';
      if (S.lab.progPct) prog.textContent = t('lab.running', { pct: S.lab.progPct });
      blank.appendChild(prog);
    }
    frm.appendChild(blank);

    /* —— сводный лист: JSON · CSV · печать · импорт · очистка —— */
    const sheets = el('div', 'sframe l3-sheets');
    sheets.appendChild(el('div', 'slab', '<span>' + esc(t('lab.reg.sheets')) + '</span><b>' + reg.length + '</b>'));
    const acts = el('div', 'regactions l3acts');
    const note = el('span', 'regnote'); note.id = 'regnote';
    const mkAct = (label, fn) => { const b = el('button', 'minibtn', label); b.onclick = fn; acts.appendChild(b); return b; };
    mkAct(t('lab.reg.sheetJson'), () => downloadFile('boerenschroom-lab-sheet-' + new Date().toISOString().slice(0, 10) + '.json', sheetJson(), 'application/json'));
    mkAct(t('lab.reg.sheetCsv'), () => downloadFile('boerenschroom-lab-sheet-' + new Date().toISOString().slice(0, 10) + '.csv', '\ufeff' + sheetCsv(), 'text/csv'));
    mkAct(t('lab.reg.print'), () => printSheet());
    const fi = el('input'); fi.type = 'file'; fi.accept = '.json,application/json'; fi.style.display = 'none';
    mkAct(t('lab.reg.import'), () => fi.click());
    fi.onchange = () => {
      const f = fi.files && fi.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        let added = 0, skipped = 0;
        try {
          const obj = JSON.parse(rd.result);
          if (!obj || obj.sheet !== 'boerenschroom-lab-sheet' || !Array.isArray(obj.series)) throw new Error('bad sheet');
          const reg2 = loadLabReg();
          const have = {};
          reg2.forEach(r => { have[(r.ts || '') + '|' + r.hyp + '|' + (r.protocol && r.protocol.runId)] = 1; });
          obj.series.forEach(src => {
            if (!src || !src.hyp || !src.protocol) { skipped++; return; }
            const key = (src.ts || '') + '|' + src.hyp + '|' + (src.protocol && src.protocol.runId);
            if (have[key]) { skipped++; return; }
            const rec = {
              runId: ++LAB_RUNS, hyp: src.hyp,
              ts: src.ts || new Date().toISOString(), attach: !!src.attach,
              config: src.config || {}, protocol: src.protocol,
              res: src.metrics ? Object.assign({ imported: true }, src.metrics) : null
            };
            rec.protocol.runId = rec.runId;      // перенумерация внутри листа
            regAdd(rec); added++;
          });
        } catch (e) {
          note.textContent = t('lab.reg.badfile');
          return;
        }
        note.textContent = t('lab.reg.imported', { n: added, s: skipped });
        render();
      };
      rd.onerror = () => { note.textContent = t('lab.reg.badfile'); };
      rd.readAsText(f);
      fi.value = '';
    };
    acts.appendChild(fi);
    mkAct(t('lab.reg.clear'), () => { REG = []; saveLabReg(); render(); });
    acts.appendChild(note);
    sheets.appendChild(acts);
    frm.appendChild(sheets);
    grid.appendChild(frm);

    w.appendChild(grid);
    return w;
  }

  const CMP_METRICS = [
    ['farmerWinRate', 'lab.metric.farmerWinRate', (x) => pct1(x)],
    ['farmerAvgFinal', 'lab.metric.farmerAvgFinal', (x) => x.toFixed(1)],
    ['officialAvgFinal', 'lab.metric.officialAvgFinal', (x) => x.toFixed(1)],
    ['farmerNetAvg', 'lab.metric.farmerNetAvg', (x) => (x >= 0 ? '+' : '') + x.toFixed(1)],
    ['taxesAvg', 'lab.metric.taxesAvg', (x) => x.toFixed(1)],
    ['ontvangerIncomeAvg', 'lab.metric.ontvangerIncomeAvg', (x) => x.toFixed(1)],
    ['throwsAvg', 'lab.metric.throwsAvg', (x) => x.toFixed(1)],
    ['schroomAvg', 'lab.metric.schroomAvg', (x) => x.toFixed(2)],
    ['endgameRate', 'lab.metric.endgameRate', (x) => pct1(x)],
    ['farmerLastRate', 'lab.metric.farmerLast', (x) => pct1(x)],
    ['farmerBelowStartRate', 'lab.metric.farmerBelowStart', (x) => pct1(x)]
  ];
  function buildCompareBox() {
    const reg = loadLabReg().slice().sort((a, b) => b.runId - a.runId);
    const box = el('div', 'cmpbox');
    box.appendChild(el('h3', '', t('lab.cmp.title')));
    box.appendChild(el('p', 'dim', gloss(t('lab.cmp.lead'))));
    const row = el('div', 'regactions');
    const mkSel = (label) => {
      const s = el('select', 'input');
      reg.forEach(r => {
        const o = el('option', '', '№' + r.runId + ' · ' + (LAB_HYP[r.hyp] ? LAB_HYP[r.hyp].num : '?') + ' · ' + t('lab.' + r.hyp + '.title'));
        o.value = r.runId; s.appendChild(o);
      });
      row.appendChild(wrap(label, s));
      return s;
    };
    const sa = mkSel(t('lab.cmp.a'));
    const sb = mkSel(t('lab.cmp.b'));
    if (reg.length > 1) sb.value = reg[1].runId;
    const out = el('div', ''); out.id = 'cmpout';
    const cb = el('button', 'labrunbtn small', t('lab.cmp.run'));
    cb.onclick = () => {
      const ra = reg.filter(r => r.runId === +sa.value)[0];
      const rb = reg.filter(r => r.runId === +sb.value)[0];
      out.innerHTML = '';
      if (!ra || !rb || ra === rb) { out.appendChild(el('p', 'dim', t('lab.cmp.empty'))); return; }
      out.appendChild(buildCompareTable(ra, rb));
    };
    row.appendChild(cb);
    box.appendChild(row);
    box.appendChild(out);
    return box;
  }
  function buildCompareTable(ra, rb) {
    const w = el('div', '');
    const ma = ra.res ? metricsOf(ra.res) : null;
    const mb = rb.res ? metricsOf(rb.res) : null;
    if (!ma || !mb) { const p = el('p', 'dim', t('lab.cmp.empty')); w.appendChild(p); return w; }
    const ca = ra.config || {}, cb = rb.config || {};
    if (ca.editionId !== cb.editionId || ca.nPlayers !== cb.nPlayers || ca.games !== cb.games || ca.seed !== cb.seed) {
      w.appendChild(el('p', 'dim cmpwarn', t('lab.cmp.warn')));
    }
    const scr = el('div', 'tablescroll');
    const tbl = el('table', 'cmptable');
    tbl.innerHTML = '<tr><th>' + t('lab.cmp.metric') + '</th><th>' + esc('№' + ra.runId) + ' (A)</th><th>' +
      esc('№' + rb.runId) + ' (B)</th><th>' + t('lab.cmp.d') + '</th></tr>';
    CMP_METRICS.forEach(pair => {
      const k = pair[0], labelKey = pair[1], f = pair[2];
      const va = ma[k], vb = mb[k];
      if (va == null || vb == null) return;
      const d = va - vb;
      const isRate = k === 'farmerWinRate' || k === 'endgameRate' || k === 'farmerLastRate' || k === 'farmerBelowStartRate';
      const dS = isRate
        ? ((d >= 0 ? '+' : '') + (100 * d).toFixed(1) + ' ' + t('lab.p.pp')) : ((d >= 0 ? '+' : '') + d.toFixed(2));
      const tr = el('tr', '');
      tr.innerHTML = '<td>' + esc(t(labelKey)) + '</td><td>' + f(va) + '</td><td>' + f(vb) + '</td><td class="d">' + dS + '</td>';
      tbl.appendChild(tr);
    });
    scr.appendChild(tbl);
    w.appendChild(scr);
    w.appendChild(el('p', 'dim cmpnote', t('lab.cmp.note')));
    return w;
  }
  /* — печатный лист: тот же сводный лист на бумагу (dry, без штампов) — */
  function printSheet() {
    const reg = loadLabReg().slice().sort((a, b) => a.runId - b.runId);
    if (!reg.length) return;
    const old = document.getElementById('labprint');
    if (old) old.remove();
    const dp = el('div', 'lp-body'); dp.id = 'labprint';
    dp.appendChild(el('h1', '', t('lab.pr.title')));
    dp.appendChild(el('p', 'lp-meta', t('lab.pr.date', { d: new Date().toLocaleString(), v: EN.ENGINE_VERSION })));
    /* сводная таблица */
    const tbl = el('table', 'lp-table');
    tbl.innerHTML = '<tr><th>№</th><th>' + esc(t('lab.reg.col.exp')) + '</th><th>' + esc(t('lab.reg.col.base')) + '</th><th>' +
      esc(t('lab.reg.col.res')) + '</th><th>' + esc(t('lab.reg.col.dec')) + '</th></tr>';
    reg.forEach(rec => {
      const P = rec.protocol || {}, H = LAB_HYP[rec.hyp] || { num: '?' };
      const isGen = H.kind === 'pairedGen';
      const tr = el('tr', '');
      tr.innerHTML =
        '<td>№' + rec.runId + '</td><td>' + H.num + ' · ' + esc(t('lab.' + rec.hyp + '.title')) + '</td>' +
        '<td>' + esc(rec.config.editionId || '—') + ' · n=' + (P.n || 0) + ' · ' + (rec.config.seed || '—') + '</td>' +
        '<td>' + (P.paired
          ? 'Δ ' + (100 * P.paired.dbar).toFixed(1) + t('lab.p.pp') + ' [' + (100 * P.paired.lo).toFixed(1) + '; ' + (100 * P.paired.hi).toFixed(1) + ']'
          : 'p̂ ' + pct1(P.p) + ' [' + pct1(P.lo) + '; ' + pct1(P.hi) + ']') + '</td>' +
        '<td>' + esc(t(isGen ? (P.rej ? 'lab.p.diffyes' : 'lab.p.diffno') : (P.rej ? 'lab.p.rej' : 'lab.p.keep'))) + '</td>';
      tbl.appendChild(tr);
    });
    dp.appendChild(tbl);
    /* полный текст каждого протокола */
    reg.forEach(rec => {
      const sec = el('div', 'lp-exp');
      const bp = buildProtocol(rec.protocol);
      sec.appendChild(el('h2', '', t('lab.pr.exp', { num: (LAB_HYP[rec.hyp] || { num: '?' }).num, title: t('lab.' + rec.hyp + '.title') })));
      bp.txt.forEach(line => sec.appendChild(el('p', 'lp-l', esc(line))));
      dp.appendChild(sec);
    });
    document.body.appendChild(dp);
    document.body.classList.add('printing');
    const done = () => {
      document.body.classList.remove('printing');
      const p = document.getElementById('labprint'); if (p) p.remove();
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    setTimeout(() => { if (document.body.classList.contains('printing')) done(); }, 8000);
    window.print();
  }

  /* ---------------- rules tab (single text / edition compare) ---------------- */
  /* =================================================================
   * CAST — the eight characters as a separate block: redrawn lithograph
   * portraits, in-game economics, the card rhyme, and the name drift
   * across all five edition texts.
   * ================================================================= */
  const EDITION_YEAR = {
    'koster-1874': '1874', 'slot-zuylen-1890': '≈1890',
    'spellenlab-34287': '1915', 'spear-spier-1918': '1918',
    'koster-bussum-1942': '1942', 'egel-1965': '1965', 'horn-2024': 'Horn 2024',
    'competitive-2026': '2026'
  };
  /* короткая подпись издания: «1918 · Bavaria» — год всегда виден
   * (owner note: «в опытах издание не подписано годом») */
  const ED_SHORT = {
    'koster-1874': 'Koster', 'slot-zuylen-1890': 'Slot Zuylen', 'spellenlab-34287': 'Spellenlab',
    'spear-spier-1918': 'Bavaria', 'koster-bussum-1942': 'Koster · Bussum', 'egel-1965': 'Egel',
    'horn-2024': 'Horn', 'competitive-2026': '★ homebrew'
  };
  function edLabel(id) {
    if (!id) return '—';
    const yr = EDITION_YEAR[id] || '';
    return (yr ? yr + ' · ' : '') + (ED_SHORT[id] || id);
  }
  /* Дрейф имени: роли шести голландских редакций сжимаются в цепочку
   * «Имя (год–год) → …»; для неизменных имён — одна строка без дубля
   * (owner note: «Advokaat · Advokaat — задвоенное имя под заголовком»). */
  const DRIFT_EDS = ['koster-1874', 'slot-zuylen-1890', 'spellenlab-34287', 'spear-spier-1918', 'koster-bussum-1942', 'egel-1965'];
  function driftChain(n) {
    const groups = [];
    DRIFT_EDS.forEach(id => {
      const nm = (E.EDITIONS[id].roles || [])[n - 1] || '';
      const yr = (EDITION_YEAR[id] || '').replace('≈', '');
      if (!nm) return;
      const last = groups[groups.length - 1];
      if (last && last.nm === nm) last.to = yr;
      else groups.push({ nm: nm, from: yr, to: yr });
    });
    if (!groups.length) return esc((E.CARDS[n - 1] || {}).nl || '');
    if (groups.length === 1) {
      const SAME = { ru: 'имя не менялось', en: 'unchanged', nl: 'ongewijzigd' }[T.getLang()] || 'unchanged';
      return esc(groups[0].nm) + ' (' + groups[0].from + '–' + groups[0].to + ') · ' + SAME;
    }
    return groups.map(g => esc(g.nm) + ' (' + (g.from === g.to ? g.from : g.from + '–' + g.to) + ')').join(' → ');
  }
  /* ================================================================
   * П1 «досье персонажа · портрет + этикетка» (волна 3): персонаж —
   * экспонат досье: слева рама с оттиском карты, справа этикетка
   * (имя nl/локаль, цитата карты с переводом, вкладки роль / цитаты /
   * источники). Переключение — стена малых рам (П2) сверху: тот же
   * каркас «рама + этикетка», что на столе и в вестибюле.
   * ================================================================ */
  function castScreen() {
    const s = el('section', 'screen cast');
    const intro = el('div', 'panel castintro');
    intro.appendChild(el('h2', 'panel-title', t('cast.heading')));
    intro.appendChild(el('p', 'dim', t('cast.intro')));
    s.appendChild(intro);

    if (!S.cast.sel) S.cast.sel = 1;
    if (!S.cast.tab) S.cast.tab = 'role';
    const c = E.CARDS.find(x => x.n === S.cast.sel) || E.CARDS[0];

    /* стена малых рам — указатель зала: один клик меняет экспонат */
    const wall = el('div', 'p2wall');
    E.CARDS.forEach(k => {
      const b = el('button', 'p2fr' + (k.n === S.cast.sel ? ' on' : '') + (k.n >= 7 ? ' peasant' : ''));
      b.innerHTML = '<span class="p2no">' + k.n + '</span><span class="p2nm">' + esc(t('role.' + k.key)) + '</span>';
      b.title = t('role.' + k.key);
      b.setAttribute('aria-label', t('role.' + k.key));
      b.onclick = () => { S.cast.sel = k.n; S.cast.tab = 'role'; render(); };
      wall.appendChild(b);
    });
    s.appendChild(wall);

    /* досье: рама с оттиском + этикетка */
    const d = el('div', 'p1');
    const fr = el('div', 'sframe p1-fr');
    fr.appendChild(el('div', 'p1-art', vignette(c.n)));
    fr.appendChild(el('div', 'p1-cap', '<span>' + esc(t('cast.plateCap', { n: c.n })) + '</span><span>№ ' + c.n + '/8</span>'));
    d.appendChild(fr);

    const dos = el('div', 'p1-dos');
    dos.appendChild(el('div', 'zk', esc(t('cast.dossier', { n: c.n }))));
    dos.appendChild(el('h3', '', esc(t('role.' + c.key))));
    dos.appendChild(el('div', 'nl drift', driftChain(c.n)));

    /* цитата карты: оригинал + перевод */
    if (c.nlText && c.nlText !== '—') {
      dos.appendChild(el('p', 'squote', c.nlText));
      if (T.getLang() !== 'nl') {
        const trq = T.getLang() === 'ru' ? c.ruText : c.enText;
        if (trq && trq !== '—') dos.appendChild(el('p', 'ru', trq));
      }
    } else {
      dos.appendChild(el('p', 'squote dim', t('cast.unread')));
    }

    /* вкладки досье */
    const tabrow = el('div', 'p1-tabrow');
    [['role', 'cast.tabRole'], ['quotes', 'cast.tabQuotes'], ['src', 'cast.tabSrc']].forEach(([id, key]) => {
      const b = el('button', 'p1-tab' + (S.cast.tab === id ? ' on' : ''), t(key));
      b.onclick = () => { S.cast.tab = id; render(); };
      tabrow.appendChild(b);
    });
    dos.appendChild(tabrow);

    if (S.cast.tab === 'role') {
      const castKey = 'cast.desc.' + c.key +
        (S.editionId === 'koster-bussum-1942' && c.key === 'bartel' ? '.dijk' :
         S.editionId === 'koster-bussum-1942' && c.key === 'sijmen' ? '.pers' : '');
      dos.appendChild(el('div', 'p1-body', t(castKey)));
    } else if (S.cast.tab === 'quotes') {
      /* все доступные редакции цитаты: оригинал и оба перевода */
      const boxq = el('div', 'p1-body p1-quotes');
      if (c.nlText && c.nlText !== '—') {
        boxq.appendChild(el('p', 'q-nl', c.nlText));
        if (c.ruText && c.ruText !== '—') boxq.appendChild(el('p', 'q-tr', c.ruText));
        if (c.enText && c.enText !== '—') boxq.appendChild(el('p', 'q-tr dim', c.enText));
      } else {
        boxq.appendChild(el('div', 'dim', t('cast.unread')));
      }
      dos.appendChild(boxq);
    } else {
      /* источники: дрейф имени по изданиям + источник текущей редакции */
      const srcb = el('div', 'p1-body p1-src');
      srcb.appendChild(el('div', 'p1-srclabel', t('cast.srcDrift')));
      const drift = el('div', 'castdrift');
      Object.keys(E.EDITIONS).forEach(id => {
        const ed = E.EDITIONS[id];
        const nm = (ed.roles || [])[c.n - 1] || c.nl;
        drift.appendChild(el('span', 'driftchip' + (nm !== c.nl ? ' drift-diff' : ''),
          EDITION_YEAR[id] + ' · ' + nm));
      });
      srcb.appendChild(drift);
      const edCfg = E.EDITIONS[S.editionId];
      srcb.appendChild(el('div', 'p1-srcnote', '<b>' + esc(t('cast.srcEd')) + ':</b> ' +
        esc(edCfg.title) + ' — ' + esc(locPlaces(edCfg.source || ''))));
      dos.appendChild(srcb);
    }
    d.appendChild(dos);
    s.appendChild(d);
    return s;
  }

  function rulesScreen() {
    const s = el('section', 'screen rules');
    const p = el('div', 'panel');
    p.appendChild(el('h2', 'panel-title', t('rules.heading')));
    p.appendChild(el('p', 'dim', t('rules.note')));

    /* mode chips — Ч2 «плакат зала» открывает зал по умолчанию */
    const chips = el('div', 'chiprow');
    [['poster', 'rules.mode.poster'], ['single', 'rules.mode.single'], ['compare', 'rules.mode.compare']].forEach(([id, key]) => {
      const b = el('button', 'chip' + (S.rules.mode === id ? ' active' : ''), t(key));
      b.onclick = () => { S.rules.mode = id; render(); };
      chips.appendChild(b);
    });
    p.appendChild(chips);

    if (S.rules.mode === 'poster') p.appendChild(rulesPoster());
    else if (S.rules.mode === 'compare') p.appendChild(rulesCompare());
    else p.appendChild(rulesSingle());
    s.appendChild(p);

    /* the «silent places» of the leaf: five auction questions the sources
     * do not answer, with the provisional engine readings — Wave U:
     * компактный аккордеон, первый вопрос открыт по умолчанию */
    const qa = el('div', 'panel qapanel');
    qa.appendChild(el('h2', 'panel-title', t('rules.silentHeading')));
    ['pass', 'tieBid', 'tieClaim', 'overPot', 'nobody'].forEach((k, i) => {
      const item = el('details', 'qa-item' + (i === 0 ? ' open' : ''));
      if (i === 0) item.setAttribute('open', '');
      item.appendChild(el('summary', 'qa-q', gloss(t('rules.q.' + k))));
      item.appendChild(el('div', 'qa-a', gloss(t('rules.a.' + k))));
      qa.appendChild(item);
    });
    s.appendChild(qa);
    return s;
  }

  /* ================================================================
   * Ч2 «плакат правил · два столбца параграфов» (волна 3): правила —
   * музейная афиша: шесть параграфов в два столбца, редакция — в шапке,
   * спорные места — сноской внизу. Всё на одной стене, без прокрутки;
   * полные листы и сравнение редакций — на соседних вкладках.
   * ================================================================ */
  function rulesPoster() {
    const w = el('div', 'r2');
    const ed = E.EDITIONS[S.editionId];
    w.appendChild(el('div', 'r2-h',
      '<b>' + esc(t('rules.heading')) + ' · ' + esc(t('rules.mode.poster')) + '</b>' +
      '<em>' + esc(t('rules.poster.sub')) + '</em>' +
      '<span class="ed">' + esc(t('setup.step.edition')) + ': <b>' + esc(dataText(ed.date)) + (ed.homebrew ? ' ★' : ed.recon ? ' ◻' : '') + '</b></span>'));
    const cols = el('div', 'r2-cols');
    const tr = (T.getLang() === 'nl')
      ? RULES_NL.map(pr => pr[1])
      : (RULES_TRANSLATED[T.getLang()] || RULES_TRANSLATED.en);
    const left = el('div'), right = el('div');
    for (let i = 0; i < 6; i++) {
      const p = el('div', 'r2-p' + (i === 2 || i === 5 ? ' last' : ''));
      p.innerHTML = '<span class="no">§ ' + (i + 1) + '</span><h4>' + esc(t('rules.p' + (i + 1))) + '</h4>' +
        '<p>' + rulesGloss(esc(tr[i] || '')) + '</p>';   // №36: термины — со словарными сносками
      (i < 3 ? left : right).appendChild(p);
    }
    cols.appendChild(left); cols.appendChild(right);
    w.appendChild(cols);
    w.appendChild(el('div', 'r2-foot', '<span>' + esc(t('rules.posterFoot')) + '</span>' +
      '<span>' + esc(locPlaces(ed.source || '')) + '</span>'));
    return w;
  }

  function rulesSingle() {
    /* Wave U «читальный стол»: слева — транскрипция ст. 1–6 (masonry в две
     * колонки: без рваного хвоста 4-колоночной сетки), справа — сайдбар
     * с картой бросков и листом-оригиналом. На телефоне — стек. */
    const w = el('div', 'rules-desk');
    const main = el('div', 'rules-main');
    const grid = el('div', 'rulesgrid');
    RULES_NL.forEach((para, i) => {
      const col = el('div', 'rulecol');
      col.appendChild(el('b', 'rulenum', para[0]));
      col.appendChild(el('p', 'rulenl', rulesGloss(esc(para[1]))));   // №36
      if (RULES_TRANSLATED[T.getLang()] && RULES_TRANSLATED[T.getLang()][i]) {
        col.appendChild(el('p', 'ruletr', rulesGloss(esc(RULES_TRANSLATED[T.getLang()][i]))));   // №36
      }
      grid.appendChild(col);
    });
    main.appendChild(grid);
    w.appendChild(main);

    const side = el('div', 'rules-side');
    /* throw map: настоящая «Карта бросков» — заголовок, подпись и живой
     * пример строки журнала вместо сырых {player}/{amount} */
    const tm = el('div', 'throwmap tmpanel');
    tm.appendChild(el('h3', 'tm-title', '★ ' + t('rules.tm.title')));
    tm.appendChild(el('p', 'tm-cap', t('rules.tm.cap')));
    const TM_SAMPLE = { player: t('rules.tm.player'), amount: '2', fee: '1', taxLevel: 'II' };
    E.THROWMAP.forEach(r => {
      tm.appendChild(el('div', 'tmrow',
        '<span class="tm-dice">' + dieFaceSmall(r.db) + dieFaceSmall(r.ds) + '</span>' +
        '<span class="tm-kind">' + t('log.' + ({ boerenschroom: 'boerenschroom', personeel: 'personeel', farmerB: 'bartelPays', farmerS: 'sijmenPays', burgemeester: 'officialDraws', secretaris: 'officialDraws', plain: 'throwerDraws', blankPlusEyes: 'throwerDraws' }[r.kind]), TM_SAMPLE) + '</span>'));
    });
    side.appendChild(tm);

    /* the original leaf, photographed (Slot Zuylen set — the text above is its transcription) */
    if (G.ITEMS['sz-leaf']) {
      const gal = el('div', 'galwrap');
      gal.appendChild(el('h3', 'gal-title', t('rules.leaf')));
      gal.appendChild(el('div', 'dim', (G.ITEMS['sz-leaf'].credit || G.CREDIT)));
      gal.appendChild(galleryStrip(['sz-leaf', 'sz-cards-leaf', 'sz-cards-full']));
      side.appendChild(gal);
    }
    w.appendChild(side);
    return w;
  }

  function rulesCompare() {
    const w = el('div');
    const ids = Object.keys(E.EDITIONS);
    const mkSel = (which, val) => {
      const sel = el('select', 'input cmpsel');
      ids.forEach(id => {
        const o = el('option', '', E.EDITIONS[id].title + ' — ' + dataText(E.EDITIONS[id].date));
        o.value = id; if (id === val) o.selected = true;
        sel.appendChild(o);
      });
      sel.onchange = () => { S.rules[which] = sel.value; render(); };
      return sel;
    };
    const sels = el('div', 'cmpsels');
    sels.appendChild(mkSel('cmpA', S.rules.cmpA));
    sels.appendChild(mkSel('cmpB', S.rules.cmpB));
    w.appendChild(sels);

    const A = E.EDITIONS[S.rules.cmpA], B = E.EDITIONS[S.rules.cmpB];

    /* table 1: the readings */
    const stakeOf = (c) => Array.isArray(c.stake) ? c.stake[0] + ' à ' + c.stake[1] : String(c.stake);
    const pocketOf = (c) => c.pocketPool ? c.pocketPool + ' ÷ N' : String(c.pocket || 50);
    /* photo audit 2026-11: the raise fee is 1 penning from each fellow player
     * in EVERY edition — the old row printed the announcer CARD № (5) here */
    const feeOf = (c) => String((c.boerenschroom && c.boerenschroom.announcerFee != null) ? c.boerenschroom.announcerFee : 1);
    const lockState = (c) => (c.auctionLock && c.auctionLock.length) ? 'kvb' : 'farmers';
    const klerkCell = (c) => (c.endgame && c.endgame.klerkAllPay) ? t('cmp.klerk.all')
      : (c.endgame.klerkPerBlank ? t('cmp.yes') : t('cmp.no'));
    const rows = [
      ['cmp.row.stake', stakeOf(A), stakeOf(B)],
      ['cmp.row.pocket', pocketOf(A), pocketOf(B)],
      ['cmp.row.trigger', t('variant.trigger.' + A.boerenschroom.trigger), t('variant.trigger.' + B.boerenschroom.trigger)],
      ['cmp.row.nietScope', t('variant.nietScope.' + A.nietScope), t('variant.nietScope.' + B.nietScope)],
      ['cmp.row.taxTo', t('cmp.taxTo.' + (A.ontvangerDrawPerBlank ? 'pot' : 'receiver')), t('cmp.taxTo.' + (B.ontvangerDrawPerBlank ? 'pot' : 'receiver'))],
      ['cmp.row.turnDir', t('variant.turnDir.' + A.turnDir), t('variant.turnDir.' + B.turnDir)],
      ['cmp.row.underdraw', t(A.endgame.underdraw ? 'cmp.yes' : 'cmp.no'), t(B.endgame.underdraw ? 'cmp.yes' : 'cmp.no')],
      ['cmp.row.personeel', t('cmp.personeel.' + (A.personeelAllPay ? 'all' : 'thrower')), t('cmp.personeel.' + (B.personeelAllPay ? 'all' : 'thrower'))],
      ['cmp.row.klerk', klerkCell(A), klerkCell(B)],
      ['cmp.row.auctionLock', t('cmp.lock.' + lockState(A)), t('cmp.lock.' + lockState(B))],
      ['cmp.row.announceFee', feeOf(A), feeOf(B)]
    ];
    const tb1 = el('table', 'cmptable');
    tb1.innerHTML = '<tr><th>' + t('cmp.reading') + '</th><th>' + dataText(A.date) + '</th><th>' + dataText(B.date) + '</th></tr>';
    rows.forEach(([k, va, vb]) => {
      const diff = va !== vb;
      tb1.appendChild(el('tr', '',
        '<td>' + t(k) + '</td>' +
        '<td class="' + (diff ? 'diff' : 'same') + '">' + va + '</td>' +
        '<td class="' + (diff ? 'diff' : 'same') + '">' + vb + '</td>'));
    });
    const cap1 = el('div', 'cmpcap', t('cmp.readingsCap'));
    w.appendChild(cap1); w.appendChild(tb1);

    /* table 2: role-name drift */
    const tb2 = el('table', 'cmptable drift');
    tb2.innerHTML = '<tr><th>' + t('cmp.role') + '</th><th>' + dataText(A.date) + '</th><th>' + dataText(B.date) + '</th></tr>';
    E.CARDS.forEach(c => {
      const na = (A.roles || [])[c.n - 1] || c.nl;
      const nb = (B.roles || [])[c.n - 1] || c.nl;
      const diff = na !== nb;
      tb2.appendChild(el('tr', '',
        '<td>' + iconVig(c.n) + ' ' + t('role.' + c.key) + '</td>' +
        '<td class="' + (diff ? 'diff' : 'same') + '">' + na + '</td>' +
        '<td class="' + (diff ? 'diff' : 'same') + '">' + nb + '</td>'));
    });
    const cap2 = el('div', 'cmpcap', t('cmp.driftCap'));
    w.appendChild(cap2); w.appendChild(tb2);

    const legend = el('div', 'dim', t('cmp.legend'));
    w.appendChild(legend);
    return w;
  }
  function dieFaceSmall(v) { return dieFaceSvg(v).replace('class="die"', 'class="die small"'); }

  /* =================================================================
   * TIMELINE — Х3 «стена свидетелей» (волна 3.5): все свидетели разом —
   * стена в галерее: рамки с подлинными обложками (фото из фонда),
   * где фото нет — типографская пластина «обложка утеряна». Выбранная
   * рамка — с красным углом; издание партии — меткой «вы здесь».
   * Досье — полосой под стеной, на всю ширину: кто, где хранится,
   * исследование, играть этим изданием. Линии-фильтры — над стеной.
   * Полная фотогалерея и вехи — ниже первого экрана (чтение).
   * ================================================================= */
  function timelineScreen() {
    const s = el('section', 'screen timeline');
    const wrap = el('div', 'tl3');

    /* линии-фильтры: «все линии · 22» · Костер · Спир/Спеар · … */
    const filters = el('div', 'k3-lines');
    const lineCount = (id) => TL.EDITIONS.filter(e => id === 'all' || e.line === id).length;
    [['all', 'tl.filter.all']].concat(TL.LINES.map(l => [l, 'tl.line.' + l])).forEach(([id, key]) => {
      const b = el('button', 'dchip line-' + id + (S.tl.line === id ? ' on' : ''),
        esc(t(id === 'all' ? 'tl.wallAll' : key, { n: lineCount(id) })) + ' <span class="n">' + lineCount(id) + '</span>');
      b.title = t(key);
      b.onclick = () => { S.tl.line = id; render(); };
      filters.appendChild(b);
    });
    wrap.appendChild(filters);

    /* №32 «сравнение двух изданий»: режим стены — клик по рамкам собирает
     * пару свидетелей (A и B), ящик под досье показывает честную разницу
     * имён и правил. Цепочки имён уже посчитаны в слое данных. */
    const cmpRow = el('div', 'k3-cmprow');
    const cmpBtn = el('button', 'dchip cmp' + (S.tl.cmp ? ' on' : ''), '\u21c4 ' + t('tl.cmp'));
    cmpBtn.title = t('tl.cmpHint');
    cmpBtn.setAttribute('aria-pressed', S.tl.cmp ? 'true' : 'false');
    cmpBtn.onclick = () => {
      S.tl.cmp = !S.tl.cmp;
      if (S.tl.cmp) { S.tl.cmpA = (TL.EDITIONS.find(x => x.id === S.tl.sel) || {}).playable || S.editionId; S.tl.cmpB = null; S.tl.cmpPick = 'b'; }
      render();
    };
    cmpRow.appendChild(cmpBtn);
    if (S.tl.cmp) {
      cmpRow.appendChild(el('span', 'k3-cmpcap', (S.tl.cmpA && S.tl.cmpB) ? t('tl.cmpCap') : t('tl.cmpPick')));
      const aTag = el('span', 'k3-cmpab', 'A');
      cmpRow.appendChild(aTag);
      const bTag = el('span', 'k3-cmpab' + (S.tl.cmpPick === 'b' ? ' wait' : ''), 'B');
      cmpRow.appendChild(bTag);
      if (S.tl.cmpA && S.tl.cmpB) {
        const clr = el('button', 'dchip', '× ' + t('ctl.no'));
        clr.onclick = () => { S.tl.cmpB = null; S.tl.cmpPick = 'b'; render(); };
        cmpRow.appendChild(clr);
      }
    }
    wrap.appendChild(cmpRow);

    /* стена: рамки 8 × 3 — вся коллекция разом */
    const wall = el('div', 'k3-wall');
    wall.id = 'k3wall';
    wrap.appendChild(wall);

    /* досье полосой: выбранный свидетель */
    const dos = el('div', 'k3-dos');
    dos.id = 'k3dos';
    wrap.appendChild(dos);
    /* ящик сравнения (№32): наполняется, когда собрана пара A+B */
    const cmpdos = el('div', 'k3-cmpdos');
    cmpdos.id = 'k3cmpdos';
    wrap.appendChild(cmpdos);

    s.appendChild(wrap);
    buildWall(wall);
    buildDos(dos);
    renderCmpDrawer();

    /* milestones legend — тонкой строкой под досье */
    const ms = el('div', 'tlmilestones');
    ms.appendChild(el('span', 'ms-title', '★ ' + t('tl.milestones')));
    Object.keys(TL.MILESTONES).forEach(k => {
      const m = TL.MILESTONES[k];
      ms.appendChild(el('span', 'ms-chip', '★ ' + m.year + ' · ' + t('tl.ms.' + k)));
    });
    s.appendChild(ms);

    /* FULL photo gallery: every edition the project has photographs of
     * (второй слой: чтение под стеной) */
    if (G.GROUPS && G.GROUPS.length) {
      const gal = el('div', 'panel galall');
      gal.appendChild(el('h2', 'panel-title', t('tl.galleryAll')));
      /* подпись считается по данным: полная и чистая сборки показывают
       * разные числа, хардкод «55 в 10» больше не живёт в i18n */
      const nShown = G.GROUPS.reduce((a, gr) => a + (gr.items || []).filter(id => G.ITEMS[id]).length, 0);
      const gShown = G.GROUPS.filter(gr => (gr.items || []).some(id => G.ITEMS[id])).length;
      gal.appendChild(el('p', 'dim', t('tl.galleryAllCap', { n: nShown, g: gShown })));
      G.GROUPS.forEach(gr => {
        const ids = (gr.items || []).filter(id => G.ITEMS[id]);
        if (!ids.length && !gr.withheld) return;
        const block = el('div', 'galgroup');
        const head = el('div', 'galgroup-head');
        const edTL = TL.EDITIONS.find(x => x.id === gr.ed);
        const yearLabel = edTL ? ((edTL.approx ? '≈' : '') + edTL.year) : '';
        head.appendChild(el('h3', 'galgroup-title',
          (edTL ? edTL.title : gr.ed) + (yearLabel ? ' · ' + yearLabel : '')));
        head.appendChild(el('span', 'galgroup-count',
          ids.length ? ids.length + ' ' + t('tl.photos')
                     : '▢ ' + t('tl.withheldCount', { n: gr.withheld.n })));
        block.appendChild(head);
        block.appendChild(el('div', 'dim galcredit', gr.credit));
        if (ids.length) block.appendChild(galleryStrip(ids));
        /* чистая сборка: группа, удержанная до согласия правообладателей */
        if (gr.withheld && gr.withheld.n > 0) {
          block.appendChild(el('div', 'galwithheld', '◻ ' + t('tl.withheld', { n: gr.withheld.n })));
        }
        gal.appendChild(block);
      });
      s.appendChild(gal);
    }
    return s;
  }

  function buildWall(box) {
    const list = TL.EDITIONS.filter(e => S.tl.line === 'all' || e.line === S.tl.line);
    box.innerHTML = '';
    list.forEach(e => {
      const n = TL.EDITIONS.indexOf(e) + 1;
      /* «Мастерская»: метка «вы здесь» честная — только у ИДУЩЕЙ партии.
       * Прежняя висела и на законченной (фаза over), потому казалось,
       * что метка «застряла» на издании навсегда. */
      const liveParty = !!(S.g && S.g.phase !== 'over');
      const here = !!(liveParty && e.playable === (S.g.editionId || S.editionId));
      const fr = el('button', 'k3-fr line-' + e.line + (S.tl.sel === e.id ? ' on' : '') + (here ? ' here' : ''));
      fr.dataset.n = n;
      if (here) {
        fr.dataset.here = t('hall.live');
        fr.title = e.title + ' — ' + dataText(e.date) + ' · ' + t('hall.liveT');
      } else fr.title = e.title + ' — ' + dataText(e.date);
      const img = e.images ? e.images.find(id => G.ITEMS[id]) : null;
      const mat = el('div', img ? 'mat' : 'plate');
      if (img) {
        mat.innerHTML = '<img class="lensable" src="' + G.ITEMS[img].src + '" alt="' + esc(e.title) + '" loading="lazy" decoding="async">';
      } else {
        /* «обложка потеряна» — только для изданий без фото вовсе;
         * если снимки есть, но удержаны чистой сборкой — честная табличка */
        const wait = !!(e.images && e.images.length);
        mat.innerHTML = '<span class="yy">' + (e.year == null ? '· ·' : (e.approx ? '≈ ' : '') + e.year) + '</span>' +
          '<span class="tt">' + esc(wait ? t('tl.withheldShort') : t('tl.noPhoto')) + '</span>';
      }
      if (e.milestone) {
        mat.appendChild(el('span', 'lm', '★'));
        mat.title = t('tl.ms.' + e.milestone);
      }
      /* №32: метки A/B на выбранной для сравнения паре */
      if (S.tl.cmp && e.playable && e.playable === S.tl.cmpA) mat.appendChild(el('span', 'cmpab', 'A'));
      if (S.tl.cmp && e.playable && e.playable === S.tl.cmpB) mat.appendChild(el('span', 'cmpab b', 'B'));
      fr.appendChild(mat);
      fr.appendChild(el('span', 'cap',
        (e.year == null ? '· ·' : (e.approx ? '≈ ' : '') + e.year) + ' · ' + esc(e.title)));
      fr.onclick = () => {
        S.tl.sel = e.id;
        if (S.tl.cmp && e.playable) {
          /* режим сравнения: рамки собирают пару, полная перерисовка
           * не нужна — обновляем только метки и ящик разницы */
          if (S.tl.cmpPick === 'b') { S.tl.cmpB = e.playable; S.tl.cmpPick = 'a'; }
          else { S.tl.cmpA = e.playable; S.tl.cmpPick = 'b'; }
          selectEdition();
          renderCmpDrawer();
          buildWall(box);
          return;
        }
        selectEdition();
      };
      box.appendChild(fr);
    });
    /* плита-филиал в пустом гнезде стены: кредит фонда фотографий */
    const fill = el('div', 'k3-fr k3-fill');
    fill.innerHTML = '<div class="plate"><span class="yy">★</span><span class="tt">' + esc(G.CREDIT) + '</span></div>';
    box.appendChild(fill);
  }

  function buildDos(panel) {
    const cur = TL.EDITIONS.find(e => e.id === S.tl.sel) || TL.EDITIONS[0];
    const n = TL.EDITIONS.indexOf(cur) + 1;
    panel.innerHTML = '';
    const who = el('div', 'who');
    who.appendChild(el('span', 'zk', t('tl.cardOf', { n, d: TL.EDITIONS.length })));
    who.appendChild(el('h4', '', cur.title));
    who.appendChild(el('span', 'yr', (cur.approx ? '≈ ' : '') + esc(dataText(cur.date)) +
      (cur.publisher ? ' · ' + esc(pubText(cur)) : '')));
    panel.appendChild(who);
    const flds = el('div', 'flds');
    const f = (k, v) => { const x = el('div', 'df sframe'); x.appendChild(el('div', 'k', k)); x.appendChild(el('div', 'v', v)); return x; };
    flds.appendChild(f(t('tl.holding'), esc(cur.holding)));
    if (cur.docs) flds.appendChild(f(t('tl.study'), esc(cur.docs)));
    const stKey = cur.status.replace(/[^a-z]/g, '');
    flds.appendChild(f(t('tl.status.' + stKey) + (cur.milestone ? ' · ★ ' + t('tl.ms.' + cur.milestone) : ''),
      cur.line ? t('tl.line.' + cur.line) : '—'));
    panel.appendChild(flds);
    const acts = el('div', 'acts');
    if (cur.playable && E.EDITIONS[cur.playable]) {
      const play = el('button', 'btn primary', t('tl.play'));
      play.onclick = () => {
        S.editionId = cur.playable;
        S.variants = defaultVariants(E.EDITIONS[cur.playable]);
        S.tab = 'game';
        render();
      };
      acts.appendChild(play);
    }
    const imgs = (cur.images || []).filter(id => G.ITEMS[id]);
    if (imgs.length) {
      const ph = el('button', 'sdr', t('tl.photoBtn', { n: imgs.length }));
      ph.onclick = () => openLightbox(imgs, 0);
      acts.appendChild(ph);
    }
    /* досье целиком — вторым слоем: примечание, происхождение, фото */
    const full = el('button', 'sdr', t('tl.fullDossier'));
    full.onclick = () => openEditionDetail(cur);
    acts.appendChild(full);
    panel.appendChild(acts);
  }

  /* полное досье издания (Э2) поверх стены — по клику «досье целиком» */
  function openEditionDetail(e) {
    $$('.k3-full').forEach(x => x.remove());
    const ov = el('div', 'k3-full');
    const inner = el('div', 'k3-full-in');
    const x = el('button', 'lb-x', '×');
    x.title = '×';
    x.onclick = () => ov.remove();
    inner.appendChild(x);
    inner.appendChild(editionDetail(e));
    ov.appendChild(inner);
    ov.addEventListener('click', (ev) => { if (ev.target === ov) ov.remove(); });
    document.body.appendChild(ov);
  }

  function selectEdition() {
    /* in-place refresh: no full render(), so the scroll position survives */
    const wall = $('#k3wall');
    if (wall) buildWall(wall);
    const panel = $('#k3dos');
    if (panel) buildDos(panel);
  }

  /* №32: ящик разницы под досье — работает только с собранной парой A+B.
   * Та же честная бухгалтерия, что и в гардеробе (edDiffRows): дата,
   * издатель, кошелёк, триггер Б. С., чтение «нет», подати, дрейф имён. */
  function renderCmpDrawer() {
    const box = $('#k3cmpdos'); if (!box) return;
    box.innerHTML = '';
    if (!S.tl.cmp || !S.tl.cmpA || !S.tl.cmpB || S.tl.cmpA === S.tl.cmpB) return;
    const A = E.EDITIONS[S.tl.cmpA], B = E.EDITIONS[S.tl.cmpB];
    const tlA = TL.EDITIONS.find(x => x.playable === S.tl.cmpA) || {};
    const tlB = TL.EDITIONS.find(x => x.playable === S.tl.cmpB) || {};
    const cap = el('div', 'k3-cmp-cap',
      '<b>' + esc(t('tl.cmpCap')) + '</b>' +
      '<span><i class="cab a">A</i> ' + esc(dataText(A.date)) + (tlA.publisher ? ' · ' + esc(pubText(tlA)) : '') + '</span>' +
      '<span><i class="cab b">B</i> ' + esc(dataText(B.date)) + (tlB.publisher ? ' · ' + esc(pubText(tlB)) : '') + '</span>');
    box.appendChild(cap);
    const tb = el('table', 'cmptable');
    tb.innerHTML = '<tr><th>' + esc(t('cmp.reading')) + '</th><th>' + esc(dataText(A.date)) + '</th><th>' + esc(dataText(B.date)) + '</th></tr>';
    edDiffRows(S.tl.cmpA, S.tl.cmpB, true).forEach(r => {
      if (r.k === 'set2.kRoles') return;                 // дрейф имён — отдельной строкой ниже
      tb.appendChild(el('tr', '', '<td>' + esc(t(r.k)) + '</td>' +
        '<td class="' + (String(r.va) !== String(r.vb) ? 'diff' : 'same') + '">' + esc(r.va) + '</td>' +
        '<td class="' + (String(r.vb) !== String(r.va) ? 'diff' : 'same') + '">' + esc(r.vb) + '</td>'));
    });
    box.appendChild(tb);
    const roleRow = edDiffRows(S.tl.cmpA, S.tl.cmpB).find(r => r.k === 'set2.kRoles');
    if (roleRow) box.appendChild(el('div', 'k3-cmp-roles',
      '<b>' + esc(t('set2.kRoles')) + ':</b> ' + esc(roleRow.va)));
  }

  /* ================================================================
   * Э2 «каталожный ящик · досье изданий» (волна 3): слева ящик картотеки
   * (dx-box: крышка с описью, разделители-десятилетия, карточки;
   * выдвинутая карточка сдвигается вправо), справа — раскрытое досье
   * издания: этикетка с полями, статус, отличия правил и фото.
   * ================================================================ */
  function editionDetail(e) {
    const d = el('div', 'eddetail e2dos');
    d.appendChild(el('div', 'zk', t('tl.zk')));

    /* этикетка досье: название, дата, издатель */
    const head = el('div', 'e2-head');
    head.appendChild(el('h3', 'edtitle', e.title));
    head.appendChild(el('div', 'nl',
      '<span class="eddate">' + (e.approx ? '≈ ' : '') + esc(dataText(e.date)) + '</span>' +
      (e.publisher ? ' · ' + esc(pubText(e)) : '')));
    d.appendChild(head);

    /* поля досье */
    const gridf = el('div', 'e2-grid');
    const f = (k, v) => { const x = el('div', 'e2-f'); x.appendChild(el('div', 'k', k)); x.appendChild(el('div', 'v', v)); return x; };
    gridf.appendChild(f(t('tl.publisher'), esc(pubText(e) || '—')));
    gridf.appendChild(f(t('tl.holding'), esc(e.holding)));
    if (e.docs) gridf.appendChild(f(t('tl.study'), esc(e.docs)));
    const stKey = e.status.replace(/[^a-z]/g, '');
    gridf.appendChild(f(t('tl.status.' + stKey) + (e.milestone ? ' · ★ ' + t('tl.ms.' + e.milestone) : ''),
      e.line ? t('tl.line.' + e.line) : '—'));
    d.appendChild(gridf);

    /* бейджи статуса (как на гардеробе) */
    d.appendChild(el('div', 'edbadges',
      '<span class="badge st-' + stKey + '">' + t('tl.status.' + stKey) + '</span>' +
      (e.milestone ? '<span class="badge ms">★ ' + t('tl.ms.' + e.milestone) + '</span>' : '') +
      (e.line ? '<span class="badge line">' + t('tl.line.' + e.line) + '</span>' : '')));

    /* примечание досье + происхождение реконструкции */
    if (e.note) d.appendChild(el('div', 'e2-note', e.note[T.getLang()] || e.note.en));
    const edCfg = e.playable ? E.EDITIONS[e.playable] : null;
    if (edCfg && (edCfg.homebrew || edCfg.recon)) {
      d.appendChild(el('div', 'provline' + (edCfg.homebrew ? ' prov-homebrew' : ' prov-recon'),
        (edCfg.homebrew ? '★ ' + t('setup.homebrewNote') : '◻ ' + t('setup.reconNote'))));
    }
    if (edCfg && edCfg.source) d.appendChild(el('div', 'p1-srcnote', '<b>' + esc(t('cast.srcEd')) + ':</b> ' + esc(locPlaces(edCfg.source))));

    if (e.playable && E.EDITIONS[e.playable]) {
      const play = el('button', 'btn primary', t('tl.play'));
      play.onclick = () => {
        S.editionId = e.playable;
        S.variants = defaultVariants(E.EDITIONS[e.playable]);
        S.tab = 'game';
        render();
      };
      d.appendChild(play);
    }

    /* фотографии комплекта — под досье */
    if (e.images && e.images.length) {
      const grp = (G.GROUPS || []).find(x => x.ed === e.id);
      const avail = e.images.filter(id => G.ITEMS[id]);
      if (avail.length) {
        d.appendChild(el('div', 'gal-title', t('tl.gallery')));
        d.appendChild(el('div', 'dim galcredit', grp ? grp.credit : G.CREDIT));
        d.appendChild(galleryStrip(e.images));
      } else if (grp && grp.withheld) {
        /* чистая сборка: снимки этого комплекта удержаны — говорим честно */
        d.appendChild(el('div', 'gal-title', t('tl.gallery')));
        d.appendChild(el('div', 'galwithheld', '◻ ' + t('tl.withheld', { n: grp.withheld.n })));
      }
    }
    return d;
  }

  function galleryStrip(ids) {
    const strip = el('div', 'galstrip');
    const avail = ids.filter(id => G.ITEMS[id]);
    avail.forEach((id, idx) => {
      const it = G.ITEMS[id];
      const fig = el('figure', 'galfig');
      fig.innerHTML = '<img class="lensable" src="' + it.src + '" alt="' + (it.cap[T.getLang()] || it.cap.en) + '" loading="lazy" decoding="async" width="' + it.w + '" height="' + it.h + '">' +
        '<figcaption>' + (it.cap[T.getLang()] || it.cap.en) + '</figcaption>';
      fig.onclick = () => openLightbox(avail, idx);
      strip.appendChild(fig);
    });
    return strip;
  }

  /* ================================================================
   * №33 «ЛУПА НА СВИДЕТЕЛЬСТВАХ» + №53 «КУРСОР-ЛУПА НАД КАРТИНАМИ»:
   * над фотографиями фонда курсор превращается в лупу — приглашение
   * разглядывать; на стене свидетелей и в галерее лупа работает
   * по-настоящему: кружок с увеличенным участком снимка следует
   * за мышью (мелкий шрифт буклетов читается без прищуривания).
   * Тач-экраны не трогаем — там есть лайтбокс. ================================================= */
  const LENS = { el: null, on: false };
  function lensEl() {
    if (!LENS.el) { LENS.el = el('div', 'lensbox'); LENS.el.style.display = 'none'; document.body.appendChild(LENS.el); }
    return LENS.el;
  }
  function lensFine() { return !!(window.matchMedia && window.matchMedia('(pointer:fine)').matches); }
  document.addEventListener('pointermove', (e) => {
    if (!lensFine()) return;
    const img = (e.target && e.target.closest) ? e.target.closest('img.lensable') : null;
    const d = lensEl();
    if (!img) {
      if (LENS.on) { d.style.display = 'none'; LENS.on = false; }
      return;
    }
    try {
      const r = img.getBoundingClientRect();
      if (r.width < 40 || r.height < 40) { d.style.display = 'none'; LENS.on = false; return; }
      const Z = 2.4, R = 76;
      const cx = (e.clientX - r.left) / r.width, cy = (e.clientY - r.top) / r.height;
      d.style.display = 'block';
      d.style.left = Math.round(e.clientX - R) + 'px';
      d.style.top = Math.round(e.clientY - R) + 'px';
      d.style.backgroundImage = 'url("' + img.src + '")';
      d.style.backgroundSize = Math.round(r.width * Z) + 'px ' + Math.round(r.height * Z) + 'px';
      d.style.backgroundPosition = Math.round(-(cx * r.width * Z) + R) + 'px ' + Math.round(-(cy * r.height * Z) + R) + 'px';
      LENS.on = true;
    } catch (err) { d.style.display = 'none'; LENS.on = false; }
  }, { passive: true });
  document.addEventListener('scroll', () => {
    if (LENS.on && LENS.el) { LENS.el.style.display = 'none'; LENS.on = false; }
  }, { passive: true });

  function openLightbox(ids, idx) {
    const old = $('#lightbox'); if (old) old.remove();
    const it = G.ITEMS[ids[idx]];
    if (!it) return;
    const ov = el('div', 'lightbox');
    ov.id = 'lightbox';
    const cap = it.cap[T.getLang()] || it.cap.en;
    ov.innerHTML =
      '<div class="lb-inner">' +
      '<button class="lb-x" title="×">×</button>' +
      (ids.length > 1 ? '<button class="lb-nav lb-prev">‹</button><button class="lb-nav lb-next">›</button>' : '') +
      '<img src="' + it.src + '" alt="' + cap + '">' +
      '<div class="lb-cap">' + cap + '</div>' +
      '<div class="lb-credit">' + G.CREDIT + '</div>' +
      '</div>';
    const close = () => ov.remove();
    ov.addEventListener('click', (ev) => { if (ev.target === ov || ev.target.classList.contains('lb-x')) close(); });
    const prev = ov.querySelector('.lb-prev'), next = ov.querySelector('.lb-next');
    if (prev) prev.onclick = (ev) => { ev.stopPropagation(); openLightbox(ids, (idx - 1 + ids.length) % ids.length); };
    if (next) next.onclick = (ev) => { ev.stopPropagation(); openLightbox(ids, (idx + 1) % ids.length); };
    document.body.appendChild(ov);
  }

  /* =================================================================
   * ROLE ENCYCLOPEDIA (phase F) — hover tooltip on any card mini
   * ================================================================= */
  let tipEl = null;
  /* —— глоссарий «пояснение на месте» (Wave T · перевод):
   * в строках словаря термин помечен как [[термин]]; gloss() превращает
   * метку в пунктирный термин, тултип берёт справку из T.gloss.
   * Склонённые формы ищутся по общему корню (первые 8 символов). —— */
  function glossDef(term) {
    const GLD = T.gloss || {};
    const lang = T.getLang();
    const exact = (GLD[lang] && GLD[lang][term]) || (GLD.en && GLD.en[term]);
    if (exact) return exact;
    const stem = term.slice(0, 8).toLowerCase();
    for (const src of [GLD[lang], GLD.en]) {
      if (!src) continue;
      let best = null;
      Object.keys(src).forEach(k => {
        if (term !== k && stem.length >= 6 && (k.toLowerCase().startsWith(stem) || term.toLowerCase().startsWith(k.slice(0, 8).toLowerCase()))) {
          if (!best || k.length > best.length) best = k;
        }
      });
      if (best) return src[best];
    }
    return null;
  }
  /* E1 «сноска на полях»: записи глоссария могут быть строкой или
   * объектом {d, ex} — определение + микропример одной строкой */
  function glossParts(term) {
    const raw = glossDef(term);
    if (!raw) return null;
    if (typeof raw === 'string') return { d: raw, ex: null };
    return { d: raw.d || '', ex: raw.ex || null };
  }
  function gloss(s) {
    return String(s).replace(/\[\[([^\]\[]+)\]\]/g, (m, term) => {
      if (!glossDef(term)) return term;
      return '<span class="gterm" data-gloss="' + esc(term) + '">' + term + '</span>';
    });
  }
  /* E1: термины глоссария подчёркиваются прямо в строках журнала —
   * «касса», «Б. С.», «подушное»… Таблица — [регэксп формы слова, ключ
   * глоссария]; текст приходит уже esc()-нутым. */
  const GLOSS_WRAP = {
    ru: [
      ['Б\. С\.|BOERENSCHROOM|B\u00B7S|B\. S\.|Boeren-Schroom', 'B\u00B7S'],
      ['\u043a\u0430\u0441\u0441[\u0430\u044b\u0443\u0435]', 'касса'],
      ['\u041f\u043e\u0434\u0443\u0448\u043d\u043e\u0435|\u043f\u043e\u0434\u0443\u0448\u043d\u043e\u0435', 'подушное'],
      ['\u043f\u043e\u0437\u0435\u043c\u0435\u043b\u044c\u043d\\w*|\u041f\u043e\u0437\u0435\u043c\u0435\u043b\u044c\u043d\\w*|Verponding', 'поземельная'],
      ['[\u0410\u0430]\u043a\u0446\u0438\u0437\\w*|Geslacht', 'акциз'],
      ['\u0441\u0431\u043e\u0440[\u043e\u043e\u043c]+ \u0437\u0430 \u043f\u043e\u043c\u043e\u043b[\u0430\u0443\u0435]*|Gemaal', 'помол'],
      ['[\u0412\u0432]\u0435\u043b\u044c\u0434\u0432\u0430\u0445\u0442\u0435\u0440\\w*', 'вельдвахтер'],
      ['\u043f\u043e \u0445\u043e\u0434\u0443 \u0441\u043e\u043b\u043d\u0446\u0430|\u041f\u043e \u0445\u043e\u0434\u0443 \u0441\u043e\u043b\u043d\u0446\u0430', 'по ходу солнца'],
      ['\u043f\u0440\u043e\u0446\u0435\u0441\u0441[\u0430-\u044f]* \u043e \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0445 \u043f\u0435\u043d\u043d\u0438\u043d\u0433\u0430\u0445', 'процесс о последних пеннингах'],
      ['\u043a\u043e\u043c\u043f\u0435\u043d\u0441\u0430\u0446\u0438\u0438\u044e|\u043a\u043e\u043c\u043f\u0435\u043d\u0441\u0430\u0446\u0438\u044f', 'компенсация'],
      ['\u0421\u0431\u043e\u0440\u0449\u0438\u043a\u0443|\u0421\u0431\u043e\u0440\u0449\u0438\u043a', 'Сборщик'],
      ['«нет»', '«нет»']
    ],
    en: [
      ['B\\. S\\.|BOERENSCHROOM|Boeren-Schroom', 'B. S.'],
      ['\\bpot\\b|\\bPot\\b', 'pot'],
      ['Personeel', 'Personeel'],
      ['Verponding', 'Verponding'],
      ['Geslacht', 'Geslacht'],
      ['Gemaal', 'Gemaal'],
      ['Constable', 'Constable'],
      ['Receiver', 'Receiver'],
      ['niet', 'niet']
    ],
    nl: [
      ['B\\. S\\.|BOERENSCHROOM', 'B. S.'],
      ['\\bkas\\b|\\bKas\\b', 'kas'],
      ['Ontvanger', 'Ontvanger'],
      ['Personeel', 'Personeel'],
      ['Verponding', 'Verponding'],
      ['Geslacht', 'Geslacht'],
      ['Gemaal', 'Gemaal'],
      ['[Vv]eldwachter\\w*', 'veldwachter'],
      ['met de zon om|Met de zon om', 'met de zon om'],
      ['niet', 'niet']
    ]
  };
  function journalGloss(escapedText) {
    let s = String(escapedText);
    (GLOSS_WRAP[T.getLang()] || []).forEach(([re, key]) => {
      if (!glossDef(key)) return;
      s = s.replace(new RegExp(re, 'g'),
        (m) => '<span class="gterm" data-gloss="' + esc(key) + '">' + m + '</span>');
    });
    return s;
  }
  /* Волна 5 (каталог №36): термины-тултипы в тексте правил. Словарь тот же,
   * что и у журнала, но термин подчёркивается только при ПЕРВОМ вхождении —
   * статья не превращается в решето сносок. Один общий проход по большому
   * регэкспу: вставленные span-атрибуты уже не пересканируются. */
  function rulesGloss(escapedText) {
    const defs = (GLOSS_WRAP[T.getLang()] || []).filter(([re, key]) => glossDef(key));
    if (!defs.length) return String(escapedText);
    const big = new RegExp(defs.map(([re]) => '(?:' + re + ')').join('|'), 'g');
    const done = {};
    return String(escapedText).replace(big, (m) => {
      for (const [re, key] of defs) {
        if (done[key]) continue;
        try { if (new RegExp('^(?:' + re + ')$').test(m)) { done[key] = true;
          return '<span class="gterm" data-gloss="' + esc(key) + '">' + m + '</span>'; } }
        catch (e) { /* malformed term regex — skip it */ }
      }
      return m;
    });
  }
  function showGlossTip(anchor) {
    if (!tipEl) { tipEl = el('div', 'bstip'); tipEl.style.display = 'none'; document.body.appendChild(tipEl); }
    const term = anchor.dataset.gloss || '';
    const def = glossParts(term);
    if (!def) return;
    tipEl._glossFor = term;
    /* E1 «сноска»: шапка «сноска · термин · 1840», определение и
     * микропример — голос 1840-го (EB Garamond) в примере */
    tipEl.innerHTML = '<div class="tip-name"><i class="tip-fn">' + esc(t('tip.footnote')) + '</i>' +
      esc(term) + '<span class="tip-yr">1840</span></div>' +
      '<div class="gloss-def">' + def.d + '</div>' +
      (def.ex ? '<div class="gloss-ex">' + esc(def.ex) + '</div>' : '');
    tipEl.style.display = 'block';
    const r = anchor.getBoundingClientRect();
    const tw = Math.min(340, window.innerWidth - 24);
    tipEl.style.width = tw + 'px';
    let x = Math.min(window.innerWidth - tw - 12, r.left);
    let y = r.bottom + 8;
    if (y + 170 > window.innerHeight) y = Math.max(8, r.top - 160);
    tipEl.style.left = Math.max(8, x) + 'px';
    tipEl.style.top = y + 'px';
  }
  function wireTooltips() {
    if (!tipEl) { tipEl = el('div', 'bstip'); tipEl.style.display = 'none'; document.body.appendChild(tipEl); }
    const app = $('#app'); if (!app) return;
    app.onpointerover = (ev) => {
      const gt = ev.target.closest && ev.target.closest('.gterm[data-gloss]');
      if (gt) { showGlossTip(gt); return; }
      const cm = ev.target.closest && ev.target.closest('.cardmini[data-card], .plate[data-card]');
      if (cm) showTip(cm, +cm.dataset.card);
    };
    app.onpointerout = (ev) => {
      const gt = ev.target.closest && ev.target.closest('.gterm[data-gloss]');
      if (gt) { hideTip(); return; }
      const cm = ev.target.closest && ev.target.closest('.cardmini[data-card], .plate[data-card]');
      if (cm) hideTip();
    };
    /* тач: тап по термину показывает справку, тап мимо — прячет */
    app.onclick = (ev) => {
      const gt = ev.target.closest && ev.target.closest('.gterm[data-gloss]');
      if (gt) {
        if (tipEl && tipEl.style.display === 'block' && tipEl._glossFor === gt.dataset.gloss) hideTip();
        else showGlossTip(gt);
        return;
      }
      if (tipEl && tipEl.style.display === 'block' && tipEl._glossFor) hideTip();
    };
  }
  function showTip(anchor, cardNum) {
    const c = E.CARDS[cardNum - 1];
    const lang = T.getLang();
    const drift = Object.keys(E.EDITIONS).map(id => {
      const cfg = E.EDITIONS[id];
      const yr = ((cfg.plateTag || String(cfg.date)).match(/\d{4}/) || [cfg.id])[0];
      return '<span class="tip-drift-row"><b>' + yr + '</b> ' + ((cfg.roles || [])[cardNum - 1] || c.nl) + '</span>';
    }).join('');
    const rhyme = c[lang + 'Text'] && c[lang + 'Text'] !== '—' ? c[lang + 'Text'] : c.nlText;
    tipEl.innerHTML =
      '<div class="tip-top"><span class="tip-vig">' + iconVig(cardNum) + '</span>' +
      '<div><div class="tip-name">' + (c[lang] || c.nl) + ' <span class="tip-n">№ ' + c.n + '</span></div>' +
      '<div class="tip-drift">' + drift + '</div></div></div>' +
      (rhyme ? '<div class="tip-rhyme">„' + rhyme + '“</div>' : '') +
      (c.n === 6 ? '<div class="tip-note">' + t('tip.card6') + '</div>' : '');
    tipEl.style.display = 'block';
    const r = anchor.getBoundingClientRect();
    const tw = 320;
    let x = Math.min(window.innerWidth - tw - 12, r.left);
    let y = r.bottom + 8;
    if (y + 240 > window.innerHeight) y = Math.max(8, r.top - 230);
    tipEl.style.left = Math.max(8, x) + 'px';
    tipEl.style.top = y + 'px';
  }
  function hideTip() { if (tipEl) tipEl.style.display = 'none'; }

  /* ---------------- game restore (localStorage resume) ---------------- */
  function restoreGame(dg) {
    S.cfg = dg.state.cfg;
    S.g = dg.state;
    S.g.rng = EN.makeRng(dg.seed || S.seed);
    if (dg.rng) S.g.rng.restore(dg.rng);
    S.lastEv = dg.lastEv || null;
    S.lastEvShown = null;
    S.actShown = null;                       // resumed game: band builds silently
    S.ev = EN.roleEV(S.cfg, S.g.players.length, 6000, dg.seed || S.seed);
    /* lab 3 pack: the party's physical memory travels with the save */
    S.stamps = Array.isArray(dg.stamps) ? dg.stamps.slice(-60) : [];
    S.throwHist = Array.isArray(dg.throwHist) ? dg.throwHist.slice(-60) : [];
    S.maxPot = dg.maxPot || 0; S.maxPotN = dg.maxPotN || 0;
  }

  /* ---------------- about ---------------- */
  function aboutScreen() {
    /* Wave U «музейный колофон»: раньше здесь была одна панель с двумя
     * абзацами и три четверти пустоты — теперь витрина проекта: о проекте,
     * что внутри, быстрый старт, клавиши, источники и колофон. */
    const s = el('section', 'screen about');
    const hero = el('div', 'panel abouthero');
    hero.appendChild(el('h2', 'panel-title', t('about.heading')));
    hero.appendChild(el('p', 'aboutlead', gloss(t('about.body'))));
    hero.appendChild(el('p', 'aboutcite', t('about.cite')));
    s.appendChild(hero);

    const grid = el('div', 'aboutgrid');

    const feat = el('div', 'panel aboutcard');
    feat.appendChild(el('h3', 'aboutcard-title', t('about.features.title')));
    const ful = el('ul', 'aboutlist');
    [1, 2, 3, 4, 5, 6].forEach(n => ful.appendChild(el('li', '', t('about.features.f' + n))));
    feat.appendChild(ful);
    grid.appendChild(feat);

    const quick = el('div', 'panel aboutcard');
    quick.appendChild(el('h3', 'aboutcard-title', t('about.quick.title')));
    const qol = el('ol', 'aboutlist');
    [1, 2, 3, 4].forEach(n => qol.appendChild(el('li', '', t('about.quick.s' + n))));
    quick.appendChild(qol);
    quick.appendChild(el('p', 'dim aboutfoot', t('about.quick.foot')));
    grid.appendChild(quick);

    const keys = el('div', 'panel aboutcard');
    keys.appendChild(el('h3', 'aboutcard-title', t('about.keys.title')));
    keys.appendChild(el('p', 'aboutbody', t('about.keys.body')));
    keys.appendChild(el('p', 'dim aboutfoot', t('about.keys.foot')));
    grid.appendChild(keys);

    const src = el('div', 'panel aboutcard');
    src.appendChild(el('h3', 'aboutcard-title', t('about.sources.title')));
    const sul = el('ul', 'aboutlist srclist');
    [1, 2, 3, 4, 5, 6].forEach(n => sul.appendChild(el('li', '', t('about.sources.l' + n))));
    src.appendChild(sul);
    grid.appendChild(src);

    const colo = el('div', 'panel aboutcard colophon');
    colo.appendChild(el('h3', 'aboutcard-title', t('about.colophon.title')));
    colo.appendChild(el('p', 'aboutbody', t('about.colophon.body', { v: EN.ENGINE_VERSION })));
    /* №51 «исходники»: у кода реконструкции — парадный вход */
    const repoBtn = el('button', 'btn small about-repo', t('about.repo'));
    repoBtn.title = t('about.repoSub');
    repoBtn.onclick = () => { try { window.open(REPO_URL, '_blank', 'noopener'); } catch (e) { /* decorative */ } };
    colo.appendChild(repoBtn);
    colo.appendChild(el('div', 'about-orn', mastOrn()));
    grid.appendChild(colo);

    /* №52 «экран источников»: благодарности и архив изданий одним
     * экраном — материалы уже собраны в досье каждого свидетеля */
    const thanks = el('div', 'panel aboutcard');
    thanks.appendChild(el('h3', 'aboutcard-title', t('about.thanks.title')));
    const tul = el('ul', 'aboutlist srclist');
    ['about.thanks.b1', 'about.thanks.b2', 'about.thanks.b3'].forEach(k => tul.appendChild(el('li', '', t(k))));
    thanks.appendChild(tul);
    thanks.appendChild(el('p', 'dim aboutfoot', '<b>' + esc(t('about.archive')) + ':</b> ' + esc(t('about.archiveCap'))));
    grid.appendChild(thanks);

    /* v1.4.4 «правовой уголок»: честно о правах на сканы — это музейный проект,
     * стоящий на снимках живых фотографов и коллекций; тейкдаун — без споров */
    const legal = el('div', 'panel aboutcard');
    legal.appendChild(el('h3', 'aboutcard-title', t('about.legal.title')));
    legal.appendChild(el('p', 'aboutbody', gloss(t('about.legal.body'))));
    legal.appendChild(el('p', 'aboutbody', gloss(t('about.legal.own'))));
    legal.appendChild(el('p', 'dim aboutfoot', gloss(t('about.legal.takedown'))));
    grid.appendChild(legal);

    s.appendChild(grid);

    /* №50 «витрина обновлений»: ченджлог музейными табличками —
     * записная книжка реставраций, как в настоящем музее */
    const logp = el('div', 'panel aboutlog');
    logp.appendChild(el('h3', 'aboutcard-title', t('about.log.title')));
    logp.appendChild(el('p', 'dim aboutlog-cap', t('about.log.cap')));
    const chgRow = el('div', 'aboutlog-row');
    CHANGELOG.forEach(([v, k]) => {
      chgRow.appendChild(el('div', 'chg-plaque',
        '<span class="chg-v">' + v + '</span><span class="chg-t">' + esc(t(k)) + '</span>'));
    });
    logp.appendChild(chgRow);
    s.appendChild(logp);
    return s;
  }

  /* №50: вехи сборки — честные версии движка (колофон печатает ту же) */
  const CHANGELOG = [
    ['v1.3.0', 'chg.130'], ['v1.3.2', 'chg.132'], ['v1.4.2', 'chg.142'], ['v1.4.3', 'chg.143'],
    ['v1.4.4', 'chg.144']
  ];
  /* №51: адрес парадного входа кода — обновить при публикации */
  const REPO_URL = 'https://github.com/boerenschroom/boerenschroom';

  /* Space / Enter = throw the dice: the «one button» table feel.
   * Only while it is a human's turn in the play/endgame phase and the
   * roll button is actually on the table; inputs and auction buttons
   * keep their normal keyboard behaviour.
   * Мастерская: торги по клавишам — 1/2/3 ступени ставки (e.code работает
   * и на русской раскладке), P — пас, Enter в поле своей ставки —
   * подтвердить ставку; Space остаётся броском. */
  document.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT') {
      const g0 = S.g;
      if (e.key === 'Enter' && g0 && S.tab === 'game' && g0.phase !== 'over') {
        const ok = $('#controls .btnrow .btn.primary');
        if (ok && !ok.disabled) { e.preventDefault(); ok.click(); }
      }
      return;
    }
    if (tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return;
    const g = S.g;
    if (!g || S.tab !== 'game' || g.phase === 'over') return;
    const p = g.players[g.turn];
    if ((g.phase === 'auction-officials' || g.phase === 'auction-farmers') && p && p.kind === 'human') {
      const btns = $$('#controls .btnrow .btn');
      if (g.phase === 'auction-officials') {
        const dmap = { Digit1: 0, Digit2: 1, Digit3: 2 };
        if (dmap[e.code] != null && btns[dmap[e.code]]) {
          e.preventDefault(); if (!btns[dmap[e.code]].disabled) btns[dmap[e.code]].click(); return;
        }
      }
      if (e.key === 'p' || e.key === 'P' || e.key === 'з' || e.key === 'З' ||
          (g.phase === 'auction-farmers' && (e.key === 's' || e.key === 'S'))) {
        const skip = btns[btns.length - 1];
        if (skip) { e.preventDefault(); skip.click(); return; }
      }
    }
    if (e.key !== ' ' && e.key !== 'Enter') return;
    if (g.phase === 'auction-officials' || g.phase === 'auction-farmers') return;
    if (!p || p.kind !== 'human') return;
    const b = $('#controls .rollbtn');
    if (b) { e.preventDefault(); b.click(); }
  });

  /* ---------------- boot ---------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const d = LS.load();
    if (d) {
      T.setLang(d.lang || 'ru');
      S.theme = (d.theme === 'day' || d.theme === 'evening' || d.theme === 'gazet') ? d.theme : 'gazet';
      if (d.editionId && E.EDITIONS[d.editionId]) S.editionId = d.editionId;
      if (d.variants && Object.keys(d.variants).length) S.variants = d.variants;
      if (Array.isArray(d.players) && d.players.length >= 2) S.players = d.players;
      if (d.seed) S.seed = d.seed;
      if (d.grainSeed) { S.grainSeed = d.grainSeed; applyGrain(S.grainSeed); }
      if (d.tl) S.tl = d.tl;
      if (d.setup && d.setup.done) S.setup = d.setup;
      if (d.rules) S.rules = d.rules;
      if (d.cast && d.cast.filter) S.cast = d.cast;
      /* cardArt из сохранения не читаем: «Буры» — единственный вид,
       * прежние сохранения с litho/symbolic мягко возвращаются на растр */
      if (d.pace && PACE[d.pace]) S.pace = d.pace;
      if (d.scene === 'cinema' || d.scene === 'chronicle' || d.scene === 'quiet') S.scene = d.scene;
      if (typeof d.seedAuto === 'boolean') S.seedAuto = d.seedAuto;
      if (d.botDifficulty === 'easy' || d.botDifficulty === 'normal' || d.botDifficulty === 'hard') S.botDifficulty = d.botDifficulty;
      if (typeof d.tourOn === 'boolean') S.tourOn = d.tourOn;
      if (typeof d.tourDone === 'boolean') S.tourDone = d.tourDone;
      if (typeof d.replicaOn === 'boolean') S.replicaOn = d.replicaOn;
      if (d.logMode === 'mile' || d.logMode === 'full') S.logMode = d.logMode;
      if (typeof d.sound === 'boolean') S.sound = d.sound;
      if (typeof d.soundVol === 'number' && d.soundVol >= 0 && d.soundVol <= 1) S.soundVol = d.soundVol;
      if (typeof d.actLight === 'boolean') S.actLight = d.actLight;
      if (typeof d.fntBig === 'boolean') S.fntBig = d.fntBig;
      if (d.railTab === 'wallets' || d.railTab === 'chron' || d.railTab === 'throws') S.railTab = d.railTab;
      if (d.lab) Object.assign(S.lab, d.lab);
      loadLabReg();          // реестр протоколов: восстанавливает и нумерацию опытов
      if (d.game && d.game.state && d.game.state.cfg) {
        try { restoreGame(d.game); } catch (e) { S.g = null; }
      }
      S.tab = d.tab || 'game';
    }
    /* миграция правил: зал правил открывается плакатом (Ч2) — сохранённый
     * режим «Один текст» из прежних сборок переносится один раз */
    if (S.rules && S.rules.mode === 'single' && S.rules.v2 !== 2) S.rules.mode = 'poster';
    if (S.rules) S.rules.v2 = 2;
    applyTheme();
    render();
    if (S.g) setTimeout(pump, 350);   // resume a saved game (bots continue)
    /* гайка-настройки: клик мимо и Esc закрывают; Esc же прячет ярлык E2 */
    document.addEventListener('click', (e) => {
      if (!S.gearOpen) return;
      if (e.target.closest && (e.target.closest('#gearpop') || e.target.closest('.gearbtn'))) return;
      S.gearOpen = false; render();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      let touched = false;
      if (S.gearOpen) { S.gearOpen = false; touched = true; }
      if (S.explain) { S.explain = null; touched = true; }
      if (touched) render();
    });
  });
  /* v1.3.2: e2e-выключатель автосохранения — window.BS_NO_SAVE = 1 перед
   * reload даёт честный сброс к заводским 4 местам (beforeunload больше
   * не пересохраняет восстановленную партию поверх removeItem). */
  window.addEventListener('beforeunload', () => { if (!window.BS_NO_SAVE) LS.save(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && !window.BS_NO_SAVE) LS.save(); });

  /* QA hook (used by agent-browser checks; harmless in production) */
  window.BSDebug = {
    game: () => S.g,
    state: () => S,                        // e2e: состояние приложения (голос зала и т.п.)
    /* вид карт: геттер/сеттер — «Буры» основной, litho/symbolic запасные */
    art: (v) => { if (v === 'bury' || v === 'litho' || v === 'symbolic') { S.cardArt = v; render(); } return S.cardArt; },
    zone: () => renderBotZone(),
    victory: () => scheduleVictory(),      // e2e: open the curtain on demand
    outcome: () => S.lastLedger,
    schroom: () => schroomFX({ items: [{ schroom: true, prm: { n: (S.g ? S.g.taxLevel + 1 : 2), player: 'Veldwachter', fee: 3 } }] }),
    conservation: () => {
      const g = S.g; if (!g) return null;
      return g.players.reduce((a, p) => a + p.purse, 0) + g.pot;
    }
  };
})(window);
