/* レトロゲーム(quiz.js の GAME メニューから呼ばれます: HmtRetro.start(api, 'baseball'|'soccer'|'nyokki'))
   ・野球 … 3回戦。打つときは タイミングよくタップ、投げるときは 球種とコースを えらぶ
   ・サッカー … PK戦(5人ずつ → 同点ならサドンデス)。けるとき/止めるとき
   ・ニョッキ(ゆびすま) … 親指を ニョッキ!と立てて、みんなの合計を あてあう(ロボットと 2〜4人) */
(function () {
  'use strict';
  var A, T = [], raf = 0, KEY = 'hmt_retro_v1';
  var CSS = '#qz .rt{background:#101a2e;color:#e8f1ff;border-radius:12px;padding:10px;font-family:"Courier New",monospace}#qz .rt h3{margin:0 0 6px;color:#ffd84a;letter-spacing:1px}' +
    '#qz .rtb{all:unset;box-sizing:border-box;cursor:pointer;display:inline-block;min-height:46px;padding:6px 14px;margin:3px;border:3px solid #ffd84a;border-radius:4px;background:#26407a;color:#fff;font-weight:900;text-align:center;touch-action:manipulation;font-size:15px}' +
    '#qz .rtb:active{background:#ffd84a;color:#101a2e}#qz .rtb.on{background:#ffd84a;color:#101a2e}#qz .rtb:disabled{opacity:.4}#qz .rtg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;max-width:240px;margin:6px auto}#qz .rtg .rtb{margin:0;min-height:54px}' +
    '#qz .rts{display:flex;justify-content:space-between;font-weight:900;color:#9ff;font-size:.95em;padding:2px 0}#qz .rtm{min-height:3em;margin:6px 0;color:#fff;font-weight:700;line-height:1.5}#qz .rtc{display:block;margin:6px auto;border:3px solid #ffd84a;border-radius:6px;background:#0b6b2a;touch-action:none;max-width:100%}' +
    '#qz .rtbig{font-size:44px;text-align:center;line-height:1.2}#qz .rtgauge{height:22px;margin:8px 0;border:3px solid #ffd84a;border-radius:4px;background:linear-gradient(90deg,#c33 0 20%,#fc3 20% 35%,#3c3 35% 65%,#fc3 65% 80%,#c33 80%);position:relative}#qz .rtgauge i{position:absolute;top:-4px;bottom:-4px;width:6px;background:#fff;border:1px solid #000;left:0}' +
    '#qz .rtr{display:flex;justify-content:space-between;padding:3px 0;border-bottom:1px dashed #456}';
  function $(s) { return A.root().querySelector(s); }
  function esc(s) { return A.esc(s); }
  function sty() { if (!document.getElementById('rtcss')) { var st = document.createElement('style'); st.id = 'rtcss'; st.textContent = CSS; document.head.appendChild(st); } }
  function clearT() { T.forEach(function (t) { clearTimeout(t); clearInterval(t); }); T = []; if (raf) cancelAnimationFrame(raf); raf = 0; }
  function later(f, ms) { var t = setTimeout(f, ms); T.push(t); return t; }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pickW(ws) { var s = 0; ws.forEach(function (w) { s += w[1]; }); var r = Math.random() * s; for (var i = 0; i < ws.length; i++) { r -= ws[i][1]; if (r <= 0) return ws[i][0]; } return ws[0][0]; }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* 保存できなくても あそべる */ } }
  function menu() {
    clearT(); A.draw('<h2>レトロゲーム</h2><div class="qc"><p class="qm" style="margin:0">むかしの ゲームみたいな あそびです。ロボットと対戦します。</p></div><button class="qb pri" id="r1">⚾ 野球</button><button class="qb pri" id="r2">⚽ サッカー(PK戦)</button><button class="qb pri" id="r3">👍 ニョッキ(ゆびすま)</button><button class="qb" id="rb">GAMEにもどる</button>');
    $('#r1').onclick = baseball; $('#r2').onclick = soccer; $('#r3').onclick = nyokki; $('#rb').onclick = function () { clearT(); A.hub(); };
  }
  function xp(n) { try { if (A.addXp) A.addXp(n); } catch (e) { /* 無視 */ } }

  /* ================= 野球 ================= */
  var B;
  function baseball() {
    clearT(); B = { inn: 1, top: true, outs: 0, bases: [0, 0, 0], you: 0, cpu: 0, b: 0, s: 0, msg: '', phase: 'idle', last: -1, hist: [] };
    A.draw('<h2>野球</h2><div class="rt"><h3>⚾ 3回戦</h3><div class="rts" id="bsc"></div><div class="rts" id="bst"></div><div id="bmain"></div><div class="rtm" id="bmsg"></div></div><button class="qb" id="bx">おわる</button>');
    $('#bx').onclick = menu; bbNext();
  }
  function bbHead() {
    $('#bsc').innerHTML = '<span>' + B.inn + '回' + (B.top ? 'おもて(あなた攻撃)' : 'うら(あなた守り)') + '</span><span>あなた ' + B.you + ' - ' + B.cpu + ' ロボ</span>';
    $('#bst').innerHTML = '<span>B' + '●'.repeat(B.b) + '○'.repeat(3 - B.b) + ' S' + '●'.repeat(B.s) + '○'.repeat(2 - B.s) + ' O' + '●'.repeat(B.outs) + '○'.repeat(2 - B.outs) + '</span><span>走者 ' + [1, 2, 3].map(function (i) { return B.bases[i - 1] ? '◆' : '◇'; }).join('') + '</span>';
  }
  function bbMsg(t) { var e = $('#bmsg'); if (e) e.textContent = t; }
  function bbNext() {
    if (B.over) return; bbHead();
    if (B.top) bbBat(); else bbPitch();
  }
  function advance(n) {   // 打者が n塁打(4=ホームラン)。得点を返す
    var runs = 0, nb = [0, 0, 0];
    for (var i = 2; i >= 0; i--) { if (!B.bases[i]) continue; var to = i + 1 + n; if (to >= 3 + 1) runs++; else nb[to - 1] = 1; }
    if (n >= 4) runs++; else nb[n - 1] = 1; B.bases = nb; return runs;
  }
  function walk() { var b = B.bases, runs = 0; if (b[0] && b[1] && b[2]) runs = 1; if (b[0] && b[1]) b[2] = 1; if (b[0]) b[1] = 1; b[0] = 1; return runs; }
  function score(r) { if (B.top) B.you += r; else B.cpu += r; }
  function out(msg) { B.outs++; B.b = 0; B.s = 0; if (B.outs >= 3) return endHalf(msg); finishPlay(msg); }
  function finishPlay(msg) { bbHead(); bbMsg(msg); later(bbNext, 1300); }
  function endHalf(msg) {
    bbMsg(msg + ' スリーアウト チェンジ!'); B.outs = 0; B.b = 0; B.s = 0; B.bases = [0, 0, 0];
    later(function () {
      if (!B.top) { if (B.inn >= 3) return bbEnd(); B.inn++; }
      B.top = !B.top; bbNext();
    }, 1600);
  }
  function bbEnd() {
    B.over = true; var s = load(), w = B.you > B.cpu; s.bbWin = (s.bbWin || 0) + (w ? 1 : 0); save(s); if (w) xp(6);
    $('#bmain').innerHTML = '<div class="rtbig">' + (w ? '🏆' : B.you === B.cpu ? '🤝' : '😢') + '</div>'; bbMsg((w ? '勝ち!' : B.you === B.cpu ? 'ひきわけ' : '負け…') + ' ' + B.you + ' 対 ' + B.cpu); bbHead();
    $('#bmain').insertAdjacentHTML('beforeend', '<div style="text-align:center"><button class="rtb" id="bag">もう一回</button></div>'); $('#bag').onclick = baseball;
  }
  function result(kind) {   // 打撃結果
    if (kind === 'hr') { var r = advance(4); score(r); finishPlay('⚾💥 ホームラン!! ' + r + '点'); }
    else if (kind === 'd') { var r2 = advance(2); score(r2); finishPlay('二塁打!' + (r2 ? ' ' + r2 + '点' : '')); }
    else if (kind === 's') { var r3 = advance(1); score(r3); finishPlay('ヒット!' + (r3 ? ' ' + r3 + '点' : '')); }
    else if (kind === 'go') out('ゴロ アウト'); else if (kind === 'fo') out('フライ アウト');
  }
  function strike(msg, foul) { if (foul && B.s >= 2) { bbHead(); bbMsg(msg); return later(bbNext, 900); } B.s++; if (B.s >= 3) return out(msg + ' 三振!'); bbHead(); bbMsg(msg); later(bbNext, 900); }
  function ball(msg) { B.b++; if (B.b >= 4) { var r = walk(); score(r); B.b = 0; B.s = 0; return finishPlay('フォアボール!' + (r ? ' 押し出し' : '')); } bbHead(); bbMsg(msg); later(bbNext, 900); }
  /* --- 打つ: タイミング --- */
  function bbBat() {
    var types = [['まっすぐ', 1000, 0], ['速球', 780, 0], ['カーブ', 1350, 1], ['スローボール', 1500, 0]], ty = types[rnd(types.length)], inZone = Math.random() < .68, dx = inZone ? (Math.random() - .5) * .18 : (Math.random() < .5 ? -1 : 1) * (.2 + Math.random() * .08);
    $('#bmain').innerHTML = '<canvas class="rtc" id="bcv" width="240" height="300"></canvas><div style="text-align:center"><button class="rtb" id="bsw" style="width:70%;min-height:60px;font-size:20px">🏏 スイング!</button></div>';
    bbMsg('ピッチャー…' + ty[0] + '! タイミングよく タップ!'); var cv = $('#bcv'), c = cv.getContext('2d'), t0 = performance.now(), swung = null, done = false, hitT = ty[1];
    $('#bsw').onpointerdown = function (e) { e.preventDefault(); if (swung == null) swung = performance.now() - t0; };
    cv.onpointerdown = $('#bsw').onpointerdown;
    function draw(t) {
      var p = Math.min(1.15, t / hitT), by = 40 + p * 200, bx = 120 + dx * 240 * p + (ty[2] ? Math.sin(p * 3) * 18 * (1 - p) : 0);
      c.fillStyle = '#0b6b2a'; c.fillRect(0, 0, 240, 300); c.fillStyle = '#c8a050'; c.fillRect(40, 250, 160, 40);
      c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect(86, 190, 68, 60); c.fillStyle = '#fff'; c.fillRect(110, 20, 20, 30);
      if (swung != null) { c.fillStyle = '#a63'; c.save(); c.translate(150, 236); c.rotate(-1.2 + Math.min(1, (t - swung) / 120) * 1.8); c.fillRect(-4, -50, 8, 50); c.restore(); }
      c.fillStyle = '#fff'; c.beginPath(); c.arc(bx, by, 5 + p * 5, 0, 7); c.fill();
    }
    function loop() {
      if (done) return; var t = performance.now() - t0; draw(t);
      if (swung != null && t - swung > 220 && !done) { done = true; return resolve(); }
      if (swung == null && t > hitT + 260) { done = true; return take(); }
      raf = requestAnimationFrame(loop);
    }
    function take() { if (inZone) strike('見のがし ストライク!'); else ball('ボール'); }
    function resolve() {
      var d = swung - hitT;   // マイナス=はやい プラス=おそい
      if (!inZone) return strike('ボール球に 空振り!');
      if (Math.abs(d) < 38) result(Math.random() < .55 ? 'hr' : 'd');
      else if (Math.abs(d) < 80) result(Math.random() < .7 ? 's' : 'd');
      else if (Math.abs(d) < 130) { var k = Math.random(); if (k < .35) strike('ファウル!', true); else result(k < .7 ? 'go' : 'fo'); }
      else if (Math.abs(d) < 220) strike(d < 0 ? 'はやすぎ 空振り!' : 'おそすぎ 空振り!');
      else strike('空振り!');
    }
    raf = requestAnimationFrame(loop);
  }
  /* --- 投げる: 球種とコース --- */
  function bbPitch() {
    var sel = { t: 'まっすぐ', z: 4 };
    $('#bmain').innerHTML = '<div class="rtbig">🧢</div><div style="text-align:center" id="bty">' + ['まっすぐ', 'カーブ', 'フォーク'].map(function (n) { return '<button class="rtb' + (n === sel.t ? ' on' : '') + '" data-t="' + n + '">' + n + '</button>'; }).join('') + '</div><div class="rtg" id="bgr">' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return '<button class="rtb' + (i === sel.z ? ' on' : '') + '" data-z="' + i + '">' + ['↖', '↑', '↗', '←', '●', '→', '↙', '↓', '↘'][i] + '</button>'; }).join('') + '</div><div style="text-align:center"><button class="rtb" id="bba">ボール球(外す)</button> <button class="rtb on" id="bgo">⚾ なげる!</button></div>';
    bbMsg('ロボット打者。球種と コースを えらんで なげよう。(ちがう球種を まぜると 打たれにくい)');
    Array.prototype.forEach.call(A.root().querySelectorAll('#bty [data-t]'), function (b) { b.onclick = function () { sel.t = b.dataset.t; Array.prototype.forEach.call(A.root().querySelectorAll('#bty [data-t]'), function (x) { x.classList.toggle('on', x === b); }); }; });
    Array.prototype.forEach.call(A.root().querySelectorAll('#bgr [data-z]'), function (b) { b.onclick = function () { sel.z = +b.dataset.z; Array.prototype.forEach.call(A.root().querySelectorAll('#bgr [data-z]'), function (x) { x.classList.toggle('on', x === b); }); }; });
    function go(wild) {
      if (sel.done) return; sel.done = true;
      var inZ = !wild, guess = rnd(9), sw = Math.random() < (inZ ? .62 : .25), varied = sel.t !== B.last; B.last = sel.t; var read = Math.random() < (varied ? .18 : .34);
      if (read) guess = sel.z;
      if (!sw) { if (inZ) return strike('見のがし ストライク!'); return ball('ボール'); }
      if (!inZ) return strike('ボール球に 空振り!');
      var dist = Math.abs(guess % 3 - sel.z % 3) + Math.abs(Math.floor(guess / 3) - Math.floor(sel.z / 3));
      var pHit = dist === 0 ? .62 : dist === 1 ? .3 : .1;
      if (sel.t === 'フォーク' && dist > 0) pHit *= .6;
      var k = Math.random();
      if (k < pHit) { var q = Math.random(); result(dist === 0 && q < .3 ? 'hr' : q < .55 ? 'd' : 's'); }
      else if (k < pHit + .25) { var q2 = Math.random(); if (q2 < .3) strike('ファウル!', true); else result(q2 < .65 ? 'go' : 'fo'); } else strike('空振り! 三振に近づく');
    }
    $('#bgo').onclick = function () { go(false); }; $('#bba').onclick = function () { go(true); };
  }

  /* ================= サッカー(PK戦) ================= */
  var S;
  function soccer() {
    clearT(); S = { you: 0, cpu: 0, kicks: [0, 0], n: 0, turn: 'kick', dives: [0, 0, 0], msg: '', over: false };
    A.draw('<h2>サッカー</h2><div class="rt"><h3>⚽ PK戦</h3><div class="rts" id="ssc"></div><div id="smain"></div><div class="rtm" id="smsg"></div></div><button class="qb" id="sx">おわる</button>'); $('#sx').onclick = menu; sNext();
  }
  function sHead() { $('#ssc').innerHTML = '<span>あなた ' + S.you + ' - ' + S.cpu + ' ロボ</span><span>' + (S.kicks[0] < 5 || S.kicks[1] < 5 ? '5人勝負 ' + (Math.min(S.kicks[0], S.kicks[1]) + 1) + '人め' : 'サドンデス') + '</span>'; }
  function sMsg(t) { $('#smsg').textContent = t; }
  function goalHtml(extra) { return '<div style="text-align:center;font-size:30px;background:#0b6b2a;border:4px solid #fff;border-bottom:0;max-width:260px;margin:4px auto 0;padding:6px 0 0">' + (extra || '') + '</div>'; }
  function sNext() {
    if (S.over) return; sHead();
    var a = S.kicks[0], b = S.kicks[1];
    if (a >= 5 && b >= 5 && a === b && S.you !== S.cpu) return sEnd();
    if (a >= 5 && b < 5 || a < 5 && b >= 5 || (a < 5 && b < 5)) { var rem = [5 - a, 5 - b]; if (S.you > S.cpu + rem[1] || S.cpu > S.you + rem[0]) return sEnd(); }
    if (S.turn === 'kick') sKick(); else sKeep();
  }
  function sEnd() { S.over = true; var w = S.you > S.cpu; if (w) xp(6); $('#smain').innerHTML = '<div class="rtbig">' + (w ? '🏆' : '😢') + '</div><div style="text-align:center"><button class="rtb" id="sag">もう一回</button></div>'; sMsg((w ? '勝ち!' : '負け…') + ' ' + S.you + ' 対 ' + S.cpu); $('#sag').onclick = soccer; }
  function cellsHtml(id) { return '<div class="rtg" id="' + id + '">' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return '<button class="rtb" data-z="' + i + '">' + ['↖', '↑', '↗', '←', '●', '→', '↙', '↓', '↘'][i] + '</button>'; }).join('') + '</div>'; }
  function sKick() {
    var sel = -1; $('#smain').innerHTML = goalHtml('🥅') + cellsHtml('sgr') + '<div class="rtgauge" id="sg"><i id="sgi"></i></div><div style="text-align:center"><button class="rtb on" id="sgo" style="width:70%">⚽ ねらいを きめて ストップ!</button></div>';
    sMsg('あなたが キッカー。ねらう場所を えらんで、ゲージが まん中の ときに ストップ!');
    Array.prototype.forEach.call(A.root().querySelectorAll('#sgr [data-z]'), function (b) { b.onclick = function () { sel = +b.dataset.z; Array.prototype.forEach.call(A.root().querySelectorAll('#sgr [data-z]'), function (x) { x.classList.toggle('on', x === b); }); }; });
    var pos = 0, dir = 1, iv = setInterval(function () { pos += dir * 3.2; if (pos >= 100) { pos = 100; dir = -1; } if (pos <= 0) { pos = 0; dir = 1; } var i = $('#sgi'); if (i) i.style.left = 'calc(' + pos + '% - 3px)'; }, 16); T.push(iv);
    $('#sgo').onclick = function () {
      if (sel < 0) { sMsg('先に ねらう場所を えらんでね。'); return; } if (sel === 'x') return; var zc = sel; sel = 'x'; clearInterval(iv); sel = zc; $('#sgo').onclick = null; var off = Math.abs(pos - 50), res;
      var kc = pickW([[0, 1], [1, 1], [2, 1]]), kr = pickW([[0, 1], [1, 1], [2, 1]]);
      if (off > 30) res = 'miss'; else if (off > 15 && Math.random() < .5) res = 'miss'; else { var colHit = (sel % 3) === kc, rowHit = Math.floor(sel / 3) === kr; res = colHit && (rowHit || Math.random() < .45) ? 'save' : 'goal'; }
      $('#smain').innerHTML = goalHtml(res === 'goal' ? '⚽' : res === 'save' ? '🧤' : '💨') + '<div class="rtbig">' + (res === 'goal' ? '🎉' : res === 'save' ? '🧤' : '😵') + '</div>';
      S.kicks[0]++; if (res === 'goal') S.you++; sMsg(res === 'goal' ? 'ゴール!!' : res === 'save' ? 'キーパーに 止められた!' : 'ゲージが ずれて 外れた!'); sHead(); S.turn = 'keep'; later(sNext, 1500);
    };
  }
  function sKeep() {
    var sel = -1; $('#smain').innerHTML = goalHtml('🥅') + cellsHtml('sgr') + '<div style="text-align:center"><button class="rtb on" id="sgo" style="width:70%">🧤 とびこむ!</button> <button class="rtb" id="sht">💡 ヒント</button></div>';
    sMsg('あなたが キーパー。ロボットが けるのは どこ? 方向を えらんで とびこもう。');
    Array.prototype.forEach.call(A.root().querySelectorAll('#sgr [data-z]'), function (b) { b.onclick = function () { sel = +b.dataset.z; Array.prototype.forEach.call(A.root().querySelectorAll('#sgr [data-z]'), function (x) { x.classList.toggle('on', x === b); }); }; });
    $('#sht').onclick = function () { var m = Math.max.apply(null, S.dives), d = ['左', '中', '右']; sMsg(m ? '💡 ロボットは これまで「' + d[S.dives.indexOf(m)] + '」へ よく けっている。' : '💡 まだ きろくがない。まん中が いちばん 止めやすい!'); };
    $('#sgo').onclick = function () {
      if (sel < 0) { sMsg('先に とびこむ場所を えらんでね。'); return; } $('#sgo').onclick = null;
      var col = pickW([[0, 1 + S.dives[0] * .3], [1, .8 + S.dives[1] * .3], [2, 1 + S.dives[2] * .3]]), row = rnd(3), miss = Math.random() < .12; S.dives[col]++;
      var saved = !miss && (sel % 3) === col && (Math.floor(sel / 3) === row || Math.random() < .45);
      $('#smain').innerHTML = goalHtml(saved ? '🧤' : miss ? '💨' : '⚽') + '<div class="rtbig">' + (saved ? '🎉' : miss ? '😅' : '😭') + '</div>';
      S.kicks[1]++; if (!saved && !miss) S.cpu++; sMsg(saved ? 'ナイスセーブ!!' : miss ? 'ロボットが 外した!' : 'ゴールされた…'); sHead(); S.turn = 'kick'; later(sNext, 1500);
    };
  }

  /* ================= ニョッキ(ゆびすま) ================= */
  var N;
  function nyokki() {
    clearT(); A.draw('<h2>ニョッキ</h2><div class="rt"><h3>👍 ニョッキ(ゆびすま)</h3><p style="margin:4px 0;line-height:1.6;font-size:.9em">みんな 親指が 2本(ライフ)。せーの で 親指を 0〜2本 ニョッキ!と立てて、じゅんばんに「合計はいくつ?」を あてます。あたると 親指を 1本 下げられる。<b>先に 2本とも 下げた人の勝ち!</b></p><p style="margin:4px 0">人数(ロボットと)</p><div><button class="rtb" data-n="2">2人</button><button class="rtb on" data-n="3">3人</button><button class="rtb" data-n="4">4人</button></div><div style="margin-top:8px"><button class="rtb on" id="ngo">はじめる</button></div></div><button class="qb" id="nx">もどる</button>');
    var n = 3; Array.prototype.forEach.call(A.root().querySelectorAll('[data-n]'), function (b) { b.onclick = function () { n = +b.dataset.n; Array.prototype.forEach.call(A.root().querySelectorAll('[data-n]'), function (x) { x.classList.toggle('on', x === b); }); }; });
    $('#nx').onclick = menu; $('#ngo').onclick = function () { nStart(n); };
  }
  var NM = ['あなた', 'ロボ太', 'ロボ子', 'ロボ吉'];
  function nStart(n) { N = { n: n, life: [], start: 0, over: false }; for (var i = 0; i < n; i++) N.life.push(2); nRound(); }
  function nRound() {
    if (N.over) return; N.raise = []; N.called = []; N.pos = 0; var order = []; for (var i = 0; i < N.n; i++) order.push((N.start + i) % N.n); N.order = order;
    var mx = 0; N.life.forEach(function (l) { mx += l; }); N.max = mx;
    for (var p = 1; p < N.n; p++) N.raise[p] = pickW([[0, 1], [1, 1.6], [2, 1]].filter(function (x) { return x[0] <= N.life[p]; }));
    A.draw('<h2>ニョッキ</h2><div class="rt"><h3>👍 ニョッキ(ゆびすま)</h3><div id="nst"></div><div id="nmain"></div><div class="rtm" id="nmsg"></div></div><button class="qb" id="nx">おわる</button>'); $('#nx').onclick = menu; nHead(); nPick();
  }
  function nHead() { $('#nst').innerHTML = N.life.map(function (l, p) { return '<div class="rtr"><span>' + NM[p] + (N.order[N.pos] === p && N.stage === 'call' ? ' ◀' : '') + '</span><span>' + (l ? '👍'.repeat(l) : '✋(すべて下げた)') + '</span></div>'; }).join(''); }
  function nMsg(t) { $('#nmsg').textContent = t; }
  function nPick() {
    N.stage = 'raise'; var me = N.life[0], h = '<p style="margin:4px 0">あなたは 親指を なん本 ニョッキ?(だれにも 見えない)</p><div style="text-align:center">'; for (var k = 0; k <= Math.min(2, me); k++) h += '<button class="rtb" data-k="' + k + '">' + (k ? '👍'.repeat(k) : '✊ 0本') + '</button>'; $('#nmain').innerHTML = h + '</div>'; nMsg('ラウンド開始! 先に決めよう。');
    Array.prototype.forEach.call(A.root().querySelectorAll('[data-k]'), function (b) { b.onclick = function () { Array.prototype.forEach.call(A.root().querySelectorAll('[data-k]'), function (x) { x.onclick = null; }); N.raise[0] = +b.dataset.k; nCall(); }; }); nHead();
  }
  function nCall() {
    N.stage = 'call'; nHead(); var who = N.order[N.pos];
    if (who !== 0) {
      var other = 0; N.life.forEach(function (l, p) { if (p !== who && l > 0) other += l; }); var est = N.raise[who] + Math.round(other * .55 + (Math.random() - .5) * 2), tries = 0;
      est = Math.max(0, Math.min(N.max, est)); while (N.called.indexOf(est) >= 0 && tries++ < 12) est = rnd(N.max + 1);
      nMsg(NM[who] + ' が 考えてる…'); $('#nmain').innerHTML = '<div style="text-align:center">' + nCalledHtml() + '</div>'; return later(function () { nSay(who, est); }, 900);
    }
    var h = '<p style="margin:4px 0">あなたの番。みんなの 親指の合計は?(あなたは ' + N.raise[0] + '本)</p><div style="text-align:center">'; for (var k = 0; k <= N.max; k++) h += '<button class="rtb" data-c="' + k + '"' + (N.called.indexOf(k) >= 0 ? ' disabled' : '') + '>' + k + '</button>';
    $('#nmain').innerHTML = nCalledHtml() + h + '</div><div style="text-align:center"><button class="rtb" id="nht">💡 ヒント</button></div>'; nMsg('合計は 0〜' + N.max + ' のどれか。いままでに 言われた数字は えらべません。');
    Array.prototype.forEach.call(A.root().querySelectorAll('[data-c]'), function (b) { b.onclick = function () { Array.prototype.forEach.call(A.root().querySelectorAll('[data-c]'), function (x) { x.onclick = null; }); nSay(0, +b.dataset.c); }; });
    $('#nht').onclick = function () { var o = 0; N.life.forEach(function (l, p) { if (p) o += l; }); var g = N.raise[0] + Math.round(o * .55); nMsg('💡 相手は 1人 平均 1本ぐらい。合計は ' + g + ' 前後が 出やすいよ。'); };
  }
  function nCalledHtml() { return N.called.length ? '<p style="margin:4px 0;color:#9ff">言われた数字: ' + N.called.map(function (c) { return c.n + '(' + NM[c.p] + ')'; }).join(' / ') + '</p>' : ''; }
  function nSay(who, v) {
    N.called.push({ n: v, p: who }); N.called.forEach(function (c) { /* 形式ととのえ */ }); var calledNums = N.called.map(function (c) { return c.n; });
    var total = 0; N.raise.forEach(function (r, p) { if (p < N.n) total += r; });
    $('#nmain').innerHTML = '<div class="rtbig">' + NM[who] + ': 「' + v + '!」</div>'; nMsg(NM[who] + ' が ' + v + ' と言った… ほんとうの合計は…');
    later(function () {
      var hit = v === total, h = N.raise.map(function (r, p) { return NM[p] + ' ' + (r ? '👍'.repeat(r) : '✊'); }).join('  /  ');
      $('#nmain').innerHTML = '<div class="rtbig">' + (hit ? '🎯' : '💨') + '</div><p style="text-align:center;margin:4px 0">' + esc(h) + '<br>合計 ' + total + ' 本</p>';
      if (hit) {
        N.life[who]--; nMsg(NM[who] + ' が あたり! 親指を 1本 下げる!'); nHead();
        if (N.life[who] <= 0) { N.over = true; var w = who === 0; if (w) xp(5); return later(function () { $('#nmain').innerHTML += '<div class="rtbig">' + (w ? '🏆' : '😢') + '</div><div style="text-align:center"><button class="rtb" id="nag">もう一回</button></div>'; nMsg(NM[who] + ' の 勝ち!'); $('#nag').onclick = function () { nStart(N.n); }; }, 600); }
        N.start = (N.start + 1) % N.n; return later(nRound, 1800);
      }
      N.pos++; if (N.pos >= N.n) { N.start = (N.start + 1) % N.n; nMsg('だれも あたらず。つぎの ラウンドへ。'); return later(nRound, 1800); }
      later(nCall, 1500);
    }, 1100);
  }
  window.HmtRetro = { start: function (api, which) { A = api; sty(); if (which === 'baseball') baseball(); else if (which === 'soccer') soccer(); else if (which === 'nyokki') nyokki(); else menu(); } };
})();
