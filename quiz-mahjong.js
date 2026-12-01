/* 麻雀(quiz.js の GAME メニューから呼ばれます: HmtMahjong.start(api))
   あなた + ロボット3人の4人うち。東風戦(4局)・かんたんルール。
   ・役がなくても あがれます(はじめての人向け)。チー・ポン・リーチ・ロン・ツモあり。カンなし・フリテンなし・赤ドラなし。
   ・点数は かんたん計算(翻 × 1000点、満貫以上は 8000/12000/16000)。親は 1.5倍。
   ・ヒントボタン: すてるとよい牌と、てんぱいの待ちを教えます。 */
(function () {
  'use strict';
  var A, G = null, lvl = 1, NAMES = ['あなた', 'ロボ太', 'ロボ子', 'ロボ吉'], WN = '東南西北', timers = [];
  var CSS = '#qz .mjh{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:.9em;padding:2px 2px}#qz .mjp{border-radius:10px;background:#1f6b45;color:#fff;padding:5px 7px;margin:4px 0;font-size:.8em}' +
    '#qz .mjp b{font-size:1.05em}#qz .mjr{display:flex;flex-wrap:wrap;gap:1px;margin-top:3px;min-height:24px}#qz .mj{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;box-sizing:border-box;background:#fbf8ec;border:1px solid #888;border-bottom-width:3px;border-radius:3px;font-weight:900;line-height:1;color:#111;font-family:"Hiragino Mincho ProN","Yu Mincho",serif}' +
    '#qz .mj.s{width:19px;height:26px;font-size:11px}#qz .mj.s small{font-size:8px}#qz .mj.l{flex:1 1 0;max-width:40px;min-width:0;aspect-ratio:.72;font-size:clamp(11px,4.2vw,20px);cursor:pointer}#qz .mj.l small{font-size:.62em;margin-top:2px}' +
    '#qz .mj.m{color:#c0392b}#qz .mj.p{color:#1f5fbf}#qz .mj.o{color:#1b8a3a}#qz .mj.z0{color:#111}#qz .mj.z1{color:#c0392b}#qz .mj.z2{color:#1b8a3a}#qz .mj.z3{color:#778}#qz .mj.sel{transform:translateY(-10px);border-color:#e91e63;box-shadow:0 0 0 2px #e91e63}' +
    '#qz .mj.rc{background:#ffe9a8}#qz .mj.hn{box-shadow:0 0 0 3px #ff4fa3}#qz .mj.rt{outline:2px solid #ffeb3b}#qz .mjhand{display:flex;gap:2px;align-items:flex-end;margin:8px 0 4px;min-height:62px}#qz .mjhand .gap{width:8px;flex:0 0 8px}' +
    '#qz .mjact{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}#qz .mjact .qb{flex:1;min-width:30%;margin:0}#qz .mjmsg{min-height:2.6em;font-weight:700;margin:4px 0;line-height:1.5}#qz .mjd{display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin:4px 0;font-size:.85em}';
  function $(s) { return A.root().querySelector(s); }
  function esc(s) { return A.esc(s); }
  function sty() { if (!document.getElementById('mjcss')) { var st = document.createElement('style'); st.id = 'mjcss'; st.textContent = CSS; document.head.appendChild(st); } }
  function clearT() { timers.forEach(clearTimeout); timers = []; }
  function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* ---- 牌: 0-8 萬 / 9-17 筒 / 18-26 索 / 27-30 東南西北 / 31 白 32 發 33 中 ---- */
  var KAN = '一二三四五六七八九', ZI = '東南西北白發中';
  function nm(t) { return t < 9 ? (t + 1) + '萬' : t < 18 ? (t - 8) + '筒' : t < 27 ? (t - 17) + '索' : ZI[t - 27]; }
  function tile(t, cls, extra) {
    var inner, c;
    if (t < 27) { var n = t % 9; c = t < 9 ? 'm' : t < 18 ? 'p' : 'o'; inner = (t < 9 ? KAN[n] : (n + 1)) + '<small>' + (t < 9 ? '萬' : t < 18 ? '筒' : '索') + '</small>'; }
    else { c = 'z' + (t === 33 ? 1 : t === 32 ? 2 : t === 31 ? 3 : 0); inner = t === 31 ? '▯' : ZI[t - 27]; }
    return '<span class="mj ' + c + ' ' + (cls || '') + '"' + (extra || '') + '>' + inner + '</span>';
  }
  function cnt(h) { var c = []; for (var i = 0; i < 34; i++) c.push(0); h.forEach(function (t) { c[t]++; }); return c; }
  /* ---- あがり判定 ---- */
  function setsOk(c, trip) {
    var i = 0; while (i < 34 && !c[i]) i++; if (i >= 34) return true;
    if (c[i] >= 3) { c[i] -= 3; var r = setsOk(c, trip); c[i] += 3; if (r) return true; }
    if (!trip && i < 27 && i % 9 <= 6 && c[i + 1] && c[i + 2]) { c[i]--; c[i + 1]--; c[i + 2]--; var r2 = setsOk(c, trip); c[i]++; c[i + 1]++; c[i + 2]++; if (r2) return true; }
    return false;
  }
  function shapeOk(c, trip) { for (var i = 0; i < 34; i++) if (c[i] >= 2) { c[i] -= 2; var r = setsOk(c, trip); c[i] += 2; if (r) return true; } return false; }
  function chiitoi(c) { var n = 0; for (var i = 0; i < 34; i++) { if (c[i] === 2) n++; else if (c[i]) return false; } return n === 7; }
  function winCounts(c, closed) { return shapeOk(c, false) || (closed && chiitoi(c)); }
  function waits(p) {   // 13枚(相当)の手が、てんぱいなら 待ち牌の一覧
    var c = cnt(G.hands[p]), closed = !G.melds[p].length, out = [];
    for (var t = 0; t < 34; t++) { if (c[t] >= 4) continue; c[t]++; if (winCounts(c, closed)) out.push(t); c[t]--; }
    return out;
  }
  function doraOf(ind) { if (ind < 27) return ind % 9 === 8 ? ind - 8 : ind + 1; if (ind < 31) return ind === 30 ? 27 : ind + 1; return ind === 33 ? 31 : ind + 1; }
  function allTiles(p, extra) { var a = G.hands[p].slice(); if (extra != null) a.push(extra); G.melds[p].forEach(function (m) { m.t.forEach(function (x) { a.push(x); }); }); return a; }
  function yakuOf(p, extra, tsumo) {   // [{n:名前, h:翻}]
    var hand = G.hands[p].slice(); if (extra != null) hand.push(extra);
    var c = cnt(hand), closed = !G.melds[p].length, all = allTiles(p, extra), ys = [], sw = (p - G.dealer + 4) % 4;
    var sets = 4 - G.melds[p].length, isChii = closed && chiitoi(c) && !shapeOk(c.slice(), false);
    if (G.riichi[p]) ys.push({ n: 'リーチ', h: 1 });
    if (tsumo && closed) ys.push({ n: 'ツモ(門前)', h: 1 });
    if (all.every(function (t) { return t < 27 && t % 9 !== 0 && t % 9 !== 8; })) ys.push({ n: 'タンヤオ', h: 1 });
    var tr = {}; for (var i = 27; i < 34; i++) { if (c[i] >= 3) tr[i] = 1; } G.melds[p].forEach(function (m) { if (m.k === 'pon') tr[m.t[0]] = 1; });
    Object.keys(tr).forEach(function (k) { k = +k; if (k >= 31) ys.push({ n: ZI[k - 27], h: 1 }); else { if (k === 27) ys.push({ n: '場風 東', h: 1 }); if (k === 27 + sw) ys.push({ n: '自風 ' + WN[sw], h: 1 }); } });
    if (isChii) ys.push({ n: '七対子', h: 2 });
    else if (G.melds[p].every(function (m) { return m.k === 'pon'; }) && shapeOk(c.slice(), true) && sets >= 0) ys.push({ n: '対々和', h: 2 });
    var suits = {}, hasZ = false; all.forEach(function (t) { if (t < 27) suits[Math.floor(t / 9)] = 1; else hasZ = true; });
    if (Object.keys(suits).length === 1) ys.push(hasZ ? { n: '混一色', h: closed ? 3 : 2 } : { n: '清一色', h: closed ? 6 : 5 });
    var d = 0, dr = G.dora.map(doraOf); all.forEach(function (t) { if (dr.indexOf(t) >= 0) d++; }); if (d) ys.push({ n: 'ドラ ' + d, h: d });
    return ys;
  }
  function points(han, dealerWin) { var b = han >= 8 ? 16000 : han >= 6 ? 12000 : han >= 5 ? 8000 : Math.min(7700, han * 1000); return Math.ceil(b * (dealerWin ? 1.5 : 1) / 100) * 100; }
  /* ---- 局の進行 ---- */
  function newGame() { G = { round: 0, dealer: 0, scores: [25000, 25000, 25000, 25000], pot: 0, auto: false, hist: [] }; newHand(); }
  function newHand() {
    var w = []; for (var t = 0; t < 34; t++) for (var k = 0; k < 4; k++) w.push(t); shuffle(w);
    G.wall = w; G.hands = [[], [], [], []]; G.melds = [[], [], [], []]; G.rivers = [[], [], [], []]; G.riichi = [false, false, false, false]; G.rpend = false; G.over = false; G.prompt = null; G.drawn = -1; G.sel = -1; G.hint = null; G.msg = '';
    G.dora = [G.wall.shift()];   // ドラ表示牌(山の はしから1枚)
    for (var i = 0; i < 13; i++) for (var p = 0; p < 4; p++) G.hands[p].push(G.wall.pop());
    G.hands.forEach(function (h) { h.sort(function (a, b) { return a - b; }); });
    render(); later(function () { drawFor(G.dealer); }, 500);
  }
  function drawFor(p) {
    if (G.over) return;
    if (G.wall.length <= 14) return exhaust();
    var t = G.wall.pop(); G.hands[p].push(t); G.hands[p].sort(function (a, b) { return a - b; }); G.cur = p; G.drawn = t; G.sel = -1; G.hint = null;
    var c = cnt(G.hands[p]);
    if (winCounts(c, !G.melds[p].length)) {
      if (p !== 0 || G.auto) return later(function () { win(p, 'tsumo', -1, null); }, 400);
      G.prompt = { opts: [{ l: '🎉 ツモ(あがり!)', f: function () { win(0, 'tsumo', -1, null); } }, { l: 'まだ(すてる)', f: function () { G.prompt = null; discardPhase(0); } }] }; G.msg = 'あがれます! ツモしますか?'; return render();
    }
    discardPhase(p);
  }
  function canRiichiTiles(p) { var out = {}; if (G.melds[p].length || G.riichi[p] || G.scores[p] < 1000) return out; G.hands[p].forEach(function (t) { if (out[t] != null) return; var h = G.hands[p].slice(); h.splice(h.indexOf(t), 1); var save = G.hands[p]; G.hands[p] = h; out[t] = waits(p).length > 0; G.hands[p] = save; }); return out; }
  function discardPhase(p) {
    if (p === 0 && !G.auto) { G.state = 'discard'; G.msg = G.riichi[0] ? 'リーチ中です。引いた牌を すてます。' : 'すてる牌を えらんでね(2回タップで すてる)。'; return render(); }
    later(function () { robotDiscard(p); }, 650);
  }
  function safeSet(p) { var s = {}; G.rivers.forEach(function (r, q) { if (q !== p) { } }); return s; }
  function robotDiscard(p) {
    if (G.over) return; var h = G.hands[p];
    if (G.riichi[p]) return doDiscard(p, G.drawn);
    var best = null, bs = -1e9, dr = G.dora.map(doraOf), riic = [0, 1, 2, 3].filter(function (q) { return q !== p && G.riichi[q]; }), tenp = false, riichiTile = null;
    var seen = {}; h.forEach(function (t) {
      if (seen[t]) return; seen[t] = 1; var rest = h.slice(); rest.splice(rest.indexOf(t), 1); var c = cnt(rest), save = G.hands[p]; G.hands[p] = rest; var wt = waits(p); G.hands[p] = save;
      var s;
      if (wt.length) { s = 1000 + wt.reduce(function (a, w) { return a + (4 - c[w]); }, 0) * 10; }
      else { s = 0; for (var i = 0; i < 34; i++) { if (!c[i]) continue; var d = dr.indexOf(i) >= 0 ? 2 : 0; if (c[i] >= 3) s += 7; else if (c[i] === 2) s += 4; if (i < 27) { var n = i % 9; if (n < 8 && c[i + 1]) s += 3; if (n < 7 && c[i + 2]) s += 1.5; if (c[i] === 1 && n > 0 && n < 8) s += 1; } else if (c[i] === 1) s -= 2; s += d * c[i]; } }
      if (lvl > 0 && !wt.length) riic.forEach(function (q) { if (!G.rivers[q].some(function (x) { return x.t === t; })) s -= 9; });
      if (lvl === 0) s += Math.random() * 9; else s += Math.random() * .5;
      if (s > bs) { bs = s; best = t; tenp = wt.length > 0; }
    });
    if (tenp && !G.melds[p].length && G.scores[p] >= 1000 && Math.random() < (lvl ? .85 : .4)) G.rpend = true;
    doDiscard(p, best);
  }
  function doDiscard(p, t) {
    var h = G.hands[p]; h.splice(h.indexOf(t), 1); G.rivers[p].push({ t: t, r: G.rpend }); G.drawn = -1; G.sel = -1; G.hint = null; G.state = '';
    if (G.rpend) { G.riichi[p] = true; G.scores[p] -= 1000; G.pot += 1000; G.rpend = false; G.msg = NAMES[p] + ' がリーチ!'; }
    G.last = { p: p, t: t }; render(); later(function () { react(p, t); }, 350);
  }
  function react(p, t) {
    if (G.over) return;
    var order = [1, 2, 3].map(function (k) { return (p + k) % 4; });
    var rons = order.filter(function (q) { var c = cnt(G.hands[q]); c[t]++; return winCounts(c, !G.melds[q].length); });   // フリテンは なし
    var step = function (i) {
      if (i >= rons.length) return pons();
      var q = rons[i]; if (q !== 0 || G.auto) return win(q, 'ron', p, t);
      G.prompt = { opts: [{ l: '🎉 ロン(あがり!)', f: function () { win(0, 'ron', p, t); } }, { l: '見おくる', f: function () { G.prompt = null; step(i + 1); } }] }; G.msg = NAMES[p] + ' の ' + nm(t) + ' で あがれます!'; render();
    };
    var pons = function () {
      var cs = order.filter(function (q) { return !G.riichi[q] && cnt(G.hands[q])[t] >= 2; });
      for (var i = 0; i < cs.length; i++) { var q = cs[i];
        if (q === 0 && !G.auto) { G.prompt = { opts: [{ l: 'ポン', f: function () { call(0, 'pon', p, t, null); } }, { l: 'パス', f: function () { G.prompt = null; chis(); } }] }; G.msg = nm(t) + ' を ポンできます。'; return render(); }
        var yk = t >= 31 || t === 27 || t === 27 + ((q - G.dealer + 4) % 4); if (yk && lvl > 0 && !G.riichi[q]) return call(q, 'pon', p, t, null);
      }
      chis();
    };
    var chis = function () {
      var q = (p + 1) % 4; if (q !== 0 || G.auto || G.riichi[0] || t >= 27) return next();
      var c = cnt(G.hands[0]), n = t % 9, base = t - n, opts = [];
      [[-2, -1], [-1, 1], [1, 2]].forEach(function (d) { var a = n + d[0], b = n + d[1]; if (a >= 0 && b >= 0 && a <= 8 && b <= 8 && c[base + a] && c[base + b]) opts.push([base + a, base + b]); });
      if (!opts.length) return next();
      G.prompt = { opts: opts.map(function (o) { return { l: 'チー ' + nm(o[0]) + nm(o[1]), f: function () { call(0, 'chi', p, t, o); } }; }).concat([{ l: 'パス', f: function () { G.prompt = null; next(); } }]) }; G.msg = nm(t) + ' を チーできます。'; render();
    };
    var next = function () { G.prompt = null; drawFor((p + 1) % 4); };
    step(0);
  }
  function call(q, kind, from, t, use) {
    G.prompt = null; var r = G.rivers[from]; r[r.length - 1].c = true;
    var tiles; if (kind === 'pon') { use = [t, t]; } tiles = use.concat([t]).sort(function (a, b) { return a - b; });
    use.forEach(function (x) { G.hands[q].splice(G.hands[q].indexOf(x), 1); }); G.melds[q].push({ k: kind, t: tiles }); G.msg = NAMES[q] + ' が ' + (kind === 'pon' ? 'ポン' : 'チー') + '!';
    G.cur = q; G.drawn = -1; render(); later(function () { discardPhase(q); }, 450);
  }
  function exhaust() { G.over = true; G.result = { draw: true }; finish(); }
  function win(p, kind, from, t) {
    G.over = true; var ys = yakuOf(p, kind === 'ron' ? t : null, kind === 'tsumo'), han = 1 + ys.reduce(function (a, y) { return a + y.h; }, 0), dw = p === G.dealer, tot = points(han, dw), d = [0, 0, 0, 0];
    if (kind === 'ron') { d[from] -= tot; d[p] += tot; }
    else if (dw) { var e = Math.ceil(tot / 3 / 100) * 100; [0, 1, 2, 3].forEach(function (q) { if (q !== p) { d[q] -= e; d[p] += e; } }); }
    else { [0, 1, 2, 3].forEach(function (q) { if (q === p) return; var e2 = Math.ceil(tot / (q === G.dealer ? 2 : 4) / 100) * 100; d[q] -= e2; d[p] += e2; }); }
    d[p] += G.pot; var pot = G.pot; G.pot = 0; for (var i = 0; i < 4; i++) G.scores[i] += d[i];
    var hand = G.hands[p].slice(); if (kind === 'ron') hand.push(t); hand.sort(function (a, b) { return a - b; });
    G.result = { p: p, kind: kind, from: from, ys: ys, han: han, tot: tot, d: d, hand: hand, melds: G.melds[p].slice(), pot: pot, t: t }; finish();
  }
  function finish() {
    var last = G.round >= 3; render();
  }
  /* ---- 画面 ---- */
  function riverHtml(p) { return G.rivers[p].map(function (x) { return tile(x.t, 's' + (x.c ? ' rc' : '') + (x.r ? ' rt' : '')); }).join(''); }
  function meldHtml(p) { return G.melds[p].map(function (m) { return '<span style="margin-right:4px">' + m.t.map(function (x) { return tile(x, 's'); }).join('') + '</span>'; }).join(''); }
  function render() {
    if (!$('#mjroot') && !G) return;
    var sw = function (p) { return WN[(p - G.dealer + 4) % 4]; };
    var h = '<h2>麻雀</h2><div id="mjroot"><div class="mjh"><span>東' + (G.round + 1) + '局 / 親: ' + NAMES[G.dealer] + '</span><span>山 ' + Math.max(0, G.wall.length - 14) + '枚</span><span>ドラ表示 ' + tile(G.dora[0], 's') + '</span></div>';
    for (var p = 1; p < 4; p++) h += '<div class="mjp"><b>' + (G.cur === p && !G.over ? '▶ ' : '') + NAMES[p] + '(' + sw(p) + ')' + (G.riichi[p] ? ' 🔴リーチ' : '') + '</b> ' + G.scores[p] + '点 ・手牌 ' + G.hands[p].length + '枚 ' + meldHtml(p) + '<div class="mjr">' + riverHtml(p) + '</div></div>';
    h += '<div class="mjp" style="background:#264a7a"><b>' + (G.cur === 0 && !G.over ? '▶ ' : '') + 'あなたの河(' + sw(0) + ')' + (G.riichi[0] ? ' 🔴リーチ' : '') + '</b> ' + G.scores[0] + '点' + (G.pot ? ' ・場に ' + G.pot + '点' : '') + '<div class="mjr">' + riverHtml(0) + '</div></div>';
    if (G.over && G.result) h += resultHtml(); else h += handHtml();
    h += '</div>'; A.draw(h); bind();
  }
  function handHtml() {
    var hand = G.hands[0].slice(), dr = G.drawn, cr = G.state === 'discard' && G.rpend ? canRiichiTiles(0) : null, hs = '';
    if (dr >= 0 && G.cur === 0) hand.splice(hand.indexOf(dr), 1);
    var hn = G.hint && G.hint.d;
    hs += '<div class="mjhand" id="mjh">' + hand.map(function (t, i) { return tile(t, 'l' + (G.sel === 'h' + i ? ' sel' : '') + (hn === t ? ' hn' : '') + (cr && cr[t] === false ? ' ' : ''), ' data-i="h' + i + '" data-t="' + t + '"'); }).join('') + (dr >= 0 && G.cur === 0 ? '<span class="gap"></span>' + tile(dr, 'l' + (G.sel === 'd' ? ' sel' : '') + (hn === dr ? ' hn' : ''), ' data-i="d" data-t="' + dr + '"') : '') + '</div>';
    var meld = meldHtml(0); if (meld) hs += '<div class="mjd">ポン・チー: ' + meld + '</div>';
    var acts = '';
    if (G.prompt) acts = G.prompt.opts.map(function (o, i) { return '<button class="qb pri" data-o="' + i + '">' + esc(o.l) + '</button>'; }).join('');
    else if (G.state === 'discard') { acts = '<button class="qb" id="mjhint">💡 ヒント</button>' + (!G.melds[0].length && !G.riichi[0] && G.scores[0] >= 1000 && Object.keys(canRiichiTiles(0)).some(function (k) { return canRiichiTiles(0)[k]; }) ? '<button class="qb' + (G.rpend ? ' pri' : '') + '" id="mjri">' + (G.rpend ? '✔ リーチする(牌をえらぶ)' : 'リーチ') + '</button>' : ''); }
    return hs + '<div class="mjmsg" id="mjmsg">' + esc(G.msg || '') + (G.hint && G.hint.txt ? '<br>' + esc(G.hint.txt) : '') + '</div><div class="mjact">' + acts + '<button class="qb" id="mjq">おわる</button></div>';
  }
  function resultHtml() {
    var r = G.result, h = '';
    if (r.draw) h = '<div class="qc" style="text-align:center"><b style="font-size:1.3em">流局(りゅうきょく)</b><p class="qm">山の牌が なくなりました。点数は そのまま。</p></div>';
    else {
      h = '<div class="qc"><b style="font-size:1.2em">' + (r.p === 0 ? '🎉 あなたが ' : NAMES[r.p] + ' が ') + (r.kind === 'tsumo' ? 'ツモ' : 'ロン(' + NAMES[r.from] + ')') + ' あがり!</b><div class="mjd" style="margin-top:6px">' + r.melds.map(function (m) { return m.t.map(function (x) { return tile(x, 's'); }).join(''); }).join(' ') + ' ' + r.hand.map(function (x) { return tile(x, 's'); }).join('') + '</div>' +
        '<p style="margin:6px 0 2px"><b>' + r.han + ' 翻 / ' + r.tot + ' 点</b></p><p class="qm" style="margin:0">あがり(基本) 1翻' + r.ys.map(function (y) { return ' ・' + y.n + ' ' + y.h + '翻'; }).join('') + '</p></div>';
    }
    var d = r.d || [0, 0, 0, 0]; h += '<div class="qc">' + [0, 1, 2, 3].map(function (p) { return '<div style="display:flex;justify-content:space-between"><span>' + NAMES[p] + '</span><b>' + G.scores[p] + ' 点 <small style="color:' + (d[p] > 0 ? '#16a34a' : d[p] < 0 ? '#c62828' : '#777') + '">(' + (d[p] >= 0 ? '+' : '') + d[p] + ')</small></b></div>'; }).join('') + '</div>';
    if (G.round >= 3) { var rank = [0, 1, 2, 3].sort(function (a, b) { return G.scores[b] - G.scores[a]; }); h += '<div class="qc" style="text-align:center"><b>最終結果</b><p style="margin:4px 0">' + rank.map(function (p, i) { return (i + 1) + '位 ' + NAMES[p]; }).join(' / ') + '</p><p class="qm" style="margin:0">' + (rank[0] === 0 ? '🏆 優勝!' : 'おつかれさま!') + '</p></div><button class="qb pri" id="mjag">もう一回(はじめから)</button>'; try { if (rank[0] === 0 && A.addXp) A.addXp(10); } catch (e) { /* 無視 */ } }
    else h += '<button class="qb pri" id="mjnx">つぎの局へ</button>';
    return h + '<button class="qb" id="mjq">おわる</button>';
  }
  function bind() {
    var root = A.root();
    Array.prototype.forEach.call(root.querySelectorAll('[data-o]'), function (b) { b.onclick = function () { var o = G.prompt.opts[+b.dataset.o]; o.f(); }; });
    Array.prototype.forEach.call(root.querySelectorAll('#mjh [data-i]'), function (e) { e.onclick = function () { if (G.state !== 'discard' || G.prompt) return; var id = e.dataset.i, t = +e.dataset.t; if (G.sel === id) { if (G.rpend) { var c = canRiichiTiles(0); if (!c[t]) { G.msg = 'その牌を すてると てんぱいに なりません。'; G.sel = -1; return render(); } } return doDiscard(0, t); } G.sel = id; render(); }; });
    var q = $('#mjq'); if (q) q.onclick = menu; var ag = $('#mjag'); if (ag) ag.onclick = function () { newGame(); };
    var nx = $('#mjnx'); if (nx) nx.onclick = function () { G.round++; G.dealer = (G.dealer + 1) % 4; newHand(); };
    var hi = $('#mjhint'); if (hi) hi.onclick = function () { hint(); };
    var ri = $('#mjri'); if (ri) ri.onclick = function () { G.rpend = !G.rpend; G.msg = G.rpend ? 'リーチする牌を えらんでね(てんぱいになる牌だけ)。' : ''; render(); };
  }
  function hint() {
    var h = G.hands[0], best = null, bs = -1e9, dr = G.dora.map(doraOf), info = '';
    var seen = {}; h.forEach(function (t) { if (seen[t]) return; seen[t] = 1; var rest = h.slice(); rest.splice(rest.indexOf(t), 1); var c = cnt(rest); var save = G.hands[0]; G.hands[0] = rest; var wt = waits(0); G.hands[0] = save; var s;
      if (wt.length) s = 1000 + wt.length; else { s = 0; for (var i = 0; i < 34; i++) { if (!c[i]) continue; if (c[i] >= 3) s += 7; else if (c[i] === 2) s += 4; if (i < 27) { var n = i % 9; if (n < 8 && c[i + 1]) s += 3; if (n < 7 && c[i + 2]) s += 1.5; if (c[i] === 1 && n > 0 && n < 8) s += 1; } else if (c[i] === 1) s -= 2; if (dr.indexOf(i) >= 0) s += 2 * c[i]; } }
      if (s > bs) { bs = s; best = { d: t, wt: wt }; } });
    G.hint = { d: best.d, txt: '💡 おすすめ: ' + nm(best.d) + ' をすてる' + (best.wt.length ? '(てんぱい! 待ち: ' + best.wt.map(nm).join(' ') + ')' : '(同じ牌が2〜3まい・つながった牌を のこそう)') }; render();
  }
  function menu() { clearT(); G = null; A.draw('<h2>麻雀</h2><div class="qc"><p class="qm" style="margin:0">あなた + ロボット3人の 4人うちです(東風戦 4局)。役がなくても あがれる、はじめての人向けルール。チー・ポン・リーチ・ロン・ツモ あり。2回タップで 牌をすてます。</p></div><p style="font-weight:800;margin:8px 0 2px">ロボットの つよさ</p><button class="qb pri" id="mj1">ふつう</button><button class="qb" id="mj0">やさしい</button><button class="qb" id="mjb">GAMEにもどる</button>'); $('#mj1').onclick = function () { lvl = 1; go(); }; $('#mj0').onclick = function () { lvl = 0; go(); }; $('#mjb').onclick = function () { A.hub(); }; }
  function go() { clearT(); newGame(); }
  window.HmtMahjong = { start: function (api) { A = api; sty(); menu(); }, _t: { cnt: cnt, winCounts: winCounts, newGame: function (auto) { clearT(); G = null; newGame2(auto); }, G: function () { return G; } } };
  function newGame2(auto) { G = { round: 0, dealer: 0, scores: [25000, 25000, 25000, 25000], pot: 0, auto: !!auto }; newHand(); }
})();
