/* お絵描き(quiz.js の GAME メニューから呼ばれます: HmtPaint.start(api))
   ただ たのしく かくだけ。サーバーも使いません。
   えんぴつ / 水彩 / ドット(マス目) / スタンプ / けしごむ。もどす・ぜんぶけす・画像にして保存(長押し) */
(function () {
  'use strict';
  var A, W = 600, H = 600, land = false, cv, cx, tool = 'pen', color = '#e53935', size = 8, grid = 32, stamp = '', hist = [], down = false, last = null, pend = null, ptrs = {}, gest = null, sdown = null;
  var COLORS = ['#000000', '#6d4c41', '#e53935', '#fb8c00', '#fdd835', '#7cb342', '#00897b', '#1e88e5', '#3949ab', '#8e24aa', '#ec407a', '#ffffff', 'rainbow'];
  var RB = 'linear-gradient(90deg,#e53935,#fb8c00,#fdd835,#7cb342,#1e88e5,#8e24aa)', rb = 0, chr = 'あ', mg = 0;
  var MOJI = [['あ', 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽっゃゅょー'], ['ABC', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], ['abc', 'abcdefghijklmnopqrstuvwxyz'], ['123', '0123456789！？＋－＝♪']];
  var MFONT = '"Yomogi","Klee One","Klee","YuKyokasho","Hiragino Maru Gothic ProN","Zen Maru Gothic",cursive,sans-serif';
  function bgOf(c) { return c === 'rainbow' ? RB : c; }
  function hslHex(h) { var a = .9 * Math.min(.5, 1 - .5), f = function (n) { var k = (n + h / 30) % 12, v = .5 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return ('0' + Math.round(v * 255).toString(16)).slice(-2); }; return '#' + f(0) + f(8) + f(4); }
  function col() { return color === 'rainbow' ? hslHex(rb) : color; }
  function isStp() { return tool === 'stamp' || tool === 'text'; }
  var TOOLS = [['pen', 'えんぴつ'], ['sharp', 'シャープ'], ['fude', '筆ペン'], ['shuji', '習字'], ['water', '水彩'], ['dot', 'ドット'], ['stamp', 'スタンプ'], ['text', 'もじ'], ['eraser', 'けしごむ']];
  var CSS = '#qz .ptw{position:relative;width:min(100%,420px,max(240px,calc(100vh - 360px)));margin:6px auto;aspect-ratio:1}#qz .ptc{display:block;width:100%;height:100%;border:3px solid #7a6a4a;border-radius:10px;background:#fff;touch-action:none;box-sizing:border-box}' +
    '#qz #ptroot.ptl{position:fixed;left:0;top:0;right:0;bottom:0;z-index:9990;background:#f6f1e4;overflow-y:auto;overscroll-behavior:contain;display:grid;grid-template-columns:minmax(0,1fr) 290px;column-gap:12px;align-content:start;padding:10px max(12px,env(safe-area-inset-right)) 10px max(12px,env(safe-area-inset-left))}#qz #ptroot.ptl>*{grid-column:2;min-width:0}#qz #ptroot.ptl>.ptw{grid-column:1;grid-row:1/span 14;position:sticky;top:0;align-self:start;margin:0;max-width:none;width:100%;aspect-ratio:auto}#qz #ptroot.ptl .ptc{border-radius:8px}' +
    '#qz .ptg{position:absolute;left:3px;top:3px;right:3px;bottom:3px;pointer-events:none;border-radius:7px}' +
    '#qz .ptbar{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0}#qz .ptbar button{all:unset;box-sizing:border-box;cursor:pointer;min-height:40px;padding:0 11px;display:inline-flex;align-items:center;justify-content:center;text-align:center;border:2px solid #cfc7b4;border-radius:12px;background:#fff;font-weight:800;font-size:14px;color:#222}#qz .ptbar button.on{background:#ffe9a8;border-color:#e0a800}#qz .ptbar button.g{background:#2d9a5f;border-color:#2d9a5f;color:#fff}#qz .ptbar button.p{background:#6a4bd6;border-color:#6a4bd6;color:#fff}#qz .ptbar button.k{background:#fff0ef;border-color:#e57373}' +
    '#qz .ptbar.row button{flex:1 1 0;min-width:0;padding:0 4px;white-space:nowrap;font-size:13px}#qz .ptset{display:flex;align-items:center;gap:8px;margin:6px 2px;font-weight:800;font-size:13px;color:#444;flex-wrap:wrap}#qz .ptset i{display:inline-block;width:20px;height:20px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 2px #bbb;vertical-align:middle}#qz .ptset img{width:22px;height:22px;vertical-align:middle}#qz .ptset button{all:unset;cursor:pointer;margin-left:auto;min-height:30px;padding:0 10px;display:inline-flex;align-items:center;border-radius:9px;border:2px solid #cfc7b4;background:#fff;font-size:12px;font-weight:800}#qz .ptfoot{display:flex;gap:8px;margin:6px 0}#qz .ptfoot button{all:unset;box-sizing:border-box;flex:1 1 0;min-width:0;cursor:pointer;min-height:46px;display:inline-flex;align-items:center;justify-content:center;border-radius:12px;background:#6a4bd6;color:#fff;font-weight:900;font-size:15px}#qz .ptfoot button.g{background:#2d9a5f}' +
    '#qz .ptpenrow{margin:6px 0}#qz .ptpenrow button{all:unset;box-sizing:border-box;width:100%;cursor:pointer;min-height:46px;display:flex;align-items:center;justify-content:center;border-radius:12px;background:#ffe9a8;border:2px solid #e0a800;font-weight:900;font-size:15px}#qz .ptpenrow[hidden]{display:none}#qz .ptfoot{margin-bottom:64px}#qz .ptfl{position:fixed;right:10px;top:60%;z-index:9993;width:50px;height:50px;border-radius:50%;border:3px solid #fff;background:#6a4bd6;box-shadow:0 4px 12px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;font-size:24px;cursor:pointer;padding:0;line-height:1}#qz .ptmixgo{all:unset;box-sizing:border-box;width:100%;cursor:pointer;min-height:46px;display:flex;align-items:center;justify-content:center;border-radius:12px;border:2px solid #cfc7b4;background:#fff;font-weight:800;margin:6px 0}' +
    '#qz .ptpop{display:flex;align-items:center;gap:10px;margin:4px 0;padding:8px 12px;border-radius:12px;background:#fff;border:2px solid #cfc7b4;font-weight:800}#qz .ptpop input[type=range]{flex:1;min-width:0}#qz .ptpop[hidden]{display:none}' +
    '#qz .ptsheet{position:fixed;left:0;right:0;bottom:0;max-height:48vh;overflow-y:auto;overscroll-behavior:contain;z-index:9992;background:#fff;border-radius:18px 18px 0 0;box-shadow:0 -6px 20px rgba(0,0,0,.3);padding:12px 14px calc(14px + env(safe-area-inset-bottom))}#qz .ptsheet[hidden]{display:none}#qz #ptroot.ptl .ptsheet{left:auto;top:0;width:min(340px,50vw);max-height:none;border-radius:0;padding-top:max(12px,env(safe-area-inset-top))}' +
    '#qz .ptsh{display:flex;align-items:center;gap:10px;margin:0 0 8px;font-weight:900;font-size:1.1em}#qz .ptsh i{display:block;width:30px;height:30px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #bbb}#qz .ptsh button{all:unset;margin-left:auto;cursor:pointer;min-height:40px;padding:0 16px;display:inline-flex;align-items:center;border-radius:12px;background:#efeaff;border:2px solid #b9aee6;font-weight:800}' +
    '#qz .ptt{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}#qz .ptt button{all:unset;box-sizing:border-box;cursor:pointer;flex:1 1 22%;min-height:44px;text-align:center;border:2px solid #cfc7b4;border-radius:12px;background:#fff;font-weight:800;font-size:14px;display:flex;align-items:center;justify-content:center}#qz .ptt button.on{background:#ffe9a8;border-color:#e0a800}' +
    '#qz .ptp{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}#qz .ptp i{display:block;width:38px;height:38px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #bbb;cursor:pointer}#qz .ptp i.on{box-shadow:0 0 0 4px #e0a800}' +
    '#qz .pts{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}#qz .pts b{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;font-size:26px;border:2px solid #cfc7b4;border-radius:10px;background:#fff;cursor:pointer;font-weight:400}#qz .pts b img{max-width:36px;max-height:36px;display:block;pointer-events:none}#qz .pts b.on{background:#ffe9a8;border-color:#e0a800}' +
    '#qz .ptr{display:flex;align-items:center;gap:8px;margin:6px 0;font-weight:700;flex-wrap:wrap}' +
    '#qz .ptmx{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0;align-items:center}#qz .ptmx button.dr{all:unset;cursor:pointer;width:54px;height:54px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #bbb,0 3px 6px rgba(0,0,0,.25)}#qz .ptmsw{height:64px;border-radius:14px;border:3px solid #cfc7b4;margin:6px 0}#qz .ptmx .ptmb{all:unset;cursor:pointer;min-height:44px;padding:0 14px;display:inline-flex;align-items:center;border-radius:12px;border:2px solid #cfc7b4;background:#fff;font-weight:800}' +
    '#qz .ptov{position:fixed;left:0;right:0;top:0;bottom:0;z-index:9999;background:rgba(0,0,0,.8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:14px;color:#fff;text-align:center}#qz .ptov img{max-width:92%;max-height:68vh;background:#fff;border-radius:8px}';
  var DKEY = 'hmt_paint_draft_v1', dtm = 0, SIMG = {}, SLIST = [];   // SIMG: 管理システムで入れた スタンプの絵(id → Image)
  function $(s) { return document.querySelector(s); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* 一時保存: 1画ごとに、この端末に自動で保存。次に開いたとき、つづきから かけます */
  function isBlank() { try { var d = cx.getImageData(0, 0, W, H).data; for (var i = 0; i < d.length; i += 4) if (d[i] < 250 || d[i + 1] < 250 || d[i + 2] < 250) return false; } catch (e) { return false; } return true; }
  function draftSave() { clearTimeout(dtm); dtm = setTimeout(function () { try { if (isBlank()) { localStorage.removeItem(DKEY); return; } localStorage.setItem(DKEY, JSON.stringify({ w: W, h: H, u: cv.toDataURL('image/png') })); } catch (e) { /* 保存できなくても描ける */ } }, 400); }
  function draftLoad(done) {
    var d = null; try { d = JSON.parse(localStorage.getItem(DKEY) || 'null'); } catch (e) { d = null; }
    if (!d || !d.u) return done(false);
    var im = new Image(); im.onload = function () { if (!cv || !cx) return; var k = Math.min(W / d.w, H / d.h), dw = d.w * k, dh = d.h * k; cx.drawImage(im, (W - dw) / 2, (H - dh) / 2, dw, dh); done(!isBlank()); }; im.onerror = function () { done(false); }; im.src = d.u;
  }
  function snap() { pend = null; try { hist.push(cx.getImageData(0, 0, W, H)); if (hist.length > 12) hist.shift(); } catch (e) { /* 無視 */ } }
  function blank() { pend = null; cx.fillStyle = '#fff'; cx.fillRect(0, 0, W, H); }
  function pos(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
  function dotAt(p, erase) { var c = W / grid, gx = Math.max(0, Math.min(grid - 1, Math.floor(p.x / c))), gy = Math.max(0, Math.min(Math.ceil(H / c) - 1, Math.floor(p.y / c))); if (!erase && color === 'rainbow') rb = (rb + 14) % 360; cx.fillStyle = erase ? '#fff' : col(); cx.fillRect(gx * c, gy * c, Math.ceil(c), Math.ceil(c)); }
  function hex2rgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function wet(p) { var r = size * 1.8 + 6, c = hex2rgb(col()), g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); g.addColorStop(0, 'rgba(' + c.join(',') + ',.16)'); g.addColorStop(.7, 'rgba(' + c.join(',') + ',.10)'); g.addColorStop(1, 'rgba(' + c.join(',') + ',0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, r, 0, 6.2832); cx.fill(); }
  var lw = 0;   // 筆ペン・習字: 直前の 線の太さ(なめらかに かえる)
  function brush(a, b) {   // 筆ペン / 習字: ゆっくり → 太く、はやく → 細く(はらい)
    var sc = W / 600, d = Math.hypot(b.x - a.x, b.y - a.y) / sc, sp = Math.min(1, d / (tool === 'shuji' ? 22 : 30)), base = tool === 'shuji' ? size * 1.9 + 4 : size * 1.25 + 2, tw = base * (1 - sp * (tool === 'shuji' ? 0.82 : 0.6)) + (tool === 'shuji' ? 1 : 1.5);
    lw = lw ? lw * 0.65 + tw * 0.35 : tw;
    cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.strokeStyle = col(); cx.globalAlpha = tool === 'shuji' ? 0.93 : 1; cx.lineWidth = lw * sc; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke();
    if (tool === 'shuji' && sp > 0.45) { cx.globalAlpha = 0.35; cx.lineWidth = Math.max(1, lw * 0.18 * sc); [-0.28, 0.05, 0.3].forEach(function (o) { cx.beginPath(); cx.moveTo(a.x + o * lw * sc, a.y - o * lw * sc * .6); cx.lineTo(b.x + o * lw * sc, b.y - o * lw * sc * .6); cx.stroke(); }); }   // かすれ(かすかな すじ)
    cx.globalAlpha = 1;
  }
  function seg(a, b) {
    if (color === 'rainbow') rb = (rb + Math.hypot(b.x - a.x, b.y - a.y) * .9 * (600 / W)) % 360;
    if (tool === 'sharp') { cx.strokeStyle = col(); cx.globalAlpha = 0.92; cx.lineWidth = Math.max(1.5, size * 0.28) * (W / 600); cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); cx.globalAlpha = 1; return; }
    if (tool === 'fude' || tool === 'shuji') { brush(a, b); return; }
    if (tool === 'pen' || tool === 'eraser') { cx.strokeStyle = tool === 'eraser' ? '#fff' : col(); cx.lineWidth = tool === 'eraser' ? size * 2.2 : size; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
    else if (tool === 'water') { var d = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)), st = Math.max(3, size / 3), n = Math.ceil(d / st); for (var i = 1; i <= n; i++) wet({ x: a.x + (b.x - a.x) * i / n + (Math.random() - .5) * 2, y: a.y + (b.y - a.y) * i / n + (Math.random() - .5) * 2 }); }
    else if (tool === 'dot') { var d2 = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)), n2 = Math.ceil(d2 / (W / grid / 2)); for (var j = 1; j <= n2; j++) dotAt({ x: a.x + (b.x - a.x) * j / n2, y: a.y + (b.y - a.y) * j / n2 }, false); }
  }
  function drawStampAt(st, x, y, fs, ang, c) {
    cx.save(); cx.translate(x, y); cx.rotate(ang);
    if (st.indexOf('T:') === 0) {   // 手書き風の文字(ひらがな・英字・数字)
      var g = st.slice(2), r = fs * .5; cx.font = Math.round(fs * .95) + 'px ' + MFONT; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      if (c === 'rainbow') { var gr = cx.createLinearGradient(-r, 0, r, 0); ['#e53935', '#fb8c00', '#fdd835', '#7cb342', '#1e88e5', '#8e24aa'].forEach(function (k, n) { gr.addColorStop(n / 5, k); }); cx.fillStyle = gr; } else cx.fillStyle = c || '#000';
      cx.fillText(g, 0, 0);
    } else if (SIMG[st]) { var im = SIMG[st], k = fs / Math.max(im.width, im.height); cx.drawImage(im, -im.width * k / 2, -im.height * k / 2, im.width * k, im.height * k); }
    else { cx.font = fs + 'px "Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = '#000'; cx.fillText(st, 0, 0); }
    cx.restore();
  }
  function placeStamp(p) {   // 置いた直後は pend に覚えておく。2本指のピンチ(大きさ)・回転(向き)・ずらしで、置きなおせる
    var base = hist[hist.length - 1]; pend = { s: tool === 'text' ? 'T:' + chr : stamp, c: color, x: p.x, y: p.y, fs: size * 5 + 30, a: 0, base: base };
    drawStampAt(pend.s, pend.x, pend.y, pend.fs, pend.a, pend.c);
  }
  function redrawPend() { if (!pend || !pend.base) return; cx.putImageData(pend.base, 0, 0); drawStampAt(pend.s, pend.x, pend.y, pend.fs, pend.a, pend.c); }
  function two() { var ids = Object.keys(ptrs); if (ids.length < 2) return null; var a = ptrs[ids[0]], b = ptrs[ids[1]]; return { d: Math.max(8, Math.hypot(b.x - a.x, b.y - a.y)), r: Math.atan2(b.y - a.y, b.x - a.x), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; }
  function bindCanvas() {
    cv.onpointerdown = function (e) { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* 無視 */ }
      if (isStp()) {   // スタンプ・もじは、指をはなした時に置く(2本指のピンチ・回転のときは、あらたに置かない)
        ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; var n = Object.keys(ptrs).length;
        if (n === 1) sdown = { p: pos(e), x: e.clientX, y: e.clientY, moved: false, g: false };
        else { if (sdown) sdown.g = true; var t = two(); if (n === 2 && pend && t) gest = { d0: t.d, r0: t.r, mx0: t.mx, my0: t.my, fs0: pend.fs, a0: pend.a, x0: pend.x, y0: pend.y }; }
        return; }
      snap(); down = true; lw = 0; var p = pos(e); last = p;
      if (tool === 'dot') dotAt(p, false); else if (tool === 'water') wet(p); else seg(p, { x: p.x + .01, y: p.y }); };
    cv.onpointermove = function (e) {
      if (isStp()) { if (!ptrs[e.pointerId]) return; e.preventDefault(); ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
        if (gest && pend) { var t = two(), r = cv.getBoundingClientRect(); if (!t) return; pend.fs = Math.max(16, Math.min(520, gest.fs0 * t.d / gest.d0)); pend.a = gest.a0 + (t.r - gest.r0); pend.x = gest.x0 + (t.mx - gest.mx0) * W / r.width; pend.y = gest.y0 + (t.my - gest.my0) * H / r.height; redrawPend(); }
        else if (sdown && Math.hypot(e.clientX - sdown.x, e.clientY - sdown.y) > 12) sdown.moved = true;
        return; }
      if (!down) return; e.preventDefault(); var p = pos(e); seg(last, p); last = p; };
    cv.onpointerup = cv.onpointercancel = function (e) {
      if (isStp() && ptrs[e.pointerId]) {
        delete ptrs[e.pointerId]; var left = Object.keys(ptrs).length;
        if (gest && left < 2) { gest = null; draftSave(); }
        if (left === 0) { if (e.type === 'pointerup' && sdown && !sdown.g && !sdown.moved) { if (tool === 'stamp' && !stamp) A.toast('スタンプが まだ ありません'); else { snap(); placeStamp(sdown.p); draftSave(); } } sdown = null; }
        return; }
      down = false; draftSave(); };
  }
  function gridDraw() { var g = $('#ptg'); if (!g) return; if (tool !== 'dot') { g.style.backgroundImage = 'none'; return; } var pc = 100 / grid; g.style.backgroundImage = 'linear-gradient(rgba(0,0,0,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.18) 1px,transparent 1px)'; g.style.backgroundSize = pc + '% ' + ((W / grid) / H * 100) + '%'; }
  /* 絵の具(色まぜ): しぼりだした 色を まぜる。色は 幾何平均で まぜる(青+黄=みどり、赤+黄=だいだい) */
  var MIXC = [['あか', '#e53935'], ['あお', '#1e88e5'], ['きいろ', '#fdd835'], ['しろ', '#ffffff'], ['くろ', '#111111']], drops = [];
  function mixHex() { if (!drops.length) return color; var l = [0, 0, 0]; drops.forEach(function (d) { for (var i = 0; i < 3; i++) l[i] += Math.log(d[i] + 1); }); return '#' + l.map(function (v) { var n = Math.max(0, Math.min(255, Math.round(Math.exp(v / drops.length) - 1))); return (n < 16 ? '0' : '') + n.toString(16); }).join(''); }
  function mixUi() { var c = drops.length ? mixHex() : color, sw = $('#ptmsw'); if (sw) sw.style.background = bgOf(c); var n = $('#ptmn'); if (n) n.textContent = drops.length ? ('まぜた 数: ' + drops.length) : 'ぬりたい 色を タップして まぜてね'; }
  function stampsHtml() { return SLIST.length ? SLIST.map(function (x) { return '<b data-s="' + x.k + '" role="button"><img alt="スタンプ" src="' + x.d + '"></b>'; }).join('') : '<span class="muted" style="font-size:13px">スタンプは まだ ありません</span>'; }
  function mojiDraw() {
    var g = $('#ptmjg'); if (!g) return; g.innerHTML = Array.from(MOJI[mg][1]).map(function (c) { return '<b data-g="' + c + '" role="button" style="font-family:' + MFONT.replace(/"/g, "'") + '">' + c + '</b>'; }).join('');
    Array.prototype.forEach.call(g.querySelectorAll('b'), function (b) { b.onclick = function () { chr = b.dataset.g; ui(); }; });
    Array.prototype.forEach.call(document.querySelectorAll('#ptmjt button'), function (b) { b.classList.toggle('on', +b.dataset.mg === mg); b.onclick = function () { mg = +b.dataset.mg; mojiDraw(); ui(); }; });
  }
  function bindStamps() { Array.prototype.forEach.call(document.querySelectorAll('#pts b'), function (b) { b.onclick = function () { stamp = b.dataset.s; ui(); }; }); }
  function loadStamps() {   // 管理システムの「画像変更」で入れた スタンプ絵を、絵文字のまえに ならべる
    try { A.call('paint_stamps').then(function (r) {
      var l = (r && r.stamps) || []; if (!l.length || !document.getElementById('pts')) { var e0 = document.getElementById('pts'); if (e0) e0.innerHTML = stampsHtml(); return; } var n = 0;
      l.forEach(function (x) { var im = new Image(); im.onload = function () { var k = 'img:' + x.id; SIMG[k] = im; SLIST.push({ k: k, d: x.d }); if (!stamp) stamp = k; { var e = document.getElementById('pts'); if (e) { e.innerHTML = stampsHtml(); bindStamps(); ui(); } } }; im.src = x.d; });
    }, function () { var e1 = document.getElementById('pts'); if (e1) e1.innerHTML = stampsHtml(); }); } catch (e) { /* 無視 */ }
  }
  function ui() {
    Array.prototype.forEach.call(document.querySelectorAll('#ptroot [data-t]'), function (b) { b.classList.toggle('on', b.dataset.t === tool); });
    var q = function (id, show) { var e = $(id); if (e) e.style.display = show ? '' : 'none'; };
    q('#ptp', tool !== 'stamp' && tool !== 'eraser'); q('#pts', tool === 'stamp'); q('#ptmj', tool === 'text'); q('#ptd', tool === 'dot');
    Array.prototype.forEach.call(document.querySelectorAll('#ptp i'), function (i) { i.className = i.dataset.c === color ? 'on' : ''; });
    Array.prototype.forEach.call(document.querySelectorAll('#ptmjg b'), function (b) { b.className = b.dataset.g === chr ? 'on' : ''; });
    Array.prototype.forEach.call(document.querySelectorAll('#pts b'), function (b) { b.className = b.dataset.s === stamp ? 'on' : ''; });
    Array.prototype.forEach.call(document.querySelectorAll('#ptd button'), function (b) { b.classList.toggle('on', Number(b.dataset.g) === grid); });
    var cu = $('#ptcur'); if (cu) cu.style.background = bgOf(color);
    var sx = $('#ptsetx'); if (sx) { var nm = (TOOLS.filter(function (t) { return t[0] === tool; })[0] || ['', ''])[1], dt = ''; if (tool === 'text') dt = '<b>' + esc(chr) + '</b> <i style="background:' + bgOf(color) + '"></i>'; else if (tool === 'stamp') dt = SIMG[stamp] ? '<img alt="" src="' + SIMG[stamp].src + '">' : esc(stamp); else if (tool !== 'eraser') dt = '<i style="background:' + bgOf(color) + '"></i>'; sx.innerHTML = nm + ' ' + dt + ' 太さ・大きさ ' + size; }
    var pr = $('#ptpenrow'); if (pr) pr.hidden = tool === 'pen'; placeFl();
    var l = $('#ptrl'); if (l) l.textContent = '太さ・大きさ'; gridDraw(); mixUi();
  }
  function placeFl() {   // 🎨の浮かぶボタン: 画用紙には かぶらず、下の「画像にする」の列の すぐ下の右はしに おく
    var f = $('#ptfl'), ft = document.querySelector('#ptroot .ptfoot'); if (!f || !ft) return;
    var r = ft.getBoundingClientRect(), top = r.bottom + 8; top = Math.max(4, Math.min(top, window.innerHeight - 62)); f.style.top = top + 'px';
  }
  function resetAll() { tool = 'pen'; color = '#e53935'; size = 8; grid = 32; stamp = SLIST.length ? SLIST[0].k : ''; drops = []; var z = $('#ptz'); if (z) z.value = size; var sh = $('#ptsheet'); if (sh) { sh.dataset.m = ''; sh.hidden = true; } var pp = $('#ptpop'); if (pp) pp.hidden = true; var a = $('#ptpal'); if (a) a.classList.remove('on'); ui(); }
  function sheet(mode) {   // mode: 'pal'(パレット) / 'mix'(絵の具) / ''(とじる)
    var sh = $('#ptsheet'), cur = sh.dataset.m || ''; if (cur === mode) mode = '';
    sh.dataset.m = mode; sh.hidden = !mode; $('#ptpop').hidden = true;
    $('#ptsec_pal').style.display = mode === 'pal' ? '' : 'none'; $('#ptsec_mix').style.display = mode === 'mix' ? '' : 'none';
    $('#ptsht').textContent = mode === 'mix' ? '絵の具(色を まぜる)' : 'パレット';
    $('#ptpal').classList.toggle('on', !!mode); ui();
  }
  function saveView() {
    var url = ''; try { url = cv.toDataURL('image/png'); } catch (e) { A.toast('画像にできませんでした'); return; }
    var ov = document.createElement('div'); ov.className = 'ptov'; ov.innerHTML = '<img alt="かいた絵" src="' + url + '"><div style="font-weight:800">絵を 長押しすると、写真に保存できます</div><button class="qb pri" type="button" style="max-width:260px">とじる</button>';
    ov.querySelector('button').onclick = function () { ov.remove(); }; $('#qz').appendChild(ov);
  }
  function start(api) {
    A = api; hist = []; pend = null; ptrs = {}; gest = null; sdown = null; tool = 'pen'; down = false; land = false; W = 600; H = 600; drops = [];
    if (!document.getElementById('qzpaintcss')) { var s = document.createElement('style'); s.id = 'qzpaintcss'; s.textContent = CSS; document.head.appendChild(s); }
    else document.getElementById('qzpaintcss').textContent = CSS;
    A.draw('<div id="ptroot"><div class="ptbar row" id="ptbar"><button type="button" id="ptback">← GAME</button></div>' +
      '<div class="ptbar row"><button type="button" class="p" id="ptpal" aria-label="パレット" style="flex:.7 1 0;font-size:22px">🎨</button><button type="button" id="ptsz">太さ・大きさ</button></div>' +
      '<div class="ptbar row"><button type="button" data-t="eraser">消しゴム</button><button type="button" class="k" id="ptun">1つ戻る</button><button type="button" class="k" id="ptcl">全部消す</button></div>' +
      '<div class="ptpop" id="ptpop" hidden><span id="ptrl">太さ・大きさ</span><input type="range" id="ptz" min="2" max="40" value="' + size + '"></div>' +
      '<div class="ptw"><canvas id="ptc" class="ptc" width="' + W + '" height="' + H + '"></canvas><div id="ptg" class="ptg"></div></div>' +
      '<div class="ptpenrow" id="ptpenrow" hidden><button type="button" id="ptpen">えんぴつに もどす</button></div>' +
      '<div class="ptset" id="ptset"><span>あなたの設定:</span><span id="ptsetx"></span><button type="button" id="ptrst">全部解除</button></div>' +
      '<div class="ptfoot"><button type="button" id="ptsv">画像にする</button><button type="button" class="g" id="ptland">横画面モード</button></div>' +
      '<button type="button" class="ptfl" id="ptfl" aria-label="パレット">🎨</button><div class="ptsheet" id="ptsheet" hidden><div class="ptsh"><b id="ptsht">パレット</b><i id="ptcur"></i><button type="button" id="ptshx">とじる</button></div>' +
      '<div id="ptsec_pal"><div class="ptt" id="ptt">' + TOOLS.filter(function (t) { return t[0] !== 'eraser'; }).map(function (t) { return '<button type="button" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<button type="button" class="ptmixgo" id="ptmixgo">絵の具(色を まぜる)</button>' +
      '<div class="ptp" id="ptp">' + COLORS.map(function (c) { return '<i data-c="' + c + '" style="background:' + bgOf(c) + '" role="button" aria-label="色"></i>'; }).join('') + '</div>' +
      '<div class="pts" id="pts"></div>' +
      '<div id="ptmj" style="display:none"><div class="ptt" id="ptmjt">' + MOJI.map(function (m, n) { return '<button type="button" data-mg="' + n + '">' + m[0] + '</button>'; }).join('') + '</div><div class="pts" id="ptmjg"></div></div>' +
      '<div class="ptr" id="ptd"><span>マスの数</span><span class="ptt" style="margin:0;flex:1"><button type="button" data-g="16">16×16</button><button type="button" data-g="32">32×32</button><button type="button" data-g="48">48×48</button></span></div></div>' +
      '<div id="ptsec_mix" style="display:none"><div class="ptmsw" id="ptmsw"></div><div class="ptmx">' + MIXC.map(function (m, i) { return '<button type="button" class="dr" data-d="' + i + '" style="background:' + m[1] + '" aria-label="' + m[0] + '"></button>'; }).join('') + '</div><div class="ptr"><span id="ptmn"></span></div><div class="ptmx"><button type="button" class="ptmb" id="ptmr">まぜなおす</button><button type="button" class="ptmb" id="ptmback">← パレット</button><button type="button" class="ptmb" id="ptmok" style="background:#2d9a5f;color:#fff;border-color:#2d9a5f">この色で かく</button></div></div></div></div>');
    cv = $('#ptc'); cx = cv.getContext('2d'); blank(); bindCanvas();
    $('#ptback').onclick = function () { A.hub(); };
    Array.prototype.forEach.call(document.querySelectorAll('#ptroot [data-t]'), function (b) { b.onclick = function () { var t = b.dataset.t; tool = (tool === t && t !== 'pen' && (b.closest('.ptbar'))) ? 'pen' : t; if (tool === 'eraser' && color === '#ffffff') color = '#e53935'; $('#ptpop').hidden = true; ui(); }; });
    Array.prototype.forEach.call(document.querySelectorAll('#ptp i'), function (i) { i.onclick = function () { color = i.dataset.c; drops = []; ui(); }; });
    bindStamps(); mojiDraw();
    try { if (!document.getElementById('ptfont')) { var lk = document.createElement('link'); lk.id = 'ptfont'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Yomogi&display=swap'; document.head.appendChild(lk); } if (document.fonts && document.fonts.load) document.fonts.load('40px Yomogi', 'あA1'); } catch (e) { /* 手書き風の字が読めなくても、ふつうの字で出る */ }
    Array.prototype.forEach.call(document.querySelectorAll('#ptd button'), function (b) { b.onclick = function () { grid = Number(b.dataset.g); ui(); }; });
    Array.prototype.forEach.call(document.querySelectorAll('#ptsec_mix [data-d]'), function (b) { b.onclick = function () { drops.push(hex2rgb(MIXC[+b.dataset.d][1])); color = mixHex(); if (tool === 'eraser' || tool === 'stamp') tool = 'pen'; ui(); }; });
    $('#ptmr').onclick = function () { drops = []; ui(); }; $('#ptmok').onclick = function () { sheet(''); };
    $('#ptpal').onclick = function () { sheet('pal'); }; $('#ptfl').onclick = function () { sheet($('#ptsheet').dataset.m ? '' : 'pal'); }; $('#ptmixgo').onclick = function () { sheet('mix'); }; $('#ptmback').onclick = function () { sheet('pal'); };
    $('#ptpen').onclick = function () { tool = 'pen'; ui(); }; $('#ptshx').onclick = function () { sheet(''); };
    $('#ptsz').onclick = function () { var pp = $('#ptpop'); pp.hidden = !pp.hidden; $('#ptsheet').hidden = true; $('#ptsheet').dataset.m = ''; $('#ptpal').classList.remove('on'); };
    cv.addEventListener('pointerdown', function () { $('#ptpop').hidden = true; });
    $('#ptz').oninput = function () { size = Number(this.value); ui(); };
    $('#ptrst').onclick = function () { resetAll(); A.toast('設定を ぜんぶ もとに もどしました'); };
    $('#ptun').onclick = function () { var h = hist.pop(); pend = null; if (h) { cx.putImageData(h, 0, 0); draftSave(); } else A.toast('これ以上 もどせません'); };
    $('#ptcl').onclick = function () { snap(); blank(); draftSave(); };
    $('#ptsv').onclick = saveView;
    var top0 = function () { try { window.scrollTo(0, 0); (document.scrollingElement || document.documentElement).scrollTop = 0; } catch (e) { /* 無視 */ } };   // 開いた瞬間から、いちばん上(ボタンが全部見える位置)から始める
    top0(); setTimeout(top0, 60); setTimeout(top0, 250); setTimeout(top0, 600);
    SLIST = []; loadStamps();
    draftLoad(function (ok) { if (ok) A.toast('前の絵の つづきです(自動で 一時保存されます)'); });
    $('#ptland').onclick = function () { setLand(!land); };
    window.addEventListener('scroll', placeFl, { passive: true }); setTimeout(placeFl, 100); setTimeout(placeFl, 700);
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
    resizeTo(nw, nh); gridDraw(); placeFl();
  }
  function setLand(on) {
    var root = $('#ptroot'), w = root.querySelector('.ptw'), b = $('#ptland'); land = !!on;
    root.classList.toggle('ptl', land);
    if (land) { b.textContent = 'ふつうの 画面'; setTimeout(fitLand, 60); }
    else { w.style.height = ''; b.textContent = '横画面モード'; resizeTo(600, 600); gridDraw(); }
    window.scrollTo(0, 0); setTimeout(placeFl, 150);
  }
  window.HmtPaint = { start: start, _live: function () { return !!document.getElementById('ptroot'); } };
})();
