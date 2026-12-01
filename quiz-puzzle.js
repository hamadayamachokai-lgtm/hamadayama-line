/* パズル(quiz.js の GAME メニューから呼ばれます: HmtPuzzle.start(api, 'puyo'|'block'))
   ・ぽよぽよ … 2つ組みのスライムが落ちてくる。同じ色を4つ以上くっつけると消える(れんさで高得点)
   ・ブロック組み立て … 3つのブロックを 8×8 の盤に ドラッグで置く。たて・よこ 1列そろうと消える */
(function () {
  'use strict';
  var A, KEY = 'hmt_puzzle_v1', timers = [];
  var CSS = '#qz .pzc{display:block;margin:6px auto;border:3px solid #4a3a73;border-radius:10px;background:#1b1633;touch-action:none;max-width:100%}' +
    '#qz .pzh{display:flex;justify-content:space-between;align-items:center;font-weight:800;padding:2px 4px}#qz .pzp{display:flex;gap:8px;margin:6px 0}#qz .pzp button{all:unset;flex:1;min-height:58px;border-radius:14px;background:#6a4fd8;color:#fff;text-align:center;font-size:26px;font-weight:900;touch-action:manipulation;cursor:pointer;user-select:none;-webkit-user-select:none}' +
    '#qz .pzp button:active{background:#4a34a8}#qz .bk{position:relative;display:grid;grid-template-columns:repeat(8,1fr);gap:2px;width:100%;max-width:380px;aspect-ratio:1;margin:6px auto;padding:4px;background:#2a2150;border-radius:10px;touch-action:none;box-sizing:border-box}' +
    '#qz .bk i{background:#3a2f66;border-radius:4px;display:block}#qz .bk i.f{box-shadow:inset 0 -3px 0 rgba(0,0,0,.25),inset 0 2px 0 rgba(255,255,255,.3)}#qz .bk i.ok{outline:3px solid #ffeb3b;outline-offset:-3px}#qz .bk i.ln{filter:brightness(1.6)}' +
    '#qz .btray{display:flex;justify-content:space-around;align-items:center;gap:6px;min-height:110px;margin:6px 0;padding:6px;background:#efeaff;border-radius:12px;touch-action:none}#qz .bpc{display:grid;gap:2px;touch-action:none;cursor:grab}#qz .bpc i{display:block;border-radius:3px;width:20px;height:20px}#qz .bpc i.e{background:transparent}' +
    '#qz .bgh{position:fixed;z-index:9999;pointer-events:none;display:grid;gap:2px;opacity:.88}#qz .bgh i{display:block;border-radius:4px}#qz .bgh i.e{background:transparent}';
  var COL = ['', '#ff5c7a', '#3fa9ff', '#4cd964', '#ffd23f', '#b46bff'];
  function $(s) { return A.root().querySelector(s); }
  function sty() { if (!document.getElementById('pzcss')) { var st = document.createElement('style'); st.id = 'pzcss'; st.textContent = CSS; document.head.appendChild(st); } }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* 保存できなくても あそべる */ } }
  function clearT() { timers.forEach(function (t) { clearInterval(t); clearTimeout(t); }); timers = []; }
  var PL = [['ゆっくり', 900], ['ふつう', 650], ['はやい', 420], ['ものすごく はやい', 250]], BL = [['かんたん', 0], ['ふつう', 1], ['むずかしい', 2]];
  function lvPick(title, list, cur, key, go) {
    A.draw('<h2>' + title + '</h2><div class="qc"><p style="margin:0 0 6px;font-weight:800">レベルを えらんでね</p>' + list.map(function (l, i) { return '<button class="qb' + (i === cur ? ' pri' : '') + '" data-l="' + i + '">' + l[0] + '</button>'; }).join('') + '</div><button class="qb" id="zk2">もどる</button>');
    A.bind('[data-l]', function (b) { var o = load(); o[key] = +b.dataset.l; save(o); go(+b.dataset.l); }); $('#zk2').onclick = menu;
  }
  function menu() {
    clearT(); var b = load();
    A.draw('<h2>パズル</h2><div class="qc"><p class="qm" style="margin:0">ひとりで あそぶ パズルです。ベスト: ぽよぽよ ' + (b.puyo || 0) + ' 点 / ブロック ' + (b.block || 0) + ' 点</p></div><button class="qb pri" id="zp">🟣 ぽよぽよ</button><button class="qb pri" id="zb">🟦 ブロック組み立て</button><button class="qb" id="zk">GAMEにもどる</button>');
    $('#zp').onclick = function () { lvPick('ぽよぽよ(おちる はやさ)', PL, load().pl == null ? 1 : load().pl, 'pl', puyo); }; $('#zb').onclick = function () { lvPick('ブロック組み立て(むずかしさ)', BL, load().bl == null ? 1 : load().bl, 'bl', block); }; $('#zk').onclick = function () { clearT(); A.hub(); };
  }
  function addBest(k, sc) { var b = load(); if (sc > (b[k] || 0)) { b[k] = sc; save(b); return true; } return false; }

  /* ============ ぽよぽよ ============ */
  var W = 6, H = 12, CS = 40;
  function puyo(lv) {
    clearT(); lv = lv == null ? (load().pl == null ? 1 : load().pl) : lv; var speedMs = PL[lv][1];
    var g = [], i, j, cur = null, nxt = null, score = 0, chain = 0, busy = false, over = false, speed = speedMs, ctx;
    for (i = 0; i < H; i++) { g.push([0, 0, 0, 0, 0, 0]); }
    A.draw('<h2>ぽよぽよ(' + PL[lv][0] + ')</h2><div class="pzh"><span id="zs">0 点</span><span id="zc"></span><span id="zn"></span></div><canvas class="pzc" id="pcv" width="' + W * CS + '" height="' + H * CS + '"></canvas>' +
      '<div class="pzp"><button id="zl" aria-label="ひだり">◀</button><button id="zr" aria-label="みぎ">▶</button><button id="zt" aria-label="まわす">⟳</button><button id="zd" aria-label="した">▼</button></div><p class="qm" style="margin:2px 0">同じ色を 4つ以上 くっつけると 消えるよ。(画面を タップでも まわせます)</p><button class="qb" id="zx">おわる</button>');
    ctx = $('#pcv').getContext('2d');
    function rnd() { return 1 + Math.floor(Math.random() * 4); }
    function mk() { return { r: 1, c: 2, o: 0, a: rnd(), b: rnd() }; }   // 軸a と まわる側b。o: 0=bが上 1=右 2=下 3=左
    var OFF = [[-1, 0], [0, 1], [1, 0], [0, -1]];
    function cells(p) { return [[p.r, p.c, p.a], [p.r + OFF[p.o][0], p.c + OFF[p.o][1], p.b]]; }
    function free(p) { return cells(p).every(function (x) { return x[1] >= 0 && x[1] < W && x[0] < H && (x[0] < 0 || !g[x[0]][x[1]]); }); }
    function draw() {
      ctx.fillStyle = '#1b1633'; ctx.fillRect(0, 0, W * CS, H * CS);
      ctx.strokeStyle = 'rgba(255,255,255,.07)'; for (i = 1; i < W; i++) { ctx.beginPath(); ctx.moveTo(i * CS, 0); ctx.lineTo(i * CS, H * CS); ctx.stroke(); }
      for (i = 0; i < H; i++) for (j = 0; j < W; j++) if (g[i][j]) blob(j, i, g[i][j], g[i][j] < 0);
      if (cur) cells(cur).forEach(function (x) { if (x[0] >= 0) blob(x[1], x[0], x[2]); });
    }
    function blob(c, r, k, pop) {
      var x = c * CS + CS / 2, y = r * CS + CS / 2, R = CS / 2 - 3; k = Math.abs(k);
      ctx.fillStyle = COL[k]; ctx.beginPath(); ctx.arc(x, y + 2, R, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(x - R / 3, y - R / 3, R / 4, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - 6, y + 2, 5, 0, 7); ctx.arc(x + 6, y + 2, 5, 0, 7); ctx.fill(); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(x - 6, y + 3, 2.5, 0, 7); ctx.arc(x + 6, y + 3, 2.5, 0, 7); ctx.fill();
    }
    function nextShow() { $('#zn').textContent = 'つぎ ' + ['', '🔴', '🔵', '🟢', '🟡'][nxt.a] + ['', '🔴', '🔵', '🟢', '🟡'][nxt.b]; }
    function spawn() {
      cur = nxt || mk(); nxt = mk(); nextShow();
      if (!free(cur)) { over = true; cur = null; draw(); end(); }
    }
    function end() {
      clearT(); var nb = addBest('puyo', score); try { if (A.addXp) A.addXp(Math.min(10, Math.floor(score / 300))); } catch (e) { /* 無視 */ }
      ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(0, H * CS / 2 - 50, W * CS, 100); ctx.fillStyle = '#fff'; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('ゲームオーバー', W * CS / 2, H * CS / 2); ctx.font = '16px sans-serif'; ctx.fillText(score + '点' + (nb ? '  ベスト更新!' : ''), W * CS / 2, H * CS / 2 + 28);
      var b = document.createElement('button'); b.className = 'qb pri'; b.textContent = 'もういちど'; b.onclick = function () { puyo(lv); }; $('#zx').parentNode.insertBefore(b, $('#zx'));
    }
    function gravity() { var moved = false; for (j = 0; j < W; j++) for (i = H - 2; i >= 0; i--) { if (g[i][j] && !g[i + 1][j]) { var r = i; while (r + 1 < H && !g[r + 1][j]) { g[r + 1][j] = g[r][j]; g[r][j] = 0; r++; } moved = true; } } return moved; }
    function groups() {
      var seen = {}, out = []; for (i = 0; i < H; i++) for (j = 0; j < W; j++) { if (!g[i][j] || seen[i + ',' + j]) continue; var k = g[i][j], st = [[i, j]], gp = []; seen[i + ',' + j] = 1;
        while (st.length) { var p = st.pop(); gp.push(p); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var y = p[0] + d[0], x = p[1] + d[1]; if (y >= 0 && y < H && x >= 0 && x < W && g[y][x] === k && !seen[y + ',' + x]) { seen[y + ',' + x] = 1; st.push([y, x]); } }); }
        if (gp.length >= 4) out.push(gp); }
      return out;
    }
    function resolve() {
      busy = true; gravity(); draw();
      var gs = groups();
      if (!gs.length) { chain = 0; $('#zc').textContent = ''; busy = false; spawn(); draw(); return; }
      chain++; var n = 0; gs.forEach(function (gp) { n += gp.length; gp.forEach(function (p) { g[p[0]][p[1]] = -g[p[0]][p[1]]; }); });
      score += n * 10 * Math.max(1, (chain - 1) * 8 + (n > 4 ? n - 4 : 0)); $('#zs').textContent = score + ' 点'; $('#zc').textContent = chain > 1 ? chain + ' れんさ!' : '';
      draw(); timers.push(setTimeout(function () { for (i = 0; i < H; i++) for (j = 0; j < W; j++) if (g[i][j] < 0) g[i][j] = 0; resolve(); }, 350));
    }
    function lock() { cells(cur).forEach(function (x) { if (x[0] >= 0) g[x[0]][x[1]] = x[2]; }); cur = null; resolve(); }
    function move(dc) { if (!cur || busy) return; var p = { r: cur.r, c: cur.c + dc, o: cur.o, a: cur.a, b: cur.b }; if (free(p)) { cur = p; draw(); } }
    function turn() {
      if (!cur || busy) return; var o = (cur.o + 1) % 4, tries = [[0, 0], [0, -1], [0, 1], [-1, 0]];
      for (var t = 0; t < tries.length; t++) { var p = { r: cur.r + tries[t][0], c: cur.c + tries[t][1], o: o, a: cur.a, b: cur.b }; if (free(p)) { cur = p; draw(); return; } }
    }
    function down() { if (!cur || busy) return; var p = { r: cur.r + 1, c: cur.c, o: cur.o, a: cur.a, b: cur.b }; if (free(p)) { cur = p; draw(); score += 1; $('#zs').textContent = score + ' 点'; } else lock(); }
    function hold(id, fn) { var iv = null, el = $(id); function stop() { if (iv) { clearInterval(iv); iv = null; } } el.addEventListener('pointerdown', function (e) { e.preventDefault(); fn(); stop(); iv = setInterval(fn, 110); timers.push(iv); }); ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (n) { el.addEventListener(n, stop); }); }
    hold('#zl', function () { move(-1); }); hold('#zr', function () { move(1); }); hold('#zd', down); $('#zt').onclick = turn; $('#pcv').addEventListener('click', turn);
    var sx = null; $('#pcv').addEventListener('pointerdown', function (e) { sx = e.clientX; }); $('#pcv').addEventListener('pointerup', function (e) { if (sx != null && Math.abs(e.clientX - sx) > 30) { move(e.clientX > sx ? 1 : -1); } sx = null; });
    $('#zx').onclick = menu;
    var kh = function (e) { if (!$('#pcv')) { document.removeEventListener('keydown', kh); return; } if (e.key === 'ArrowLeft') move(-1); else if (e.key === 'ArrowRight') move(1); else if (e.key === 'ArrowUp') turn(); else if (e.key === 'ArrowDown') down(); }; document.addEventListener('keydown', kh);
    spawn(); draw();
    var iv = setInterval(function () { if (!$('#pcv')) { clearInterval(iv); return; } if (!over && !busy && cur) down(); }, speed); timers.push(iv);
    A._pz = { g: g, get cur() { return cur; }, down: down, move: move, turn: turn };
  }

  /* ============ ブロック組み立て ============ */
  var SH = [[[1]], [[1, 1]], [[1, 1, 1]], [[1, 1, 1, 1]], [[1], [1]], [[1], [1], [1]], [[1, 1], [1, 1]], [[1, 1, 1], [1, 1, 1], [1, 1, 1]], [[1, 0], [1, 0], [1, 1]], [[0, 1], [0, 1], [1, 1]], [[1, 1, 1], [1, 0, 0], [1, 0, 0]], [[1, 1], [1, 0]], [[1, 1], [0, 1]], [[1, 1, 0], [0, 1, 1]], [[0, 1, 1], [1, 1, 0]], [[1, 1, 1], [0, 1, 0]], [[1, 1, 1, 1, 1]]];
  function block(lv) {
    clearT(); lv = lv == null ? (load().bl == null ? 1 : load().bl) : lv; var pool = SH.filter(function (s, i) { return lv === 0 ? i < 7 || i === 11 || i === 12 : lv === 1 ? true : i >= 3; }); var N = 8, grid = [], pcs = [], score = 0, i, j, over = false, combo = 0, cell = 40, drag = null;
    for (i = 0; i < N; i++) { grid.push([0, 0, 0, 0, 0, 0, 0, 0]); }
    A.draw('<h2>ブロック組み立て(' + BL[lv][0] + ')</h2><div class="pzh"><span id="zs">0 点</span><span id="zc"></span></div><div class="bk" id="bk"></div><div class="btray" id="btray"></div><p class="qm" style="margin:2px 0">下のブロックを ドラッグして 盤に おこう。<b>ブロックを ちょんと タップすると 回転</b>します。たて・よこ 1列 そろうと 消えます。</p><div id="bend"></div><button class="qb" id="zx">おわる</button>');
    $('#zx').onclick = menu;
    function refill() { pcs = []; for (var k = 0; k < 3; k++) pcs.push({ s: pool[Math.floor(Math.random() * pool.length)], c: 1 + Math.floor(Math.random() * 5), used: false }); }
    function fits(s, r, c) { for (var y = 0; y < s.length; y++) for (var x = 0; x < s[0].length; x++) if (s[y][x]) { var rr = r + y, cc = c + x; if (rr < 0 || rr >= N || cc < 0 || cc >= N || grid[rr][cc]) return false; } return true; }
    function rotS(s) { var h = s.length, w = s[0].length, n = []; for (var x = 0; x < w; x++) { var row = []; for (var y = h - 1; y >= 0; y--) row.push(s[y][x]); n.push(row); } return n; }
    function canAny() { return pcs.some(function (p) { if (p.used) return false; var s = p.s; for (var k = 0; k < 4; k++) { for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (fits(s, r, c)) return true; s = rotS(s); } return false; }); }
    function paint(prev, ok) {
      var h = ''; for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) { var v = grid[r][c], cl = v ? 'f' : '', st = v ? ' style="background:' + COL[v] + '"' : ''; if (prev && prev[r + ',' + c]) { cl += ok ? ' ok' : ''; if (!v) st = ' style="background:' + (ok ? 'rgba(255,235,59,.55)' : 'rgba(255,80,80,.35)') + '"'; } h += '<i class="' + cl + '"' + st + ' data-r="' + r + '" data-c="' + c + '"></i>'; }
      $('#bk').innerHTML = h;
    }
    function tray() {
      $('#btray').innerHTML = pcs.map(function (p, k) { if (p.used) return '<div style="width:60px"></div>'; var s = p.s; return '<div class="bpc" data-k="' + k + '" style="grid-template-columns:repeat(' + s[0].length + ',20px)">' + s.map(function (row) { return row.map(function (v) { return '<i class="' + (v ? '' : 'e') + '"' + (v ? ' style="background:' + COL[p.c] + '"' : '') + '></i>'; }).join(''); }).join('') + '</div>'; }).join('');
    }
    function gridPos(px, py, s) { var b = $('#bk').getBoundingClientRect(), cs = (b.width - 8) / N; return { c: Math.round((px - b.left - 4) / cs - s[0].length / 2), r: Math.round((py - b.top - 4) / cs - s.length / 2), cs: cs }; }
    function place(p, r, c) {
      var n = 0; for (var y = 0; y < p.s.length; y++) for (var x = 0; x < p.s[0].length; x++) if (p.s[y][x]) { grid[r + y][c + x] = p.c; n++; }
      p.used = true; var rows = [], cols = [];
      for (i = 0; i < N; i++) { if (grid[i].every(function (v) { return v; })) rows.push(i); var all = true; for (j = 0; j < N; j++) if (!grid[j][i]) all = false; if (all) cols.push(i); }
      var lines = rows.length + cols.length; rows.forEach(function (rr) { for (j = 0; j < N; j++) grid[rr][j] = 0; }); cols.forEach(function (cc) { for (j = 0; j < N; j++) grid[j][cc] = 0; });
      combo = lines ? combo + 1 : 0; score += n + lines * 10 * lines + (combo > 1 ? combo * 5 : 0); $('#zs').textContent = score + ' 点'; $('#zc').textContent = lines ? (lines + '列 消した!' + (combo > 1 ? ' ' + combo + 'れんぞく' : '')) : '';
      if (pcs.every(function (q) { return q.used; })) refill();
      paint(); tray(); if (!canAny()) { over = true; var nb = addBest('block', score); try { if (A.addXp) A.addXp(Math.min(10, Math.floor(score / 100))); } catch (e) { /* 無視 */ } $('#bend').innerHTML = '<div class="qc" style="text-align:center"><b style="font-size:1.3em">ゲームオーバー</b><p style="margin:4px 0">' + score + ' 点' + (nb ? '  🎉ベスト更新!' : '') + '</p></div><button class="qb pri" id="zag">もういちど</button>'; $('#zag').onclick = function () { block(lv); }; }
    }
    var root = A.root();
    $('#btray').addEventListener('pointerdown', function (e) {
      if (over) return; var el = e.target.closest ? e.target.closest('.bpc') : null; if (!el) return; var p = pcs[+el.dataset.k], b = $('#bk').getBoundingClientRect(), cs = (b.width - 8) / N;
      var g = document.createElement('div'); g.className = 'bgh'; g.style.gridTemplateColumns = 'repeat(' + p.s[0].length + ',' + cs + 'px)'; g.innerHTML = p.s.map(function (row) { return row.map(function (v) { return '<i class="' + (v ? '' : 'e') + '" style="width:' + cs + 'px;height:' + cs + 'px;' + (v ? 'background:' + COL[p.c] : '') + '"></i>'; }).join(''); }).join('');
      root.appendChild(g); drag = { p: p, g: g, cs: cs, x0: e.clientX, y0: e.clientY, moved: false }; mv(e); e.preventDefault();
    });
    function mv(e) {
      if (!drag) return; if (Math.abs(e.clientX - drag.x0) + Math.abs(e.clientY - drag.y0) > 8) drag.moved = true; var s = drag.p.s, w = s[0].length * drag.cs, h = s.length * drag.cs, px = e.clientX, py = e.clientY - 70;   // 指でかくれないよう、すこし上に
      drag.g.style.left = (px - w / 2) + 'px'; drag.g.style.top = (py - h / 2) + 'px';
      var gp = gridPos(px, py, s), ok = fits(s, gp.r, gp.c), pv = {}; for (var y = 0; y < s.length; y++) for (var x = 0; x < s[0].length; x++) if (s[y][x]) pv[(gp.r + y) + ',' + (gp.c + x)] = 1;
      drag.gp = gp; drag.ok = ok; paint(pv, ok);
    }
    root.addEventListener('pointermove', function (e) { if (drag) { mv(e); e.preventDefault(); } }, { passive: false });
    function rot(p) { p.s = rotS(p.s); }
    function up() { if (!drag) return; var d = drag; drag = null; d.g.remove(); if (!d.moved) { rot(d.p); paint(); tray(); return; } if (d.ok) place(d.p, d.gp.r, d.gp.c); else paint(); }
    root.addEventListener('pointerup', up); root.addEventListener('pointercancel', function () { if (drag) { drag.g.remove(); drag = null; paint(); } });
    refill(); paint(); tray();
    A._bz = { grid: grid, pcs: function () { return pcs; }, place: place, fits: fits };
  }
  window.HmtPuzzle = { start: function (api, which) { A = api; sty(); if (which === 'puyo') puyo(); else if (which === 'block') block(); else menu(); } };
})();
