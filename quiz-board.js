/* ボードゲーム: オセロ・将棋(quiz.js の GAME メニューから呼ばれます: HmtBoard.start(api, 'othello'|'shogi'))
   3つのあそびかた: ひとり(ロボットと) / みんなで(1台を まわして 2人) / オンライン(2人。へやを つくる)
   ・駒/石は「ドラッグ(すべらせて置く)」でも「タップ→タップ」でも置けます。
   ・おけるマスに ●、ヒントボタンで おすすめの手、「ひとつもどす」つき(オンラインでは もどせません)。 */
(function () {
  'use strict';
  var A, kind = 'othello', lvl = 1, S = null, sel = null, hintMv = null, drag = null, busy = false, mode = 'solo', me = 0, R = null;
  var CSS = '#qz .bd{position:relative;width:100%;max-width:440px;margin:8px auto;aspect-ratio:1;display:grid;touch-action:none;user-select:none;-webkit-user-select:none;border:3px solid #6b4a1d;border-radius:6px;overflow:hidden}' +
    '#qz .bd.o{grid-template-columns:repeat(8,minmax(0,1fr));grid-template-rows:repeat(8,minmax(0,1fr));background:#1f7a46}#qz .bd.s{grid-template-columns:repeat(9,minmax(0,1fr));grid-template-rows:repeat(9,minmax(0,1fr));background:#e8c27a}#qz .bd>*{min-width:0;min-height:0;overflow:hidden}' +
    '#qz .bc{position:relative;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 .5px rgba(0,0,0,.45)}' +
    '#qz .bc.lm::after{content:"";width:28%;height:28%;border-radius:50%;background:rgba(255,235,59,.85)}#qz .bc.cap::after{content:"";position:absolute;inset:6%;border:3px solid rgba(230,60,40,.9);border-radius:6px}' +
    '#qz .bc.hn{background:rgba(255,80,160,.35)}#qz .bc.last{background:rgba(255,230,0,.30)}#qz .bc.sl{background:rgba(80,160,255,.38)}' +
    '#qz .dk,#qz .wh{width:82%;height:82%;border-radius:50%;box-shadow:0 2px 3px rgba(0,0,0,.5)}#qz .dk{background:radial-gradient(circle at 35% 30%,#555,#111)}#qz .wh{background:radial-gradient(circle at 35% 30%,#fff,#cfd2d8)}' +
    '#qz .pc{width:84%;height:90%;display:flex;align-items:center;justify-content:center;background:#f3d79a;border:1.5px solid #6b4a1d;font-weight:900;font-family:"Hiragino Mincho ProN","Yu Mincho",serif;color:#111;clip-path:polygon(50% 0,92% 14%,100% 100%,0 100%,8% 14%);font-size:clamp(14px,5.2vw,24px);line-height:1}' +
    '#qz .pc.e{transform:rotate(180deg)}#qz .pc.pr{color:#c40000}' +
    '#qz .hd{display:flex;gap:6px;flex-wrap:wrap;min-height:48px;align-items:center;margin:4px 0;padding:4px;border-radius:12px;background:#f1ead9}' +
    '#qz .hp{all:unset;box-sizing:border-box;position:relative;touch-action:none;cursor:grab}#qz .hp .pc{width:40px;height:44px}#qz .hp b{position:absolute;right:-4px;top:-6px;background:#d33;color:#fff;border-radius:99px;font-size:12px;padding:0 6px}#qz .hp.sl .pc{outline:3px solid #3b82f6}' +
    '#qz .gh{position:fixed;z-index:9999;pointer-events:none;width:44px;height:48px;margin:-24px 0 0 -22px;opacity:.9}#qz .gh.d{width:44px;height:44px;border-radius:50%}' +
    '#qz .tray{display:flex;align-items:center;gap:10px;justify-content:center;margin:2px 0}#qz .tray .dk{width:44px;height:44px;touch-action:none;cursor:grab}' +
    '#qz .sc{display:flex;justify-content:space-between;align-items:center;font-weight:800;padding:2px 4px}#qz .msg{min-height:2.6em;margin:4px 0;font-weight:700;line-height:1.5}' +
    '#qz .btnrow{display:flex;gap:6px;flex-wrap:wrap}#qz .btnrow .qb{flex:1;min-width:30%}';
  var OW = [[100, -20, 10, 5, 5, 10, -20, 100], [-20, -50, -2, -2, -2, -2, -50, -20], [10, -2, 1, 1, 1, 1, -2, 10], [5, -2, 1, 0, 0, 1, -2, 5], [5, -2, 1, 0, 0, 1, -2, 5], [10, -2, 1, 1, 1, 1, -2, 10], [-20, -50, -2, -2, -2, -2, -50, -20], [100, -20, 10, 5, 5, 10, -20, 100]];
  var DIRS = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  function oNew() { var b = []; for (var r = 0; r < 8; r++) { b.push([0, 0, 0, 0, 0, 0, 0, 0]); } b[3][3] = 2; b[3][4] = 1; b[4][3] = 1; b[4][4] = 2; return { b: b, t: 1, hist: [] }; }   // 1=黒(あなた) 2=白(コンピュータ)
  function oFlips(b, r, c, p) {
    if (b[r][c]) return []; var out = [], q = 3 - p;
    DIRS.forEach(function (d) { var rr = r + d[0], cc = c + d[1], tmp = []; while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && b[rr][cc] === q) { tmp.push([rr, cc]); rr += d[0]; cc += d[1]; } if (tmp.length && rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && b[rr][cc] === p) out = out.concat(tmp); });
    return out;
  }
  function oMoves(b, p) { var m = []; for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) { var f = oFlips(b, r, c, p); if (f.length) m.push({ r: r, c: c, f: f }); } return m; }
  function oPlay(st, mv, p) { st.b[mv.r][mv.c] = p; mv.f.forEach(function (x) { st.b[x[0]][x[1]] = p; }); st.last = [mv.r, mv.c]; }
  function oCount(b) { var n = [0, 0, 0]; b.forEach(function (row) { row.forEach(function (v) { n[v]++; }); }); return n; }
  function oBest(b, p, level) {
    var ms = oMoves(b, p); if (!ms.length) return null;
    if (level === 0) return ms[Math.floor(Math.random() * ms.length)];
    var best = null, bs = -1e9;
    ms.forEach(function (m) { var s = OW[m.r][m.c] * 3 + m.f.length + Math.random() * .5; if (s > bs) { bs = s; best = m; } });
    return best;
  }
  function oName(m) { return '横' + (m.c + 1) + '・たて' + (m.r + 1); }
  var NM = { K: '玉', R: '飛', B: '角', G: '金', S: '銀', N: '桂', L: '香', P: '歩', '+R': '竜', '+B': '馬', '+S': '全', '+N': '圭', '+L': '杏', '+P': 'と' };
  var VAL = { K: 10000, R: 9, B: 8, G: 6, S: 5, N: 4, L: 3, P: 1, '+R': 11, '+B': 10, '+S': 6, '+N': 6, '+L': 6, '+P': 5 };
  var PRO = { R: '+R', B: '+B', S: '+S', N: '+N', L: '+L', P: '+P' };
  var KN = '一二三四五六七八九', FN = '１２３４５６７８９';
  function sNew() {
    var b = []; for (var r = 0; r < 9; r++) { b.push([null, null, null, null, null, null, null, null, null]); }
    var back = ['L', 'N', 'S', 'G', 'K', 'G', 'S', 'N', 'L'];
    for (var c = 0; c < 9; c++) { b[0][c] = { t: back[c], o: 1 }; b[8][c] = { t: back[c], o: 0 }; b[2][c] = { t: 'P', o: 1 }; b[6][c] = { t: 'P', o: 0 }; }
    b[1][1] = { t: 'B', o: 1 }; b[1][7] = { t: 'R', o: 1 }; b[7][7] = { t: 'B', o: 0 }; b[7][1] = { t: 'R', o: 0 };
    return { b: b, hand: [{}, {}], t: 0, hist: [] };   // o=0 あなた(下がわ・先手) / 1 コンピュータ
  }
  function inb(r, c) { return r >= 0 && r < 9 && c >= 0 && c < 9; }
  var GOLD = [[1, 0], [1, 1], [1, -1], [0, 1], [0, -1], [-1, 0]];   // f=前
  function stepsOf(t) {
    switch (t) {
      case 'K': return { s: [[1, 0], [1, 1], [1, -1], [0, 1], [0, -1], [-1, 0], [-1, 1], [-1, -1]], l: [] };
      case 'G': case '+S': case '+N': case '+L': case '+P': return { s: GOLD, l: [] };
      case 'S': return { s: [[1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]], l: [] };
      case 'N': return { s: [[2, 1], [2, -1]], l: [] };
      case 'L': return { s: [], l: [[1, 0]] };
      case 'P': return { s: [[1, 0]], l: [] };
      case 'R': return { s: [], l: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
      case 'B': return { s: [], l: [[1, 1], [1, -1], [-1, 1], [-1, -1]] };
      case '+R': return { s: [[1, 1], [1, -1], [-1, 1], [-1, -1]], l: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
      case '+B': return { s: [[1, 0], [-1, 0], [0, 1], [0, -1]], l: [[1, 1], [1, -1], [-1, 1], [-1, -1]] };
    }
  }
  function zone(o, r) { return o === 0 ? r <= 2 : r >= 6; }
  function lastRows(o, t, r) { var f = o === 0 ? r : 8 - r; return ((t === 'P' || t === 'L') && f === 0) || (t === 'N' && f <= 1); }
  function pseudo(st, o) {   // 動かせる手を ぜんぶ(王手への備えは あとで ふるいにかける)
    var out = [], b = st.b, dir = o === 0 ? -1 : 1;
    for (var r = 0; r < 9; r++) for (var c = 0; c < 9; c++) {
      var p = b[r][c]; if (!p || p.o !== o) continue; var d = stepsOf(p.t);
      var add = function (rr, cc) { var q = b[rr][cc]; var can = PRO[p.t] && (zone(o, r) || zone(o, rr)); var must = lastRows(o, p.t, rr);
        if (!must) out.push({ fr: r, fc: c, r: rr, c: cc, cap: q ? q.t : null, pr: false });
        if (can) out.push({ fr: r, fc: c, r: rr, c: cc, cap: q ? q.t : null, pr: true }); };
      d.s.forEach(function (v) { var rr = r + v[0] * dir, cc = c + v[1]; if (inb(rr, cc) && !(b[rr][cc] && b[rr][cc].o === o)) add(rr, cc); });
      d.l.forEach(function (v) { var rr = r + v[0] * dir, cc = c + v[1]; while (inb(rr, cc)) { var q = b[rr][cc]; if (q && q.o === o) break; add(rr, cc); if (q) break; rr += v[0] * dir; cc += v[1]; } });
    }
    Object.keys(st.hand[o]).forEach(function (t) {
      if (!st.hand[o][t]) return;
      for (var c = 0; c < 9; c++) {
        if (t === 'P') { var has = false; for (var r0 = 0; r0 < 9; r0++) { var q0 = b[r0][c]; if (q0 && q0.o === o && q0.t === 'P') has = true; } if (has) continue; }
        for (var r = 0; r < 9; r++) { if (b[r][c]) continue; if (lastRows(o, t, r)) continue; out.push({ drop: t, r: r, c: c, cap: null, pr: false }); }
      }
    });
    return out;
  }
  function doMove(st, mv, o) {
    var b = st.b, u = { mv: mv, o: o };
    if (mv.drop) { b[mv.r][mv.c] = { t: mv.drop, o: o }; st.hand[o][mv.drop]--; u.dropd = 1; }
    else { var p = b[mv.fr][mv.fc], q = b[mv.r][mv.c]; u.p = p; u.q = q; if (q) { var base = q.t.replace('+', ''); st.hand[o][base] = (st.hand[o][base] || 0) + 1; u.base = base; } b[mv.fr][mv.fc] = null; b[mv.r][mv.c] = { t: mv.pr ? PRO[p.t] : p.t, o: o }; }
    return u;
  }
  function undoMove(st, u) {
    var mv = u.mv, b = st.b;
    if (u.dropd) { b[mv.r][mv.c] = null; st.hand[u.o][mv.drop]++; }
    else { b[mv.fr][mv.fc] = u.p; b[mv.r][mv.c] = u.q; if (u.base) st.hand[u.o][u.base]--; }
  }
  function kingPos(st, o) { for (var r = 0; r < 9; r++) for (var c = 0; c < 9; c++) { var p = st.b[r][c]; if (p && p.o === o && p.t === 'K') return [r, c]; } return null; }
  function inCheck(st, o) { var k = kingPos(st, o); if (!k) return true; return pseudo(st, 1 - o).some(function (m) { return !m.drop && m.r === k[0] && m.c === k[1]; }); }
  function legal(st, o) { return pseudo(st, o).filter(function (m) { var u = doMove(st, m, o), bad = inCheck(st, o); undoMove(st, u); return !bad; }); }
  function evalSt(st) { var s = 0; for (var r = 0; r < 9; r++) for (var c = 0; c < 9; c++) { var p = st.b[r][c]; if (!p) continue; var v = VAL[p.t] * 10; if (p.t !== 'K') { var adv = p.o === 1 ? r : 8 - r; v += adv * .3; } s += p.o === 1 ? v : -v; } [0, 1].forEach(function (o) { Object.keys(st.hand[o]).forEach(function (t) { s += (o === 1 ? 1 : -1) * VAL[t] * 9 * st.hand[o][t]; }); }); return s; }
  function sBest(st, o, level) {   // o 側の おすすめの手(2手さき・材料の かんたん評価)
    var ms = legal(st, o); if (!ms.length) return null;
    if (level === 0) { var caps = ms.filter(function (m) { return m.cap; }); var pool = caps.length && Math.random() < .6 ? caps : ms; return pool[Math.floor(Math.random() * pool.length)]; }
    var best = null, bs = -1e12, sign = o === 1 ? 1 : -1;
    ms.forEach(function (m) {
      var u = doMove(st, m, o), s;
      var rep = pseudo(st, 1 - o), worst = 1e9 * sign;
      var kp = kingPos(st, o);
      if (rep.some(function (x) { return kp && !x.drop && x.r === kp[0] && x.c === kp[1]; })) { s = -1e9; }
      else { var sc0 = evalSt(st) * sign; var worstv = sc0; rep.forEach(function (x) { var u2 = doMove(st, x, 1 - o); var v = evalSt(st) * sign; undoMove(st, u2); if (v < worstv) worstv = v; }); s = worstv; }
      undoMove(st, u); s += Math.random() * 3; if (s > bs) { bs = s; best = m; }
    });
    return best;
  }
  function mName(m, st) { var p = m.drop ? m.drop : st.b[m.fr][m.fc].t; return '▲' + FN[8 - m.c] + KN[m.r] + NM[p] + (m.drop ? '(うつ)' : m.pr ? '(成る)' : '') + (!m.drop ? ' ← ' + FN[8 - m.fc] + KN[m.fr] : ''); }

  function $(s) { return A.root().querySelector(s); }
  function esc(s) { return A.esc(s); }
  function cp(o) { return JSON.parse(JSON.stringify(o)); }
  function sty() { if (!document.getElementById('bdcss')) { var st = document.createElement('style'); st.id = 'bdcss'; st.textContent = CSS; document.head.appendChild(st); } }
  function later(f, ms) { return setTimeout(function () { if ($('#bd')) f(); }, ms); }
  /* ---- あそびかた ごとの 決まりごと ---- */
  function curSide() { return kind === 'othello' ? S.t - 1 : S.t; }   // 0=先手(黒・下) 1=後手
  function human() { var c = curSide(); return mode === 'hot' || (mode === 'solo' && c === 0) || (mode === 'net' && c === me); }
  function viewer() { return mode === 'net' ? me : 0; }
  function nameOf(side) {
    if (mode === 'solo') return side === 0 ? 'あなた' : 'コンピュータ';
    if (mode === 'net') return side === me ? 'あなた' : ((R && R.players && R.players[side]) || 'あいて');
    return kind === 'othello' ? (side === 0 ? '黒' : '白') : (side === 0 ? '先手(下)' : '後手(上)');
  }
  function msg(t) { var e = $('#bmsg'); if (e) e.textContent = t; }
  function turnMsg() { if (S.over) return; msg(human() ? (mode === 'solo' ? 'あなたの番です。' : nameOf(curSide()) + (mode === 'net' ? 'の番です。' : ' の番です。')) + (kind === 'othello' ? ' ●の マスへ 石をおいてね。' : ' 駒をえらんで すべらせてね。') : (mode === 'net' ? nameOf(curSide()) + ' の番を まっています…' : 'コンピュータが考え中…')); }
  function push() {
    if (mode !== 'net' || !R) return; S.n = (S.n || 0) + 1;
    var st = kind === 'othello' ? { phase: 'play', b: S.b, t: S.t, last: S.last || null, over: !!S.over, n: S.n } : { phase: 'play', b: S.b, hand: S.hand, t: S.t, last: S.last || null, over: !!S.over, win: S.win == null ? -1 : S.win, chk: !!S.chk, n: S.n };
    R.set(st).then(function (ok) { if (!ok && R.state && (R.state.n || 0) > S.n) applyRemote(R.state); }, function () { /* 次の更新で そろう */ });
  }
  function applyRemote(st) {
    if (!S || !st || st.phase !== 'play' || (st.n || 0) <= (S.n || 0)) return;
    S.b = st.b; S.t = st.t; S.last = st.last; S.over = !!st.over; S.n = st.n; if (kind === 'shogi') { S.hand = st.hand; S.chk = !!st.chk; S.win = st.win; }
    sel = null; hintMv = null; busy = false;
    if (kind === 'othello') { oDraw(); if (S.over) oEnd(); else turnMsg(); } else { sDraw(); if (S.over) sEndMsg(); else msg(S.chk ? '王手です!' : '') ; if (!S.over) turnMsg(); }
  }
  function xp(n) { try { A.addXp && A.addXp(n); } catch (e) { /* 無視 */ } }
  /* ================= オセロ(画面) ================= */
  function oDraw() {
    var ms = human() && !S.over ? oMoves(S.b, S.t) : [], n = oCount(S.b), h = '';
    var lmset = {}; ms.forEach(function (m) { lmset[m.r + ',' + m.c] = 1; });
    for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
      var v = S.b[r][c], cl = 'bc' + (lmset[r + ',' + c] ? ' lm' : '') + (S.last && S.last[0] === r && S.last[1] === c ? ' last' : '') + (hintMv && hintMv.r === r && hintMv.c === c ? ' hn' : '');
      h += '<div class="' + cl + '" data-r="' + r + '" data-c="' + c + '">' + (v === 1 ? '<span class="dk"></span>' : v === 2 ? '<span class="wh"></span>' : '') + '</div>';
    }
    $('#bd').innerHTML = h;
    $('#bsc').innerHTML = '<span>⚫ ' + esc(nameOf(0)) + ' ' + n[1] + '</span><span>⚪ ' + esc(nameOf(1)) + ' ' + n[2] + '</span>';
  }
  function oUp(cell) {
    if (busy || S.over || !human() || !cell) return;
    var r = +cell.dataset.r, c = +cell.dataset.c, f = oFlips(S.b, r, c, S.t);
    if (!f.length) { msg('そこには おけません。●のマスに おいてね。'); return; }
    S.hist = S.hist || []; S.hist.push(cp({ b: S.b, t: S.t, last: S.last })); hintMv = null; oPlay(S, { r: r, c: c, f: f }, S.t); S.t = 3 - S.t; oAfter();
  }
  function oAfter() {
    var t = S.t, pm = '';
    if (!oMoves(S.b, t).length) { if (!oMoves(S.b, 3 - t).length) S.over = true; else { pm = nameOf(t - 1) + ' は おけないので パス。'; S.t = 3 - t; } }
    oDraw(); push(); if (S.over) return oEnd();
    turnMsg(); if (pm) msg(pm + ' ' + ($('#bmsg') ? $('#bmsg').textContent : ''));
    if (mode === 'solo' && S.t === 2) {
      busy = true; if (!pm) msg('コンピュータが考え中…');
      later(function () { busy = false; var m = oBest(S.b, 2, lvl); if (!m) return; oPlay(S, m, 2); S.t = 1; oAfter(); }, 600);
    }
  }
  function oEnd() {
    S.over = true; oDraw(); var n = oCount(S.b), w = n[1] > n[2] ? 0 : n[1] < n[2] ? 1 : -1, sc = ' (' + n[1] + '対' + n[2] + ')';
    if (w < 0) msg('🤝 ひきわけ' + sc); else if (mode === 'hot') msg('🎉 ' + nameOf(w) + ' の勝ち!' + sc); else { var mineW = w === viewer(); msg(mineW ? '🎉 あなたの勝ち!' + sc : '😢 ' + nameOf(w) + ' の勝ち…' + sc); if (mineW) xp(5); }
  }
  function oHint() { if (S.over || !human()) return; var m = oBest(S.b, S.t, 1); if (!m) return; hintMv = m; oDraw(); msg('💡 おすすめは ピンクのマス(' + oName(m) + ')。角(すみ)は とると 強いよ。'); }
  function oUndo() { if (busy || mode === 'net' || !S.hist || !S.hist.length) return; var h = S.hist.pop(); S.b = h.b; S.t = h.t; S.last = h.last; S.over = false; hintMv = null; oDraw(); turnMsg(); }

  /* ================= 将棋(画面) ================= */
  function sDraw() {
    var h = '', dest = {}, v = viewer();
    if (sel && human()) { sLegalFor(sel).forEach(function (m) { dest[m.r + ',' + m.c] = m.cap ? 'cap' : 'lm'; }); }
    for (var dr = 0; dr < 9; dr++) for (var dc = 0; dc < 9; dc++) {
      var r = v ? 8 - dr : dr, c = v ? 8 - dc : dc, p = S.b[r][c], k = r + ',' + c, cl = 'bc' + (dest[k] ? ' ' + dest[k] : '') + (S.last && S.last[0] === r && S.last[1] === c ? ' last' : '') + (sel && !sel.drop && sel.r === r && sel.c === c ? ' sl' : '') + (hintMv && ((!hintMv.drop && hintMv.fr === r && hintMv.fc === c) || (hintMv.r === r && hintMv.c === c)) ? ' hn' : '');
      h += '<div class="' + cl + '" data-r="' + r + '" data-c="' + c + '">' + (p ? '<span class="pc' + (p.o !== v ? ' e' : '') + (p.t[0] === '+' ? ' pr' : '') + '">' + NM[p.t] + '</span>' : '') + '</div>';
    }
    $('#bd').innerHTML = h;
    function hand(o) {
      var ks = ['R', 'B', 'G', 'S', 'N', 'L', 'P'].filter(function (t) { return S.hand[o][t]; }), live = human() && !S.over && o === S.t;
      return ks.length ? ks.map(function (t) { var n = S.hand[o][t], pc = '<span class="pc' + (o !== v ? ' e' : '') + '">' + NM[t] + '</span>' + (n > 1 ? '<b>' + n + '</b>' : ''); return live ? '<button type="button" class="hp' + (sel && sel.drop === t ? ' sl' : '') + '" data-h="' + t + '">' + pc + '</button>' : '<span class="hp">' + pc + '</span>'; }).join('') : '<span class="muted" style="font-size:.85em">なし</span>';
    }
    $('#hd1').innerHTML = '<span style="font-size:.8em;margin-right:4px">' + esc(nameOf(1 - v)) + ' の持ち駒</span>' + hand(1 - v); $('#hd0').innerHTML = '<span style="font-size:.8em;margin-right:4px">' + esc(nameOf(v)) + ' の持ち駒</span>' + hand(v);
    $('#bsc').innerHTML = '<span>' + (S.t === 0 ? '▲ ' : '△ ') + esc(nameOf(S.t)) + 'の番</span>' + (S.chk ? '<span style="color:#c00">王手!</span>' : '');
  }
  function sLegalFor(s) { return legal(S, S.t).filter(function (m) { return s.drop ? m.drop === s.drop : (!m.drop && m.fr === s.r && m.fc === s.c); }); }
  function sEndMsg() {
    var w = S.win; if (mode === 'hot') return msg('🎉 つみ! ' + nameOf(w) + ' の勝ち!');
    var mineW = w === viewer(); msg(mineW ? '🎉 つみ! あなたの勝ち!' : '😢 つまれました…' + nameOf(w) + ' の勝ち。'); if (mineW) xp(8);
  }
  function sAfter() {
    S.chk = inCheck(S, S.t); var ms = legal(S, S.t);
    if (!ms.length) { S.over = true; S.win = 1 - S.t; sDraw(); sEndMsg(); push(); return; }
    sDraw(); push(); turnMsg(); if (S.chk) msg('王手です! ' + $('#bmsg').textContent);
    if (mode === 'solo' && S.t === 1) {
      busy = true; msg('コンピュータが考え中…');
      later(function () {
        var m = sBest(S, 1, lvl); if (!m) { busy = false; return; }
        if (m.pr === false) { var alt = legal(S, 1).filter(function (x) { return !x.drop && x.fr === m.fr && x.fc === m.fc && x.r === m.r && x.c === m.c && x.pr; }); if (alt.length && lvl > 0) m = alt[0]; }
        doMove(S, m, 1); S.last = [m.r, m.c]; S.t = 0; busy = false; sAfter();
      }, 700);
    }
  }
  function sUp(cell, hand) {
    if (busy || S.over || !human()) return;
    var r = cell ? +cell.dataset.r : -1, c = cell ? +cell.dataset.c : -1;
    if (sel && cell) {
      var cands = sLegalFor(sel).filter(function (m) { return m.r === r && m.c === c; });
      if (cands.length) { if (cands.length > 1) { var yes = cands.filter(function (x) { return x.pr; })[0], no = cands.filter(function (x) { return !x.pr; })[0]; return askPromote(yes, no); } return playUser(cands[0]); }
    }
    if (hand) { sel = (sel && sel.drop === hand) ? null : { drop: hand }; hintMv = null; return sDraw(); }
    var p = cell && S.b[r][c];
    if (p && p.o === S.t) { sel = (sel && !sel.drop && sel.r === r && sel.c === c) ? null : { r: r, c: c }; hintMv = null; }
    else { if (sel && cell) msg('そこには うごかせません。'); sel = null; }
    sDraw();
  }
  function askPromote(yes, no) {
    var el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center';
    el.innerHTML = '<div style="background:#fff;border-radius:16px;padding:16px;max-width:300px;text-align:center"><p style="font-weight:800;margin:0 0 10px">成りますか?</p><p class="muted" style="font-size:.85em;margin:0 0 10px">成ると 駒が 強くなります(歩→と、飛→竜 など)</p><div class="btnrow"><button class="qb pri" id="pyes">成る</button><button class="qb" id="pno">成らない</button></div></div>';
    document.body.appendChild(el);
    el.querySelector('#pyes').onclick = function () { el.remove(); playUser(yes); }; el.querySelector('#pno').onclick = function () { el.remove(); playUser(no); };
  }
  function playUser(m) { S.hist = S.hist || []; S.hist.push(cp({ b: S.b, hand: S.hand, t: S.t, last: S.last })); hintMv = null; sel = null; var o = S.t; doMove(S, m, o); S.last = [m.r, m.c]; S.t = 1 - o; sAfter(); }
  function sHint() { if (S.over || !human()) return; var m = sBest(S, S.t, 1); if (!m) return; hintMv = m; sel = null; sDraw(); msg('💡 おすすめ: ' + mName(m, S) + '(ピンクのマス)'); }
  function sUndo() { if (busy || mode === 'net' || !S.hist || !S.hist.length) return; var h = S.hist.pop(); S.b = h.b; S.hand = h.hand; S.t = h.t; S.last = h.last; S.over = false; S.chk = false; S.win = null; sel = null; hintMv = null; sDraw(); turnMsg(); }

  /* ================= 共通の画面・ドラッグ ================= */
  function cellAt(x, y) { var el = document.elementFromPoint(x, y); while (el && el !== A.root() && !(el.dataset && el.dataset.r != null && el.classList.contains('bc'))) el = el.parentNode; return el && el.classList && el.classList.contains('bc') ? el : null; }
  function ghost(x, y, html, cls) { if (!drag) return; if (!drag.g) { var g = document.createElement('div'); g.className = 'gh ' + (cls || ''); g.innerHTML = html; A.root().appendChild(g); drag.g = g; } drag.g.style.left = x + 'px'; drag.g.style.top = y + 'px'; }
  function endGhost() { if (drag && drag.g) drag.g.remove(); drag = null; }
  function canAct() { return S && !busy && !S.over && human() && !!$('#bd'); }
  function bindBoard() {
    var root = A.root(); if (root.__bdb) return; root.__bdb = 1;
    root.addEventListener('pointerdown', function (e) {
      var hp = e.target.closest ? e.target.closest('.hp[data-h]') : null, tray = e.target.closest ? e.target.closest('#otray .dk') : null, cell = e.target.closest ? e.target.closest('.bc') : null;
      if (!(hp || tray || cell) || !$('#bd')) return;
      drag = { x: e.clientX, y: e.clientY, moved: false, hand: hp ? hp.dataset.h : null, tray: !!tray, cell: cell, html: '' };
      if (kind === 'shogi' && canAct()) {
        if (hp) { drag.keep = !!(sel && sel.drop === hp.dataset.h); drag.sd = !drag.keep; sel = { drop: hp.dataset.h }; hintMv = null; sDraw(); drag.html = '<span class="pc">' + NM[hp.dataset.h] + '</span>'; }
        else if (cell) { var r = +cell.dataset.r, c = +cell.dataset.c, p = S.b[r][c]; if (p && p.o === S.t) { var again = sel && !sel.drop && sel.r === r && sel.c === c; sel = { r: r, c: c }; drag.keep = !!again; drag.sd = !again; hintMv = null; sDraw(); drag.html = '<span class="pc' + (p.t[0] === '+' ? ' pr' : '') + '">' + NM[p.t] + '</span>'; } }
      } else if (tray) { drag.html = '<span class="' + (S && S.t === 2 ? 'wh' : 'dk') + '" style="display:block;width:100%;height:100%"></span>'; }
    });
    root.addEventListener('pointermove', function (e) {
      if (!drag) return; if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 6) drag.moved = true;
      if (drag.moved && drag.html) { ghost(e.clientX, e.clientY, drag.html, drag.tray ? 'd' : ''); e.preventDefault(); }
    }, { passive: false });
    function fin(e) {
      if (!drag) return; var d = drag, cell = cellAt(e.clientX, e.clientY); endGhost(); if (!S) return;
      if (kind === 'othello') { if (cell) oUp(cell); return; }
      if (d.hand && !d.moved) { if (d.keep) { sel = null; sDraw(); } return; }
      if (d.hand && d.moved) { return sUp(cell, null); }
      if (d.moved && !cell) { sel = null; return sDraw(); }
      if (!d.moved && d.sd) return;
      if (!d.moved && d.keep) { sel = null; return sDraw(); }
      sUp(cell, null);
    }
    root.addEventListener('pointerup', fin); root.addEventListener('pointercancel', function () { endGhost(); });
  }
  function stopAll() { busy = false; if (R) { try { R.stop(); } catch (e) { /* 無視 */ } } R = null; S = null; }
  function entry() {
    stopAll(); sty(); bindBoard(); var title = kind === 'othello' ? 'オセロ' : '将棋';
    HmtMode.pick(A, { title: title, game: 'board-' + kind, back: function () { A.hub(); },
      solo: { desc: 'コンピュータと対戦(やさしい/ふつう)' }, hot: { desc: '2人で 1台を まわして(交代で さす)' }, net: { min: 2, max: 2, desc: '2人。へやを つくって ともだちと', cfgText: title + '(2人)',
        init: function () { var s = kind === 'othello' ? oNew() : sNew(); return kind === 'othello' ? { b: s.b, t: s.t, last: null, over: false, n: 0 } : { b: s.b, hand: s.hand, t: s.t, last: null, over: false, win: -1, chk: false, n: 0 }; } },
      onSolo: function () { mode = 'solo'; ready(); }, onHot: function () { mode = 'hot'; startBoard(); }, onNet: function (rr) { mode = 'net'; R = rr; me = rr.my; startNet(); } });
  }
  function ready() {
    A.draw('<h2>' + (kind === 'othello' ? 'オセロ' : '将棋') + '</h2><div class="qc"><p style="margin:0 0 8px;font-weight:800">コンピュータの つよさ</p><div class="btnrow"><button class="qb" data-l="0">やさしい</button><button class="qb" data-l="1">ふつう</button></div>' +
      '<p class="qm" style="margin:8px 0 0">' + (kind === 'othello' ? 'あなたは 黒(先手)。黄色い●の マスに 石をおくと、はさんだ白が ひっくり返ります。' : 'あなたは 下がわ(先手)。駒をさわると 動けるマスが ●、相手の駒が とれるマスは 赤わくで出ます。相手の王(玉)を つめば勝ち。') + '</p></div><button class="qb" id="bk">もどる</button>');
    A.bind('[data-l]', function (b) { lvl = +b.dataset.l; startBoard(); }); $('#bk').onclick = entry;
  }
  function layout() {
    A.draw('<h2>' + (kind === 'othello' ? 'オセロ' : '将棋') + '</h2><div id="bsc" class="sc"></div>' + (kind === 'shogi' ? '<div class="hd" id="hd1" aria-label="相手の持ち駒"></div>' : '') +
      '<div id="bd" class="bd ' + (kind === 'othello' ? 'o' : 's') + '"></div>' + (kind === 'shogi' ? '<div class="hd" id="hd0" aria-label="あなたの持ち駒"></div>' : '<div class="tray" id="otray"><span class="qm">この石を ●の マスへ すべらせて</span><span class="dk"></span></div>') +
      '<div class="msg" id="bmsg"></div><div class="btnrow"><button class="qb" id="bh">💡 ヒント</button>' + (mode === 'net' ? '' : '<button class="qb" id="bu">↩ ひとつもどす</button>') + (mode === 'net' ? '' : '<button class="qb" id="bn">はじめから</button>') + '<button class="qb" id="bx">おわる</button></div>');
    $('#bh').onclick = function () { kind === 'othello' ? oHint() : sHint(); }; var u = $('#bu'); if (u) u.onclick = function () { kind === 'othello' ? oUndo() : sUndo(); };
    var n = $('#bn'); if (n) n.onclick = startBoard; $('#bx').onclick = function () { if (R) R.leave(); entry(); };
  }
  function startBoard() {
    sel = null; hintMv = null; busy = false; S = kind === 'othello' ? oNew() : sNew(); layout();
    if (kind === 'othello') oDraw(); else sDraw(); turnMsg();
  }
  function startNet() {
    var st = R.state; sel = null; hintMv = null; busy = false; S = kind === 'othello' ? oNew() : sNew(); S.n = 0; layout(); applyBase(st); if (kind === 'othello') oDraw(); else sDraw(); turnMsg();
    HmtMode.watch(R, function (r, err) { if (err) { A.toast('へやが きえました'); stopAll(); return entry(); } applyRemote(r.state); });
  }
  function applyBase(st) { S.b = st.b; S.t = st.t; if (kind === 'shogi') S.hand = st.hand; S.n = st.n || 0; }
  window.HmtBoard = { start: function (api, which) { A = api; kind = which === 'shogi' ? 'shogi' : 'othello'; var go = function () { entry(); }; if (window.HmtMode) go(); else { var sc = document.createElement('script'); sc.src = 'quiz-mode.js?v=2'; sc.onload = go; document.head.appendChild(sc); } }, _o: { oNew: oNew, oMoves: oMoves, oFlips: oFlips, oBest: oBest }, _s: { sNew: sNew, legal: legal, sBest: sBest, doMove: doMove, undoMove: undoMove, inCheck: inCheck } };
})();
