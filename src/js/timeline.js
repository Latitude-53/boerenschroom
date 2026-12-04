/* =========================================================================
 * Boerenschroom — timeline data (phase B of the UI upgrade)
 * Mirrors data/editions.json (22 editions, 1874 → 1984) + curated notes.
 * Content strings (title/holding/context) are historical facts — kept as
 * recorded; short notes are provided per language {en,ru,nl}.
 * line: koster | spear | wartime | retail | official | other
 * status: verified | record | attested | pending
 * ========================================================================= */
(function (root) {
  'use strict';

  const EDITIONS = [
    {
      id: 'koster-1874', year: 1874, approx: true, line: 'koster', milestone: 'first-text',
      title: 'Boerenschroomspel',
      date: '1874 (working hypothesis; museum: «tweede helft 19de eeuw»)',
      publisher: 'H.G. Koster C.Jzn., Amsterdam',
      holding: 'Museum De Lakenhal, Leiden, inv. 5824 · spellenlab 45235',
      docs: 'docs/editions/koster-1874.md', status: 'verified', playable: 'koster-1874',
      images: ['k74-lid', 'k74-booklet-cards', 'k74-booklet-rules', 'k74-display', 'k74-ad-1874'],
      note: {
        en: 'The oldest known edition and the FIRST COMPLETE RULES TEXT: booklet «Van het Boerenschroomspel», Art. 1–6 + 2 NB. Amsterdam paper trade, documented at Nieuwendijk 1876–1887.',
        ru: 'Старейшее известное издание и ПЕРВЫЙ ПОЛНЫЙ ТЕКСТ ПРАВИЛ: буклет «Van het Boerenschroomspel», ст. 1–6 + 2 NB. Амстердамская книжная торговля, документирована на Nieuwendijk 1876–1887.',
        nl: 'De oudst bekende uitgave en de EERSTE VOLLEDIGE REGELTEKST: boekje «Van het Boerenschroomspel», Art. 1–6 + 2 NB. Amsterdamse papierhandel, gedocumenteerd aan de Nieuwendijk 1876–1887.'
      }
    },
    {
      id: 'blazer-metz-1880', year: 1880, approx: false, line: 'other', milestone: null,
      title: 'Boerenschroom («Belastingspel»)',
      date: '1880', publisher: 'D. Blazer & Metz, Rotterdam («DB & M R, No 1820»)',
      holding: 'spellenlab 36493 + 36313 (two copies)', docs: null, status: 'record', playable: null,
      note: {
        en: 'Earliest dated named-publisher edition after Koster. The record describes one letter B and one S per die — the engine «dual» dice variant.',
        ru: 'Самое раннее издание с именем издателя после Костера. В записи: по одной букве B и S на каждой кости — вариант «dual» в движке.',
        nl: 'Vroegste gedateerde uitgave met naam van de uitgever na Koster. Volgens het record een letter B en een S per dobbelsteen — de «dual»-variant van de engine.'
      }
    },
    {
      id: 'slot-zuylen-1890', year: 1890, approx: true, line: 'other', milestone: 'trigger-solved',
      title: 'Boerschroom (leaf) / Boerenschroom (lid & cards)',
      date: {
        en: 'c. 1890 (no year on the leaf)', ru: 'ок. 1890 (на листе года нет)', nl: 'ca. 1890 (geen jaar op het blad)'
      }, publisher: null,
      holding: 'Kasteelmuseum Slot Zuylen · spellenlab 44324, photos by Fred Horn',
      docs: 'docs/editions/slot-zuylen-1890.md', status: 'verified', playable: 'slot-zuylen-1890',
      images: ['sz-lid', 'sz-lid-full', 'sz-box-cards', 'sz-cards-full', 'sz-box-view', 'sz-cards-leaf', 'sz-leaf'],
      note: {
        en: 'The complete wooden-box set from Horn\'s article. The leaf is the (near-verbatim) source of Horn\'s 2024 translation; card № 6 iconography SOLVES the trigger question: B + S together, Personeel = double blank.',
        ru: 'Комплект в деревянной коробке из статьи Хорна. Лист — почти дословный источник перевода Хорна 2024; иконография карты № 6 РЕШАЕТ вопрос триггера: B + S вместе, подушное = двойная пустая.',
        nl: 'De complete set in de houten kist uit Horns artikel. Het blad is de vrijwel letterlijke bron van Horns vertaling 2024; de iconografie van kaart № 6 LOSST de triggervraag op: B + S samen, Personeel = dubbele niet.'
      }
    },
    {
      id: 'spellenlab-41595', year: 1895, approx: true, line: 'other', milestone: null,
      title: 'Boerschroom (leaf, coll. Christine Sinninghe Damsté)',
      date: {
        en: 'c. 1895 (record: Onbekend, bron: Hongs)', ru: 'ок. 1895 (запись: Onbekend, bron: Hongs)', nl: 'ca. 1895 (record: Onbekend, bron: Hongs)'
      }, publisher: null,
      holding: 'spellenlab 41595 · collectie Christine Sinninghe Damsté', docs: null,
      status: 'verified', playable: null,
      images: ['s41595-lid-1', 's41595-lid-2', 's41595-layout', 's41595-cards', 's41595-fan', 's41595-box-leaf', 's41595-box-hammer', 's41595-box-inside'],
      note: {
        en: 'THIRD ORIGINAL RULES TEXT: the leaf «BOERSCHROOM.» (double S) transcribed from the owner\'s photos — Art. 1–6, stake 15 à 20, sibling of the 1890 leaf. Complete hand-coloured set photographed: lid, 8 cards, fiche box.',
        ru: 'ТРЕТИЙ ОРИГИНАЛЬНЫЙ ТЕКСТ ПРАВИЛ: лист «BOERSCHROOM.» (двойное S) транскрибирован по фото владельца — ст. 1–6, взнос 15 à 20, брат листа 1890 года. Снят весь комплект ручной раскраски: крышка, 8 карт, коробка с фишками.',
        nl: 'DERDE ORIGINELE REGELTEKST: het blad «BOERSCHROOM.» (dubbele S) getranscribeerd naar de foto\'s van de eigenaar — Art. 1–6, inzet 15 à 20, broer van het blad van 1890. Volledige met de hand gekleurde set gefotografeerd: deksel, 8 kaarten, fischendoosje.'
      }
    },
    {
      id: 'bijenkorf-1900', year: 1900, approx: false, line: 'retail', milestone: null,
      title: 'Boerenschroom', date: '1900', publisher: {
        en: 'De Bijenkorf (department store)', ru: 'De Bijenkorf (универмаг)', nl: 'De Bijenkorf (warenhuis)'
      },
      holding: 'spellenlab 37957', docs: null, status: 'record', playable: null,
      note: {
        en: 'Retail edition by the Amsterdam department store — the satire reaches the shop counter.',
        ru: 'Торговое издание амстердамского универмага — сатира доходит до прилавка.',
        nl: 'Winkeluitgave van het Amsterdamse warenhuis — de satire bereikt de toonbank.'
      }
    },
    {
      id: 'gebr-koster-arnhem-toen-en-nu', year: 1910, approx: true, line: 'koster', milestone: null,
      title: 'Een oud rijksbelastingskansspel van toen en nu (info leaf)',
      date: {
        en: 'early 20th c. (exact year unknown)', ru: 'начало XX века (год точно неизвестен)', nl: 'begin 20ste eeuw (jaar onbekend)'
      }, publisher: 'Gebr. Koster, Arnhem',
      holding: 'known from Horn 2024; leaf not yet located', docs: null, status: 'attested', playable: null,
      note: {
        en: 'Info leaf, not yet located; candidate source of Horn\'s translation (modern tax names) — open question OQ-19.',
        ru: 'Информационный лист, ещё не найден; кандидат на источник перевода Хорна (современные названия налогов) — открытый вопрос ОКВ-19.',
        nl: 'Informatieblad, nog niet gevonden; kandidaat-bron van Horns vertaling (moderne belastingnamen) — open vraag OQ-19.'
      }
    },
    {
      id: 'spellenlab-34287', year: 1915, approx: true, line: 'other', milestone: null,
      title: 'Boerenschroom Spel (hybrid box, lid attr. Daan Hoeksema)',
      date: {
        en: '1915 (record); lid stylistically 1905–1915', ru: '1915 (запись); крышка стилистически 1905–1915', nl: '1915 (record); deksel stilistisch 1905–1915'
      }, publisher: null,
      holding: 'spellenlab 34287, bron: Hongs', docs: 'docs/editions/spellenlab-34287-1915.md',
      status: 'verified', playable: 'spellenlab-34287',
      images: ['lid-window', 'lid-card', 'lid-bottom', 's34287-interior', 'rules-band1', 'rules-band2', 'rules-band3', 'rules-band4', 'rules-band5'],
      note: {
        en: 'FOURTH ORIGINAL RULES TEXT. Jugendstil lid; a hybrid box: foreign cards + 5 of 6 dice from the game Klok en Hamer; highest stake of all texts (20 à 25).',
        ru: 'ЧЕТВЁРТЫЙ ОРИГИНАЛЬНЫЙ ТЕКСТ ПРАВИЛ. Крышка в стиле югендстиль; гибридная коробка: иностранные карты и 5 из 6 костей от игры Klok en Hamer; самый высокий взнос из всех текстов (20 à 25).',
        nl: 'VIERDE ORIGINELE REGELTEKST. Jugenstil-deksel; hybride kist: buitenlandse kaarten en 5 van de 6 stenen uit het spel Klok en Hamer; hoogste inzet van alle teksten (20 à 25).'
      }
    },
    {
      id: 'spear-spier-1918', year: 1918, approx: false, line: 'spear', milestone: 'across-the-war',
      title: 'Boerenschroom (Bavaria)',
      date: '1918', publisher: 'J. W. Spier & Söhne («Bavaria»), Fürth — later J. W. Spear & Sons',
      holding: 'spellenlab 44991, photos Jan van Delden · Museum Rotterdam 30089',
      docs: 'docs/editions/spear-spier-1918.md', status: 'verified', playable: 'spear-spier-1918',
      images: ['s1918-lid', 's1918-tins', 's1918-fan', 's1918-leaf'],
      note: {
        en: 'The game CROSSES WWI: production moves to Germany, two roles are renamed (Klerk→Schrijver, Veldwachter→Omroeper), every rhyme rewritten, modern tax names — mechanics intact. Turn direction flips to the left.',
        ru: 'Игра ПЕРЕЖИВАЕТ ПЕРВУЮ МИРОВУЮ: производство уходит в Германию, две роли переименованы (Klerk→Schrijver, Veldwachter→Omroeper), все стишки переписаны, современные названия налогов — механика цела. Направление хода меняется на левое.',
        nl: 'Het spel GAAT DE EERSTE WERELDOORLOG OVER: productie verhuist naar Duitsland, twee rollen krijgen een nieuwe naam (Klerk→Schrijver, Veldwachter→Omroeper), alle rijmen herschreven, moderne belastingnamen — de mechaniek blijft intact. Speelrichting draait naar links.'
      }
    },
    {
      id: 'spear-1920', year: 1920, approx: false, line: 'spear', milestone: null,
      title: 'Boerenschroom (Spear\'s Spelen)', date: '1920',
      publisher: 'Spear\'s Spelen / J.W. Spier & Söhne',
      holding: 'spellenlab 18234', docs: null, status: 'record', playable: null,
      note: {
        en: 'The anglicizing era of the Fürth firm begins.',
        ru: 'Началась эпоха англизации фирмы из Фюрта.',
        nl: 'De verengelste periode van de Fürthse firma begint.'
      }
    },
    {
      id: 'spier-1925', year: 1925, approx: false, line: 'spear', milestone: null,
      title: 'Boerenschroom', date: '1925', publisher: 'Spear\'s Games, Fürth',
      holding: 'spellenlab 42509, photos: Eddy Raymann + Mijndert Anker', docs: null,
      status: 'record', playable: null,
      images: ['s1925-box', 's1925-box-2', 's1925-cards-1', 's1925-cards-2', 's1925-lid-rules'],
      note: {
        en: 'Complete rules leaf photographed; collation against 1918 pending — German typesetter traces noted (fishes/fische, bekommen, lettrs/gworpen).',
        ru: 'Снят полный лист правил; сличение с 1918 впереди — замечены следы немецкого наборщика (fishes/fische, bekommen, lettrs/gworpen).',
        nl: 'Volledig regelsblad gefotografeerd; collatie met 1918 volgt — sporen van een Duitse zetter (fishes/fische, bekommen, lettrs/gworpen).'
      }
    },
    {
      id: 'perry-1925', year: 1925, approx: false, line: 'retail', milestone: null,
      title: 'Perry\'s Boerenschroom', date: '1925', publisher: 'Perry',
      holding: 'spellenlab 19845 + 31924', docs: null, status: 'record', playable: null,
      note: {
        en: 'A competing 1925 imprint — evidence of the game\'s 1920s popularity.',
        ru: 'Конкурирующий бренд 1925 года — свидетель популярности игры в 1920-е годы.',
        nl: 'Een concurrerende uitgave uit 1925 — bewijs van de populariteit in de jaren twintig.'
      }
    },
    {
      id: 'spear-1930', year: 1930, approx: false, line: 'spear', milestone: null,
      title: 'Boerenschroom Nieuwe Uitgave', date: '1930', publisher: 'Spear',
      holding: 'spellenlab 44496', docs: null, status: 'record', playable: null,
      note: {
        en: '«Nieuwe Uitgave» — revised Spear edition of the interwar period.',
        ru: '«Nieuwe Uitgave» — переработанное межвоенное издание Spear.',
        nl: '«Nieuwe Uitgave» — herziene tussenoorlogsuitgave van Spear.'
      }
    },
    {
      id: 'koster-bussum-1942', year: 1942, approx: false, line: 'koster', milestone: 'wartime',
      title: 'Boerenschroom', date: {
        en: '1942 (K-1785/1795 — occupation paper rationing)', ru: '1942 (K-1785/1795 — бумажный дефицит оккупации)', nl: '1942 (K-1785/1795 — papierschaarste onder bezetting)'
      },
      publisher: 'Gebr. Koster, Bussum',
      holding: 'spellenlab 43998 · collection Sjoerd Stevan → Museum Havezate Mensinge (Roden)',
      docs: 'docs/editions/koster-bussum-1942.md', status: 'verified', playable: 'koster-bussum-1942',
      images: ['k1942-cover', 'k1942-cards', 'k1942-penningen', 'k1942-penning-dice', 'k1942-rules'],
      note: {
        en: 'Wartime edition under paper rationing (K-numbers, from 15.07.1941). Art: Ary Halsema (1909–1978). Cut-out pennies and banknotes «BOEREN SCHROOM 50». The booklet photo confirms the classic Koster section scheme; the body text is partly illegible — playable as a LINEAGE RECONSTRUCTION of the 1874 booklet (OQ-34). NB: Horn 2024 attributes the WWII edition to Van Goederen, Kortrijk — reconcile.',
        ru: 'Военное издание в условиях бумажного дефицита (K-номера, с 15.07.1941). Оформление: Ary Halsema (1909–1978). Вырубные пеннинги и банкноты «BOEREN SCHROOM 50». Фото буклета подтверждает классическую костёровскую схему разделов; тело текста читается не полностью — играется как РЕКОНСТРУКЦИЯ по линии буклета 1874 года (ОКВ-34). NB: Хорн 2024 относит военное издание к Van Goederen (Кортрейк) — требуется сличение.',
        nl: 'Oorlogsuitgave onder papierschaarste (K-nummers, vanaf 15.07.1941). Illustratie: Ary Halsema (1909–1978). Knippenningen en bankbiljetten «BOEREN SCHROOM 50». De foto bevestigt het klassieke Koster-schema; de bodytekst is deels onleesbaar — speelbaar als LIJN-RECONSTRUCTIE van het boekje van 1874 (OV-34). NB: Horn 2024 schrijft de oorlogsuitgave toe aan Van Goederen (Kortrijk) — concordantie volgt.'
      }
    },
    {
      id: 'gebr-coster-1942', year: 1942, approx: false, line: 'koster', milestone: null,
      title: 'Boerenschroom: Oud Hollands Kansspel voor Jong en Oud',
      date: '1942', publisher: 'Gebr. Coster', holding: 'spellenlab 20708',
      docs: null, status: 'record', playable: null,
      note: {
        en: 'Second wartime imprint — «Oud Hollands Kansspel», nationalist wartime marketing. To reconcile with Koster Bussum and Van Goederen (OQ).',
        ru: 'Второе военное издание — «Oud Hollands Kansspel», националистический маркетинг военных лет. Сличить с Koster Bussum и Van Goederen (ОКВ).',
        nl: 'Tweede oorlogsuitgave — «Oud Hollands Kansspel», nationalistische oorlogsmarketing. Te concorderen met Koster Bussum en Van Goederen (OV).'
      }
    },
    {
      id: 'wat-nood-1942', year: 1942, approx: false, line: 'wartime', milestone: null,
      title: 'Wat nood ?... Dobbelsteennood ?',
      date: '1942', publisher: {
        en: 'same wartime series (assumed)', ru: 'та же военная серия (предположительно)', nl: 'zelfde oorlogsreeks (verondersteld)'
      },
      holding: 'spellenlab 43997 · collection Sjoerd Stevan → Museum Havezate Mensinge (Roden)',
      docs: null, status: 'record', playable: null,
      images: ['wn1942-cover', 'wn1942-sheet', 'wn1942-dice-nets'],
      note: {
        en: 'Die-cut cardboard for gluing your OWN dice («OCH KOM !... IK MAAK ZE ZELF») — the paper shortage reached the dice. THE known source of the die-face layout B/S/blank.',
        ru: 'Вырубный картон для склейки СВОИХ костей («OCH KOM !... IK MAAK ZE ZELF») — бумажный дефицит добрался и до костей. Главный известный источник раскладки граней B/S/пустая.',
        nl: 'Stansvel karton om ZELF dobbelstenen te maken («OCH KOM !... IK MAAK ZE ZELF») — de papierschaarste bereikt zelfs de stenen. De bekende bron van de vlakindeling B/S/niet.'
      }
    },
    {
      id: 'van-goederen-wwii', year: 1943, approx: true, line: 'wartime', milestone: null,
      title: 'Boerenschroom (WWII paper-cover edition)', date: '1940–1945',
      publisher: 'Van Goederen, Kortrijk (per Horn 2024)',
      holding: 'Vlaams Speelkaartenmuseum (ex-collection Fred Horn)', docs: null,
      status: 'attested', playable: null,
      note: {
        en: 'No box: cards in a paper cover, dice sold separately. Horn 2024 p. 23; to reconcile with Koster Bussum 1942.',
        ru: 'Без коробки: карты в бумажной обложке, кости продавались отдельно. Хорн 2024, с. 23; сличить с Koster Bussum 1942.',
        nl: 'Zonder kist: kaarten in papieren omslag, stenen apart verkocht. Horn 2024 p. 23; te concorderen met Koster Bussum 1942.'
      }
    },
    {
      id: 'koster-bussum-1945', year: 1945, approx: true, line: 'koster', milestone: null,
      title: 'Boerenschroom (Koster, ca. 1945)', date: 'ca. 1945 (K1795 kennumber)',
      publisher: 'Koster', holding: 'spellenlab 33851', docs: null, status: 'record', playable: null,
      note: {
        en: 'Twin print run of the 1942 edition, still under kennumber K1795; mixed old/new spelling.',
        ru: 'Двойник тиража 1942 года, ещё под K-номером K1795; смешение старой и новой орфографии.',
        nl: 'Zusterdruk van de editie 1942, nog onder kennummer K1795; gemengde oude/nieuwe spelling.'
      }
    },
    {
      id: 'egel-1965', year: 1965, approx: false, line: 'retail', milestone: null,
      title: 'Boerenschroom', date: '1965', publisher: {
        en: 'Egel-Spelen (budget publisher, 1963–1965)', ru: 'Egel-Spelen (бюджетный издатель, 1963–1965)', nl: 'Egel-Spelen (budgetuitgever, 1963–1965)'
      },
      holding: 'spellenlab 17789 · herkomst: schenking Fred Horn',
      docs: 'docs/editions/egel-1965.md', status: 'verified', playable: 'egel-1965',
      images: ['egel-lid-rules', 'egel-cards-2', 'egel-cards-all', 'egel-parts', 'egel-ad'],
      note: {
        en: 'Budget edition by a short-lived publisher (active 1963–1965); record: 2–6 players, 16–45 min. The lid carries a modernised Dutch rules retelling — playable as a LATE-FAMILY reconstruction (1890 readings; OQ-35).',
        ru: 'Дешёвое издание недолго просуществовавшего издателя (1963–1965); в записи: 2–6 игроков, 16–45 минут. На крышке — модернизированный пересказ правил; играется как реконструкция позднего семейства (чтение 1890 года; ОКВ-35).',
        nl: 'Goedkope uitgave van een kortlevende uitgever (1963–1965); record: 2–6 spelers, 16–45 min. Op de deksel een gemoderniseerde regelshervertelling — speelbaar als reconstructie van de late familie (lezingen 1890; OV-35).'
      }
    },
    {
      id: 'megaprint-1984', year: 1984, approx: false, line: 'retail', milestone: null,
      title: 'Boerenschroom (Megaprint)', date: '1984', publisher: 'Megaprint',
      holding: 'spellenlab 49762 + 17308', docs: null, status: 'record', playable: null,
      note: {
        en: 'Part of the 1980s reissue wave (cf. Horn\'s «1980s facsimile»).',
        ru: 'Часть волны переизданий 1980-х (ср. «факсимиле 1980-х» у Хорна).',
        nl: 'Deel van de heruitgavegolf van de jaren tachtig (vgl. Horns «facsimitels 1980s»).'
      }
    },
    {
      id: 'ministerie-van-financien-1984', year: 1984, approx: false, line: 'official', milestone: 'home-coming',
      title: 'Boerenschroom (Ministerie van Financiën, Den Haag)',
      date: '1984', publisher: {
        en: 'Ministerie van Financiën, Den Haag', ru: 'Министерство финансов, Гаага', nl: 'Ministerie van Financiën, Den Haag'
      },
      holding: 'spellenlab 50565', docs: null, status: 'record', playable: null,
      note: {
        en: 'THE SATIRE COMES HOME: the Dutch Ministry of Finance itself reissued the tax-protest game — a century and a half after the game mocked the Receiver.',
        ru: 'САТИРА ВОЗВРАЩАЕТСЯ ДОМОЙ: нидерландское Министерство финансов само переиздало игру-протест против налогов — полтора века спустя после первой сатиры на Сборщика.',
        nl: 'DE SATIRE KOMT THUIS: het Nederlandse Ministerie van Financiën gaf het belastingprotestspel zelf opnieuw uit — anderhalve eeuw nadat het spel de Ontvanger had bespot.'
      }
    },
    {
      id: 'facsimile-1980s', year: 1985, approx: true, line: 'other', milestone: null,
      title: 'Boerenschroom facsimile', date: '1980s', publisher: null,
      holding: 'known from Horn 2024 overview', docs: null, status: 'attested', playable: null,
      note: {
        en: 'Facsimile of an early set, attested by Horn 2024; details to be traced.',
        ru: 'Факсимиле раннего комплекта, засвидетельствовано Хорном 2024; подробности предстоит разыскать.',
        nl: 'Facsimile van een vroege set, geattesteerd door Horn 2024; details volgen nog.'
      }
    },
    {
      id: 'hg-koster-undated', year: null, approx: true, line: 'koster', milestone: null,
      title: 'Boerenschroom (H.G. Koster, undated)', date: {
        en: 'undated', ru: 'без даты', nl: 'zonder jaar'
      }, publisher: 'H.G. Koster',
      holding: 'spellenlab 51032 · herkomst: schenking Eric van Waarden', docs: null,
      status: 'record', playable: null,
      note: {
        en: 'Second H.G. Koster witness besides Lakenhal 5824; undated — a candidate for the c. 1880s era.',
        ru: 'Второй свидетель печати H.G. Koster, помимо Lakenhal 5824; без даты — вероятно, около 1880-х.',
        nl: 'Tweede getuige van H.G. Koster naast Lakenhal 5824; zonder datum — kandidaat voor de periode ca. 1880.'
      }
    },
    {
      id: 'drie-kistjes', year: null, approx: true, line: 'other', milestone: null,
      title: 'Boerenschroom — «drie kistjes» (three small boxes)',
      date: 'undated', publisher: null,
      holding: 'spellenlab 21289, 49763 (schenking Fred Horn), 49764', docs: null,
      status: 'record', playable: null,
      note: {
        en: 'Three undated boxes, not yet catalogued — candidates for early material; to be photographed.',
        ru: 'Три недатированные коробки, не каталогизированы — кандидаты в ранние свидетели; предстоит фотофиксация.',
        nl: 'Drie gedatelooze kistjes, nog niet gecatalogiseerd — kandidaten voor vroege materiaal; fotografie volgt.'
      }
    }
  ];

  /* MILESTONES — the story beats shown as stars on the band */
  const MILESTONES = {
    'first-text': {
      year: 1874, en: 'First complete rules text', ru: 'Первый полный текст правил', nl: 'Eerste volledige regeltekst'
    },
    'trigger-solved': {
      year: 1890, en: 'Card № 6 solves the trigger', ru: 'Карта № 6 решает триггер', nl: 'Kaart № 6 lost de trigger op'
    },
    'across-the-war': {
      year: 1918, en: 'Across the Great War', ru: 'Сквозь мировую войну', nl: 'Door de Groote Oorlog heen'
    },
    'wartime': {
      year: 1942, en: 'Wartime paper rationing', ru: 'Военная бумажная экономия', nl: 'Papierschaarste in oorlogstijd'
    },
    'home-coming': {
      year: 1984, en: 'The Ministry of Finance reprints the protest', ru: 'Минфин переиздаёт протест', nl: 'Het Ministerie herdrukt het protest'
    }
  };

  /* span of the dated band; undated entries go to their own strip */
  const SPAN = { min: 1874, max: 1985 };

  const LINES = ['koster', 'spear', 'wartime', 'retail', 'official', 'other'];

  const API = { EDITIONS, MILESTONES, SPAN, LINES };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.BSTimeline = API;
})(typeof self !== 'undefined' ? self : this);
