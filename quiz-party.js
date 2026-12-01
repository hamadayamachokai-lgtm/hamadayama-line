/* パーティーゲーム(quiz.js の GAME メニューから呼ばれます: HmtParty.start(api, 'ito'|'jinro'|'life'))
   ひとつの スマホを みんなで まわして あそぶ ゲームです(2〜6人)。サーバーは使いません。 */
(function () {
  'use strict';
  var A, N = 3, names = [];
  var CSS = '#qz .pnum{font-size:64px;font-weight:900;text-align:center;margin:10px 0}#qz .pcard{all:unset;box-sizing:border-box;display:block;width:100%;text-align:center;border:3px dashed #8a7fd0;border-radius:18px;padding:22px 10px;background:#f4f1ff;font-weight:800;cursor:pointer;margin:8px 0}' +
    '#qz .prow{display:flex;gap:6px;align-items:center;justify-content:space-between;margin:6px 0}#qz .pn{all:unset;box-sizing:border-box;flex:1;min-height:46px;border:2px solid #d9d4c4;border-radius:12px;padding:6px 10px;background:#fff;font-weight:700;cursor:pointer;touch-action:manipulation}' +
    '#qz .pn.on{border-color:#6a4fd8;background:#efe8ff}#qz .pbig{font-size:1.25em;font-weight:900;text-align:center;margin:8px 0;line-height:1.5}#qz .ptrack{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin:8px 0}' +
    '#qz .pt{border-radius:8px;padding:3px 2px;min-height:48px;font-size:.62em;line-height:1.2;text-align:center;background:#fff;border:1.5px solid #d9d4c4;position:relative;overflow:hidden}#qz .pt.p{background:#e6f6ec}#qz .pt.m{background:#fdeaea}#qz .pt.s{background:#fff6d8}#qz .pt .tk{position:absolute;right:1px;bottom:0;font-size:1.3em}' +
    '#qz .icrow{display:flex;flex-wrap:wrap;gap:10px 8px;justify-content:center;margin:10px 0;perspective:900px}#qz .icw{width:calc(33.33% - 8px);max-width:104px;min-width:84px;text-align:center}#qz .icpos{font-size:11px;font-weight:800;color:#6a5fb0;margin-bottom:2px}' +
    '#qz .icd{position:relative;width:100%;aspect-ratio:5/7;cursor:pointer;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;transition:transform .45s;touch-action:manipulation}#qz .icd.fl{transform:rotateY(180deg)}' +
    '#qz .icf,#qz .icb{position:absolute;inset:0;box-sizing:border-box;border-radius:10px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px;box-shadow:0 2px 6px rgba(0,0,0,.25)}' +
    '#qz .icf{background:repeating-linear-gradient(45deg,#7b66d9,#7b66d9 6px,#6a56c9 6px,#6a56c9 12px);color:#fff;border:3px solid #fff}#qz .icf .icn{font-size:34px;font-weight:900;line-height:1.1}#qz .icf .icnm{font-size:12px;font-weight:800;word-break:break-all;line-height:1.2}' +
    '#qz .icd.me .icf,#qz .icd.rv .icf{background:#fff;color:#4b36b0;border:3px solid #7b66d9}#qz .icd.bad .icf{border-color:#e05555;background:#fff0f0}#qz .icd.rv{animation:icpop .5s both}' +
    '#qz .icb{background:#fffbea;border:3px solid #e6c06a;transform:rotateY(180deg);font-size:12px;font-weight:700;line-height:1.35;color:#5b4a14}' +
    '#qz .icmv{display:flex;gap:6px;justify-content:center;margin-top:6px}#qz .icmv button{all:unset;cursor:pointer;min-width:38px;min-height:34px;text-align:center;border-radius:10px;background:#efe8ff;border:2px solid #b8a9ee;font-weight:900;color:#4b36b0}#qz .icmv button[disabled]{opacity:.3}' +
    '@keyframes icpop{0%{transform:rotateY(90deg) scale(.8);opacity:0}100%{transform:none;opacity:1}}' +
    '#qz .pnl{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0}#qz .pnl .qb{flex:1;min-width:30%}#qz .pdice{font-size:72px;text-align:center;margin:6px 0;line-height:1}';
  function $(s) { return A.root().querySelector(s); }
  function esc(s) { return A.esc(s); }
  function sty() { if (!document.getElementById('pycss')) { var st = document.createElement('style'); st.id = 'pycss'; st.textContent = CSS; document.head.appendChild(st); } }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nm(i) { return names[i] || ('プレイヤー' + (i + 1)); }
  function menu() { itoEntry(); }
  function menuOld() {
    A.draw('<h2>パーティーゲーム</h2><div class="qc"><p class="qm" style="margin:0">1台の スマホを みんなで まわして あそびます。(2〜6人)</p></div>' +
      '<button class="qb pri" id="pi">🔢 ito(イト)</button><button class="qb" id="pb">GAMEにもどる</button>');
    $('#pi').onclick = function () { setup('ito'); }; $('#pb').onclick = function () { A.hub(); };
  }
  function setup(g) {
    var min = g === 'jinro' ? 3 : 2, max = 6; if (N < min) N = min; if (N > max) N = max;
    var title = g === 'ito' ? 'ito(イト)' : '人狼カード';
    var rule = g === 'ito' ? '1〜100の 数字カードが ひとりに1まい くばられます。お題に ちなんだ「ことば」で 数字の大きさを つたえあい、小さい順に ならべられたら 成功!(数字そのものは 言わない)' : g === 'jinro' ? '役: おおかみ・うらない師・怪盗・むらびと。夜に こっそり 役を見て、昼に 話しあって 投票。おおかみを つるせば むらびと側の勝ち!' : '';
    A.draw('<h2>' + title + '</h2><div class="qc"><p class="qm" style="margin:0">' + rule + '</p></div><div class="qc"><b>人数</b><div class="prow"><button class="qb" id="pm">−</button><b style="font-size:1.6em" id="pnn">' + N + '人</b><button class="qb" id="pp">＋</button></div><div id="pnames"></div></div><button class="qb pri" id="pgo">はじめる</button><button class="qb" id="pk">もどる</button>');
    function nameBoxes() { var h = ''; for (var i = 0; i < N; i++) h += '<input class="pnm" data-i="' + i + '" placeholder="プレイヤー' + (i + 1) + 'の名前" maxlength="8" value="' + esc(names[i] || '') + '" style="width:100%;box-sizing:border-box;min-height:44px;border-radius:10px;border:2px solid #d9d4c4;padding:4px 10px;margin:3px 0;font-size:1em">'; $('#pnames').innerHTML = h; $('#pnn').textContent = N + '人'; }
    function keep() { Array.prototype.forEach.call(A.root().querySelectorAll('.pnm'), function (e) { names[+e.dataset.i] = e.value.trim(); }); }
    nameBoxes(); $('#pm').onclick = function () { keep(); if (N > min) N--; nameBoxes(); }; $('#pp').onclick = function () { keep(); if (N < max) N++; nameBoxes(); };
    $('#pgo').onclick = function () { keep(); (g === 'ito' ? ito : jinro)(); }; $('#pk').onclick = menu;
  }
  /* 手わたし画面: 「○○さんに わたしてね」→タップ→ 中身を見せる */
  function pass(i, label, then) {
    A.draw('<h2>' + esc(label) + '</h2><div class="pbig">📱 ' + esc(nm(i)) + ' さんに<br>スマホを わたしてね</div><p class="qm" style="text-align:center">ほかの人は 画面を 見ないでね</p><button class="pcard" id="pshow">タップして 見る</button>');
    $('#pshow').onclick = then;
  }

  /* ---- ito: カード表示(おなじ カードが ならぶ。◀▶ で 入れかえ / タップで うら=ヒント) ---- */
  var ioFlip = {};
  function ordFull(order, n) { var o = (order || []).slice(), i; if (o.length !== n) { o = []; for (i = 0; i < n; i++) o.push(i); } return o; }
  function cardRow(o) {   // o: {names, nums, ord, my(-1=だれも見ない), clue(array|null), done}
    var h = '<div class="icrow">', prev = 0;
    o.ord.forEach(function (p, pos) {
      var mine = p === o.my, num = o.nums[p], back, front;
      if (o.done) front = '<b class="icn">' + num + '</b><span class="icnm">' + esc(o.names[p]) + '</span>';
      else if (mine) front = '<span class="icnm">あなた</span><b class="icn">' + num + '</b>';
      else front = '<span class="icnm">' + esc(o.names[p]) + '</span><b class="icn">?</b>';
      if (mine) back = '💡 ヒント<br>10段階で<br><u>' + Math.max(1, Math.min(10, Math.ceil(num / 10))) + '</u> くらい';
      else if (o.clue && o.clue[p] != null) back = '🤖 ' + esc(o.names[p]) + '<br>10段階で<br><u>' + o.clue[p] + '</u> くらい';
      else back = esc(o.names[p]) + ' の<br>数字は ひみつ<br>ことばで きいてね';
      var bad = o.done && pos > 0 && num < prev; if (o.done) prev = Math.max(prev, num);
      h += '<div class="icw"><div class="icpos">' + (pos + 1) + '番め</div><div class="icd' + (o.done ? ' rv' : '') + (mine && !o.done ? ' me' : '') + (bad ? ' bad' : '') + (!o.done && ioFlip[p] ? ' fl' : '') + '" data-i="' + p + '" role="button" tabindex="0" style="' + (o.done ? 'animation-delay:' + (pos * 0.25) + 's' : '') + '"><div class="icf">' + front + '</div><div class="icb">' + back + '</div></div>' +
        (o.done ? '' : '<div class="icmv"><button type="button" data-i="' + p + '" data-d="-1" aria-label="ひだりへ"' + (pos === 0 ? ' disabled' : '') + '>◀</button><button type="button" data-i="' + p + '" data-d="1" aria-label="みぎへ"' + (pos === o.ord.length - 1 ? ' disabled' : '') + '>▶</button></div>') + '</div>';
    });
    return h + '</div>';
  }
  function cardBind(onMove) {
    Array.prototype.forEach.call(A.root().querySelectorAll('.icd:not(.rv)'), function (c) { var f = function () { var i = +c.dataset.i; ioFlip[i] = !ioFlip[i]; c.classList.toggle('fl', !!ioFlip[i]); }; c.onclick = f; c.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
    Array.prototype.forEach.call(A.root().querySelectorAll('.icmv button'), function (b) { b.onclick = function () { onMove(+b.dataset.i, +b.dataset.d); }; });
  }
  function moveCard(order, n, p, d) { var o = ordFull(order, n), k = o.indexOf(p), t = k + d; if (k < 0 || t < 0 || t >= n) return o; var x = o[k]; o[k] = o[t]; o[t] = x; return o; }

  /* ---------------- ito ---------------- */
  var THEMES = ['あったらうれしい もの(ほしさ)', '「大きい」と おもう 生き物(大きさ)', 'いきたい 場所(いきたさ)', 'こわいもの(こわさ)', 'おいしい たべもの(おいしさ)', '町会で あったら いいな と思う 行事(にぎやかさ)', 'ねぼうしたときの やばさ(やばさ)', '重いと おもう もの(重さ)', 'あつい と感じる もの(あつさ)', '持っていると 自まんできる もの(すごさ)'];
  var it = null;
  function ito() {
    var nums = shuffle(Array.apply(null, Array(100)).map(function (_, i) { return i + 1; })).slice(0, N);
    it = { nums: nums, theme: THEMES[Math.floor(Math.random() * THEMES.length)], order: [] }; itoShow(0);
  }
  function itoShow(i) {
    if (i >= N) return itoTheme();
    pass(i, 'ito', function () {
      A.draw('<h2>' + esc(nm(i)) + ' さんの 数字</h2><div class="pnum">' + it.nums[i] + '</div><p class="qm" style="text-align:center">1〜100 の うち、これが あなたの 数字。<br>おぼえたら「かくす」を おして ね。</p><button class="qb pri" id="phide">かくす</button>');
      $('#phide').onclick = function () { itoShow(i + 1); };
    });
  }
  function itoTheme() {
    ioFlip = {};
    A.draw('<h2>ito</h2><div class="qc"><p class="qm" style="margin:0">お題</p><div class="pbig">' + esc(it.theme) + '</div></div><p class="qm">みんな、この お題に あう「ことば」で 自分の 数字の大きさを 言います。(数字そのものは 言わない!)<br>カードを ◀▶ で 入れかえて、<b>小さい順(左→右、上→下)</b>に ならべてね。カードを タップすると うらが 見えます。</p><div id="plist"></div><div class="pnl"><button class="qb" id="prs">ならべなおす</button><button class="qb pri" id="pok">けってい</button></div>');
    var nms = []; for (var i = 0; i < N; i++) nms.push(nm(i));
    function paint() { $('#plist').innerHTML = cardRow({ names: nms, nums: it.nums, ord: ordFull(it.order, N), my: -1, clue: null, done: false }); cardBind(function (p, d) { it.order = moveCard(it.order, N, p, d); paint(); }); }
    paint(); $('#prs').onclick = function () { it.order = []; paint(); }; $('#pok').onclick = function () { it.order = ordFull(it.order, N); itoEnd(); };
  }
  function itoEnd() {
    var ok = true; for (var i = 1; i < N; i++) if (it.nums[it.order[i - 1]] > it.nums[it.order[i]]) ok = false;
    var nms = []; for (i = 0; i < N; i++) nms.push(nm(i));
    A.draw('<h2>こたえあわせ</h2><div class="pbig">' + (ok ? '🎉 せいこう!' : '😢 ざんねん…') + '</div>' + cardRow({ names: nms, nums: it.nums, ord: it.order, my: -1, clue: null, done: true }) + '<p class="qm">' + (ok ? 'ぴったり 小さい順に ならびました。' : '赤いわくの カードが 小さい順に なっていませんでした。つぎは ことばの えらびかたを 工夫してみよう。') + '</p><button class="qb pri" id="pag">もういちど</button><button class="qb" id="pmn">メニューへ</button>');
    $('#pag').onclick = ito; $('#pmn').onclick = itoEntry;
  }


  /* ---------------- ito: 3つのあそびかた ---------------- */
  var ROBO = ['ロボ太', 'ロボ子', 'ロボ吉'], S = null, R = null, ioMode = 'solo', ioBusy = false;
  function newRound(names, hum, round) {
    var n = names.length, nums = shuffle(Array.apply(null, Array(100)).map(function (_, i) { return i + 1; })).slice(0, n), clue = nums.map(function (v, i) { return hum[i] ? null : Math.max(1, Math.min(10, Math.round(v / 10 + (Math.random() * 2 - 1)))); });
    return { names: names, hum: hum, nums: nums, clue: clue, theme: THEMES[Math.floor(Math.random() * THEMES.length)], order: [], done: false, round: round || 1 };
  }
  function itoEntry() {
    if (R) { R.stop && R.stop(); R = null; } HmtMode.chatOff(); S = null;
    HmtMode.pick(A, { title: 'ito(イト)', game: 'ito', back: function () { A.hub(); },
      solo: { desc: 'あなた + ロボット2人(ロボは 数字の目安を 教えてくれる)' }, hot: { desc: '2〜6人で 1台を まわして' },
      net: { min: 2, max: 6, desc: '2〜6人。3人に たりないときは ロボット',
        init: function (R0) { var names = R0.players.slice(), hum = R0.players.map(function () { return true; }), ri = 0; while (names.length < 3) { names.push(ROBO[ri++]); hum.push(false); } var st = newRound(names, hum, 1); return st; } },
      onSolo: function () { ioMode = 'solo'; S = newRound(['あなた', ROBO[0], ROBO[1]], [true, false, false], 1); itoView(); },
      onHot: function () { setup('ito'); }, onNet: function (rr) { ioMode = 'net'; R = rr; S = rr.state; HmtMode.chatOn(R, { quick: ['ちいさい', 'まんなかくらい', 'おおきい', 'わからない!'] }); HmtMode.watch(R, function (r, err) { if (err) { A.toast('へやが きえました'); return itoEntry(); } S = r.state; itoView(); }); itoView(); } });
  }
  function itoMutate(fn) {   // solo: そのまま / net: 部屋のstateを ぶつからないように かきかえ
    if (ioMode === 'solo') { fn(S); itoView(); return; }
    if (ioBusy) return; ioBusy = true; HmtMode.update(R, function (st) { return fn(st); }, 8).then(function () { ioBusy = false; S = R.state; itoView(); });
  }
  function itoView() {
    var my = ioMode === 'net' ? R.my : 0, N2 = S.names.length, ord = ordFull(S.order, N2), h = '<h2>ito(イト)' + (S.round > 1 ? ' ・ ' + S.round + '回め' : '') + '</h2><div class="qc"><p class="qm" style="margin:0">お題</p><div class="pbig" style="margin:2px 0">' + esc(S.theme) + '</div></div>';
    if (!S.done) {
      h += '<p class="qm">' + (ioMode === 'net' ? 'チャットで ことばを つたえあって、' : 'あなたの数字も 考えて、') + '<b>小さい順(左→右、上→下)</b>に ◀▶ で カードを 入れかえてね。<br>カードを タップすると うら(ヒント)が 見えます。他の人の カードには 名前が 出ています。</p><div id="plist"></div>' +
        '<div class="pnl"><button class="qb" id="prs">ならべなおす</button><button class="qb pri" id="pok">' + (ioMode === 'net' && my !== 0 ? 'ホストが こたえあわせ' : 'こたえあわせ') + '</button></div><div class="pnl"><button class="qb" id="pqq">おわる</button></div>';
    } else {
      var ok = true; for (var i = 1; i < N2; i++) if (S.nums[ord[i - 1]] > S.nums[ord[i]]) ok = false;
      h += '<div class="pbig">' + (ok ? '🎉 せいこう!' : '😢 ざんねん…') + '</div>' + cardRow({ names: S.names, nums: S.nums, ord: ord, my: my, clue: null, done: true }) + (ok ? '' : '<p class="qm">赤いわくの カードが 小さい順に なっていませんでした。</p>');
      if (ok && ioMode === 'solo' && A.addXp) { A.addXp(5); }
      h += (ioMode === 'net' && my !== 0 ? '<p class="qm">ホストが つぎへ すすめるのを まっています…</p>' : '<button class="qb pri" id="pag">もういちど</button>') + '<button class="qb" id="pqq">おわる</button>';
    }
    A.draw(h);
    if ($('#plist')) { $('#plist').innerHTML = cardRow({ names: S.names, nums: S.nums, ord: ord, my: my, clue: S.clue, done: false });
      cardBind(function (p, d) { itoMutate(function (st) { if (st.done) return false; st.order = moveCard(st.order, st.names.length, p, d); }); }); }
    var q = function (id) { return $(id); };
    if (q('#prs')) q('#prs').onclick = function () { itoMutate(function (st) { st.order = []; }); };
    if (q('#pok')) q('#pok').onclick = function () { if (ioMode === 'net' && my !== 0) { A.toast('ホストが 「こたえあわせ」を おします'); return; } itoMutate(function (st) { st.order = ordFull(st.order, st.names.length); st.done = true; }); };
    if (q('#pag')) q('#pag').onclick = function () { ioFlip = {}; if (ioMode === 'solo') { S = newRound(S.names, S.hum, S.round + 1); itoView(); } else itoMutate(function (st) { var n = newRound(st.names, st.hum, (st.round || 1) + 1); Object.keys(n).forEach(function (k) { st[k] = n[k]; }); }); };
    if (q('#pqq')) q('#pqq').onclick = function () { if (R) R.leave(); itoEntry(); };
  }

  /* ---------------- 人狼カード(ワンナイト) ---------------- */
  var RN = { wolf: '🐺 おおかみ', seer: '🔮 うらない師', thief: '🦝 怪盗', vill: '🧑‍🌾 むらびと' };
  var J = null;
  function jinro() {
    var deck = ['wolf', 'wolf', 'seer', 'thief']; while (deck.length < N + 2) deck.push('vill');
    deck = shuffle(deck); J = { role: deck.slice(0, N), mid: deck.slice(N), act: [], votes: [] }; jNight(0);
  }
  function jNight(i) {
    if (i >= N) return jDay();
    pass(i, '夜', function () {
      var r = J.role[i], h = '<h2>' + esc(nm(i)) + ' さんの 役</h2><div class="pbig">' + RN[r] + '</div>';
      if (r === 'wolf') { var mate = J.role.map(function (x, k) { return x === 'wolf' && k !== i ? nm(k) : null; }).filter(Boolean); h += '<p class="qm" style="text-align:center">' + (mate.length ? '仲間のおおかみ: <b>' + esc(mate.join('、')) + '</b>' : '仲間は いません(もうひとりは 場に ふせた カード)') + '</p><button class="qb pri" id="pdone">かくす</button>'; A.draw(h); $('#pdone').onclick = function () { jNight(i + 1); }; }
      else if (r === 'seer') { h += '<p class="qm" style="text-align:center">だれかの 役を ひとり 見られます。</p><div id="pl"></div>'; A.draw(h); var ol = ''; for (var k = 0; k < N; k++) if (k !== i) ol += '<button type="button" class="pn" data-k="' + k + '">' + esc(nm(k)) + ' を 見る</button>'; ol += '<button type="button" class="pn" data-k="mid">場の2まいを 見る</button>'; $('#pl').innerHTML = ol;
        A.bind('#pl .pn', function (b) { var k = b.dataset.k; $('#pl').innerHTML = '<div class="pbig">' + (k === 'mid' ? J.mid.map(function (x) { return RN[x]; }).join('<br>') : esc(nm(+k)) + ' は ' + RN[J.role[+k]]) + '</div><button class="qb pri" id="pdone">かくす</button>'; $('#pdone').onclick = function () { jNight(i + 1); }; }); }
      else if (r === 'thief') { h += '<p class="qm" style="text-align:center">だれかと 役を 入れかえます(自分の新しい役は あとで しるされます)。</p><div id="pl"></div>'; A.draw(h); var o2 = ''; for (var k2 = 0; k2 < N; k2++) if (k2 !== i) o2 += '<button type="button" class="pn" data-k="' + k2 + '">' + esc(nm(k2)) + ' と かえる</button>'; o2 += '<button type="button" class="pn" data-k="none">かえない</button>'; $('#pl').innerHTML = o2;
        A.bind('#pl .pn', function (b) { var k = b.dataset.k; if (k !== 'none') { J.act.push([i, +k]); $('#pl').innerHTML = '<div class="pbig">' + esc(nm(+k)) + ' の 役は<br>' + RN[J.role[+k]] + ' でした。<br>あなたは これに なります</div><button class="qb pri" id="pdone">かくす</button>'; } else $('#pl').innerHTML = '<div class="pbig">そのまま。</div><button class="qb pri" id="pdone">かくす</button>'; $('#pdone').onclick = function () { jNight(i + 1); }; }); }
      else { h += '<p class="qm" style="text-align:center">とくに することは ありません。昼に ふつうの人を よそおおう。</p><button class="qb pri" id="pdone">かくす</button>'; A.draw(h); $('#pdone').onclick = function () { jNight(i + 1); }; }
    });
  }
  var jt = null;
  function jDay() {
    J.act.forEach(function (a) { var t = J.role[a[0]]; J.role[a[0]] = J.role[a[1]]; J.role[a[1]] = t; });   // 怪盗の入れかえ(夜の おわりに ぜんぶ反映)
    var left = 180;
    A.draw('<h2>昼の 話しあい</h2><div class="pnum" id="ptm">3:00</div><p class="qm">だれが おおかみか 話しあおう。じぶんの 役は うそを ついてもOK。<br>※ 怪盗は 入れかえで 役が かわっているかも…</p><button class="qb pri" id="pvt">投票へ すすむ</button>');
    clearInterval(jt); jt = setInterval(function () { if (!$('#ptm')) { clearInterval(jt); return; } left--; $('#ptm').textContent = Math.floor(left / 60) + ':' + ('0' + (left % 60)).slice(-2); if (left <= 0) { clearInterval(jt); jVote(0); } }, 1000);
    $('#pvt').onclick = function () { clearInterval(jt); jVote(0); };
  }
  function jVote(i) {
    if (i >= N) return jEnd();
    pass(i, '投票', function () {
      var h = '<h2>' + esc(nm(i)) + ' さんの 投票</h2><p class="qm">いちばん あやしい人を ひとり えらんでね。</p><div id="pl">'; for (var k = 0; k < N; k++) if (k !== i) h += '<button type="button" class="pn" data-k="' + k + '">' + esc(nm(k)) + '</button>'; A.draw(h + '</div>');
      A.bind('#pl .pn', function (b) { J.votes[i] = +b.dataset.k; jVote(i + 1); });
    });
  }
  function jEnd() {
    var cnt = []; for (var i = 0; i < N; i++) cnt.push(0); J.votes.forEach(function (v) { cnt[v]++; });
    var mx = Math.max.apply(null, cnt), out = []; cnt.forEach(function (c, i) { if (c === mx) out.push(i); });
    var wolves = J.role.map(function (r, i) { return r === 'wolf' ? i : -1; }).filter(function (x) { return x >= 0; });
    var villWin;
    if (!wolves.length) villWin = mx === 1 && out.length === N; else villWin = out.some(function (k) { return J.role[k] === 'wolf'; });
    var rows = J.role.map(function (r, i) { return '<div class="prow"><span>' + esc(nm(i)) + (out.indexOf(i) >= 0 ? ' 🪢' : '') + '</span><span>' + RN[r] + '(' + cnt[i] + '票)</span></div>'; }).join('');
    A.draw('<h2>けっか</h2><div class="pbig">' + (villWin ? '🎉 むらびと側の 勝ち!' : '🐺 おおかみ側の 勝ち!') + '</div><div class="qc">' + rows + '<p class="qm" style="margin:6px 0 0">場のカード: ' + J.mid.map(function (x) { return RN[x]; }).join(' / ') + (wolves.length ? '' : '<br>(おおかみが 場にいました。みんなが 1票ずつなら 平和むらで 勝ち)') + '</p></div><button class="qb pri" id="pag">もういちど</button><button class="qb" id="pmn">メニューへ</button>');
    $('#pag').onclick = jinro; $('#pmn').onclick = menu;
  }

  function startGame(api, which) { A = api; sty(); var go = function () { itoEntry(); }; if (window.HmtMode) go(); else { var sc = document.createElement('script'); sc.src = 'quiz-mode.js?v=2'; sc.onload = go; document.head.appendChild(sc); } }
  window.HmtParty = { start: startGame, _t: { init: function (pl) { var names = pl.slice(), hum = pl.map(function () { return true; }), ri = 0; while (names.length < 3) { names.push(ROBO[ri++]); hum.push(false); } var st = newRound(names, hum, 1); st.phase = 'play'; return st; }, net: function (rr) { ioMode = 'net'; R = rr; S = rr.state; HmtMode.chatOn(R, { quick: ['ちいさい'] }); HmtMode.watch(R, function (r) { S = r.state; itoView(); }); itoView(); } } };
})();
