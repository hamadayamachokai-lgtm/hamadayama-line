/* お絵描き(quiz.js の GAME メニューから呼ばれます: HmtPaint.start(api))
   ただ たのしく かくだけ。サーバーも使いません。
   えんぴつ / 水彩 / ドット(マス目) / スタンプ / けしごむ。もどす・ぜんぶけす・画像にして保存(長押し) */
(function () {
  'use strict';
  var A, W = 600, H = 600, land = false, cv, cx, tool = 'pen', color = '#e53935', size = 8, grid = 32, stamp = '⭐', hist = [], down = false, last = null;
  var COLORS = ['#000000', '#6d4c41', '#e53935', '#fb8c00', '#fdd835', '#7cb342', '#00897b', '#1e88e5', '#3949ab', '#8e24aa', '#ec407a', '#ffffff'];
  var STAMPS = ['⭐', '❤️', '🌸', '🌻', '🍀', '🐶', '🐱', '🐰', '🐼', '🦋', '🐟', '🚗', '🚀', '☀️', '🌈', '☁️', '🎈', '🍎', '🍰', '🎵'];
  var TOOLS = [['pen', 'えんぴつ'], ['water', '水彩'], ['dot', 'ドット'], ['stamp', 'スタンプ'], ['eraser', 'けしごむ']];
  var CSS = '#qz .ptw{position:relative;width:100%;max-width:420px;margin:6px auto;aspect-ratio:1}#qz .ptc{display:block;width:100%;height:100%;border:3px solid #7a6a4a;border-radius:10px;background:#fff;touch-action:none;box-sizing:border-box}' +
    '#qz #ptroot.ptl{position:fixed;left:0;top:0;right:0;bottom:0;z-index:9990;background:#f6f1e4;overflow-y:auto;overscroll-behavior:contain;display:grid;grid-template-columns:minmax(0,1fr) 240px;column-gap:12px;align-content:start;padding:10px max(12px,env(safe-area-inset-right)) 10px max(12px,env(safe-area-inset-left))}#qz #ptroot.ptl>*{grid-column:2;min-width:0}#qz #ptroot.ptl>.ptw{grid-column:1;grid-row:1/span 14;position:sticky;top:0;align-self:start;margin:0;max-width:none;width:100%;aspect-ratio:auto}#qz #ptroot.ptl .ptc{border-radius:8px}#qz .ptswb{background:#2d9a5f!important;color:#fff!important;border-color:#2d9a5f!important}' +
    '#qz .ptg{position:absolute;left:3px;top:3px;right:3px;bottom:3px;pointer-events:none;border-radius:7px}' +
    '#qz .ptt{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}#qz .ptt button{all:unset;box-sizing:border-box;cursor:pointer;flex:1 1 30%;min-height:44px;text-align:center;border:2px solid #cfc7b4;border-radius:12px;background:#fff;font-weight:800;font-size:14px}#qz .ptt button.on{background:#ffe9a8;border-color:#e0a800}' +
    '#qz .ptp{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}#qz .ptp i{display:block;width:34px;height:34px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #bbb;cursor:pointer}#qz .ptp i.on{box-shadow:0 0 0 4px #e0a800}' +
    '#qz .pts{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}#qz .pts b{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;font-size:26px;border:2px solid #cfc7b4;border-radius:10px;background:#fff;cursor:pointer;font-weight:400}#qz .pts b.on{background:#ffe9a8;border-color:#e0a800}' +
    '#qz .ptr{display:flex;align-items:center;gap:8px;margin:6px 0;font-weight:700}#qz .ptr input[type=range]{flex:1}' +
    '#qz .pta{display:flex;gap:8px;margin:8px 0}#qz .pta button{all:unset;box-sizing:border-box;cursor:pointer;flex:1;min-height:46px;text-align:center;border-radius:12px;background:#efeaff;font-weight:800;border:2px solid #b9aee6}' +
    '#qz .ptov{position:fixed;left:0;right:0;top:0;bottom:0;z-index:9999;background:rgba(0,0,0,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:14px;color:#fff;text-align:center}#qz .ptov img{max-width:92%;max-height:68vh;background:#fff;border-radius:8px}';
  var DKEY = 'hmt_paint_draft_v1', dtm = 0;
  function $(s) { return document.querySelector(s); }
  /* 一時保存: 1画ごとに、この端末に自動で保存。次に開いたとき、つづきから かけます */
  function draftSave() { clearTimeout(dtm); dtm = setTimeout(function () { try { localStorage.setItem(DKEY, JSON.stringify({ w: W, h: H, u: cv.toDataURL('image/png') })); } catch (e) { /* 保存できなくても描ける */ } }, 400); }
  function draftLoad(done) {
    var d = null; try { d = JSON.parse(localStorage.getItem(DKEY) || 'null'); } catch (e) { d = null; }
    if (!d || !d.u) return done(false);
    var im = new Image(); im.onload = function () { if (!cv || !cx) return; var k = Math.min(W / d.w, H / d.h), dw = d.w * k, dh = d.h * k; cx.drawImage(im, (W - dw) / 2, (H - dh) / 2, dw, dh); done(true); }; im.onerror = function () { done(false); }; im.src = d.u;
  }
  function snap() { try { hist.push(cx.getImageData(0, 0, W, H)); if (hist.length > 12) hist.shift(); } catch (e) { /* 無視 */ } }
  function blank() { cx.fillStyle = '#fff'; cx.fillRect(0, 0, W, H); }
  function pos(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
  function dotAt(p, erase) { var c = W / grid, gx = Math.max(0, Math.min(grid - 1, Math.floor(p.x / c))), gy = Math.max(0, Math.min(Math.ceil(H / c) - 1, Math.floor(p.y / c))); cx.fillStyle = erase ? '#fff' : color; cx.fillRect(gx * c, gy * c, Math.ceil(c), Math.ceil(c)); }
  function hex2rgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function wet(p) { var r = size * 1.8 + 6, c = hex2rgb(color), g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); g.addColorStop(0, 'rgba(' + c.join(',') + ',.16)'); g.addColorStop(.7, 'rgba(' + c.join(',') + ',.10)'); g.addColorStop(1, 'rgba(' + c.join(',') + ',0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, r, 0, 6.2832); cx.fill(); }
  function seg(a, b) {
    if (tool === 'pen' || tool === 'eraser') { cx.strokeStyle = tool === 'eraser' ? '#fff' : color; cx.lineWidth = tool === 'eraser' ? size * 2.2 : size; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
    else if (tool === 'water') { var d = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)), st = Math.max(3, size / 3), n = Math.ceil(d / st); for (var i = 1; i <= n; i++) wet({ x: a.x + (b.x - a.x) * i / n + (Math.random() - .5) * 2, y: a.y + (b.y - a.y) * i / n + (Math.random() - .5) * 2 }); }
    else if (tool === 'dot') { var d2 = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)), n2 = Math.ceil(d2 / (W / grid / 2)); for (var j = 1; j <= n2; j++) dotAt({ x: a.x + (b.x - a.x) * j / n2, y: a.y + (b.y - a.y) * j / n2 }, false); }
  }
  function placeStamp(p) { var fs = size * 5 + 30; cx.font = fs + 'px "Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = '#000'; cx.fillText(stamp, p.x, p.y); }
  function bindCanvas() {
    cv.onpointerdown = function (e) { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* 無視 */ } snap(); down = true; var p = pos(e); last = p;
      if (tool === 'stamp') { placeStamp(p); down = false; draftSave(); return; }
      if (tool === 'dot') dotAt(p, false); else if (tool === 'water') wet(p); else seg(p, { x: p.x + .01, y: p.y }); };
    cv.onpointermove = function (e) { if (!down) return; e.preventDefault(); var p = pos(e); seg(last, p); last = p; };
    cv.onpointerup = cv.onpointercancel = function () { down = false; draftSave(); };
  }
  function gridDraw() { var g = $('#ptg'); if (!g) return; if (tool !== 'dot') { g.style.backgroundImage = 'none'; return; } var pc = 100 / grid; g.style.backgroundImage = 'linear-gradient(rgba(0,0,0,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.18) 1px,transparent 1px)'; g.style.backgroundSize = pc + '% ' + ((W / grid) / H * 100) + '%'; }
  function ui() {
    var tl = $('#ptt'); Array.prototype.forEach.call(tl.querySelectorAll('button'), function (b) { b.className = b.dataset.t === tool ? 'on' : ''; });
    $('#pts').style.display = tool === 'stamp' ? '' : 'none'; $('#ptr').style.display = tool === 'dot' || tool === 'stamp' && false ? 'none' : ''; $('#ptd').style.display = tool === 'dot' ? '' : 'none';
    $('#ptp').style.display = tool === 'stamp' || tool === 'eraser' ? 'none' : '';
    Array.prototype.forEach.call(document.querySelectorAll('#ptp i'), function (i) { i.className = i.dataset.c === color ? 'on' : ''; });
    Array.prototype.forEach.call(document.querySelectorAll('#pts b'), function (b) { b.className = b.dataset.s === stamp ? 'on' : ''; });
    Array.prototype.forEach.call(document.querySelectorAll('#ptd button'), function (b) { b.className = Number(b.dataset.g) === grid ? 'on' : ''; });
    $('#ptrl').textContent = tool === 'stamp' ? 'スタンプの大きさ' : 'ふとさ'; gridDraw();
  }
  function saveView() {
    var url = ''; try { url = cv.toDataURL('image/png'); } catch (e) { A.toast('画像にできませんでした'); return; }
    var ov = document.createElement('div'); ov.className = 'ptov'; ov.innerHTML = '<img alt="かいた絵" src="' + url + '"><div style="font-weight:800">絵を 長押しすると、写真に保存できます</div><button class="qb pri" type="button" style="max-width:260px">とじる</button>';
    ov.querySelector('button').onclick = function () { ov.remove(); }; $('#qz').appendChild(ov);
  }
  function start(api) {
    A = api; hist = []; tool = 'pen'; down = false; land = false; W = 600; H = 600;
    if (!document.getElementById('qzpaintcss')) { var s = document.createElement('style'); s.id = 'qzpaintcss'; s.textContent = CSS; document.head.appendChild(s); }
    A.draw('<div id="ptroot"><button class="qb sm" id="ptback" style="width:auto;display:inline-flex">← GAMEの メニュー</button><h2 class="hph">お絵描き</h2><button type="button" class="qb sm ptswb" id="ptland" style="width:auto;display:inline-flex">横画面モード</button>' +
      '<div class="ptt" id="ptt">' + TOOLS.map(function (t) { return '<button type="button" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="ptw"><canvas id="ptc" class="ptc" width="' + W + '" height="' + H + '"></canvas><div id="ptg" class="ptg"></div></div>' +
      '<div class="ptp" id="ptp">' + COLORS.map(function (c) { return '<i data-c="' + c + '" style="background:' + c + '" role="button" aria-label="色"></i>'; }).join('') + '</div>' +
      '<div class="pts" id="pts">' + STAMPS.map(function (c) { return '<b data-s="' + c + '" role="button">' + c + '</b>'; }).join('') + '</div>' +
      '<div class="ptr" id="ptd"><span>マスの数</span><button type="button" class="qb sm" data-g="16" style="width:auto">16×16</button><button type="button" class="qb sm" data-g="32" style="width:auto">32×32</button><button type="button" class="qb sm" data-g="48" style="width:auto">48×48</button></div>' +
      '<div class="ptr" id="ptr"><span id="ptrl">ふとさ</span><input type="range" id="ptz" min="2" max="40" value="' + size + '"></div>' +
      '<div class="pta"><button type="button" id="ptun">もどす</button><button type="button" id="ptcl">ぜんぶ けす</button><button type="button" id="ptsv">画像にする</button></div></div>');
    cv = $('#ptc'); cx = cv.getContext('2d'); blank(); bindCanvas();
    $('#ptback').onclick = function () { A.hub(); };
    Array.prototype.forEach.call(document.querySelectorAll('#ptt button'), function (b) { b.onclick = function () { tool = b.dataset.t; if (tool === 'eraser' && color === '#ffffff') color = '#e53935'; ui(); }; });
    Array.prototype.forEach.call(document.querySelectorAll('#ptp i'), function (i) { i.onclick = function () { color = i.dataset.c; ui(); }; });
    Array.prototype.forEach.call(document.querySelectorAll('#pts b'), function (b) { b.onclick = function () { stamp = b.dataset.s; ui(); }; });
    Array.prototype.forEach.call(document.querySelectorAll('#ptd button'), function (b) { b.onclick = function () { grid = Number(b.dataset.g); ui(); }; });
    $('#ptz').oninput = function () { size = Number(this.value); };
    $('#ptun').onclick = function () { var h = hist.pop(); if (h) { cx.putImageData(h, 0, 0); draftSave(); } else A.toast('これ以上 もどせません'); };
    $('#ptcl').onclick = function () { snap(); blank(); draftSave(); };
    $('#ptsv').onclick = saveView;
    draftLoad(function (ok) { if (ok) A.toast('前の絵の つづきです(自動で 一時保存されます)'); });
    $('#ptland').onclick = function () { setLand(!land); };
    if (!window.__ptOr) { window.__ptOr = 1; var rf = function () { if (land && window.HmtPaint && window.HmtPaint._live && window.HmtPaint._live()) setTimeout(function () { fitLand(); }, 250); }; window.addEventListener('resize', rf); window.addEventListener('orientationchange', rf); }
    ui();
  }
  /* 横画面モード: 画面いっぱいに、絵をかく面を 横長に ひろげる(スマホを 横に してから おしてください) */
  function resizeTo(nw, nh) {
    if (nw === W && nh === H) return;
    var t = document.createElement('canvas'); t.width = W; t.height = H; t.getContext('2d').drawImage(cv, 0, 0);
    var k = Math.min(nw / W, nh / H), dw = W * k, dh = H * k;
    cv.width = nw; cv.height = nh; W = nw; H = nh; cx = cv.getContext('2d'); blank(); cx.drawImage(t, (nw - dw) / 2, (nh - dh) / 2, dw, dh); hist = [];
  }
  function fitLand() {
    var root = $('#ptroot'), w = root.querySelector('.ptw'); if (!land || !w) return;
    var ih = window.innerHeight - 20; w.style.height = ih + 'px';
    var r = w.getBoundingClientRect(); if (r.width < 50) return;
    var nw = Math.min(1400, Math.round(r.width * 2)), nh = Math.max(200, Math.round(nw * ih / r.width));
    resizeTo(nw, nh); gridDraw();
  }
  function setLand(on) {
    var root = $('#ptroot'), w = root.querySelector('.ptw'), b = $('#ptland'); land = !!on;
    root.classList.toggle('ptl', land);
    if (land) { b.textContent = 'ふつうの 画面に もどす'; setTimeout(fitLand, 60); }
    else { w.style.height = ''; b.textContent = '横画面モード'; resizeTo(600, 600); gridDraw(); }
    window.scrollTo(0, 0);
  }
  window.HmtPaint = { start: start, _live: function () { return !!document.getElementById('ptroot'); } };
})();
