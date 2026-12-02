/* 作ってみよう(quiz.js の GAME メニューから呼ばれます: HmtMake.start(api))
   テーマ(スライム・料理など)が決まっていて、たなの ざいりょうから、自分で えらんで いれて、完成させるゲーム。
   レベル1: 材料を えらぶだけ / レベル2: 一人分の分量(入れる・ストップ。はかり・計量カップ・計量スプーン) / レベル3〜5: 料理が むずかしく。
   前のレベルを ぜんぶ つくると、次のレベルが ひらく。きろくは この たんまつの localStorage。 */
(function () {
  'use strict';
  var A, KEY = 'hmt_make_v1', S = null, timers = [], G = null;

  /* ===== ざいりょう: [絵文字, 名前, 色, 種類(l=えき p=こな s=かたまり)] ===== */
  var I = {
    katakuri: ['⚪', 'かたくり粉', '#f4f1e8', 'p'], flour: ['🌾', '小麦粉', '#f6efe0', 'p'], rice: ['🍚', 'お米', '#fffdf2', 'p'], water: ['💧', '水', '#9fd4f7', 'l'],
    milk: ['🥛', '牛乳', '#fffaf0', 'l'], oil: ['🛢️', 'サラダ油', '#f3d56a', 'l'], soy: ['🍶', 'しょうゆ', '#6b3a1c', 'l'], mirin: ['🍶', 'みりん', '#e0b060', 'l'],
    vinegar: ['🍾', 'お酢', '#f0e0b0', 'l'], dashi: ['🐟', 'だしの素', '#e8c47a', 'p'], soap: ['🧴', '食器用洗剤', '#9de0c8', 'l'], color: ['🎨', '水性絵の具・食紅', '#ff8fb8', 'l'], pva: ['🧴', 'PVA入り洗濯のり', '#f1f4fb', 'l'], starch: ['🧴', 'でんぷんのり', '#f2ead8', 'l'], borax: ['🧂', 'ホウ砂', '#ffffff', 'p'], boric: ['⚗️', 'ホウ酸', '#ffffff', 'p'], warm: ['♨️', 'ぬるま湯', '#f9d9b0', 'l'],
    sugar: ['🍬', 'さとう', '#ffffff', 'p'], salt: ['🧂', 'しお', '#ffffff', 'p'], pepper: ['🌶️', 'こしょう', '#8a8a8a', 'p'], miso: ['🥫', 'みそ', '#c98a3a', 'p'],
    egg: ['🥚', 'たまご', '#ffe9a8', 's'], tofu: ['⬜', 'とうふ', '#ffffff', 's'], wakame: ['🌿', 'わかめ', '#2f7a3f', 's'], negi: ['🌱', 'ねぎ', '#4caf50', 's'],
    onion: ['🧅', 'たまねぎ', '#f2d9a0', 's'], potato: ['🥔', 'じゃがいも', '#d9b36c', 's'], carrot: ['🥕', 'にんじん', '#f08a24', 's'], meat: ['🥩', 'ぶた肉', '#e57373', 's'],
    mince: ['🥩', 'ひき肉', '#c9695a', 's'], chicken: ['🍗', 'とり肉', '#e8b27a', 's'], garlic: ['🧄', 'にんにく', '#fff3d0', 's'], tomato: ['🍅', 'トマト', '#e5483c', 's'],
    cheese: ['🧀', 'チーズ', '#ffd54a', 's'], butter: ['🧈', 'バター', '#ffe680', 's'], yeast: ['🧫', 'イースト', '#e8d9b0', 'p'], bp: ['🧪', 'ベーキングパウダー', '#ffffff', 'p'],
    vanilla: ['🌼', 'バニラ', '#fff6d6', 'l'], choco: ['🍫', 'チョコ', '#6b3b1f', 's'], strawberry: ['🍓', 'いちご', '#e53950', 's'], cream: ['🍦', '生クリーム', '#fffdf5', 'l'],
    curryroux: ['🟫', 'カレールウ', '#8a5a2b', 's'], noodle: ['🍜', '中華めん', '#f2d28b', 's'], gara: ['🍖', 'ガラスープの素', '#e8c27a', 'p'], naruto: ['🍥', 'なると', '#ffffff', 's'],
    shrimp: ['🍤', 'えび', '#f5a47a', 's'], douban: ['🌶️', 'とうばんじゃん', '#b3261e', 'p'], panko: ['🍘', 'パンこ', '#e8c27a', 'p'], ketchup: ['🥫', 'ケチャップ', '#d63b2c', 'l'],
    cooked: ['🍚', 'ごはん', '#ffffff', 's'], honey: ['🍯', 'はちみつ', '#f0b429', 'l'], lemon: ['🍋', 'レモン', '#f7e04a', 's'], banana: ['🍌', 'バナナ', '#f7dc4a', 's'],
    nori: ['🟩', 'のり', '#1c3a2a', 's'], apple: ['🍎', 'りんご', '#e5483c', 's']
  };
  var POOL = Object.keys(I);

  /* ===== 作りかた(手順)のかんたん記法 ===== */
  /* 'key:量:単位' 単位 = ml g 大さじ 小さじ 個 少々  (レベル1は量を つかいません) */
  function inn(say, items) { return { t: 'in', say: say, items: items.map(function (s) { var p = s.split(':'); var o = { k: p[0], a: +p[1] || 1, u: p[2] || '個' }; if (p[3]) o.r = p[3].split('-').map(Number); return o; }) }; }
  function act(say, k, n, to, tool, x) { return Object.assign({ t: 'act', say: say, k: k, n: n, to: to || '', tool: tool || '' }, x || {}); }
  var NOMSG = { boric: 'ホウ酸は ホウ砂とは べつの ものだよ', starch: '「PVA(ポリビニルアルコール)」と 書いてある のりを えらぼう' };
  var ACT = {
    mix: ['🥄', 'spin', 'ぐるぐる'], knead: ['👐', 'squish', 'ぎゅっ'], cut: ['🔪', 'chop', 'トントン'], heat: ['🔥', 'shake', 'ぐつぐつ'], boil: ['♨️', 'boil', 'ぐつぐつ'],
    fry: ['🥢', 'fry', 'ジュ〜'], bake: ['🔥', 'bake', 'じっくり'], wait: ['⏳', 'wait', 'まつよ'], shake: ['🙌', 'shake', 'フリフリ'], blow: ['😮‍💨', 'blow', 'ふ〜っ'],
    cool: ['🧊', 'cool', 'ひやひや'], pour: ['🫗', 'pourx', 'とくとく'], peel: ['✋', 'squish', 'つるん']
  };

  var R = [];
  function rec(id, lv, e, n, cont, fin, steps, o) { R.push(Object.assign({ id: id, lv: lv, e: e, n: n, cont: cont, fin: fin, steps: steps }, o || {})); }

  var ST_SLIME = [
    Object.assign(inn('コップ①に ざいりょうを いれよう(水は 水道から)', ['pva:50:ml', 'water:50:ml', 'color:1:少々']), { dec: ['starch'] }),
    act('わりばしで ぐるぐる まぜよう', 'mix', 6, '#ffc2da', '🥢'),
    Object.assign(inn('コップ②に ホウ砂と ぬるま湯を いれよう', ['borax:2:g', 'warm:25:ml']), { sw: 'cup', dec: ['boric'] }),
    act('ホウ砂が とけるまで まぜよう', 'mix', 5, '#fdeee0', '🥢'),
    act('②を ①に すこしずつ そそごう', 'pour', 4, '#ffb0cf', '', { merge: 1 }),
    act('かたまって くるまで まぜよう', 'mix', 5, '#ff8fb8', '🥢'),
    act('てで ぎゅっぎゅっ ももう', 'knead', 6)
  ];
  var ST_BUB = [
    inn('おなべに 水道の水を いれよう', ['water:100:ml']),
    act('ふっとう させよう', 'boil', 5, '#cdeefe'),
    act('さまして おこう', 'cool', 4),
    act('コップに うつそう', 'pour', 3, '', '', { cont2: 'cup' }),
    Object.assign(inn('コップに ざいりょうを いれよう', ['soap:30:ml:10-50', 'pva:30:ml:10-50', 'sugar:7:g:5-10']), { dec: ['starch'] }),
    act('あわが たたないよう そっと まぜよう', 'mix', 5, '#cdeefe', '🥢'),
    act('ストローで ふ〜っ!', 'blow', 5)
  ];
  var INFO_SLIME = { tools: '🥤 コップ2こ ・ 🥢 わりばし ・ 🥄 スプーン', tips: ['ホウ砂は 薬局・ドラッグストアで 買えます。「ホウ酸」とは べつの ものです。', '洗濯のりは「ポリビニルアルコール(PVA)」と 書いてある ものを えらびます。', '水性絵の具か 食紅は お好みで 少しだけ。'], warn: '⚠️ ホウ砂は 口に 入れない・目に 入れない。かならず おとなと いっしょに つくり、さわったあとは 手を あらおう。' };
  var INFO_BUB = { tools: '🥤 コップ ・ 🍲 おなべ ・ 🥢 わりばし ・ 🥤 ストロー', tips: ['水は 一度 ふっとうさせて さました 水道水(または 精製水)が おすすめ。', '洗剤は 界面活性剤が 30〜40%以上の ものが おすすめ。', '洗濯のりは PVA入りが おすすめ。砂糖は ガムシロップや はちみつでも OK。'] };
  var ST_RICE = [inn('おなべに ざいりょうを いれよう', ['rice:75:g', 'water:100:ml']), act('お米に 水を すわせよう', 'wait', 1), act('火に かけて たこう', 'heat', 8, '#fffdf2'), act('ふたをして むらそう', 'wait', 1)];
  var ST_MISO = [inn('おなべに ざいりょうを いれよう', ['water:200:ml', 'dashi:0.5:小さじ', 'tofu:50:g', 'wakame:1:少々']), act('火に かけて にこう', 'boil', 6, '#e8c47a'), inn('みそを いれよう', ['miso:1:大さじ']), act('みそを とかそう', 'mix', 4, '#c98a3a')];

  /* --- レベル1: 材料さえ あっていればOK --- */
  rec('slime', 1, '🟢', 'スライム', 'cup', '', ST_SLIME, { svg: 'slime', info: INFO_SLIME });
  rec('bubble', 1, '🫧', 'シャボン玉', 'pot', '', ST_BUB, { svg: 'bubble', info: INFO_BUB });
  rec('boiled', 1, '🥚', 'ゆで卵', 'pot', '🥚', [inn('おなべに ざいりょうを いれよう', ['egg:2:個', 'water:400:ml']), act('火に かけて ゆでよう', 'boil', 8), act('つめたい水で ひやそう', 'cool', 4), act('からを むこう', 'peel', 4)], { only1: 1 });
  rec('omelet', 1, '🍳', 'オムレツ', 'pan', '🍳', [inn('ボウルに ざいりょうを いれよう', ['egg:2:個', 'milk:1:大さじ', 'salt:1:少々']), act('ときほぐそう', 'mix', 8, '#ffe27a'), inn('フライパンに あぶらを ひこう', ['oil:1:小さじ']), act('やこう', 'fry', 6, '#ffd24a'), act('くるっと まるめよう', 'knead', 4)]);
  rec('miso1', 1, '🍲', '味噌汁', 'pot', '🍲', ST_MISO);
  rec('rice1', 1, '🍚', 'ご飯を炊く', 'pot', '🍚', ST_RICE);

  /* --- レベル2: 一人分の分量(入れる・ストップ) --- */
  rec('slime2', 2, '🟢', 'スライム(一人分)', 'cup', '', ST_SLIME, { svg: 'slime', info: INFO_SLIME });
  rec('bubble2', 2, '🫧', 'シャボン玉(一人分)', 'pot', '', ST_BUB, { svg: 'bubble', info: INFO_BUB });
  rec('rice2', 2, '🍚', 'ご飯(一人分)', 'pot', '🍚', ST_RICE);
  rec('miso2', 2, '🍲', '味噌汁(一人分)', 'pot', '🍲', ST_MISO);
  rec('hotcake', 2, '🥞', 'ホットケーキ(一人分)', 'pan', '🥞', [inn('ボウルに ざいりょうを いれよう', ['flour:100:g', 'sugar:1:大さじ', 'egg:1:個', 'milk:80:ml']), act('さっくり まぜよう', 'mix', 8, '#f5d9a0'), act('フライパンで やこう', 'fry', 8, '#d99a4a'), act('ひっくりかえそう', 'knead', 3), inn('バターを のせよう', ['butter:10:g'])]);

  /* --- レベル3: 料理が むずかしく --- */
  rec('mapo', 3, '🥘', '麻婆豆腐', 'pan', '🥘', [inn('まず ひき肉を いためよう', ['mince:100:g', 'oil:1:大さじ', 'garlic:1:個']), act('いためよう', 'fry', 6, '#b5533c'), inn('あじを つけよう', ['douban:1:小さじ', 'soy:1:大さじ', 'sugar:1:小さじ', 'water:150:ml']), act('ぐつぐつ によう', 'boil', 5, '#c0392b'), inn('とうふと ねぎを いれよう', ['tofu:200:g', 'negi:1:少々']), act('やさしく まぜよう', 'mix', 4), inn('とろみを つけよう', ['katakuri:1:小さじ']), act('まぜて とろみを だそう', 'mix', 4, '#b03a2e')]);
  rec('bread', 3, '🍞', '食パン', 'tin', '🍞', [inn('こなを あわせよう', ['flour:200:g', 'sugar:1:大さじ', 'salt:0.5:小さじ', 'yeast:1:小さじ']), inn('しめりけを くわえよう', ['milk:130:ml', 'butter:10:g']), act('よく こねよう', 'knead', 8, '#f6e3b4'), act('いちじ はっこう', 'wait', 1), act('ガスを ぬこう', 'knead', 3), act('にじ はっこう', 'wait', 1), act('オーブンで やこう', 'bake', 8, '#d9a05b')]);
  rec('cupcake', 3, '🧁', 'カップケーキ', 'tin', '🧁', [inn('こなを あわせよう', ['flour:60:g', 'sugar:50:g', 'bp:0.5:小さじ']), inn('しめった ざいりょうを いれよう', ['egg:1:個', 'butter:50:g', 'milk:30:ml']), act('なめらかに まぜよう', 'mix', 8, '#fff0c8'), inn('チョコを いれよう', ['choco:20:g']), act('さっと まぜよう', 'mix', 3), act('オーブンで やこう', 'bake', 8, '#a0693a')]);
  rec('nikujaga', 3, '🍲', '肉じゃが', 'pot', '🍲', [inn('おなべに あぶらと おにくを', ['oil:1:小さじ', 'meat:100:g', 'onion:1:個']), act('いためよう', 'fry', 5), inn('やさいを いれよう', ['potato:2:個', 'carrot:1:個']), act('いっしょに いためよう', 'fry', 3), inn('だしを いれよう', ['water:200:ml', 'dashi:0.5:小さじ']), act('にこもう', 'boil', 6), inn('あじを つけよう', ['soy:2:大さじ', 'sugar:1:大さじ', 'mirin:1:大さじ']), act('じっくり にこもう', 'boil', 6, '#9a5a2a')]);
  rec('oyako', 3, '🍱', '親子丼', 'pan', '🍱', [inn('わりしたを つくろう', ['water:100:ml', 'soy:1:大さじ', 'mirin:1:大さじ', 'sugar:1:小さじ', 'onion:1:個']), act('にたてよう', 'boil', 4), inn('とり肉を いれよう', ['chicken:100:g']), act('火を とおそう', 'boil', 4, '#c8924a'), inn('たまごを まわしいれよう', ['egg:2:個']), act('ふたをして とじよう', 'wait', 1, '#ffd24a'), inn('ごはんに のせよう', ['cooked:150:g'])]);

  /* --- レベル4 --- */
  rec('curry', 4, '🍛', 'カレーライス', 'pot', '🍛', [inn('あぶらと おにくと たまねぎ', ['oil:1:大さじ', 'onion:1:個', 'meat:100:g']), act('いためよう', 'fry', 6), inn('やさいを くわえよう', ['carrot:1:個', 'potato:1:個']), act('いためよう', 'fry', 3), inn('みずを いれよう', ['water:300:ml']), act('こと こと にこもう', 'boil', 8), inn('ルウを いれよう', ['curryroux:2:個']), act('とかして まぜよう', 'mix', 5, '#8a5a2b'), inn('ごはんを よそおう', ['cooked:200:g'])]);
  rec('hamburg', 4, '🍔', 'ハンバーグ', 'pan', '🍔', [inn('タネの ざいりょう', ['mince:150:g', 'onion:1:個', 'egg:1:個', 'panko:20:g', 'milk:2:大さじ', 'salt:0.5:小さじ', 'pepper:1:少々']), act('ねばりが でるまで こねよう', 'knead', 8, '#c9695a'), act('かたちを ととのえよう', 'knead', 4), inn('フライパンに あぶらを', ['oil:1:大さじ']), act('やこう', 'fry', 8, '#8a5030'), inn('ソースを つくろう', ['ketchup:1:大さじ', 'soy:1:大さじ']), act('ソースを からめよう', 'mix', 3)]);
  rec('cookie', 4, '🍪', 'クッキー', 'plate', '🍪', [inn('バターと さとう', ['butter:50:g', 'sugar:40:g']), act('クリームじょうに まぜよう', 'mix', 6, '#ffe9a8'), inn('たまごを いれよう', ['egg:1:個']), act('まぜよう', 'mix', 3), inn('こなを いれよう', ['flour:100:g', 'vanilla:1:少々']), act('さっくり まぜよう', 'mix', 6), inn('チョコを いれよう', ['choco:30:g']), act('かたちを つくろう', 'knead', 3), act('オーブンで やこう', 'bake', 8, '#d9a05b')]);
  rec('pudding', 4, '🍮', 'プリン', 'cup', '🍮', [inn('ミルクを あたためよう', ['milk:200:ml', 'sugar:30:g']), act('あたためよう', 'heat', 4), inn('たまごを まぜよう', ['egg:2:個', 'vanilla:1:少々']), act('なめらかに まぜよう', 'mix', 6, '#ffe9a8'), act('おゆで ゆっくり ふかそう', 'boil', 6), act('れいぞうこで ひやそう', 'cool', 4)]);

  /* --- レベル5 --- */
  rec('pizza', 5, '🍕', 'ピザ', 'plate', '🍕', [inn('せいちの ざいりょう', ['flour:150:g', 'water:90:ml', 'yeast:1:小さじ', 'salt:0.5:小さじ', 'oil:1:大さじ']), act('こねよう', 'knead', 8, '#f6e3b4'), act('はっこうさせよう', 'wait', 1), inn('ソースと ぐを のせよう', ['ketchup:2:大さじ', 'cheese:60:g', 'tomato:1:個', 'onion:1:個']), act('ならして のせよう', 'knead', 3), act('オーブンで やこう', 'bake', 10, '#d9a05b')]);
  rec('shortcake', 5, '🍰', 'ショートケーキ', 'tin', '🍰', [inn('スポンジの ざいりょう', ['egg:2:個', 'sugar:60:g', 'flour:60:g', 'butter:20:g']), act('あわだてて まぜよう', 'mix', 8, '#fff0c8'), act('オーブンで やこう', 'bake', 8, '#e0b060'), act('あまく さまそう', 'cool', 4), inn('クリームを つくろう', ['cream:200:ml', 'sugar:1:大さじ']), act('つのが たつまで あわだてよう', 'mix', 8, '#fffdf5'), inn('いちごを かざろう', ['strawberry:5:個'])]);
  rec('ramen', 5, '🍜', 'ラーメン', 'pot', '🍜', [inn('スープを つくろう', ['water:400:ml', 'gara:1:小さじ', 'soy:2:大さじ']), act('ぐつぐつ にこもう', 'boil', 6, '#c98a3a'), inn('めんを いれよう', ['noodle:1:個']), act('ほぐしながら ゆでよう', 'boil', 6), inn('トッピングを のせよう', ['egg:1:個', 'negi:1:少々', 'naruto:2:個', 'meat:50:g'])]);
  rec('tempura', 5, '🍤', '天ぷら', 'pan', '🍤', [inn('ころもを つくろう', ['flour:60:g', 'water:100:ml', 'egg:1:個']), act('さっくり まぜよう', 'mix', 4), inn('あげる あぶら', ['oil:300:ml']), act('あぶらを あたためよう', 'heat', 6), inn('ぐを えらぼう', ['shrimp:3:個', 'carrot:1:個']), act('からっと あげよう', 'fry', 8, '#e8b45a')]);

  var LV = [null,
    { n: 'レベル1', t: 'ざいりょうを えらぼう', meas: 0 },
    { n: 'レベル2', t: 'ひとりぶんを はかろう', meas: 1, tol: 0.2, card: 1 },
    { n: 'レベル3', t: 'むずかしい りょうり', meas: 1, tol: 0.15, extra: 4, later: 1 },
    { n: 'レベル4', t: 'しっかり つくろう', meas: 1, tol: 0.12, extra: 5, later: 1, ta: 1.8 },
    { n: 'レベル5', t: 'めいじんに なろう', meas: 1, tol: 0.1, extra: 5, later: 1, nolittle: 1, ta: 1.6 }
  ];
  function lvRecs(l) { return R.filter(function (r) { return r.lv === l; }); }

  /* ===== きろく ===== */
  function load() { if (S) return S; var d = null; try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { /* 無視 */ } S = { done: (d && d.done) || {} }; return S; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 保存できなくても あそべる */ } }
  function unlocked(l) { if (l <= 1) return true; return lvRecs(l - 1).every(function (r) { return load().done[r.id]; }); }
  function doneCount(l) { return lvRecs(l).filter(function (r) { return load().done[r.id]; }).length; }

  /* ===== 小さな道具 ===== */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function root() { return A.root(); }
  function $(s) { return root().querySelector(s); }
  function clearT() { timers.forEach(function (t) { clearTimeout(t); clearInterval(t); }); timers = []; }
  function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function frac(v) { var w = Math.floor(v + 1e-9), r = v - w; return r > 0.01 ? (w ? w + 'と1/2' : '1/2') : String(w); }
  function req(it) { return (it.u === '個' && G.lv.meas) ? it.a : 1; }
  function fmt(it) {
    if (it.r) return it.r[0] + '〜' + it.r[1] + it.u;
    if (it.u === '少々') return '少々';
    if (it.u === '個') return it.a + '個';
    if (it.u === '大さじ' || it.u === '小さじ') return it.u + frac(it.a);
    return it.a + it.u;
  }
  function blend(a, b) {
    function h(c) { c = String(c).replace('#', ''); return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)]; }
    try { var x = h(a), y = h(b); return '#' + x.map(function (v, i) { var m = Math.round(v * 0.55 + y[i] * 0.45); return (m < 16 ? '0' : '') + m.toString(16); }).join(''); } catch (e) { return b; }
  }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function stars(n) { return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n); }

  var CSS = '#qz .mk-top{display:flex;align-items:center;gap:8px;margin:0 0 10px}#qz .mk-top h2{margin:0;flex:1}' +
    '#qz .mk-lv{margin:0 0 14px;padding:12px;border-radius:18px;background:#fffdf8;border:2px solid #e4ddcf}#qz .mk-lv.lock{opacity:.55;background:#eee9dd}#qz .mk-lv h3{margin:0 0 8px;font-size:1.05em;display:flex;align-items:center;gap:8px}#qz .mk-lv h3 small{font-weight:600;color:#667085;font-size:.8em}' +
    '#qz .mk-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}#qz .mk-rc{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:8px;padding:10px;border-radius:14px;background:#fff;border:2px solid #e4ddcf;font-weight:800;min-height:62px}#qz .mk-rc i{font-style:normal;font-size:32px;line-height:1}#qz .mk-rc small{display:block;font-weight:700;color:#d98a00;font-size:.85em}#qz .mk-rc.dn{border-color:#86c98a;background:#eefaee}#qz .mk-rc:focus-visible{outline:3px solid #6a4bd6}' +
    '#qz .mk-say{margin:0 0 8px;padding:10px 12px;border-radius:16px;background:#fff8e1;border:2px solid #f0d48a;font-weight:800;line-height:1.5;color:#5a3b00}' +
    '#qz .mk-dots{display:flex;gap:5px;justify-content:center;margin:0 0 8px}#qz .mk-dots b{width:10px;height:10px;border-radius:50%;background:#d6d0c0}#qz .mk-dots b.on{background:#f59e0b}#qz .mk-dots b.dn{background:#22a559}' +
    '#qz .mk-box{position:relative;width:100%;max-width:320px;margin:0 auto 6px;aspect-ratio:6/5;border-radius:18px;overflow:hidden;background:linear-gradient(#fdf0d8 0,#fdf0d8 70%,#c99a62 70%,#b88650 100%);box-shadow:inset 0 0 0 3px #e3c89a}#qz .mk-svg{position:absolute;left:0;top:0;width:100%;height:100%}' +
    '#qz .mk-it{position:absolute;font-size:24px;line-height:1;transform:translate(-50%,-50%);pointer-events:none}#qz .mk-it.new{animation:mkdrop .55s cubic-bezier(.4,1.4,.6,1) both}@keyframes mkdrop{0%{transform:translate(-50%,-260%) scale(.6);opacity:0}70%{opacity:1}100%{transform:translate(-50%,-50%) scale(1);opacity:1}}' +
    '#qz .mk-tool{position:absolute;left:50%;top:8%;font-size:44px;line-height:1;transform:translateX(-50%);pointer-events:none;opacity:0}#qz .mk-box.on .mk-tool{opacity:1}' +
    '#qz .mk-box.a-spin .mk-tool{animation:mkspin .9s linear infinite}@keyframes mkspin{0%{transform:translate(-50%,0) rotate(0) translateX(26px) rotate(0)}100%{transform:translate(-50%,0) rotate(360deg) translateX(26px) rotate(-360deg)}}' +
    '#qz .mk-box.a-squish .mk-tool{animation:mksq .5s ease-in-out infinite alternate}@keyframes mksq{0%{transform:translateX(-50%) scale(1,1)}100%{transform:translateX(-50%) scale(1.2,.7)}}' +
    '#qz .mk-box.a-chop .mk-tool{animation:mkch .35s ease-in infinite alternate}@keyframes mkch{0%{transform:translateX(-50%) rotate(-30deg)}100%{transform:translateX(-50%) translateY(26px) rotate(10deg)}}' +
    '#qz .mk-box.a-shake .mk-svg{animation:mksh .3s linear infinite}@keyframes mksh{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}' +
    '#qz .mk-box.a-boil .mk-tool,#qz .mk-box.a-bake .mk-tool,#qz .mk-box.a-fry .mk-tool,#qz .mk-box.a-cool .mk-tool,#qz .mk-box.a-blow .mk-tool,#qz .mk-box.a-wait .mk-tool{animation:mkbob 1s ease-in-out infinite alternate}@keyframes mkbob{0%{transform:translateX(-50%) translateY(0)}100%{transform:translateX(-50%) translateY(-10px)}}' +
    '#qz .mk-fire{position:absolute;left:0;right:0;bottom:3%;text-align:center;font-size:30px;letter-spacing:6px;animation:mkfl .5s ease-in-out infinite alternate;pointer-events:none}@keyframes mkfl{0%{transform:scale(1)}100%{transform:scale(1.15,1.25)}}' +
    '#qz .mk-oven{position:absolute;left:0;right:0;top:0;bottom:0;background:radial-gradient(circle at 50% 70%,rgba(255,140,40,.45),rgba(255,140,40,0) 70%);animation:mkov 1s ease-in-out infinite alternate;pointer-events:none}@keyframes mkov{0%{opacity:.5}100%{opacity:1}}' +
    '#qz .mk-bub{position:absolute;bottom:45%;width:14px;height:14px;border-radius:50%;border:2px solid rgba(255,255,255,.95);background:rgba(255,255,255,.35);opacity:0;animation:mkbu 1.6s ease-out infinite;pointer-events:none}@keyframes mkbu{0%{transform:translateY(0) scale(.4);opacity:0}25%{opacity:1}100%{transform:translateY(-110px) scale(1.4);opacity:0}}' +
    '#qz .mk-wall{position:absolute;left:8px;top:6px;z-index:2;pointer-events:none}#qz .mk-wall2{display:flex;justify-content:center;margin:0 0 6px}#qz .mk-clk{display:flex;flex-direction:column;align-items:center;line-height:1}#qz .mk-clk b{font-size:11px;color:#6b4a2b;margin-top:1px;background:rgba(255,255,255,.85);border-radius:8px;padding:1px 6px}#qz .mk-clk.warn b{color:#fff;background:#dc2626}#qz .mk-clk.warn svg{animation:mkwarn .5s ease-in-out infinite alternate}@keyframes mkwarn{0%{transform:rotate(-6deg)}100%{transform:rotate(6deg)}}#qz .mk-bar{height:14px;border-radius:99px;background:#e6e0d0;overflow:hidden;margin:6px 0 8px}#qz .mk-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#f59e0b,#ef4444);transition:width .25s}' +
    '#qz .mk-shelf{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0}#qz .mk-sh{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;padding:6px 2px;border-radius:12px;background:#fff;border:2px solid #d9d4c4;font-weight:700;font-size:.78em;line-height:1.2;min-height:64px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}#qz .mk-sh i{font-style:normal;font-size:28px;line-height:1}#qz .mk-sh:active{transform:scale(.94)}#qz .mk-sh.got{opacity:.35;border-style:dashed}#qz .mk-sh.no{animation:mkno .4s;border-color:#d33;background:#fdeaea}@keyframes mkno{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}#qz .mk-sh.hint{animation:mkhint .6s ease-in-out 4;border-color:#f59e0b;background:#fff3cd}@keyframes mkhint{0%,100%{transform:scale(1)}50%{transform:scale(1.14)}}#qz .mk-sh:focus-visible{outline:3px solid #6a4bd6}' +
    '#qz .mk-need{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:4px 0}#qz .mk-need span{min-width:38px;height:38px;border-radius:10px;border:2px dashed #cfc7b4;background:#fff;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:800;color:#b5ad98}#qz .mk-need span.ok{border:2px solid #22a559;background:#eefaee;color:#222}' +
    '#qz .mk-card{margin:0 0 8px;padding:8px 10px;border-radius:12px;background:#fff;border:2px solid #cfe3f5;font-size:.9em;line-height:1.7}#qz .mk-card b{color:#1d4ed8}#qz .mk-card s{color:#999}' +
    '#qz .mk-row{display:flex;gap:8px}#qz .mk-row .qb{margin:0;flex:1}#qz .mk-big{all:unset;box-sizing:border-box;cursor:pointer;flex:1;text-align:center;padding:14px 8px;border-radius:16px;color:#fff;font-weight:900;font-size:1.15em;min-height:56px}#qz .mk-big.go{background:#16a34a}#qz .mk-big.stop{background:#dc2626}#qz .mk-big.mid{background:#6a4bd6}#qz .mk-big.lt{background:#f59e0b}#qz .mk-big:disabled{opacity:.45}#qz .mk-big:active{transform:scale(.97)}' +
    '#qz .mk-ms{margin:6px 0;text-align:center}#qz .mk-ms svg{width:100%;max-width:230px;height:auto}#qz .mk-val{font-size:1.6em;font-weight:900;color:#1b2438;margin:2px 0}#qz .mk-res{margin:6px 0;padding:8px;border-radius:12px;font-weight:800;text-align:center}#qz .mk-res.ok{background:#e6f6ec;color:#17693a}#qz .mk-res.ng{background:#fdeaea;color:#b3261e}' +
    '#qz .mk-fin{text-align:center;margin:6px 0}#qz .mk-fin svg{width:100%;max-width:260px;height:auto}#qz .mk-fin .em{font-size:96px;line-height:1.1;animation:mkpop .7s cubic-bezier(.3,1.6,.5,1) both}@keyframes mkpop{0%{transform:scale(.1) rotate(-20deg);opacity:0}100%{transform:scale(1) rotate(0);opacity:1}}' +
    '#qz .mk-star{font-size:34px;letter-spacing:4px;color:#f5a400;text-shadow:0 2px 0 #fff}#qz .mk-unlock{margin:8px 0;padding:12px;border-radius:16px;background:linear-gradient(135deg,#fff3c4,#ffd9ec);border:2px solid #f0b429;font-weight:900;text-align:center;animation:mkpop .8s both}' +
    '#qz .mk-sp{position:absolute;font-size:22px;animation:mksp 1.4s ease-out forwards;pointer-events:none}@keyframes mksp{0%{transform:scale(.3);opacity:0}30%{opacity:1}100%{transform:translateY(-60px) scale(1.2);opacity:0}}' +
    '#qz .mk-box.a-pourx .mk-tool{animation:mkpr .7s ease-in-out infinite alternate}@keyframes mkpr{0%{transform:translateX(-50%) rotate(0)}100%{transform:translateX(-50%) rotate(-55deg)}}#qz #mkstage.tp{cursor:pointer;position:relative;-webkit-tap-highlight-color:transparent}#qz #mkstage.tp:active .mk-box{transform:scale(.98)}#qz #mkstage.tp:focus-visible{outline:3px solid #6a4bd6;border-radius:18px}#qz .mk-tapl{position:absolute;right:10px;bottom:12px;padding:3px 10px;border-radius:99px;background:#16a34a;color:#fff;font-weight:900;font-size:.9em;pointer-events:none;animation:mkbob 1s ease-in-out infinite alternate}#qz .mk-fau{position:absolute;left:46%;top:2%;font-size:34px;pointer-events:none;animation:mkfa 1.3s forwards}#qz .mk-fau i{position:absolute;left:10px;top:36px;width:5px;height:14px;border-radius:50%;background:#7cc4f0;animation:mkdr .5s linear infinite}@keyframes mkdr{0%{transform:translateY(0);opacity:1}100%{transform:translateY(60px);opacity:.2}}@keyframes mkfa{0%,85%{opacity:1}100%{opacity:0}}#qz .mk-warn{margin:0 0 8px;padding:8px 10px;border-radius:12px;background:#fdeaea;border:2px solid #f4b4b4;font-weight:800;color:#8a1c14;line-height:1.5;font-size:.92em}@media (prefers-reduced-motion:reduce){#qz .mk-box *,#qz .mk-box{animation:none!important}}';
  function sty() { if (document.getElementById('mkcss')) return; var s = document.createElement('style'); s.id = 'mkcss'; s.textContent = CSS; document.head.appendChild(s); }

  /* ===== 入れもの(うつわ)の絵 ===== */
  var CONT = {
    bowl: { d: 'M30 70 H210 Q210 172 120 172 Q30 172 30 70 Z', y0: 70, y1: 170, ix: [75, 165], iy: [95, 150], ex: '<ellipse cx="120" cy="70" rx="90" ry="9" fill="#fff" fill-opacity=".5" stroke="#555" stroke-width="3"/>' },
    pot: { d: 'M45 55 H195 V150 Q195 166 180 166 H60 Q45 166 45 150 Z', y0: 55, y1: 166, ix: [75, 165], iy: [85, 145], ex: '<rect x="20" y="78" width="25" height="9" rx="4" fill="#777"/><rect x="195" y="78" width="25" height="9" rx="4" fill="#777"/><rect x="40" y="48" width="160" height="9" rx="4" fill="#9aa"/>' },
    pan: { d: 'M25 105 H185 L175 140 Q172 154 160 154 H50 Q38 154 35 140 Z', y0: 105, y1: 154, ix: [55, 155], iy: [112, 140], ex: '<rect x="185" y="112" width="52" height="11" rx="5" fill="#6b4a2b"/>' },
    cup: { d: 'M72 40 H168 L158 166 Q157 174 148 174 H92 Q83 174 82 166 Z', y0: 40, y1: 172, ix: [98, 142], iy: [75, 150], ex: '<ellipse cx="120" cy="40" rx="48" ry="6" fill="#fff" fill-opacity=".5" stroke="#555" stroke-width="3"/>' },
    tin: { d: 'M35 85 H205 V160 H35 Z', y0: 85, y1: 160, ix: [60, 180], iy: [98, 145], ex: '<path d="M35 85 V160 M205 85 V160" stroke="#444" stroke-width="5"/><path d="M50 100 H190 M50 120 H190 M50 140 H190" stroke="#999" stroke-width="1.5" stroke-dasharray="3 5"/>' },
    plate: { d: 'M12 125 Q120 182 228 125 Q120 108 12 125 Z', y0: 118, y1: 150, ix: [55, 185], iy: [112, 136], ex: '<ellipse cx="120" cy="124" rx="108" ry="14" fill="#fff" stroke="#9aa" stroke-width="3"/>' }
  };
  function contSvg(G) {
    var C = CONT[G.cont || G.rec.cont] || CONT.bowl, cs = G.cs, yy = C.y1 - (C.y1 - C.y0) * Math.min(1, cs.fill);
    var back = '<path d="' + C.d + '" fill="#fff" fill-opacity=".55"/>';
    var liquid = cs.fill > 0 ? '<g clip-path="url(#mkcl)"><rect x="0" y="' + yy.toFixed(1) + '" width="240" height="200" fill="' + cs.col + '" opacity=".92"/><rect x="0" y="' + yy.toFixed(1) + '" width="240" height="4" fill="#fff" opacity=".4"/></g>' : '';
    return '<svg class="mk-svg" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><clipPath id="mkcl"><path d="' + C.d + '"/></clipPath></defs>' + back + liquid +
      '<path d="' + C.d + '" fill="none" stroke="#555" stroke-width="4" stroke-linejoin="round"/>' + C.ex + '</svg>';
  }
  function stageHtml(G, act0) {
    var C = CONT[G.cont || G.rec.cont] || CONT.bowl, cs = G.cs, its = cs.items.map(function (o, i) {
      var x = (C.ix[0] + ((i * 37 + 11) % 100) / 100 * (C.ix[1] - C.ix[0])) / 240 * 100, y = (C.iy[0] + ((i * 53 + 7) % 100) / 100 * (C.iy[1] - C.iy[0])) / 200 * 100;
      return '<span class="mk-it' + (o.nw ? ' new' : '') + '" style="left:' + x.toFixed(1) + '%;top:' + y.toFixed(1) + '%">' + o.e + '</span>';
    }).join('');
    cs.items.forEach(function (o) { o.nw = false; });
    var a = act0 ? ACT[act0] : null, fx = a ? ' on a-' + a[1] : '', bub = '';
    if (a && (a[1] === 'boil' || a[1] === 'blow' || a[1] === 'fry')) for (var i = 0; i < 5; i++) bub += '<i class="mk-bub" style="left:' + (30 + i * 10) + '%;animation-delay:' + (i * 0.3).toFixed(1) + 's"></i>';
    return '<div class="mk-box' + fx + '" id="mkbox">' + contSvg(G) + (G.limit ? '<div class="mk-wall">' + clockHtml() + '</div>' : '') + its + (a ? '<span class="mk-tool">' + (G.toolOv || a[0]) + '</span>' : '') + (G.fau && Date.now() - G.fau < 1400 ? '<div class="mk-fau">🚰<i></i><i style="left:16px;animation-delay:.15s"></i><i style="left:22px;animation-delay:.3s"></i></div>' : '') +
      (cs.fire ? '<div class="mk-fire">🔥🔥🔥</div>' : '') + (a && a[1] === 'bake' ? '<div class="mk-oven"></div>' : '') + bub + '</div>';
  }

  /* ===== 道具(はかり・計量カップ・計量スプーン)の絵 ===== */
  var NICE = [5, 10, 20, 50, 100, 200, 300, 500, 1000];
  function toolOf(u) { return u === 'ml' ? 'cup' : u === 'g' ? 'scale' : 'spoon'; }
  function maxOf(tool, a, it) { if (tool === 'spoon') return Math.max(2, Math.ceil(a) + 1); var t = (it && it.r ? it.r[1] : a) * (tool === 'cup' ? 1.7 : 1.9); for (var i = 0; i < NICE.length; i++) if (NICE[i] >= t) return NICE[i]; return 1000; }
  function toolSvg(tool, v, mx, col, em, u, fl) {
    var i, s = '';
    if (tool === 'cup') {
      var d = 'M30 14 H130 L120 176 Q119 188 108 188 H52 Q41 188 40 176 Z', y1 = 186, y0 = 14, yy = y1 - (y1 - y0) * Math.min(1, v / mx), n = 10;
      s = '<svg viewBox="0 ' + (fl ? -44 : 0) + ' 170 ' + (fl ? 244 : 200) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="計量カップ">' + (fl ? '<rect x="58" y="-34" width="112" height="16" rx="7" fill="#b8c2cc" stroke="#555" stroke-width="3"/><rect x="60" y="-20" width="24" height="20" rx="4" fill="#b8c2cc" stroke="#555" stroke-width="3"/><rect x="134" y="-42" width="14" height="10" rx="3" fill="#d11"/>' + (fl === 2 ? '<rect x="69" y="0" width="6" height="' + Math.max(0, yy - 0).toFixed(1) + '" fill="' + col + '" opacity=".85"/>' : '') : '') + '<defs><clipPath id="mkcc"><path d="' + d + '"/></clipPath></defs><path d="' + d + '" fill="#fff" fill-opacity=".7"/><g clip-path="url(#mkcc)"><rect x="0" y="' + yy.toFixed(1) + '" width="170" height="200" fill="' + col + '"/><rect x="0" y="' + yy.toFixed(1) + '" width="170" height="3" fill="#fff" opacity=".5"/></g><path d="' + d + '" fill="none" stroke="#555" stroke-width="4" stroke-linejoin="round"/><path d="M130 40 Q166 44 160 90 Q156 110 124 112" fill="none" stroke="#555" stroke-width="6"/>';
      for (i = 1; i <= n; i++) { var ty = y1 - (y1 - y0) * i / n; s += '<line x1="30" y1="' + ty.toFixed(1) + '" x2="' + (i % 2 ? 44 : 54) + '" y2="' + ty.toFixed(1) + '" stroke="#555" stroke-width="2"/>' + (i % 2 ? '' : '<text x="58" y="' + (ty + 4).toFixed(1) + '" font-size="11" font-weight="700" fill="#444" font-family="sans-serif">' + Math.round(mx * i / n) + '</text>'); }
      return s + '</svg>';
    }
    if (tool === 'scale') {
      var ang = -135 + 270 * Math.min(1, v / mx), rad = ang * Math.PI / 180, cx = 100, cy = 98, r = 52, piles = Math.min(6, Math.ceil(v / mx * 6)), pe = '';
      for (i = 0; i < piles; i++) pe += '<text x="' + (68 + i * 12) + '" y="' + (30 - (i % 2) * 6) + '" font-size="18" text-anchor="middle">' + em + '</text>';
      s = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="はかり"><rect x="14" y="40" width="172" height="150" rx="22" fill="#e8edf2" stroke="#555" stroke-width="4"/><ellipse cx="100" cy="36" rx="62" ry="9" fill="#cfd6de" stroke="#555" stroke-width="3"/>' + pe + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="#fff" stroke="#555" stroke-width="3"/>';
      for (i = 0; i <= 10; i++) { var a2 = (-135 + 27 * i) * Math.PI / 180, x1 = cx + Math.sin(a2) * (r - 2), y1b = cy - Math.cos(a2) * (r - 2), x2 = cx + Math.sin(a2) * (r - (i % 2 ? 8 : 13)), y2 = cy - Math.cos(a2) * (r - (i % 2 ? 8 : 13)); s += '<line x1="' + x1.toFixed(1) + '" y1="' + y1b.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#555" stroke-width="2"/>'; if (i % 2 === 0) s += '<text x="' + (cx + Math.sin(a2) * (r - 22)).toFixed(1) + '" y="' + (cy - Math.cos(a2) * (r - 22) + 3).toFixed(1) + '" font-size="9" text-anchor="middle" fill="#333" font-family="sans-serif">' + Math.round(mx * i / 10) + '</text>'; }
      return s + '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.sin(rad) * (r - 6)).toFixed(1) + '" y2="' + (cy - Math.cos(rad) * (r - 6)).toFixed(1) + '" stroke="#d11" stroke-width="3" stroke-linecap="round"/><circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#d11"/><rect x="62" y="158" width="76" height="24" rx="6" fill="#1e2a22"/><text x="100" y="176" font-size="16" font-weight="800" text-anchor="middle" fill="#7CFFB0" font-family="monospace">' + Math.round(v) + 'g</text></svg>';
    }
    var cnt = Math.ceil(mx), w = 52;   // 計量スプーン(1杯ぶんずつ)
    s = '<svg viewBox="0 0 ' + (cnt * w + 8) + ' 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="計量スプーン">';
    for (i = 0; i < cnt; i++) {
      var f = Math.max(0, Math.min(1, v - i)), bx = 4 + i * w + w / 2, bh = 38, top = 60, fy = top + bh + 6 - (bh + 6) * f;
      s += '<defs><clipPath id="mks' + i + '"><path d="M' + (bx - 22) + ' ' + top + ' H' + (bx + 22) + ' Q' + (bx + 22) + ' ' + (top + bh + 6) + ' ' + bx + ' ' + (top + bh + 6) + ' Q' + (bx - 22) + ' ' + (top + bh + 6) + ' ' + (bx - 22) + ' ' + top + ' Z"/></clipPath></defs><rect x="' + (bx - 4) + '" y="' + (top + bh) + '" width="8" height="46" rx="4" fill="#9aa4b0" stroke="#555" stroke-width="2"/>' +
        '<g clip-path="url(#mks' + i + ')"><rect x="' + (bx - 24) + '" y="' + fy.toFixed(1) + '" width="48" height="60" fill="' + col + '"/></g><path d="M' + (bx - 22) + ' ' + top + ' H' + (bx + 22) + ' Q' + (bx + 22) + ' ' + (top + bh + 6) + ' ' + bx + ' ' + (top + bh + 6) + ' Q' + (bx - 22) + ' ' + (top + bh + 6) + ' ' + (bx - 22) + ' ' + top + ' Z" fill="none" stroke="#555" stroke-width="3"/>' +
        '<line x1="' + (bx - 26) + '" y1="' + top + '" x2="' + (bx + 26) + '" y2="' + top + '" stroke="#d11" stroke-width="2" stroke-dasharray="3 3"/>' + (i === 0 ? '<text x="' + bx + '" y="46" font-size="11" font-weight="800" text-anchor="middle" fill="#d11" font-family="sans-serif">すりきり1</text>' : '');
    }
    return s + '</svg>';
  }

  /* ===== 完成の絵 ===== */
  var FIN = {
    slime: '<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="できあがったスライム"><ellipse cx="100" cy="146" rx="70" ry="8" fill="rgba(0,0,0,.12)"/><path d="M28 124 Q16 66 86 58 Q96 18 138 50 Q190 58 176 116 Q170 144 100 146 Q38 148 28 124Z" fill="#ff8fb8" stroke="#d44a85" stroke-width="5" stroke-linejoin="round"/><circle cx="76" cy="98" r="9" fill="#222"/><circle cx="124" cy="98" r="9" fill="#222"/><circle cx="73" cy="95" r="3" fill="#fff"/><circle cx="121" cy="95" r="3" fill="#fff"/><path d="M88 118 Q100 130 112 118" fill="none" stroke="#222" stroke-width="4" stroke-linecap="round"/><ellipse cx="56" cy="76" rx="12" ry="6" fill="#fff" opacity=".6" transform="rotate(-30 56 76)"/></svg>',
    bubble: '<svg viewBox="0 0 220 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="できあがったシャボン玉"><defs><radialGradient id="mkbg" cx="35%" cy="30%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#cdeefe" stop-opacity=".35"/><stop offset="1" stop-color="#e8c8ff" stop-opacity=".55"/></radialGradient></defs><circle cx="76" cy="90" r="52" fill="url(#mkbg)" stroke="#9ec9e8" stroke-width="3"/><circle cx="150" cy="60" r="34" fill="url(#mkbg)" stroke="#c9a8e8" stroke-width="3"/><circle cx="160" cy="128" r="22" fill="url(#mkbg)" stroke="#9ee8c8" stroke-width="3"/><ellipse cx="58" cy="68" rx="14" ry="8" fill="#fff" opacity=".85" transform="rotate(-35 58 68)"/><ellipse cx="140" cy="48" rx="9" ry="5" fill="#fff" opacity=".85" transform="rotate(-35 140 48)"/></svg>'
  };
  function finHtml(r) {
    if (r.svg && FIN[r.svg]) return '<div class="mk-fin">' + FIN[r.svg] + '</div>';
    return '<div class="mk-fin"><div class="em">' + r.fin + '</div><svg viewBox="0 0 240 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><ellipse cx="120" cy="18" rx="100" ry="14" fill="#fff" stroke="#9aa" stroke-width="3"/></svg></div>';
  }

  /* ===== タイムアタック(レベル4〜): 制限時間と、壁の時計 ===== */
  function limitOf(r, lv) {
    if (!lv.ta) return 0; var t = 0;
    r.steps.forEach(function (s) {
      t += 1.7;
      if (s.t === 'in') s.items.forEach(function (it) { t += (it.u === '個' ? it.a * 1.2 : it.u === '少々' ? 1.2 : 7); });
      else t += s.k === 'wait' ? 2.4 : s.n * 0.7;
    });
    return Math.max(60, Math.round(t * lv.ta / 5) * 5);
  }
  function clockHtml() {
    var left = Math.max(0, G.limit - (Date.now() - G.t0) / 1000), f = left / G.limit, a = f * 2 * Math.PI, ticks = '', i;
    for (i = 0; i < 12; i++) { var t = i * Math.PI / 6; ticks += '<line x1="' + (32 + 22 * Math.sin(t)).toFixed(1) + '" y1="' + (32 - 22 * Math.cos(t)).toFixed(1) + '" x2="' + (32 + 26 * Math.sin(t)).toFixed(1) + '" y2="' + (32 - 26 * Math.cos(t)).toFixed(1) + '" stroke="#6b4a2b" stroke-width="' + (i % 3 ? 1.2 : 2.4) + '"/>'; }
    var pie = f >= 0.999 ? '<circle cx="32" cy="32" r="21" fill="#fca5a5"/>' : f <= 0 ? '' : '<path d="M32 32 L32 11 A21 21 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + (32 + 21 * Math.sin(a)).toFixed(2) + ' ' + (32 - 21 * Math.cos(a)).toFixed(2) + ' Z" fill="#fca5a5"/>';
    var hx = 32 + 19 * Math.sin(a), hy = 32 - 19 * Math.cos(a);
    return '<div class="mk-clk' + (left <= 10 ? ' warn' : '') + '" role="timer" aria-label="のこり' + Math.ceil(left) + 'びょう"><svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#fff" stroke="#6b4a2b" stroke-width="4"/>' + pie + ticks + '<line x1="32" y1="32" x2="' + hx.toFixed(1) + '" y2="' + hy.toFixed(1) + '" stroke="#d11" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="32" r="3" fill="#d11"/></svg><b>のこり ' + Math.ceil(left) + '秒</b></div>';
  }
  function stopTick() { if (G && G.tick) { clearInterval(G.tick); G.tick = null; } }
  function startTick() {
    stopTick();
    G.tick = setInterval(function () {
      if (!G || !G.limit) return stopTick();
      var left = G.limit - (Date.now() - G.t0) / 1000;
      Array.prototype.forEach.call(root().querySelectorAll('.mk-clk'), function (e) { e.outerHTML = clockHtml(); });
      if (left <= 0) timeUp();
    }, 250);
  }
  function timeUp() {
    stopTick(); clearT(); var r = G.rec;
    root().innerHTML = '<div class="qc">' + head('⏰ じかんぎれ!', 0, 'メニュー') + '<div style="text-align:center;font-size:72px;line-height:1.2;margin:8px 0">😵</div><div class="mk-say" style="text-align:center">' + esc(r.n.replace(/\(一人分\)/, '')) + 'は せいげん時間 ' + G.limit + '秒に まにあいませんでした…<br>手順に なれると はやく なります。もういちど ちょうせん!</div>' +
      '<button class="qb pri" id="mkag">もういちど ちょうせん</button><button class="qb sm" id="mkmn">メニューへ</button></div>';
    $('#mkback').onclick = menu; $('#mkmn').onclick = menu; $('#mkag').onclick = function () { play(r); };
  }

  /* ===== 画面: メニュー ===== */
  function head(title, backFn, backLabel) {
    return '<div class="mk-top"><h2>' + title + '</h2><button class="qb sm" id="mkback" style="width:auto;min-height:44px;margin:0;padding:6px 14px">' + (backLabel || 'もどる') + '</button></div>';
  }
  function menu() {
    clearT(); stopTick(); G = null; var d = load().done;
    var h = '<div class="qc">' + head('🍳 作ってみよう') + '<p class="qm" style="margin:0 0 10px">テーマに あわせて、たなの ざいりょうから えらんで いれて 完成させよう。レベルの ぜんぶを つくると、つぎの レベルが ひらきます。</p>' +
      [1, 2, 3, 4, 5].map(function (l) {
        var ok = unlocked(l), rs = lvRecs(l), dn = doneCount(l);
        return '<div class="mk-lv' + (ok ? '' : ' lock') + '"><h3>' + (ok ? '' : '🔒 ') + LV[l].n + ' <small>' + LV[l].t + (LV[l].ta ? ' ⏱タイムアタック' : '') + ' (' + dn + '/' + rs.length + ')</small></h3>' +
          (ok ? '<div class="mk-grid">' + rs.map(function (r) { var x = d[r.id]; return '<button type="button" class="mk-rc' + (x ? ' dn' : '') + '" data-r="' + r.id + '"><i>' + r.e + '</i><span>' + esc(r.n) + (x ? '<small>' + stars(x.s) + '</small>' : '') + '</span></button>'; }).join('') + '</div>' : '<p class="qm" style="margin:0">レベル' + (l - 1) + ' の ぜんぶを つくると ひらきます。</p>') + '</div>';
      }).join('') + '</div>';
    root().innerHTML = h; try { root().scrollIntoView({ block: 'start' }); } catch (e) { /* 無視 */ }
    $('#mkback').onclick = function () { A.hub(); };
    Array.prototype.forEach.call(root().querySelectorAll('[data-r]'), function (b) { b.onclick = function () { intro(R.filter(function (r) { return r.id === b.dataset.r; })[0]); }; });
  }

  /* ===== 画面: テーマの はじまり ===== */
  function intro(r) {
    clearT(); stopTick(); var lv = LV[r.lv], n = r.steps.reduce(function (a, s) { return a + (s.t === 'in' ? s.items.length : 0); }, 0);
    var card = lv.card ? '<div class="mk-card"><b>一人分の材料と分量</b><br>' + r.steps.filter(function (s) { return s.t === 'in'; }).map(function (s) { return s.items.map(function (it) { return I[it.k][0] + I[it.k][1] + ' ' + fmt(it); }).join(' / '); }).join('<br>') + '</div>' : '';
    root().innerHTML = '<div class="qc">' + head(LV[r.lv].n + ' ・ ' + esc(r.n), 0, 'メニュー') + '<div style="text-align:center;font-size:72px;line-height:1.1;margin:6px 0">' + r.e + '</div>' +
      '<div class="mk-say">テーマ: ' + esc(r.n.replace(/\(一人分\)/, '')) + 'を つくろう!<br>' + (lv.meas ? 'ざいりょうを えらんで、<b>ちょうどいい りょう</b>を はかって いれよう。' : 'たなの ざいりょうから、<b>ひつような ものだけ</b> えらんで いれよう。(ざいりょうは ぜんぶで ' + n + 'つ)') + '</div>' + card +
      (r.info ? (r.info.warn ? '<div class="mk-warn">' + esc(r.info.warn) + '</div>' : '') + '<div class="mk-card"><b>どうぐ</b> ' + esc(r.info.tools) + '<br>' + r.info.tips.map(function (t) { return '・' + esc(t); }).join('<br>') + '</div>' : '') + (lv.ta ? '<div class="mk-card" style="border-color:#f4b4b4">⏱ <b>タイムアタック!</b> <b>' + limitOf(r, lv) + '秒</b>いないに 完成させよう。壁の時計に 気をつけて!</div>' : '') + '<button class="qb pri" id="mkgo">' + (lv.ta ? 'スタート!' : 'つくりはじめる') + '</button></div>';
    $('#mkback').onclick = menu; $('#mkgo').onclick = function () { play(r); };
  }

  /* ===== ゲーム本体 ===== */
  function play(r) {
    G = { rec: r, lv: LV[r.lv], limit: limitOf(r, LV[r.lv]), t0: Date.now(), si: 0, cs: { fill: 0, col: '#ffffff', items: [], fire: false }, cont: r.cont, stash: [], mist: 0, hint: 0, pts: 0, max: 0, got: {} };
    if (G.limit) startTick();
    step();
  }
  function dots() { return '<div class="mk-dots">' + G.rec.steps.map(function (s, i) { return '<b class="' + (i < G.si ? 'dn' : i === G.si ? 'on' : '') + '"></b>'; }).join('') + '</div>'; }
  function frame(say, mid, body) {
    clearT();
    root().innerHTML = '<div class="qc">' + head(G.rec.e + ' ' + esc(G.rec.n), 0, 'やめる') + dots() + (G.limit && !mid ? '<div class="mk-wall2">' + clockHtml() + '</div>' : '') + '<div class="mk-say">' + say + '</div>' + mid + body + '</div>';
    $('#mkback').onclick = menu;
  }
  function step() {
    var s = G.rec.steps[G.si]; if (!s) return finish();
    if (s.sw) { G.stash.push({ cs: G.cs, cont: G.cont }); G.cs = { fill: 0, col: '#ffffff', items: [], fire: false }; G.cont = s.sw; }
    if (s.t === 'in') stepIn(s); else stepAct(s);
  }
  function laterKeys(s) {   // いまの手順より あとで つかう ざいりょう
    var o = {}; G.rec.steps.forEach(function (x, i) { if (i > G.si && x.t === 'in') x.items.forEach(function (it) { o[it.k] = 1; }); }); s.items.forEach(function (it) { delete o[it.k]; }); return o;
  }
  function stepIn(s) {
    var lv = G.lv, need = {}, later0 = laterKeys(s), all = {};
    G.rec.steps.forEach(function (x) { if (x.t === 'in') x.items.forEach(function (it) { all[it.k] = 1; }); });
    s.items.forEach(function (it) { need[it.k] = it; });
    if (!G.shelf || G.shelfSi !== G.si) {
      var extra = lv.extra || 5, pool = shuf(POOL.filter(function (k) { return !all[k]; })).slice(0, extra), lk = lv.later ? shuf(Object.keys(later0)).slice(0, 3) : [];
      (s.dec || []).forEach(function (k) { if (pool.indexOf(k) < 0) pool.push(k); });
      G.shelf = shuf(Object.keys(need).concat(pool).concat(lk)); G.shelfSi = G.si; G.have = {}; G.later0 = later0;
    }
    drawIn(s, need);
  }
  function needHtml(s) {
    return '<div class="mk-need">' + s.items.map(function (it) { var ok = G.have[it.k] >= req(it); return '<span class="' + (ok ? 'ok' : '') + '">' + (ok ? I[it.k][0] : '?') + '</span>'; }).join('') + '</div>';
  }
  function drawIn(s, need, flash) {
    var card = G.lv.card ? '<div class="mk-card"><b>' + esc(s.say) + '</b><br>' + s.items.map(function (it) { var ok = G.have[it.k] >= req(it); return (ok ? '<s>' : '') + I[it.k][0] + I[it.k][1] + ' ' + (G.lv.meas ? fmt(it) : '') + (ok ? '</s> ✓' : ''); }).join('<br>') + '</div>' : '';
    var shelf = '<div class="mk-shelf" id="mkshelf">' + G.shelf.map(function (k) {
      var got = need[k] && G.have[k] >= req(need[k]);
      return '<button type="button" class="mk-sh' + (got ? ' got' : '') + '" data-k="' + k + '"' + (got ? ' disabled' : '') + '><i>' + I[k][0] + '</i>' + esc(I[k][1]) + '</button>';
    }).join('') + '</div>';
    frame(esc(s.say), stageHtml(G) + needHtml(s) + card, shelf + '<button class="qb sm" id="mkhint" style="width:auto;margin:0 0 6px;min-height:44px">💡 ヒント</button><div id="mkmsg" class="qm" aria-live="polite" style="min-height:1.4em">' + (flash || '') + '</div>');
    $('#mkhint').onclick = function () {
      var k = Object.keys(need).filter(function (x) { return !(G.have[x] >= req(need[x])); })[0]; if (!k) return; G.hint++; G.mist++;
      var b = root().querySelector('.mk-sh[data-k="' + k + '"]'); if (b) b.classList.add('hint'); var m = $('#mkmsg'); if (m) m.textContent = 'ひかっている ざいりょうが ひつようだよ';
    };
    Array.prototype.forEach.call(root().querySelectorAll('.mk-sh'), function (b) { b.onclick = function () { pick(s, need, b); }; });
  }
  function pick(s, need, b) {
    var k = b.dataset.k, it = need[k], m = $('#mkmsg');
    if (!it) {
      G.mist++; b.classList.add('no'); if (m) m.textContent = NOMSG[k] || (G.later0 && G.later0[k] ? 'それは あとで つかうよ' : 'それは いらないよ(' + I[k][1] + ')'); later(function () { b.classList.remove('no'); }, 450); return;
    }
    if (it.u === '個' || it.u === '少々' || !G.lv.meas) {
      var tap = it.u === '個' && G.lv.meas ? it.a : 1; G.have[k] = (G.have[k] || 0) + 1; addToCont(k, 1);
      if (!(G.have[k] >= tap)) { drawIn(s, need); return; }
      return afterIn(s, need);
    }
    measure(s, need, it);
  }
  function addToCont(k, n) {
    var d = I[k], cs = G.cs; if (k === 'water' || k === 'warm') G.fau = Date.now();
    if (d[3] === 'l') { cs.fill = Math.min(0.85, cs.fill + 0.2 * n); cs.col = cs.fill > 0.25 || cs.items.length ? blend(cs.col, d[2]) : d[2]; if (cs.col === '#ffffff') cs.col = d[2]; }
    else if (d[3] === 'p') { cs.fill = Math.min(0.85, cs.fill + 0.1 * n); cs.col = blend(cs.col, d[2]); cs.items.push({ e: d[0], nw: true }); }
    else for (var i = 0; i < n; i++) cs.items.push({ e: d[0], nw: true });
  }
  function afterIn(s, need, flash) {
    var done = s.items.every(function (it) { return G.have[it.k] >= req(it); });
    drawIn(s, need, flash);
    if (done) later(function () { G.si++; G.shelf = null; step(); }, 900);
  }

  /* --- 分量をはかる(入れる / ストップ) --- */
  function measure(s, need, it) {
    var tool = toolOf(it.u), mx = maxOf(tool, it.a, it), rg = it.r, fau = (it.k === 'water' || it.k === 'warm') ? 1 : 0, v = 0, run = false, col = I[it.k][2], em = I[it.k][0], tol = G.lv.tol, tg = it.a, TN = { cup: '計量カップ', scale: 'はかり', spoon: '計量スプーン・' + it.u };
    var rate = tool === 'cup' ? mx / 3.2 : tool === 'scale' ? mx / 4 : 0.6, unit = it.u === 'ml' ? 'ml' : it.u === 'g' ? 'g' : '杯';
    var small = tool === 'spoon' ? 0.05 : mx / 40;
    function show(stopped) {
      var e = Math.abs(v - tg) / tg, ok = rg ? (v >= rg[0] && v <= rg[1]) : e <= tol, perfect = rg ? (ok && Math.abs(v - tg) <= (rg[1] - rg[0]) * 0.25) : e <= tol / 2;
      var body = '<div class="mk-ms" id="mkms">' + toolSvg(tool, v, mx, col, em, it.u, fau ? (run ? 2 : 1) : 0) + '</div><div class="mk-val" id="mkval" style="text-align:center">' + fv() + ' <small style="font-size:.5em;color:#667085">/ めやす ' + fmt(it) + '</small></div>' +
        '<div id="mkres">' + (stopped ? '<div class="mk-res ' + (ok ? 'ok' : 'ng') + '">' + (perfect ? '🎯 ぴったり!' : ok ? '⭕ ちょうどいい!' : v < (rg ? rg[0] : tg) ? '🔻 すこし たりないよ' : '🔺 すこし おおいよ') + '</div>' : '') + '</div>' +
        '<div class="mk-row" id="mkbtns">' + (stopped ? '<button type="button" class="mk-big mid" id="mkre">やりなおす</button><button type="button" class="mk-big go" id="mkok">これで いれる</button>' :
          '<button type="button" class="mk-big go" id="mkpour"' + (run ? ' disabled' : '') + '>' + (fau ? '🚰 水を出す' : '▶ 入れる') + '</button>' + '<button type="button" class="mk-big stop" id="mkstop"' + (run ? '' : ' disabled') + '>■ ストップ</button>') + '</div>' +
        (!stopped && !G.lv.nolittle ? '<div class="mk-row" style="margin-top:8px"><button type="button" class="mk-big lt" id="mklt">ちょっと ずつ たす</button></div>' : '');
      frame('<b>' + esc(I[it.k][1]) + '</b> を <b>' + fmt(it) + '</b> はかろう (' + TN[tool] + ')', '', body);
      if (stopped) {
        $('#mkre').onclick = function () { v = 0; run = false; show(false); };
        $('#mkok').onclick = function () { confirm(ok, perfect); };
      } else {
        $('#mkpour').onclick = function () { if (run) return; run = true; $('#mkpour').disabled = true; $('#mkstop').disabled = false; var t0 = Date.now(), v0 = v; var iv = setInterval(function () { v = v0 + (Date.now() - t0) / 1000 * rate; if (v >= mx) { v = mx; clearInterval(iv); run = false; G.mist++; upd(); $('#mkres') && ($('#mkres').innerHTML = '<div class="mk-res ng">あふれた! やりなおそう</div>'); later(function () { v = 0; show(false); }, 900); return; } upd(); }, 40); timers.push(iv); G.iv = iv; };
        $('#mkstop').onclick = function () { if (!run) return; clearInterval(G.iv); run = false; show(true); };
        var lt = $('#mklt'); if (lt) lt.onclick = function () { if (run) return; v = Math.min(mx, v + small); upd(); };
      }
    }
    function upd() { var ms = $('#mkms'); if (ms) ms.innerHTML = toolSvg(tool, v, mx, col, em, it.u, fau ? (run ? 2 : 1) : 0); var vv = $('#mkval'); if (vv) vv.firstChild.nodeValue = fv() + ' '; }
    function fv() { return tool === 'spoon' ? (Math.round(v * 100) / 100) + '杯' : (mx <= 10 ? v.toFixed(1) : Math.round(v)) + unit; }
    function confirm(ok, perfect) {
      G.max += 2; G.pts += perfect ? 2 : ok ? 1 : 0; G.have[it.k] = 1; addToCont(it.k, 1);
      afterIn(s, need, perfect ? '🎯 ぴったり!' : ok ? '⭕ ちょうどいい!' : 'つぎは もうすこし ていねいに!');
    }
    show(false);
  }

  /* --- 作業(タップ) --- */
  function stepAct(s) {
    var a = ACT[s.k], n = s.n, c = 0, done = false, auto = s.k === 'wait', tl = s.tool || a[0], fire = s.k === 'heat' || s.k === 'boil' || s.k === 'fry' || s.k === 'bake';
    G.toolOv = s.tool || '';
    if (fire && s.k !== 'bake') G.cs.fire = true;
    var mid = '<div id="mkstage"' + (auto ? '' : ' class="tp" role="button" tabindex="0" aria-label="' + esc(a[2]) + '(絵を タップ)"') + '>' + stageHtml(G, s.k) + (auto ? '' : '<div class="mk-tapl">👆 絵を タップ!</div>') + '</div><div class="mk-bar"><i id="mkbar"></i></div>';
    frame(esc(s.say) + (auto ? '' : '<br><small>👆 絵を ' + n + '回 タップ!</small>'), mid, '<div class="qm" style="text-align:center">' + (auto ? a[0] + ' ' + a[2] + '…' : tl + ' ' + a[2] + '!') + '</div>');
    function fin() {
      done = true;
      if (s.to) G.cs.col = s.to;
      if (s.merge && G.stash.length) { var bs = G.stash.pop(), c2 = G.cs; bs.cs.fill = Math.min(0.85, bs.cs.fill + c2.fill * 0.6); bs.cs.col = s.to || blend(bs.cs.col, c2.col); G.cs = bs.cs; G.cont = bs.cont; }
      if (s.cont2) G.cont = s.cont2;
      var st = $('#mkstage'); if (st) { st.className = ''; st.removeAttribute('role'); st.removeAttribute('tabindex'); st.innerHTML = stageHtml(G, s.k).replace(' on ', ' ').replace(/class="mk-box[^"]*"/, 'class="mk-box"'); }
      var sp = document.createElement('span'); sp.className = 'mk-sp'; sp.style.cssText = 'left:46%;top:30%'; sp.textContent = '✨'; var bx = $('#mkbox'); if (bx) bx.appendChild(sp);
      later(function () { G.si++; var nx = G.rec.steps[G.si]; if (!nx || nx.t === 'in' || !(nx.k === 'heat' || nx.k === 'boil' || nx.k === 'fry')) G.cs.fire = false; step(); }, 800);
    }
    if (auto) { var t0 = Date.now(), dur = 2400, iv = setInterval(function () { var f = Math.min(1, (Date.now() - t0) / dur); var bar = $('#mkbar'); if (bar) bar.style.width = (f * 100) + '%'; if (f >= 1) { clearInterval(iv); fin(); } }, 60); timers.push(iv); return; }
    function tap() {
      if (done) return; c++; $('#mkbar').style.width = (c / n * 100) + '%';
      var bx = $('#mkbox'); if (bx) { bx.classList.remove('pulse'); void bx.offsetWidth; var sp = document.createElement('span'); sp.className = 'mk-sp'; sp.style.cssText = 'left:' + (30 + Math.random() * 40) + '%;top:' + (30 + Math.random() * 20) + '%'; sp.textContent = tl; bx.appendChild(sp); setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 1400); }
      if (c >= n) fin();
    }
    var stg = $('#mkstage'); stg.onclick = tap; stg.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(); } };
  }

  /* ===== 完成 ===== */
  function finish() {
    clearT(); var used = G.limit ? Math.round((Date.now() - G.t0) / 1000) : 0; stopTick(); var r = G.rec, d = load().done, first = !d[r.id], ratio = G.max ? G.pts / G.max : 1, mist = G.mist;
    var star = (ratio >= 0.8 && mist <= 2) ? 3 : (ratio >= 0.5 && mist <= 5) ? 2 : 1;
    var prev = d[r.id] || { s: 0, n: 0 }, wasOpen = {}; [2, 3, 4, 5].forEach(function (l) { wasOpen[l] = unlocked(l); });
    d[r.id] = { s: Math.max(prev.s, star), n: prev.n + 1, bt: G.limit ? (prev.bt ? Math.min(prev.bt, used) : used) : prev.bt }; save();
    if (first) { try { A.addXp(2 + r.lv); } catch (e) { /* 無視 */ } }
    var nl = [2, 3, 4, 5].filter(function (l) { return !wasOpen[l] && unlocked(l); })[0];
    var nxt = R.filter(function (x) { return x.lv === r.lv && !d[x.id]; })[0];
    root().innerHTML = '<div class="qc">' + head('🎉 できあがり!', 0, 'メニュー') + finHtml(r) + '<div style="text-align:center;font-size:1.3em;font-weight:900">' + esc(r.n.replace(/\(一人分\)/, '')) + ' かんせい!</div><div class="mk-star" style="text-align:center;margin:4px 0">' + stars(star) + '</div>' +
      '<p class="qm" style="text-align:center">' + (G.lv.meas ? 'はかりの せいかく: ' + Math.round(ratio * 100) + '点' : 'まちがい: ' + mist + 'かい') + (first ? ' ・ はじめての かんせい!' : '') + '</p>' + (G.limit ? '<p class="qm" style="text-align:center">⏱ <b>' + used + '秒</b> / せいげん ' + G.limit + '秒' + (used <= G.limit * 0.6 ? ' ・ ⚡ スピードたっせい!' : '') + (d[r.id].bt ? ' ・ ベスト ' + d[r.id].bt + '秒' : '') + '</p>' : '') +
      (nl ? '<div class="mk-unlock">🔓 レベル' + nl + ' が ひらきました!<br><small>' + LV[nl].t + '</small></div>' : '') +
      (nxt ? '<button class="qb pri" id="mknx">つぎは ' + nxt.e + ' ' + esc(nxt.n) + '</button>' : '') + (nl ? '<button class="qb pri" id="mknl">レベル' + nl + 'へ すすむ</button>' : '') +
      '<button class="qb" id="mkag">もういちど つくる</button><button class="qb sm" id="mkmn">メニューへ</button></div>';
    $('#mkback').onclick = menu; $('#mkmn').onclick = menu; $('#mkag').onclick = function () { play(r); };
    if ($('#mknx')) $('#mknx').onclick = function () { intro(nxt); };
    if ($('#mknl')) $('#mknl').onclick = function () { intro(lvRecs(nl)[0]); };
  }

  window.HmtMake = { start: function (api) { A = api; S = null; sty(); menu(); }, _R: R, _LV: LV, _I: I, _state: function () { return load(); }, _play: function (id) { play(R.filter(function (r) { return r.id === id; })[0]); }, _G: function () { return G; } };
  if (typeof module !== 'undefined') module.exports = window.HmtMake;
})();
