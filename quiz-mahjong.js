/* 麻雀(quiz.js の GAME メニューから呼ばれます: HmtMahjong.start(api))
   3つのあそびかた: ひとり(あなた+ロボット3人) / みんなで(1台を まわして 2〜4人・足りない席は ロボット) / オンライン(2〜4人・足りない席は ロボット)
   東風戦(4局)・かんたんルール。役がなくても あがれます(はじめての人向け)。チー・ポン・リーチ・ロン・ツモあり。カン・フリテン・赤ドラ・裏ドラなし。
   点数は かんたん計算(翻 × 1000点、満貫以上は 8000/12000/16000、親は 1.5倍)。ヒント: すてるとよい牌と てんぱいの待ち。 */
(function () {
  'use strict';
  var A, G = null, lvl = 1, mode = 'solo', me = 0, R = null, viewer = 0, timers = [], hintD = null, selI = null, rpend = false, drove = 0, lastN = -1, hostBusy = false, doneIds = {}, ROBO = ['ロボ太', 'ロボ子', 'ロボ吉'];
  var WN = '東南西北';
  var CSS = '#qz .mjh{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:.9em;padding:2px 2px}#qz .mjp{border-radius:10px;background:#1f6b45;color:#fff;padding:5px 7px;margin:4px 0;font-size:.8em}' +
    '#qz .mjp b{font-size:1.05em}#qz .mjr{display:flex;flex-wrap:wrap;gap:1px;margin-top:3px;min-height:24px}#qz .mj{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;box-sizing:border-box;background:#fbf8ec;border:1px solid #888;border-bottom-width:3px;border-radius:3px;font-weight:900;line-height:1;color:#111;font-family:"Hiragino Mincho ProN","Yu Mincho",serif}' +
    '#qz .mj.s{width:19px;height:26px;font-size:11px}#qz .mj.s small{font-size:8px}#qz .mj.l{flex:1 1 0;max-width:40px;min-width:0;aspect-ratio:.72;font-size:clamp(11px,4.2vw,20px);cursor:pointer}#qz .mj.l small{font-size:.62em;margin-top:2px}' +
    '#qz .mj.m{color:#c0392b}#qz .mj.p{color:#1f5fbf}#qz .mj.o{color:#1b8a3a}#qz .mj.z0{color:#111}#qz .mj.z1{color:#c0392b}#qz .mj.z2{color:#1b8a3a}#qz .mj.z3{color:#778}#qz .mj.sel{transform:translateY(-10px);border-color:#e91e63;box-shadow:0 0 0 2px #e91e63}' +
    '#qz .mj.rc{background:#ffe9a8}#qz .mj.hn{box-shadow:0 0 0 3px #ff4fa3}#qz .mj.rt{outline:2px solid #ffeb3b}#qz .mjhand{display:flex;gap:2px;align-items:flex-end;margin:8px 0 4px;min-height:62px}#qz .mjhand .gap{width:8px;flex:0 0 8px}' +
    '#qz .mjtb{--t:min(18px,4.9vw);position:relative;display:grid;justify-content:center;grid-template-columns:calc(var(--t)*1.5) calc(var(--t)*4.2) calc(var(--t)*7) calc(var(--t)*4.2) calc(var(--t)*1.5);grid-template-rows:calc(var(--t)*1.6) calc(var(--t)*4.2) calc(var(--t)*7) calc(var(--t)*4.2);margin:6px auto;background:radial-gradient(#2a8a58,#1c6b43);border:4px solid #7a5230;border-radius:14px;padding:4px 0;box-sizing:content-box;width:calc(var(--t)*18.4)}' +
    '#qz .mjtb .mj.r{width:var(--t);height:calc(var(--t)*1.36);font-size:calc(var(--t)*.62);border-bottom-width:2px}#qz .mjtb .mj.r small{font-size:.5em;margin-top:1px}#qz .mjtb .mj.r.rc{opacity:.45}#qz .mjtb .mj.r.rt{outline:2px solid #ffeb3b;transform:rotate(90deg) scale(.82)}#qz .mjtb .mj.r.lst{animation:mjlast 1s ease-in-out 3;box-shadow:0 0 0 2px #ff4fa3}' +
    '#qz .mjtb .mj.bk{background:#c9a04a;border-color:#8a6a22;color:transparent;width:calc(var(--t)*.72);height:calc(var(--t)*1.05)}#qz .mjtb .mj.bk.v{width:calc(var(--t)*1.05);height:calc(var(--t)*.72)}' +
    '#qz .mjtb .hb{grid-row:1;grid-column:2/5;display:flex;justify-content:center;align-items:center}#qz .mjtb .vb{display:flex;flex-direction:column;justify-content:center;align-items:center;grid-row:2/5}#qz .mjtb .vb.l{grid-column:1}#qz .mjtb .vb.r2{grid-column:5}' +
    '#qz .mjtb .rv{position:absolute;left:0;top:0;right:0;bottom:0}#qz .mjtb .rb{display:flex;flex-wrap:wrap-reverse;align-content:flex-start;width:calc(var(--t)*6);height:calc(var(--t)*4.12);position:absolute;left:50%;top:50%;margin-left:calc(var(--t)*-3);margin-top:calc(var(--t)*-2.06)}' +
    '#qz .mjtb .rv.t .rb{transform:rotate(180deg)}#qz .mjtb .rv.lf .rb{transform:rotate(90deg)}#qz .mjtb .rv.rg .rb{transform:rotate(-90deg)}' +
    '#qz .mjtb .cn{grid-row:3;grid-column:3;position:relative;background:#14513a;border:2px solid #0d3a29;border-radius:6px;color:#fff;font-size:calc(var(--t)*.55);font-weight:800}' +
    '#qz .mjtb .cn .ci{position:absolute;left:calc(var(--t)*1.5);right:calc(var(--t)*1.5);top:calc(var(--t)*1.5);bottom:calc(var(--t)*1.5);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;line-height:1.25}' +
    '#qz .mjtb .sl{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.15;font-size:calc(var(--t)*.5);border-radius:5px;padding:1px 2px;box-sizing:border-box;overflow:hidden}#qz .mjtb .sl.on{background:#ffd54a;color:#222}' +
    '#qz .mjtb .sl.b{left:calc(var(--t)*1.5);right:calc(var(--t)*1.5);bottom:0;height:calc(var(--t)*1.4);flex-direction:column}#qz .mjtb .sl.t{left:calc(var(--t)*1.5);right:calc(var(--t)*1.5);top:0;height:calc(var(--t)*1.4);flex-direction:column}' +
    '#qz .mjtb .sl.lf{left:0;top:calc(var(--t)*1.5);bottom:calc(var(--t)*1.5);width:calc(var(--t)*1.4);writing-mode:vertical-rl}#qz .mjtb .sl.rg{right:0;top:calc(var(--t)*1.5);bottom:calc(var(--t)*1.5);width:calc(var(--t)*1.4);writing-mode:vertical-rl}' +
    '#qz .mjtb .mc{display:flex;flex-wrap:wrap;gap:2px;align-content:flex-start;justify-content:center;padding:2px;box-sizing:border-box}#qz .mjtb .mc .mj.r{transform:scale(.8)}#qz .mjtb .mc>span{display:inline-flex;margin:0 1px}' +
    '#qz .mjbub{position:absolute;z-index:5;background:#fff;color:#222;border:2px solid #333;border-radius:14px;padding:3px 10px;font-weight:900;font-size:14px;white-space:nowrap;pointer-events:none;opacity:0;animation:mjb 2.4s forwards;transform:translate(-50%,-50%)}' +
    '#qz .mjbub::after{content:"";position:absolute;width:0;height:0;border:7px solid transparent}#qz .mjbub.b::after{bottom:-14px;left:calc(50% - 7px);border-top-color:#333}#qz .mjbub.t::after{top:-14px;left:calc(50% - 7px);border-bottom-color:#333}#qz .mjbub.lf::after{left:-14px;top:calc(50% - 7px);border-right-color:#333}#qz .mjbub.rg::after{right:-14px;top:calc(50% - 7px);border-left-color:#333}' +
    '#qz .mjbub.win{background:#ff4f6d;color:#fff;font-size:18px}' +
    '@keyframes mjb{0%{opacity:0;scale:.5}8%{opacity:1;scale:1.12}14%{scale:1}85%{opacity:1}100%{opacity:0}}@keyframes mjlast{50%{box-shadow:0 0 0 4px #ffeb3b}}' +
    '#qz .mjact{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}#qz .mjact .qb{flex:1;min-width:30%;margin:0}#qz .mjmsg{min-height:2.6em;font-weight:700;margin:4px 0;line-height:1.5}#qz .mjd{display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin:4px 0;font-size:.85em}';

  function $(s) { return A.root().querySelector(s); }
  function esc(s) { return A.esc(s); }
  function sty() { if (!document.getElementById('mjcss')) { var st = document.createElement('style'); st.id = 'mjcss'; st.textContent = CSS; document.head.appendChild(st); } }
  function clearT() { timers.forEach(clearTimeout); timers = []; }
  function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function xp(n) { try { if (A.addXp) A.addXp(n); } catch (e) { /* 無視 */ } }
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

  /* ================= 局の進行(状態機械: step() が 1つずつ 進める) ================= */
  var SAVE = ['round', 'dealer', 'scores', 'pot', 'wall', 'hands', 'melds', 'rivers', 'riichi', 'dora', 'cur', 'drawn', 'pend', 'q', 'last', 'result', 'msg', 'names', 'hum', 'n', 'ev', 'evn'];
  function snap() { var o = {}; SAVE.forEach(function (k) { o[k] = G[k]; }); o.gp = G.phase; return JSON.parse(JSON.stringify(o)); }
  function newGame(names, hum) { G = { round: 0, dealer: 0, scores: [25000, 25000, 25000, 25000], pot: 0, names: names, hum: hum, n: 0, ev: null, evn: 0 }; newHand(); }
  function newHand() {
    var w = []; for (var t = 0; t < 34; t++) for (var k = 0; k < 4; k++) w.push(t); shuffle(w);
    G.wall = w; G.hands = [[], [], [], []]; G.melds = [[], [], [], []]; G.rivers = [[], [], [], []]; G.riichi = [false, false, false, false]; G.result = null; G.pend = null; G.q = []; G.drawn = -1; G.msg = ''; G.last = null;
    G.dora = [G.wall.shift()];
    for (var i = 0; i < 13; i++) for (var p = 0; p < 4; p++) G.hands[p].push(G.wall.pop());
    G.hands.forEach(function (h) { h.sort(function (a, b) { return a - b; }); });
    G.cur = G.dealer; G.phase = 'draw'; hintD = null; hintTile = null; selI = null; rpend = false;
  }
  function say(p, t, win) { G.evn = (G.evn || 0) + 1; G.ev = { p: p, t: t, n: G.evn, w: !!win }; }
  function sortH(p) { G.hands[p].sort(function (a, b) { return a - b; }); }
  function canTsumo(p) { return winCounts(cnt(G.hands[p]), !G.melds[p].length); }
  function riTiles(p) { var out = {}; if (G.melds[p].length || G.riichi[p] || G.scores[p] < 1000) return out; G.hands[p].forEach(function (t) { if (out[t] != null) return; var h = G.hands[p].slice(); h.splice(h.indexOf(t), 1); var save = G.hands[p]; G.hands[p] = h; out[t] = waits(p).length > 0; G.hands[p] = save; }); return out; }
  function evalDiscards(p, noise) {   // 捨て牌の おすすめ(ロボットも ヒントも これを使う)
    var h = G.hands[p], best = null, bs = -1e9, dr = G.dora.map(doraOf), riic = [0, 1, 2, 3].filter(function (q) { return q !== p && G.riichi[q]; }), seen = {};
    h.forEach(function (t) {
      if (seen[t]) return; seen[t] = 1; var rest = h.slice(); rest.splice(rest.indexOf(t), 1); var c = cnt(rest), save = G.hands[p]; G.hands[p] = rest; var wt = waits(p), s; G.hands[p] = save;
      if (wt.length) { s = 1000 + wt.reduce(function (a, w) { return a + (4 - c[w]); }, 0) * 10; }
      else { s = 0; for (var i = 0; i < 34; i++) { if (!c[i]) continue; var d = dr.indexOf(i) >= 0 ? 2 : 0; if (c[i] >= 3) s += 7; else if (c[i] === 2) s += 4; if (i < 27) { var n = i % 9; if (n < 8 && c[i + 1]) s += 3; if (n < 7 && c[i + 2]) s += 1.5; if (c[i] === 1 && n > 0 && n < 8) s += 1; } else if (c[i] === 1) s -= 2; s += d * c[i]; } }
      if (noise && lvl > 0 && !wt.length) riic.forEach(function (q) { if (!G.rivers[q].some(function (x) { return x.t === t; })) s -= 9; });
      s += Math.random() * (noise ? (lvl === 0 ? 9 : .5) : 0);
      if (s > bs) { bs = s; best = { t: t, wt: wt }; }
    });
    return best;
  }
  function doDiscard(t, ri) {
    var p = G.cur, h = G.hands[p]; h.splice(h.indexOf(t), 1); G.rivers[p].push({ t: t, r: !!ri }); G.drawn = -1;
    if (ri) { G.riichi[p] = true; G.scores[p] -= 1000; G.pot += 1000; G.msg = G.names[p] + ' がリーチ!'; } else G.msg = '';
    G.last = { p: p, t: t }; say(p, ri ? 'リーチ! ' + nm(t) : nm(t));
    var order = [1, 2, 3].map(function (k) { return (p + k) % 4; }), q = [];
    order.forEach(function (s) { var c = cnt(G.hands[s]); c[t]++; if (winCounts(c, !G.melds[s].length)) q.push({ seat: s, kind: 'ron' }); });   // フリテンは なし
    order.forEach(function (s) { if (!G.riichi[s] && cnt(G.hands[s])[t] >= 2) q.push({ seat: s, kind: 'pon' }); });
    var nx = order[0]; if (!G.riichi[nx] && t < 27) q.push({ seat: nx, kind: 'chi' });
    G.q = q; G.phase = 'react'; hintD = null;
  }
  function chiOpts(s, t) { var c = cnt(G.hands[s]), n = t % 9, base = t - n, o = []; [[-2, -1], [-1, 1], [1, 2]].forEach(function (d) { var a = n + d[0], b = n + d[1]; if (a >= 0 && b >= 0 && a <= 8 && b <= 8 && c[base + a] && c[base + b]) o.push([base + a, base + b]); }); return o; }
  function callTile(s, kind, use) {
    var from = G.last.p, t = G.last.t, r = G.rivers[from]; r[r.length - 1].c = true; if (kind === 'pon') use = [t, t];
    var tiles = use.concat([t]).sort(function (a, b) { return a - b; }); use.forEach(function (x) { G.hands[s].splice(G.hands[s].indexOf(x), 1); });
    G.melds[s].push({ k: kind, t: tiles }); G.msg = G.names[s] + ' が ' + (kind === 'pon' ? 'ポン' : 'チー') + '!'; say(s, kind === 'pon' ? 'ポン!' : 'チー!'); G.cur = s; G.drawn = -1; G.q = []; G.pend = null; G.phase = 'discard';
  }
  function win(p, kind, from, t) {
    var ys = yakuOf(p, kind === 'ron' ? t : null, kind === 'tsumo'), han = 1 + ys.reduce(function (a, y) { return a + y.h; }, 0), dw = p === G.dealer, tot = points(han, dw), d = [0, 0, 0, 0];
    if (kind === 'ron') { d[from] -= tot; d[p] += tot; }
    else if (dw) { var e = Math.ceil(tot / 3 / 100) * 100; [0, 1, 2, 3].forEach(function (q) { if (q !== p) { d[q] -= e; d[p] += e; } }); }
    else { [0, 1, 2, 3].forEach(function (q) { if (q === p) return; var e2 = Math.ceil(tot / (q === G.dealer ? 2 : 4) / 100) * 100; d[q] -= e2; d[p] += e2; }); }
    d[p] += G.pot; var pot = G.pot; G.pot = 0; for (var i = 0; i < 4; i++) G.scores[i] += d[i];
    var hand = G.hands[p].slice(); if (kind === 'ron') hand.push(t); hand.sort(function (a, b) { return a - b; });
    say(p, kind === 'tsumo' ? 'ツモ!' : 'ロン!', true); G.result = { p: p, kind: kind, from: from, ys: ys, han: han, tot: tot, d: d, hand: hand, melds: G.melds[p].slice(), pot: pot }; G.phase = 'result'; G.pend = null; G.q = [];
  }
  /* 1歩 すすめる。ミリ秒(つぎまでの間)を返す。人の入力まちなら null */
  function step() {
    var p = G.cur;
    if (G.phase === 'draw') {
      if (G.wall.length <= 14) { say(G.cur, '流局'); G.result = { draw: true, d: [0, 0, 0, 0] }; G.phase = 'result'; return 300; }
      var t = G.wall.pop(); G.hands[p].push(t); sortH(p); G.drawn = t; hintD = null;
      if (canTsumo(p)) { if (G.hum[p]) { G.pend = { seat: p, kind: 'tsumo' }; G.phase = 'ask'; G.msg = 'あがれます! ツモしますか?'; return null; } win(p, 'tsumo', -1, null); return 700; }
      G.phase = 'discard'; if (!G.msg || /^(.*)がリーチ/.test(G.msg)) G.msg = ''; return G.hum[p] ? null : 500;
    }
    if (G.phase === 'discard') {
      if (G.hum[p]) return null;
      if (G.riichi[p]) { doDiscard(G.drawn, false); return 600; }
      var b = evalDiscards(p, true), ri = b.wt.length && !G.melds[p].length && G.scores[p] >= 1000 && Math.random() < (lvl ? .85 : .4);
      doDiscard(b.t, ri); return 600;
    }
    if (G.phase === 'react') {
      if (!G.q.length) { G.cur = (G.last.p + 1) % 4; G.phase = 'draw'; return 250; }
      var it = G.q[0], s = it.seat;
      if (it.kind === 'chi' && !chiOpts(s, G.last.t).length) { G.q.shift(); return 0; }
      if (G.hum[s]) { G.pend = { seat: s, kind: it.kind, tile: G.last.t, from: G.last.p }; G.phase = 'ask'; G.msg = G.names[G.last.p] + ' の ' + nm(G.last.t) + (it.kind === 'ron' ? ' で あがれます!' : it.kind === 'pon' ? ' を ポンできます。' : ' を チーできます。'); return null; }
      G.q.shift();
      if (it.kind === 'ron') { win(s, 'ron', G.last.p, G.last.t); return 700; }
      if (it.kind === 'pon') { var t2 = G.last.t, yk = t2 >= 31 || t2 === 27 || t2 === 27 + ((s - G.dealer + 4) % 4); if (yk && lvl > 0) { callTile(s, 'pon', null); return 600; } }
      return 0;
    }
    return null;   // ask / result: 人まち
  }
  /* 人の操作 a = { seat, type, ... }。成功したら true */
  function act(a) {
    if (!G) return false; var s = a.seat;
    if (G.phase === 'discard' && s === G.cur && G.hum[s]) {
      if (a.type !== 'discard' || G.hands[s].indexOf(a.tile) < 0) return false;
      if (a.riichi) { var c = riTiles(s); if (!c[a.tile]) return false; } if (G.riichi[s] && a.tile !== G.drawn) return false;
      doDiscard(a.tile, !!a.riichi); return true;
    }
    if (G.phase === 'ask' && G.pend && G.pend.seat === s) {
      var k = G.pend.kind;
      if (k === 'tsumo') { if (a.type === 'tsumo') { win(s, 'tsumo', -1, null); return true; } if (a.type === 'pass') { G.pend = null; G.phase = 'discard'; G.msg = ''; return true; } return false; }
      if (a.type === 'pass') { G.q.shift(); G.pend = null; G.phase = 'react'; return true; }
      if (k === 'ron' && a.type === 'ron') { win(s, 'ron', G.last.p, G.last.t); return true; }
      if (k === 'pon' && a.type === 'pon') { callTile(s, 'pon', null); return true; }
      if (k === 'chi' && a.type === 'chi') { callTile(s, 'chi', a.use); return true; }
      return false;
    }
    if (G.phase === 'result' && a.type === 'next') { if (G.round >= 3) { newGame(G.names, G.hum); } else { G.round++; G.dealer = (G.dealer + 1) % 4; newHand(); } return true; }
    return false;
  }
  /* ================= 画面 ================= */
  function riverHtml(p) { return G.rivers[p].map(function (x) { return tile(x.t, 's' + (x.c ? ' rc' : '') + (x.r ? ' rt' : '')); }).join(''); }
  function meldHtml(p) { return G.melds[p].map(function (m) { return '<span style="margin-right:4px">' + m.t.map(function (x) { return tile(x, 's'); }).join('') + '</span>'; }).join(''); }
  function waitingFor() { var s = G.phase === 'ask' ? G.pend.seat : G.cur; return s; }
  function needHuman() { return G.hum[waitingFor()] && (G.phase === 'ask' || G.phase === 'discard'); }
  var evSeen = {};
  function seatInfo(p) { var sw = WN[(p - G.dealer + 4) % 4]; return esc(G.names[p]) + (G.riichi[p] ? '🔴' : '') + '<br>' + sw + (p === G.dealer ? '親' : '') + ' ' + G.scores[p]; }
  function rvHtml(p, cls) {
    var r = G.rivers[p], last = G.last && G.last.p === p && G.phase !== 'draw' ? r.length - 1 : -1;
    return '<div class="rv ' + cls + '"><div class="rb">' + r.map(function (x, i) { return tile(x.t, 'r' + (x.c ? ' rc' : '') + (x.r ? ' rt' : '') + (i === last && !x.c ? ' lst' : '')); }).join('') + '</div></div>';
  }
  function backs(p, vert) { var n = G.hands[p].length, h = ''; for (var i = 0; i < n; i++) h += '<span class="mj bk' + (vert ? ' v' : '') + '"></span>'; return h; }
  function meldsOf(p, row, col) { return G.melds[p].length ? '<div class="mc" style="grid-row:' + row + ';grid-column:' + col + '">' + G.melds[p].map(function (m) { return '<span>' + m.t.map(function (x) { return tile(x, 'r'); }).join('') + '</span>'; }).join('') + '</div>' : ''; }
  function bubbleHtml(pos) {   // pos: 'b' | 't' | 'lf' | 'rg'
    var e = G.ev; if (!e) return ''; var seatPos = ['b', 'rg', 't', 'lf'][(e.p - viewer + 4) % 4]; if (seatPos !== pos) return '';
    if (evSeen[e.n] == null) evSeen[e.n] = Date.now(); var el = (Date.now() - evSeen[e.n]) / 1000; if (el > 2.4) return '';
    var xy = { b: 'left:50%;top:84%', t: 'left:50%;top:17%', lf: 'left:20%;top:50%', rg: 'left:80%;top:50%' }[pos];
    return '<div class="mjbub ' + pos + (e.w ? ' win' : '') + '" style="' + xy + ';animation-delay:-' + el.toFixed(2) + 's">' + esc(e.t) + '</div>';
  }
  function tableHtml() {
    var v = viewer, T = (v + 2) % 4, L = (v + 3) % 4, Rt = (v + 1) % 4, cur = G.phase !== 'result' ? G.cur : -1;
    var h = '<div class="mjtb">';
    h += '<div class="hb">' + backs(T, false) + '</div><div class="vb l">' + backs(L, true) + '</div><div class="vb r2">' + backs(Rt, true) + '</div>';
    h += '<div style="grid-row:2;grid-column:3;position:relative">' + rvHtml(T, 't') + '</div>';
    h += '<div style="grid-row:3;grid-column:2;position:relative">' + rvHtml(L, 'lf') + '</div><div style="grid-row:3;grid-column:4;position:relative">' + rvHtml(Rt, 'rg') + '</div>';
    h += '<div style="grid-row:4;grid-column:3;position:relative">' + rvHtml(v, 'b') + '</div>';
    h += meldsOf(T, 2, 2) + meldsOf(Rt, 2, 4) + meldsOf(L, 4, 2) + meldsOf(v, 4, 4);
    h += '<div class="cn"><div class="ci"><span>山 ' + Math.max(0, G.wall.length - 14) + '</span><span>ドラ ' + tile(G.dora[0], 'r') + '</span>' + (G.pot ? '<span>場 ' + G.pot + '</span>' : '') + '</div>' +
      '<div class="sl t' + (cur === T ? ' on' : '') + '">' + seatInfo(T) + '</div><div class="sl b' + (cur === v ? ' on' : '') + '">' + seatInfo(v) + '</div><div class="sl lf' + (cur === L ? ' on' : '') + '">' + seatInfo(L) + '</div><div class="sl rg' + (cur === Rt ? ' on' : '') + '">' + seatInfo(Rt) + '</div></div>';
    return h + ['b', 't', 'lf', 'rg'].map(bubbleHtml).join('') + '</div>';
  }
  function render() {
    if (!$('#mjroot') && !G) return; var v = viewer;
    var h = '<h2>麻雀</h2><div id="mjroot"><div class="mjh"><span>東' + (G.round + 1) + '局 / 親: ' + esc(G.names[G.dealer]) + '</span><span>' + (G.names[v] === 'あなた' ? '' : esc(G.names[v]) + ' の視点') + '</span></div>' + tableHtml();
    if (G.phase === 'result') h += resultHtml(); else h += handHtml();
    h += '</div>'; A.draw(h); bind();
  }
  function handHtml() {
    var v = viewer, mine = needHuman() && waitingFor() === v;
    if (mode === 'hot' && needHuman() && !mine) {   // 1台: 手牌が 見えないように カバー
      var w = waitingFor(); return '<div class="jnbig" style="text-align:center;font-weight:900;font-size:1.3em;margin:14px 0">📱 ' + esc(G.names[w]) + ' さんに<br>スマホを わたしてね</div><p class="qm" style="text-align:center">ほかの人は 画面を 見ないでね</p><div class="mjmsg" id="mjmsg">' + esc(G.msg || '') + '</div><div class="mjact"><button class="qb pri" id="mjshow">タップして 手牌を 見る</button><button class="qb" id="mjq">おわる</button></div>';
    }
    var hand = G.hands[v].slice(), dr = G.drawn, hs = '';
    if (dr >= 0 && G.cur === v && G.phase !== 'react') hand.splice(hand.indexOf(dr), 1); else dr = -1;
    var cr = rpend ? riTiles(v) : null;
    hs += '<div class="mjhand" id="mjh">' + hand.map(function (t, i) { return tile(t, 'l' + (selI === 'h' + i ? ' sel' : '') + (hintTile === t ? ' hn' : '') + (cr && !cr[t] ? ' ' : ''), ' data-i="h' + i + '" data-t="' + t + '"'); }).join('') + (dr >= 0 ? '<span class="gap"></span>' + tile(dr, 'l' + (selI === 'd' ? ' sel' : '') + (hintTile === dr ? ' hn' : ''), ' data-i="d" data-t="' + dr + '"') : '') + '</div>';
    var meld = meldHtml(v); if (meld) hs += '<div class="mjd">ポン・チー: ' + meld + '</div>';
    var acts = '', msg = G.msg || '';
    if (G.phase === 'ask' && mine) {
      var pd = G.pend;
      if (pd.kind === 'tsumo') acts = '<button class="qb pri" data-a="tsumo">🎉 ツモ(あがり!)</button><button class="qb" data-a="pass">まだ(すてる)</button>';
      else if (pd.kind === 'ron') acts = '<button class="qb pri" data-a="ron">🎉 ロン(あがり!)</button><button class="qb" data-a="pass">見おくる</button>';
      else if (pd.kind === 'pon') acts = '<button class="qb pri" data-a="pon">ポン</button><button class="qb" data-a="pass">パス</button>';
      else acts = chiOpts(v, pd.tile).map(function (o, i) { return '<button class="qb pri" data-a="chi" data-u="' + o.join(',') + '">チー ' + nm(o[0]) + nm(o[1]) + '</button>'; }).join('') + '<button class="qb" data-a="pass">パス</button>';
    } else if (G.phase === 'discard' && mine) {
      msg = (G.riichi[v] ? 'リーチ中です。引いた牌を すてます。' : 'すてる牌を えらんでね(2回タップで すてる)。'); var anyRi = Object.keys(riTiles(v)).some(function (k) { return riTiles(v)[k]; });
      acts = '<button class="qb" id="mjhint">💡 ヒント</button>' + (anyRi ? '<button class="qb' + (rpend ? ' pri' : '') + '" id="mjri">' + (rpend ? '✔ リーチする(牌をえらぶ)' : 'リーチ') + '</button>' : '');
    } else if (G.phase !== 'result') { msg = msg || (mode === 'net' && needHuman() ? esc(G.names[waitingFor()]) + ' の操作を まっています…' : ''); if (mode === 'net' && needHuman() && !mine) msg = (G.msg ? G.msg + ' ' : '') + G.names[waitingFor()] + ' の操作を まっています…'; }
    return hs + '<div class="mjmsg" id="mjmsg">' + esc(msg) + (hintD != null && hintD.txt ? '<br>' + esc(hintD.txt) : '') + '</div><div class="mjact">' + acts + '<button class="qb" id="mjq">おわる</button></div>';
  }
  function resultHtml() {
    var r = G.result, h = '';
    if (r.draw) h = '<div class="qc" style="text-align:center"><b style="font-size:1.3em">流局(りゅうきょく)</b><p class="qm">山の牌が なくなりました。点数は そのまま。</p></div>';
    else h = '<div class="qc"><b style="font-size:1.2em">' + (mode !== 'hot' && r.p === me ? '🎉 あなたが ' : esc(G.names[r.p]) + ' が ') + (r.kind === 'tsumo' ? 'ツモ' : 'ロン(' + esc(G.names[r.from]) + ')') + ' あがり!</b><div class="mjd" style="margin-top:6px">' + r.melds.map(function (m) { return m.t.map(function (x) { return tile(x, 's'); }).join(''); }).join(' ') + ' ' + r.hand.map(function (x) { return tile(x, 's'); }).join('') + '</div><p style="margin:6px 0 2px"><b>' + r.han + ' 翻 / ' + r.tot + ' 点</b></p><p class="qm" style="margin:0">あがり(基本) 1翻' + r.ys.map(function (y) { return ' ・' + y.n + ' ' + y.h + '翻'; }).join('') + '</p></div>';
    var d = r.d || [0, 0, 0, 0]; h += '<div class="qc">' + [0, 1, 2, 3].map(function (p) { return '<div style="display:flex;justify-content:space-between"><span>' + esc(G.names[p]) + '</span><b>' + G.scores[p] + ' 点 <small style="color:' + (d[p] > 0 ? '#16a34a' : d[p] < 0 ? '#c62828' : '#777') + '">(' + (d[p] >= 0 ? '+' : '') + d[p] + ')</small></b></div>'; }).join('') + '</div>';
    var canNext = mode !== 'net' || me === 0, last = G.round >= 3;
    if (last) { var rank = [0, 1, 2, 3].sort(function (a, b) { return G.scores[b] - G.scores[a]; }); h += '<div class="qc" style="text-align:center"><b>最終結果</b><p style="margin:4px 0">' + rank.map(function (p, i) { return (i + 1) + '位 ' + esc(G.names[p]); }).join(' / ') + '</p><p class="qm" style="margin:0">' + (G.hum[rank[0]] ? '🏆 ' + (mode === 'solo' || rank[0] === me ? (rank[0] === me ? '優勝!' : '') : G.names[rank[0]] + ' が優勝!') : 'ロボットが 優勝…') + '</p></div>'; if (mode !== 'hot' && rank[0] === me) xp(10); }
    h += canNext ? '<button class="qb pri" id="mjnx">' + (last ? 'もう一回(はじめから)' : 'つぎの局へ') + '</button>' : '<p class="qm">ホストが つぎへ すすめるのを まっています…</p>';
    return h + '<button class="qb" id="mjq">おわる</button>';
  }
  function bind() {
    var root = A.root();
    Array.prototype.forEach.call(root.querySelectorAll('#mjh [data-i]'), function (e) { e.onclick = function () {
      if (!(G.phase === 'discard' && G.cur === viewer && G.hum[viewer])) return; var id = e.dataset.i, t = +e.dataset.t;
      if (selI === id) { if (rpend && !riTiles(viewer)[t]) { G.msg = 'その牌を すてると てんぱいに なりません。'; selI = null; return render(); } var ri = rpend; selI = null; rpend = false; return send({ seat: viewer, type: 'discard', tile: t, riichi: ri }); }
      selI = id; render(); }; });
    Array.prototype.forEach.call(root.querySelectorAll('[data-a]'), function (b) { b.onclick = function () { send({ seat: viewer, type: b.dataset.a, use: b.dataset.u ? b.dataset.u.split(',').map(Number) : undefined }); }; });
    var q = $('#mjq'); if (q) q.onclick = function () { if (R) R.leave(); stop(); entry(); };
    var nx = $('#mjnx'); if (nx) nx.onclick = function () { send({ seat: me, type: 'next' }); };
    var sh = $('#mjshow'); if (sh) sh.onclick = function () { viewer = waitingFor(); render(); };
    var hi = $('#mjhint'); if (hi) hi.onclick = function () { var b = evalDiscards(viewer, false); hintD = { txt: '💡 おすすめ: ' + nm(b.t) + ' をすてる' + (b.wt.length ? '(てんぱい! 待ち: ' + b.wt.map(nm).join(' ') + ')' : '(同じ牌が2〜3まい・つながった牌を のこそう)') }; hintTile = b.t; render(); };
    var ri2 = $('#mjri'); if (ri2) ri2.onclick = function () { rpend = !rpend; G.msg = rpend ? 'リーチする牌を えらんでね(てんぱいになる牌だけ)。' : ''; render(); };
  }
  var hintTile = null;
  /* ---- 動かす係(ひとり・みんなで=この端末 / オンライン=ホストだけ) ---- */
  function stop() { clearT(); R = null; G = null; latest = null; pushing = false; if (window.HmtMode) HmtMode.chatOff(); }
  function drive() {
    if (!G) return; var id = ++drove;
    (function loop() {
      if (id !== drove || !G) return; var before = G.phase, d = step(); pushState();
      if (mode === 'hot') { var w = needHuman() ? waitingFor() : null; if (w == null) viewer = viewer; }
      render(); if (d != null) later(loop, window.FAST ? 3 : d);
    })();
  }
  var pushing = false, latest = null;
  function pushState() { if (mode !== 'net' || me !== 0 || !R) return; G.n++; latest = snap(); if (!pushing) flush(); }
  function flush() {   // いつも「いちばん新しい state」だけを 1つずつ かきこむ(はやく進んでも ぶつからない)
    if (!latest || !R) { pushing = false; return; } pushing = true; var s0 = latest; latest = null;
    HmtMode.update(R, function (s) { var keep = (s.inbox || []).filter(function (x) { return !doneIds[x.id]; }); Object.keys(s0).forEach(function (k) { s[k] = s0[k]; }); s.inbox = keep; s.phase = 'play'; }, 12).then(function (ok) { if (!ok && !latest) latest = s0; setTimeout(flush, ok ? 0 : 300); }, function () { if (!latest) latest = s0; setTimeout(flush, 800); });
  }
  function send(a) {
    hintD = null; hintTile = null;
    if (mode === 'net' && me !== 0) { HmtMode.update(R, function (s) { s.inbox = (s.inbox || []).concat([{ id: 'u' + me + '-' + Date.now() + '-' + Math.floor(Math.random() * 1e4), a: a }]); }); return; }
    if (act(a)) { if (mode === 'hot') viewer = 0 === 0 ? viewer : viewer; drive(); }
  }
  function hostInbox(st) {
    if (mode !== 'net' || me !== 0 || !G) return; var list = (st.inbox || []).filter(function (x) { return !doneIds[x.id]; }), any = false;
    list.forEach(function (x) { doneIds[x.id] = 1; if (act(x.a)) any = true; }); if (any) drive();
  }
  function applyNet(st) {
    if (me === 0 || !st || st.phase !== 'play' || (st.n || 0) <= lastN) return; lastN = st.n;
    G = G || {}; SAVE.forEach(function (k) { G[k] = st[k]; }); G.phase = st.gp; viewer = me; selI = null; if (G.phase !== 'discard') rpend = false; render();
  }
  /* ---- 入口 ---- */
  function entry() {
    stop(); sty(); mode = 'solo';
    HmtMode.pick(A, { title: '麻雀', game: 'mahjong', back: function () { A.hub(); },
      solo: { desc: 'あなた + ロボット3人(東風戦 4局)' }, hot: { desc: '2〜4人で 1台を まわして。足りない席は ロボット' }, net: { min: 2, max: 4, desc: '2〜4人。足りない席は ロボット', cfgText: '麻雀(2〜4人・足りない席は ロボット)',
        init: function (R0) { var names = R0.players.slice(), hum = R0.players.map(function () { return true; }), ri = 0; while (names.length < 4) { names.push(ROBO[ri++]); hum.push(false); } newGame(names, hum); return snap(); } },
      onSolo: function () { level(); }, onHot: function () { setupHot(); }, onNet: function (rr) { mode = 'net'; R = rr; me = rr.my; viewer = me; lastN = -1; doneIds = {}; G = null; netStart(); } });
  }
  function level() {
    A.draw('<h2>麻雀</h2><div class="qc"><p class="qm" style="margin:0">あなた + ロボット3人の 4人うちです(東風戦 4局)。役がなくても あがれる、はじめての人向けルール。チー・ポン・リーチ・ロン・ツモ あり。2回タップで 牌をすてます。</p></div><p style="font-weight:800;margin:8px 0 2px">ロボットの つよさ</p><button class="qb pri" id="mj1">ふつう</button><button class="qb" id="mj0">やさしい</button><button class="qb" id="mjb">もどる</button>');
    $('#mj1').onclick = function () { lvl = 1; startLocal(['あなた'].concat(ROBO), [true, false, false, false]); }; $('#mj0').onclick = function () { lvl = 0; startLocal(['あなた'].concat(ROBO), [true, false, false, false]); }; $('#mjb').onclick = entry;
  }
  function setupHot() {
    var H = 2, nm0 = []; function paint() { var h = '<h2>麻雀 ・ みんなで</h2><div class="qc"><b>人間の人数(のこりは ロボット)</b><div style="display:flex;gap:6px;align-items:center;margin:6px 0"><button class="qb" id="hm" style="width:56px;margin:0">−</button><b style="flex:1;text-align:center;font-size:1.5em">' + H + '人</b><button class="qb" id="hp" style="width:56px;margin:0">＋</button></div>'; for (var i = 0; i < H; i++) h += '<input class="hin" data-i="' + i + '" maxlength="6" placeholder="プレイヤー' + (i + 1) + 'の名前" value="' + esc(nm0[i] || '') + '" style="width:100%;box-sizing:border-box;min-height:44px;border-radius:10px;border:2px solid #d9d4c4;padding:4px 10px;margin:3px 0;font-size:16px">'; A.draw(h + '<p class="qm">手牌は、自分の番に「タップして見る」で出ます。ロボットの つよさ: ふつう</p></div><button class="qb pri" id="hgo">はじめる</button><button class="qb" id="hbk">もどる</button>'); bind2(); }
    function keep() { Array.prototype.forEach.call(A.root().querySelectorAll('.hin'), function (e) { nm0[+e.dataset.i] = e.value.trim(); }); }
    function bind2() { $('#hm').onclick = function () { keep(); if (H > 2) H--; paint(); }; $('#hp').onclick = function () { keep(); if (H < 4) H++; paint(); }; $('#hbk').onclick = entry;
      $('#hgo').onclick = function () { keep(); var names = [], used = {}, hum = []; for (var i = 0; i < H; i++) { var x = nm0[i] || ('プレイヤー' + (i + 1)); while (used[x]) x += '2'; used[x] = 1; names.push(x); hum.push(true); } for (var j = 0; names.length < 4; j++) { names.push(ROBO[j]); hum.push(false); } lvl = 1; mode = 'hot'; startLocal(names, hum, true); }; }
    paint();
  }
  function startLocal(names, hum, hot) { clearT(); mode = hot ? 'hot' : 'solo'; me = 0; viewer = 0; newGame(names, hum); render(); drive(); if (hot) { /* 人の番が来たら カバー画面 */ } }
  function netStart() {
    HmtMode.chatOn(R, { quick: ['よろしく!', 'ポン!', 'ロン!', 'うーん', 'ナイス'] });
    var st = R.state; if (me === 0) { G = {}; SAVE.forEach(function (k) { G[k] = st[k]; }); G.phase = st.gp; G.n = st.n || 0; lvl = 1; mode = 'net'; render(); drive(); }
    else { applyNet(st); }
    HmtMode.watch(R, function (r, err) { if (err) { A.toast('へやが きえました'); stop(); return entry(); } if (me === 0) hostInbox(r.state); else applyNet(r.state); });
  }
  window.HmtMahjong = { start: function (api) { A = api; sty(); var go = function () { entry(); }; if (window.HmtMode) go(); else { var sc = document.createElement('script'); sc.src = 'quiz-mode.js?v=2'; sc.onload = go; document.head.appendChild(sc); } }, _t: { cnt: cnt, winCounts: winCounts, net: function (rr) { A = A || window.api; mode = 'net'; R = rr; me = rr.my; viewer = me; lastN = -1; doneIds = {}; G = null; netStart(); }, G: function () { return G; }, initNet: function (pl) { var names = pl.slice(), hum = pl.map(function () { return true; }), ri = 0; while (names.length < 4) { names.push(ROBO[ri++]); hum.push(false); } newGame(names, hum); var s = snap(); s.phase = 'play'; s.inbox = []; return s; } } };
})();
