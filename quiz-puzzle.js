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
  var OVCSS = '.zbg{position:fixed;left:0;top:0;right:0;bottom:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center;overflow:hidden;animation:zbin .4s ease-out;padding:20px;box-sizing:border-box;cursor:pointer;font-family:inherit}' +
    '.zbg.timeup{background:radial-gradient(120% 90% at 50% 30%,#ff7a3d 0%,#d9261c 55%,#6b0c0c 100%)}.zbg.over{background:radial-gradient(120% 90% at 50% 30%,#6a4bd6 0%,#2a1260 60%,#0e0626 100%)}' +
    '.zbg.win{background:radial-gradient(120% 90% at 50% 30%,#fff7b0 0%,#ffc83d 45%,#ff8a00 100%);color:#7a2a00}.zbg.lose{background:radial-gradient(120% 90% at 50% 30%,#4a5875 0%,#1c2540 60%,#080c1a 100%)}.zbg.draw{background:radial-gradient(120% 90% at 50% 30%,#7fe9d6 0%,#1e9e8c 60%,#0a4a42 100%)}' +
    '.zbg .zbi{font-size:clamp(56px,20vw,120px);line-height:1;animation:zbpop .7s ease-out}.zbg.timeup .zbi{animation:zbshake .5s linear 3}' +
    '.zbg .zbt{font-size:clamp(34px,11vw,80px);font-weight:900;line-height:1.15;white-space:nowrap;margin-top:8px;text-shadow:0 4px 0 rgba(0,0,0,.25),0 0 24px rgba(255,255,255,.35);animation:zbpop .6s ease-out}.zbg.win .zbt{text-shadow:0 4px 0 rgba(255,255,255,.7),0 0 30px #fff}' +
    '.zbg .zbe{font-size:clamp(16px,5vw,26px);font-weight:800;letter-spacing:.3em;opacity:.85;margin-top:4px}.zbg .zbs{font-size:clamp(24px,8vw,44px);font-weight:900;margin-top:18px}.zbg .zbc{position:absolute;bottom:max(24px,env(safe-area-inset-bottom,0px));font-size:16px;font-weight:800;opacity:.85;animation:zbbl 1.4s ease-in-out infinite}' +
    '.zbg.lose .zbi{animation:zbsink 1.2s ease-out forwards}.zsp{position:absolute;top:-10vh;pointer-events:none;animation:zfall linear infinite;text-shadow:0 0 8px rgba(255,255,255,.9)}' +
    '@keyframes zbin{0%{opacity:0}100%{opacity:1}}@keyframes zbpop{0%{transform:scale(.3);opacity:0}70%{transform:scale(1.15);opacity:1}100%{transform:scale(1)}}@keyframes zbshake{0%,100%{transform:rotate(0)}25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}@keyframes zbsink{0%{transform:translateY(-30px);opacity:0}100%{transform:translateY(0);opacity:1}}@keyframes zbbl{0%,100%{opacity:.35}50%{opacity:1}}' +
    '@keyframes zfall{0%{transform:translateY(0) rotate(0) scale(1);opacity:1}85%{opacity:1}100%{transform:translateY(125vh) rotate(540deg) scale(.7);opacity:0}}' +
    '#zcd{position:fixed;left:0;right:0;top:max(6px,env(safe-area-inset-top,0px));z-index:99998;display:flex;justify-content:center;pointer-events:none}#zcd b{display:flex;align-items:center;justify-content:center;min-width:92px;height:92px;padding:0 14px;border-radius:50%;background:#e11d2e;color:#fff;font-size:58px;font-weight:900;line-height:1;border:5px solid #fff;box-shadow:0 0 0 4px #e11d2e,0 8px 22px rgba(0,0,0,.45);animation:zcdp 1s ease-in-out infinite}' +
    '.zbg.win,.zbg.lose{background:#fff;color:#333}.zbg .zri img{display:block;width:min(88vw,50vh,520px);height:auto;animation:zbpop .7s ease-out}.zbg .zrc{font-size:clamp(24px,7vw,36px);font-weight:900;margin-top:2px}.zbg.win .zrc{color:#b86e00}.zbg.lose .zrc{color:#5b3d99}' +
    '.zbg .zrs{margin-top:6px;line-height:1.05;font-weight:900;animation:zbpop .8s ease-out .15s both}.zbg .zrs b{font-size:clamp(56px,19vw,104px)}.zbg .zrs small{font-size:.42em;margin-left:6px}.zbg.win .zrs{color:#d98a00;text-shadow:0 3px 0 #fff3c4,0 0 18px rgba(255,190,40,.55)}.zbg.lose .zrs{color:#6a4bd6;text-shadow:0 3px 0 #e6defa,0 0 18px rgba(106,75,214,.35)}' +
    '.zbg .zrt{margin-top:10px;padding:5px 18px;border-radius:99px;font-size:clamp(18px,5.4vw,26px);font-weight:900;background:rgba(0,0,0,.16);color:#fff}.zbg.win .zrt{background:#ffe9a8;color:#8a5200}.zbg.lose .zrt{background:#e3dcf7;color:#4a3590}.zbg.win .zbc,.zbg.lose .zbc{color:#777}' +
    '#qz #tpz .rot{background:#ffd23f;color:#5a3a00;box-shadow:0 0 12px 3px rgba(255,210,63,.85),0 4px 0 #b88a00;animation:rotglow 1.1s ease-in-out infinite}#qz #tpz .rot:active{background:#e6b800;animation:none;transform:translateY(3px);box-shadow:0 0 6px 1px rgba(255,210,63,.7)}@keyframes rotglow{0%,100%{box-shadow:0 0 8px 2px rgba(255,210,63,.6),0 4px 0 #b88a00}50%{box-shadow:0 0 24px 8px rgba(255,225,90,1),0 4px 0 #b88a00}}' +
    '.zpt{position:fixed;top:-8vh;z-index:99996;pointer-events:none;animation:zpetal linear forwards}@keyframes zpetal{0%{transform:translate(0,0) rotate(0);opacity:1}50%{transform:translate(34px,55vh) rotate(210deg)}100%{transform:translate(-24px,112vh) rotate(430deg);opacity:.85}}' +
    '.zbn{position:fixed;left:0;right:0;top:32%;z-index:99997;text-align:center;font-size:clamp(30px,10vw,60px);font-weight:900;color:#fff;text-shadow:0 0 12px #ff3d7f,0 0 28px #ffb300,0 4px 0 rgba(0,0,0,.35);pointer-events:none;animation:zbn 1.8s ease-out forwards}@keyframes zbn{0%{transform:scale(.3) rotate(-6deg);opacity:0}18%{transform:scale(1.2) rotate(2deg);opacity:1}70%{transform:scale(1);opacity:1}100%{transform:scale(1.05) translateY(-34px);opacity:0}}' +
    '#qz .gh.mu{animation:bz-mu .95s ease-in forwards;overflow:visible}#qz .gh.al{animation:bz-al 1.2s ease-in-out forwards;overflow:visible}#qz .gh.mu u,#qz .gh.al u{position:absolute;left:30%;top:30%;width:40%;height:40%;border-radius:50%;opacity:0;animation:bz-shard .9s ease-out forwards}' +
    '@keyframes bz-mu{0%{transform:scale(1) rotate(0);filter:brightness(1)}22%{transform:scale(1.4) rotate(-14deg);filter:brightness(2.2) hue-rotate(40deg);box-shadow:0 0 16px 4px currentColor}55%{transform:scale(1.1) rotate(200deg);filter:brightness(1.6) hue-rotate(160deg);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(0) rotate(720deg);filter:hue-rotate(320deg);opacity:0}}' +
    '@keyframes bz-al{0%{transform:scale(1);filter:brightness(1)}25%{transform:scale(1.25);filter:brightness(2.4) hue-rotate(90deg);box-shadow:0 0 18px 5px #fff}55%{transform:scale(1.15) rotate(180deg);filter:brightness(1.8) hue-rotate(220deg)}100%{transform:scale(0) rotate(540deg);filter:hue-rotate(360deg);opacity:0}}' +
    '#qz .bk i.pv{outline:3px solid #fff;outline-offset:-3px;position:relative;z-index:1;animation:bz-pv .45s ease-in-out infinite alternate}@keyframes bz-pv{from{filter:brightness(1.15);box-shadow:0 0 5px 1px #fff}to{filter:brightness(1.9);box-shadow:0 0 16px 5px #ffe27a}}#qz .pzc.shake{animation:bz-shake .4s}' +
    '@keyframes zcdp{0%{transform:scale(1.25)}60%{transform:scale(.95)}100%{transform:scale(1)}}';
  var FXCSS = '#qz .gh{position:absolute;border-radius:4px;pointer-events:none;z-index:5;will-change:transform,opacity}#qz .gh.f0{animation:bz-spiral .55s ease-in forwards}#qz .gh.f1{animation:bz-rise .45s ease-in forwards}#qz .gh.f2{animation:bz-bachin .3s ease-out forwards}#qz .gh.f3{animation:bz-smoke .55s ease-out forwards}#qz .gh.f4{animation:bz-pachin .3s ease-in forwards}#qz .gh.f5{animation:bz-spin .5s ease-in forwards}#qz .gh.big{animation:bz-big .75s ease-in forwards}#qz .gh.cb{animation:bz-cflash .75s ease-in-out forwards;overflow:visible}#qz .gh.cb u{position:absolute;left:30%;top:30%;width:40%;height:40%;border-radius:3px;opacity:0;animation:bz-shard .7s ease-out forwards}' +
    '@keyframes bz-cflash{0%{filter:brightness(1);transform:scale(1);opacity:1}22%{filter:brightness(2.4) saturate(1.4);transform:scale(1.15);box-shadow:0 0 16px 4px currentColor;opacity:1}45%{filter:brightness(1.6);transform:scale(.95);opacity:1}60%{opacity:0;transform:scale(.4)}100%{opacity:0;transform:scale(0)}}@keyframes bz-shard{0%,40%{opacity:0;transform:translate(0,0) scale(.6)}50%{opacity:1}100%{opacity:0;transform:translate(var(--sx),var(--sy)) rotate(260deg) scale(.2)}}' +
    '@keyframes bz-spiral{0%{transform:translate(0,0) rotate(0) scale(1);opacity:1}100%{transform:translate(var(--dx),var(--dy)) rotate(720deg) scale(0);opacity:0}}@keyframes bz-rise{0%{opacity:1}100%{transform:translateY(-90px) scale(.8);opacity:0}}' +
    '@keyframes bz-bachin{0%{transform:scale(1)}25%{transform:scale(1.5);opacity:1}100%{transform:scale(2.2);opacity:0}}@keyframes bz-smoke{0%{opacity:1}100%{transform:translateY(-34px) scale(1.7);opacity:0}}' +
    '@keyframes bz-pachin{0%{transform:scale(1)}40%{transform:scale(1.25)}100%{transform:scale(0);opacity:0}}@keyframes bz-spin{100%{transform:rotate(540deg) scale(0);opacity:0}}' +
    '@keyframes bz-big{0%{transform:scale(1)}40%{transform:scale(1.5) rotate(10deg)}100%{transform:translate(var(--dx),var(--dy)) scale(0) rotate(540deg);opacity:0}}' +
    '@keyframes bz-shake{0%,100%{transform:translate(0,0)}20%{transform:translate(-6px,3px)}40%{transform:translate(6px,-3px)}60%{transform:translate(-4px,-2px)}80%{transform:translate(4px,2px)}}#qz .bkw.shake{animation:bz-shake .35s}' +
    '@keyframes bz-chk{0%{transform:translate(-40px,0) scale(.4);opacity:0}15%{opacity:1;transform:translate(0,-18px) scale(1)}30%{transform:translate(calc(var(--cw,300px)*.2),0)}45%{transform:translate(calc(var(--cw,300px)*.4),-22px)}60%{transform:translate(calc(var(--cw,300px)*.6),0)}75%{transform:translate(calc(var(--cw,300px)*.8),-22px)}100%{transform:translate(calc(var(--cw,300px) + 20px),0) scale(.9);opacity:0}}#qz .chk{position:absolute;width:44px;height:44px;pointer-events:none;z-index:6;animation:bz-chk 1.5s ease-in-out forwards;will-change:transform,opacity}#qz .chk svg{width:100%;height:100%;overflow:visible}#qz .cbn{display:inline-block;padding:1px 9px;border-radius:99px;background:#ffe27a;color:#7a4a00;font-weight:800}' +
    '@keyframes bz-txt{0%{transform:translate(-50%,-50%) scale(.3);opacity:0}30%{transform:translate(-50%,-50%) scale(1.3);opacity:1}100%{transform:translate(-50%,-90%) scale(1);opacity:0}}#qz .bztxt{position:absolute;left:50%;top:50%;font-size:2.2em;font-weight:900;color:#ffe14a;text-shadow:0 0 6px #f0f,2px 2px 0 #c0392b;white-space:nowrap;animation:bz-txt .9s forwards;z-index:6;pointer-events:none}';
  var TL = [['なし', 0], ['1分', 60], ['2分', 120], ['3分', 180]], TM = 0, GT = 0;
  var COL = ['', '#ff5c7a', '#3fa9ff', '#4cd964', '#ffd23f', '#b46bff'];
  function $(s) { return A.root().querySelector(s); }
  function sty() { if (!document.getElementById('pzcss')) { var st = document.createElement('style'); st.id = 'pzcss'; st.textContent = CSS + FXCSS; document.head.appendChild(st); } if (!document.getElementById('pzcss2')) { var s2 = document.createElement('style'); s2.id = 'pzcss2'; s2.textContent = OVCSS; document.head.appendChild(s2); } }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* 保存できなくても あそべる */ } }
  var rng = Math.random, OPT = null, R = null;
  function seeded(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function clearT() { timers.forEach(function (t) { clearInterval(t); clearTimeout(t); }); timers = []; hideCd(); }
  /* 残り10秒: 画面の上に 大きく カウントダウン */
  function hideCd() { var e = document.getElementById('zcd'); if (e) e.remove(); }
  function cd(n) {
    if (n > 10 || n <= 0) { hideCd(); return; }
    var e = document.getElementById('zcd'); if (!e) { e = document.createElement('div'); e.id = 'zcd'; e.setAttribute('aria-live', 'assertive'); document.body.appendChild(e); }
    e.innerHTML = '<b>' + n + '</b>'; var b = e.firstChild; b.style.animation = 'none'; void b.offsetWidth; b.style.animation = '';
  }
  /* 結果を 画面いっぱいに: 時間切れ / ゲームオーバー / あなたの勝ち(キラキラ) / あなたの負け */
  function hideBig() { var e = document.getElementById('zbig'); if (e) e.remove(); }
  function fmtT(ms) { var t = Math.max(0, Math.round((ms || 0) / 1000)); return Math.floor(t / 60) + ':' + ('0' + (t % 60)).slice(-2); }
  var T0 = 0, LASTMS = 0;
  function bigResult(type, o) {
    o = o || {}; hideBig(); hideCd();
    var T = { timeup: ['時間切れ', 'TIME UP', '⏰'], over: ['ゲームオーバー', 'GAME OVER', '🧱'], win: ['あなたの勝ち!', 'WINNER', ''], lose: ['あなたの負け…', 'DEFEAT', ''], draw: ['ひきわけ', 'DRAW', '🤝'] }[type] || ['', '', ''];
    var d = document.createElement('div'); d.id = 'zbig'; d.className = 'zbg ' + type; d.setAttribute('role', 'alert');
    var gm = {}; try { gm = JSON.parse(localStorage.getItem('hmt_gmenu') || '{}') || {}; } catch (e) { gm = {}; }   // 絵は、管理システムの「画像変更」で入れられる(なければ、用意してある絵)
    var dflt = type === 'win' ? 'result-win.webp?v=1' : 'result-lose.webp?v=1', img = type === 'win' ? gm['結果・勝ち'] || dflt : type === 'lose' ? gm['結果・負け'] || dflt : '', pt = o.score != null ? o.score : '';
    if (img) {   // 勝ち・負け: 用意した絵に、得点と時間を かさねて 見せる
      d.innerHTML = '<div class="zri"><img src="' + img + '" alt="' + T[1] + '" onerror="if(this.getAttribute(\'data-f\')||this.src.indexOf(\'result-\')>=0){this.style.display=\'none\'}else{this.setAttribute(\'data-f\',1);this.src=\'' + dflt + '\'}"></div><div class="zrc">' + (o.title ? A.esc(o.title) : T[0]) + '</div>' + (pt !== '' ? '<div class="zrs"><b>' + pt + '</b><small>点</small></div>' : '') + (o.time ? '<div class="zrt">⏱ ' + o.time + '</div>' : '') + (o.ms ? '' : '<div class="zbc">タップで つづける</div>');
    } else {
      d.innerHTML = '<div class="zbi">' + T[2] + '</div><div class="zbt">' + (o.title ? A.esc(o.title) : T[0]) + '</div><div class="zbe">' + T[1] + '</div>' + (pt !== '' ? '<div class="zbs">' + pt + ' 点</div>' : '') + (o.time ? '<div class="zrt">⏱ ' + o.time + '</div>' : '') + (o.ms ? '' : '<div class="zbc">タップで つづける</div>');
    }
    document.body.appendChild(d); d.onclick = function () { hideBig(); if (o.done) o.done(); };
    if (o.ms) timers.push(setTimeout(function () { hideBig(); }, o.ms));
  }
  function ptpop(n) { banner('+' + n, 1300); }   // 点数の 数字だけ
  function banner(t, ms) { var e = document.createElement('div'); e.className = 'zbn'; e.textContent = t; document.body.appendChild(e); setTimeout(function () { e.remove(); }, ms || 1800); }
  var STYLE = 'blast', TIMEBY = [180, 120, 60];   // ブロック: スタイル(blast=積み上げブロック / tetris=落下ブロック)と、レベルごとの せいげん時間(秒)
  var PL = [['ゆっくり', 900], ['ふつう', 650], ['はやい', 420], ['ものすごく はやい', 250]], BL = [['かんたん', 0], ['ふつう', 1], ['むずかしい', 2]];
  var LVD = { bl: ['ゆっくり あそべます', 'ふつうの はやさです', 'はやくて ちょっと むずかしい'] };
  function lvPick(title, list, cur, key, go) {
    var top = '<h2 class="hph">' + title + '</h2>';
    try { localStorage.setItem('hmt_sel_plv' + key, String(Math.max(0, Math.min(list.length - 1, cur)))); } catch (e) { /* 無視 */ }
    var cols = [['#2c9a63', '#7be0a8'], ['#e08a2c', '#ffd08a'], ['#d9382c', '#ff9a8a'], ['#6a4bd6', '#b9a3ea']];
    window.HmtSel.show({ draw: A.draw, top: top, title: 'LEVEL SELECT', key: 'plv' + key, onBack: key === 'bl' ? stylePick : menu,
      items: list.map(function (l, i) { return { id: i, name: l[0], desc: ((LVD[key] || [])[i] || '') + (key === 'bl' ? ' ・ ⏱ せいげん ' + TIMEBY[i] / 60 + '分' : ''), vis: String(i + 1), c1: cols[i % 4][0], c2: cols[i % 4][1] }; }),
      onPick: function (i) { var o = load(); o[key] = +i; save(o); TM = key === 'bl' ? TIMEBY[+i] || 0 : 0; go(+i); } });
  }
  /* ブロックの スタイルを えらぶ */
  function stylePick() {
    clearT(); leave();
    var cur = load().sty === 'tetris' ? 1 : 0, svgB = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="5" width="38" height="38" rx="4" fill="rgba(255,255,255,.25)"/><g stroke="#fff" stroke-width="1"><rect x="8" y="8" width="8" height="8" rx="1.5" fill="#ff5c7a"/><rect x="18" y="8" width="8" height="8" rx="1.5" fill="#ff5c7a"/><rect x="28" y="8" width="8" height="8" rx="1.5" fill="#ff5c7a"/><rect x="8" y="18" width="8" height="8" rx="1.5" fill="#3fa9ff"/><rect x="18" y="28" width="8" height="8" rx="1.5" fill="#4cd964"/><rect x="28" y="28" width="8" height="8" rx="1.5" fill="#4cd964"/><rect x="28" y="38" width="8" height="5" rx="1.5" fill="#ffd23f" opacity=".0"/></g></svg>',
      svgT = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="3" width="38" height="42" rx="4" fill="rgba(255,255,255,.25)"/><g stroke="#fff" stroke-width="1"><rect x="18" y="6" width="8" height="8" rx="1.5" fill="#b46bff"/><rect x="10" y="14" width="8" height="8" rx="1.5" fill="#b46bff"/><rect x="18" y="14" width="8" height="8" rx="1.5" fill="#b46bff"/><rect x="26" y="14" width="8" height="8" rx="1.5" fill="#b46bff"/><rect x="8" y="35" width="8" height="8" rx="1.5" fill="#3fd0e0"/><rect x="16" y="35" width="8" height="8" rx="1.5" fill="#ffd23f"/><rect x="24" y="35" width="8" height="8" rx="1.5" fill="#ff5c7a"/><rect x="32" y="35" width="8" height="8" rx="1.5" fill="#4cd964"/></g></svg>';
    try { localStorage.setItem('hmt_sel_bstyle', String(cur)); } catch (e) { /* 無視 */ }
    var gm = {}; try { gm = JSON.parse(localStorage.getItem('hmt_gmenu') || '{}') || {}; } catch (e) { gm = {}; }   // 絵は、管理システムの「画像変更」で入れられる
    var show = function () { window.HmtSel.show({ draw: A.draw, top: '<h2 class="hph">ブロック組み立て</h2>', title: 'STYLE SELECT', key: 'bstyle', onBack: menu,
      items: [{ id: 'blast', name: '積み上げブロック', desc: '下の3つのブロックを 盤に おいて、同じ色を 1列 そろえて 消そう', vis: svgB, c1: '#e08a2c', c2: '#ffd08a', img: gm['積み上げブロック'] || '' }, { id: 'tetris', name: '落下ブロック', desc: '上から おちてくる ブロックを つんで、よこ1列 そろえて 消そう', vis: svgT, c1: '#6a4bd6', c2: '#b9a3ea', img: gm['落下ブロック'] || '' }],
      onPick: function (id) { STYLE = id === 'tetris' ? 'tetris' : 'blast'; var o = load(); o.sty = STYLE; save(o); lvPick('ブロック組み立て(むずかしさ)', BL, load().bl == null ? 1 : load().bl, 'bl', function (l) { modes('block', l); }); } }); };
    show();
    try {
      A.call('game_menu', {}).then(function (r) {
        var u = (r && r.urls) || {}; if (JSON.stringify(u) === JSON.stringify(gm)) return;
        try { localStorage.setItem('hmt_gmenu', JSON.stringify(u)); } catch (e) { /* 無視 */ }
        gm = u; var t = document.querySelector('#hsel .hst'); if (t && t.textContent === 'STYLE SELECT') show();
      }).catch(function () { /* 絵が読めなくても あそべる */ });
    } catch (e) { /* 無視 */ }
  }
  function menu() {   /* パズルのメニューは なくしました: GAMEの トップへ もどる */
    clearT(); leave(); A.hub();
  }
  function leave() { hideBig(); if (R) { R.leave(); R = null; } if (window.HmtMode) HmtMode.chatOff(); OPT = null; }
  function lvName(kind, lv) { return (kind === 'puyo' ? PL : BL)[lv][0]; }
  function play(kind, lv, opt) { hideBig(); GT = opt && opt.tm != null ? opt.tm : TM; if (kind === 'puyo') puyo(lv, opt); else if (STYLE === 'tetris') tetris(lv, opt); else block(lv, opt); }
  function title(kind, lv) { return (kind === 'puyo' ? 'ぽよぽよ' : STYLE === 'tetris' ? '落下ブロック' : '積み上げブロック') + '(' + lvName(kind, lv) + (TM ? '・' + TM / 60 + '分' : '') + ')'; }
  function modes(kind, lv) {
    clearT(); leave();
    HmtMode.pick(A, { title: title(kind, lv), game: kind === 'puyo' ? 'puyo' : 'block', back: function () { lvPick('ブロック組み立て(むずかしさ)', BL, load().bl == null ? 1 : load().bl, 'bl', function (l) { modes('block', l); }); },
      solo: { desc: 'ひとりで ハイスコアを めざす' }, hot: { desc: '1台を まわして、おなじ並びで スコアを きそう(2〜6人)' },
      net: { min: 2, max: 6, desc: '2〜6人。おなじ並びで 同時に あそんで 順位をきめる', cfgText: title(kind, lv) + ' ・ スコア対決',
        init: function (R0) { return { kind: kind, lv: lv, sty: STYLE, seed: 1 + Math.floor(Math.random() * 1e9), tm: TM, names: R0.players.slice(), scores: {}, round: 1 }; } },
      onSolo: function () { play(kind, lv); }, onHot: function () { hotSetup(kind, lv); }, onNet: function (rr) { netPlay(rr); } });
  }
  function rankHtml(names, sc) {
    var idx = names.map(function (n, i) { return i; }).sort(function (a, b) { return (sc[b] == null ? -1 : sc[b]) - (sc[a] == null ? -1 : sc[a]); });
    return '<div class="qc">' + idx.map(function (i, r) { return '<div class="prow" style="display:flex;justify-content:space-between;padding:4px 0"><span>' + (sc[i] == null ? '⏳' : (r + 1) + '位') + ' ' + A.esc(names[i]) + '</span><b>' + (sc[i] == null ? 'あそび中…' : sc[i] + ' 点') + '</b></div>'; }).join('') + '</div>';
  }
  function hotSetup(kind, lv) {
    var H = 2, nm = [];
    function keep() { Array.prototype.forEach.call(A.root().querySelectorAll('.hin'), function (e) { nm[+e.dataset.i] = e.value.trim(); }); }
    function paint() {
      var h = '<h2>' + title(kind, lv) + ' ・ みんなで</h2><div class="qc"><b>人数</b><div style="display:flex;gap:6px;align-items:center;margin:6px 0"><button class="qb" id="hm" style="width:56px;margin:0">−</button><b style="flex:1;text-align:center;font-size:1.5em">' + H + '人</b><button class="qb" id="hp" style="width:56px;margin:0">＋</button></div>';
      for (var i = 0; i < H; i++) h += '<input class="hin" data-i="' + i + '" maxlength="6" placeholder="プレイヤー' + (i + 1) + 'の名前" value="' + A.esc(nm[i] || '') + '" style="width:100%;box-sizing:border-box;min-height:44px;border-radius:10px;border:2px solid #d9d4c4;padding:4px 10px;margin:3px 0;font-size:16px">';
      A.draw(h + '<p class="qm">ぜんいん おなじ ならびで 1回ずつ あそんで、スコアで 順位を きめます。</p></div><button class="qb pri" id="hgo">はじめる</button><button class="qb" id="hbk">もどる</button>');
      $('#hm').onclick = function () { keep(); if (H > 2) H--; paint(); }; $('#hp').onclick = function () { keep(); if (H < 6) H++; paint(); }; $('#hbk').onclick = function () { modes(kind, lv); };
      $('#hgo').onclick = function () { keep(); var names = [], used = {}; for (var i = 0; i < H; i++) { var x = nm[i] || ('プレイヤー' + (i + 1)); while (used[x]) x += '2'; used[x] = 1; names.push(x); } hotRun(kind, lv, names, 1 + Math.floor(Math.random() * 1e9), []); };
    }
    paint();
  }
  function hotRun(kind, lv, names, seed, sc) {
    var i = sc.length; while (sc.length < names.length) sc.push(null); i = sc.findIndex(function (v) { return v == null; });
    if (i < 0) {
      A.draw('<h2>けっか</h2>' + rankHtml(names, sc) + '<button class="qb pri" id="zag">もういちど(あたらしい ならび)</button><button class="qb" id="zmn">おわる</button>');
      var top = Math.max.apply(null, sc), wn = names.filter(function (n, k) { return sc[k] === top; }); A.root().querySelector('h2').textContent = '🏆 ' + names[sc.indexOf(top)] + ' の かち!'; bigResult(wn.length > 1 ? 'draw' : 'win', { title: wn.length > 1 ? 'ひきわけ' : names[sc.indexOf(top)] + ' の勝ち!', score: top, time: fmtT((sc.tms || [])[sc.indexOf(top)]) });
      $('#zag').onclick = function () { hotRun(kind, lv, names, 1 + Math.floor(Math.random() * 1e9), []); }; $('#zmn').onclick = menu; return;
    }
    A.draw('<h2>' + title(kind, lv) + '</h2><div class="qc" style="text-align:center;font-weight:900;font-size:1.3em;line-height:1.6">📱 ' + A.esc(names[i]) + ' さんの 番です<br><small style="font-weight:600">スマホを わたしてね</small></div>' + (i ? rankHtml(names, sc) : '') + '<button class="qb pri" id="zgo">スタート</button><button class="qb" id="zmn">おわる</button>');
    $('#zmn').onclick = menu;
    $('#zgo').onclick = function () { play(kind, lv, { seed: seed, tm: TM, onEnd: function (score, ms) { sc[i] = score; (sc.tms = sc.tms || [])[i] = ms; hotRun(kind, lv, names, seed, sc); } }); };
  }
  function netPlay(rr) {
    R = rr; var my = R.my, round = 0, playing = false, shown = 0;
    HmtMode.chatOn(R, { quick: ['よろしく!', 'やった!', 'つぎは まけない', 'むずかしい…'] });
    function names() { return R.state.names || R.players; }
    function start() {
      var st = R.state; round = st.round; playing = true; STYLE = st.sty === 'tetris' ? 'tetris' : 'blast';
      play(st.kind, st.lv, { seed: st.seed, tm: st.tm || 0, onEnd: function (score) { playing = false; HmtMode.update(R, function (s) { s.scores[my] = score; }, 10).then(showRank); } });
    }
    function showRank() {
      if (playing || !R) return; var st = R.state, nms = names(), sc = nms.map(function (n, i) { return st.scores[i] == null ? null : st.scores[i]; }), all = sc.every(function (v) { return v != null; });
      var h = '<h2>' + title(st.kind, st.lv) + ' ・ ' + st.round + '回め</h2>' + rankHtml(nms, sc);
      if (all && shown !== st.round) { shown = st.round; var mx = Math.max.apply(null, sc), nw = sc.filter(function (v) { return v === mx; }).length; bigResult(sc[my] === mx ? (nw > 1 ? 'draw' : 'win') : 'lose', { score: sc[my] == null ? 0 : sc[my], time: fmtT(LASTMS) }); }
      if (all) h += '<p class="qm" style="text-align:center">🏆 ' + A.esc(nms[sc.indexOf(Math.max.apply(null, sc))]) + ' の かち!</p>';
      h += (all ? (my === 0 ? '<button class="qb pri" id="zag">もういちど(あたらしい ならび)</button>' : '<p class="qm">ホストが つぎへ すすめるのを まっています…</p>') : '<p class="qm">ぜんいんの 終わりを まっています…</p>') + '<button class="qb" id="zmn">おわる</button>';
      A.draw(h); $('#zmn').onclick = menu;
      if ($('#zag')) $('#zag').onclick = function () { HmtMode.update(R, function (s) { if (!s.names.every(function (n, i) { return s.scores[i] != null; })) return false; s.round++; s.seed = 1 + Math.floor(Math.random() * 1e9); s.scores = {}; }, 6).then(function () { if (R && R.state.round > round && !playing) start(); }); };
    }
    HmtMode.watch(R, function (r, err) {
      if (err) { A.toast('へやが きえました'); return menu(); }
      if (!R) return; if (R.state.round > round && !playing) return start(); showRank();
    });
    start();
  }
  var syncP = null;
  function addBest(k, sc) { var b = load(); if (sc > (b[k] || 0)) { b[k] = sc; save(b); try { var o = {}; o[k] = sc; syncP = A.call('game_sync', o).catch(function () { /* 順位に のらなくても あそべる */ }); } catch (e) { /* 無視 */ } return true; } return false; }
  /* ゲームオーバー画面(ブロック/ぽよぽよ共通): 点数・ベスト・ポイント・全会員の順位 */
  function overHtml(kind, score, nb, gain, timeUp, noRank) {
    var best = load()[kind] || score;
    return '<div class="qc zov" style="text-align:center;border:3px solid #e91e63;background:#fff5f8"><div style="font-size:1.6em;font-weight:900;letter-spacing:.06em;color:#c2185b">' + (timeUp ? 'TIME UP' : 'GAME OVER') + '</div><div style="font-size:.9em;font-weight:700">' + (timeUp ? 'じかんぎれ!' : 'ゲームオーバー') + '</div>' +
      '<div style="font-size:2.2em;font-weight:900;margin:2px 0">' + score + ' <small style="font-size:.45em">点</small></div>' + (nb ? '<div style="font-weight:800;color:#d81b60">🎉 ベスト更新!</div>' : '<div class="small">ベスト ' + best + ' 点</div>') +
      '<div style="margin:6px auto;display:inline-block;padding:3px 14px;border-radius:99px;background:#fff0c9;border:1px solid #e6c06a;font-weight:800;color:#8a5a00">ポイント +' + gain + '</div>' + (noRank ? '' : '<div id="zrk" class="small" style="margin-top:6px;text-align:left">順位を かくにん中…</div>') + '</div>';
  }
  function overRank(kind) {
    var box = $('#zrk'); if (!box) return;
    Promise.resolve(syncP).then(function () { return A.call('game_rank', {}); }).then(function (r) {
      var el = $('#zrk'); if (!el) return; var b = r && r.board && r.board[kind] || [], m = r && r.me && r.me[kind], medal = ['🥇', '🥈', '🥉'];
      var h = (m ? '<div style="text-align:center;font-weight:900;font-size:1.05em;margin-bottom:4px">LINE会員 ' + (m.of || r.total || '') + '人中 <span style="color:#d81b60;font-size:1.3em">' + m.rank + '</span> 位</div>' : '<div style="text-align:center" class="small">まだ 順位に のっていません</div>');
      h += b.slice(0, 5).map(function (x) { return '<div style="display:flex;justify-content:space-between;padding:2px 6px;border-radius:6px;' + (x.me ? 'background:#ffe3ec;font-weight:900' : '') + '"><span>' + (x.rank <= 3 ? medal[x.rank - 1] : x.rank + '位') + ' ' + A.esc(x.name) + (x.me ? '(あなた)' : '') + '</span><b>' + x.v + '点</b></div>'; }).join('');
      var px = r && r.me && r.me.xp; if (px) h += '<div style="text-align:center;margin-top:4px" class="small">ポイント合計 ' + px.v + '(' + px.rank + '位)</div>';
      el.innerHTML = h;
    }).catch(function () { var el = $('#zrk'); if (el) el.innerHTML = '<div style="text-align:center">(ランキングに つながりませんでした)</div>'; });
  }

  /* ============ ぽよぽよ ============ */
  var W = 6, H = 12, CS = 40;
  function puyo(lv, opt) {
    OPT = opt || null; rng = opt && opt.seed != null ? seeded(opt.seed) : Math.random; clearT(); lv = lv == null ? (load().pl == null ? 1 : load().pl) : lv; var speedMs = PL[lv][1];
    var g = [], i, j, cur = null, nxt = null, score = 0, chain = 0, busy = false, over = false, speed = speedMs, ctx;
    for (i = 0; i < H; i++) { g.push([0, 0, 0, 0, 0, 0]); }
    A.draw('<h2>ぽよぽよ(' + PL[lv][0] + ')</h2><div class="pzh"><span id="zs">0 点</span><span id="zc"></span><span id="zn"></span><span id="ztm"></span></div><canvas class="pzc" id="pcv" width="' + W * CS + '" height="' + H * CS + '"></canvas>' +
      '<div class="pzp"><button id="zl" aria-label="ひだり">◀</button><button id="zr" aria-label="みぎ">▶</button><button id="zt" aria-label="まわす">⟳</button><button id="zd" aria-label="した">▼</button></div><p class="qm" style="margin:2px 0">同じ色を 4つ以上 くっつけると 消えるよ。(画面を タップでも まわせます)</p><button class="qb" id="zx">おわる</button>');
    ctx = $('#pcv').getContext('2d');
    function rnd() { return 1 + Math.floor(rng() * 4); }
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
    function blob(c, r, k) { blobXY(c * CS + CS / 2, r * CS + CS / 2, k); }
    function blobXY(x, y, k) {
      var R = CS / 2 - 3; k = Math.abs(k);
      ctx.fillStyle = COL[k]; ctx.beginPath(); ctx.arc(x, y + 2, R, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(x - R / 3, y - R / 3, R / 4, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - 6, y + 2, 5, 0, 7); ctx.arc(x + 6, y + 2, 5, 0, 7); ctx.fill(); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(x - 6, y + 3, 2.5, 0, 7); ctx.arc(x + 6, y + 3, 2.5, 0, 7); ctx.fill();
    }
    function nextShow() { $('#zn').textContent = 'つぎ ' + ['', '🔴', '🔵', '🟢', '🟡'][nxt.a] + ['', '🔴', '🔵', '🟢', '🟡'][nxt.b]; }
    function spawn() {
      if (over) return; cur = nxt || mk(); nxt = mk(); nextShow();
      if (!free(cur)) { over = true; cur = null; draw(); end(); }
    }
    function end() {
      clearT(); var nb = addBest('puyo', score), gain = Math.min(10, Math.floor(score / 300)); try { if (A.addXp) A.addXp(gain); } catch (e) { /* 無視 */ }
      ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(0, H * CS / 2 - 50, W * CS, 100); ctx.fillStyle = '#fff'; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(GT && tleft <= 0 ? 'じかんぎれ!' : 'ゲームオーバー', W * CS / 2, H * CS / 2); ctx.font = '16px sans-serif'; ctx.fillText(score + '点' + (nb ? '  ベスト更新!' : ''), W * CS / 2, H * CS / 2 + 28);
      var pv = document.createElement('div'); pv.innerHTML = overHtml('puyo', score, nb, gain, GT && tleft <= 0, !!opt); $('#zx').parentNode.insertBefore(pv, $('#zx')); var b = document.createElement('button'); b.className = 'qb pri'; b.textContent = 'もういちど'; b.onclick = function () { puyo(lv); }; if (opt) { b.style.display = 'none'; timers.push(setTimeout(function () { opt.onEnd(score, LASTMS); }, 1800)); } else overRank('puyo'); $('#zx').parentNode.insertBefore(b, $('#zx')); try { pv.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* 無視 */ }
    }
    function gravity() { var moved = false; for (j = 0; j < W; j++) for (i = H - 2; i >= 0; i--) { if (g[i][j] && !g[i + 1][j]) { var r = i; while (r + 1 < H && !g[r + 1][j]) { g[r + 1][j] = g[r][j]; g[r][j] = 0; r++; } moved = true; } } return moved; }
    function groups() {
      var seen = {}, out = []; for (i = 0; i < H; i++) for (j = 0; j < W; j++) { if (!g[i][j] || seen[i + ',' + j]) continue; var k = g[i][j], st = [[i, j]], gp = []; seen[i + ',' + j] = 1;
        while (st.length) { var p = st.pop(); gp.push(p); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var y = p[0] + d[0], x = p[1] + d[1]; if (y >= 0 && y < H && x >= 0 && x < W && g[y][x] === k && !seen[y + ',' + x]) { seen[y + ',' + x] = 1; st.push([y, x]); } }); }
        if (gp.length >= 4) out.push(gp); }
      return out;
    }
    function blobT(x, y, k, o) { ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(1, o.a == null ? 1 : o.a)); ctx.translate(x, y); if (o.r) ctx.rotate(o.r); var sc = Math.max(0, o.s == null ? 1 : o.s); ctx.scale(sc, sc); blobXY(0, 0, k); ctx.restore(); }
    function spark(x, y, r, col, a) { ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(1, a)); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, Math.max(0.5, r), 0, 7); ctx.fill(); ctx.restore(); }
    /* 消えるときの 動き: 0=うずまき 1=上に のぼる 2=バチん 3=もくもく 4=パチん 5=回転 / 大きく消したときは とくべつ(ドカーン) */
    function anim(cells, big, done) {
      var dur = big ? 700 : 450, t0 = Date.now(), cx = W * CS / 2, cy = H * CS / 2;
      (function frame() {
        if (!$('#pcv')) return; var t = Math.min(1, (Date.now() - t0) / dur); ctx.save();
        if (big) ctx.translate((Math.random() - .5) * 8 * (1 - t), (Math.random() - .5) * 8 * (1 - t));
        draw();
        cells.forEach(function (o, ci) {
          var x = o.c * CS + CS / 2, y = o.r * CS + CS / 2, k = o.k, f = big ? 6 : o.fx, i2;
          if (f === 0) { var ang = t * Math.PI * 4, dx = x - cx, dy = y - cy, d = 1 - t; blobT(cx + (dx * Math.cos(ang) - dy * Math.sin(ang)) * d, cy + (dx * Math.sin(ang) + dy * Math.cos(ang)) * d, k, { s: 1 - t * .7, a: 1 - t * .5, r: ang }); }
          else if (f === 1) blobT(x, y - t * t * H * CS * .7, k, { a: 1 - t, s: 1 - .3 * t });
          else if (f === 2) { if (t < .25) { blobT(x, y, k, { s: 1 + t / .25 * .7 }); spark(x, y, CS * .6 * t / .25, 'rgba(255,255,255,.8)', 1 - t / .25 * .3); } else { var u = (t - .25) / .75; for (i2 = 0; i2 < 5; i2++) spark(x + Math.cos(i2 * 1.257) * u * CS * 1.4, y + Math.sin(i2 * 1.257) * u * CS * 1.4, 5 * (1 - u), COL[k], 1 - u); } }
          else if (f === 3) { blobT(x, y, k, { a: 1 - t * 1.4, s: 1 + t * .3 }); for (i2 = 0; i2 < 2; i2++) spark(x + (i2 - .5) * 12, y - t * 44 - i2 * 7, 8 + t * 16, 'rgba(210,210,220,.7)', .55 * (1 - t)); }
          else if (f === 4) { blobT(x, y, k, { s: 1 - t * 2.5 }); ctx.save(); ctx.globalAlpha = 1 - t; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, CS * .3 + t * CS * .9, 0, 7); ctx.stroke(); ctx.restore(); }
          else if (f === 5) blobT(x, y, k, { r: t * Math.PI * 6, s: 1 - t, a: 1 - t * .5 });
          else { if (t < .3) blobT(x, y, k, { s: 1 + t * 2 }); else { var u2 = (t - .3) / .7; for (i2 = 0; i2 < 6; i2++) spark(x + Math.cos(i2 * 1.047 + ci) * u2 * CS * 3.2, y + Math.sin(i2 * 1.047 + ci) * u2 * CS * 3.2, 6 * (1 - u2), COL[1 + (i2 + ci) % 4], 1 - u2); } }
        });
        if (big) { if (t < .25) { ctx.fillStyle = 'rgba(255,255,255,' + (.7 * (1 - t / .25)) + ')'; ctx.fillRect(0, 0, W * CS, H * CS); } ctx.fillStyle = '#ffe14a'; ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 5; ctx.font = 'bold ' + Math.round(24 + 4 * Math.sin(t * 9)) + 'px sans-serif'; ctx.textAlign = 'center'; ctx.globalAlpha = 1 - Math.max(0, t - .7) / .3; ctx.strokeText('ドカーン! +100', cx, cy); ctx.fillText('ドカーン! +100', cx, cy); }
        ctx.restore(); if (t < 1) timers.push(setTimeout(frame, 33)); else done();
      })();
    }
    function resolve() {
      busy = true; gravity(); draw();
      var gs = groups();
      if (!gs.length) { chain = 0; $('#zc').textContent = ''; busy = false; spawn(); draw(); return; }
      chain++; var n = 0, cells = []; gs.forEach(function (gp) { var fx = Math.floor(Math.random() * 6); n += gp.length; gp.forEach(function (p) { cells.push({ r: p[0], c: p[1], k: g[p[0]][p[1]], fx: fx }); g[p[0]][p[1]] = 0; }); });
      var big = n >= 8; score += n * 10 * Math.max(1, (chain - 1) * 8 + (n > 4 ? n - 4 : 0)) + (big ? 100 : 0); $('#zs').textContent = score + ' 点'; $('#zc').textContent = big ? '💥 +100 ボーナス!' : chain > 1 ? chain + ' れんさ!' : '';
      anim(cells, big, resolve);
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
    var tleft = GT; function tshow() { var e = $('#ztm'); if (e && GT) e.textContent = '⏱ ' + Math.floor(tleft / 60) + ':' + ('0' + (tleft % 60)).slice(-2); }
    if (GT) { tshow(); var tv = setInterval(function () { if (!$('#pcv') || over) { clearInterval(tv); return; } tleft--; tshow(); if (tleft <= 0) { clearInterval(tv); over = true; cur = null; draw(); end(); } }, 1000); timers.push(tv); }
    A._pz = { g: g, get cur() { return cur; }, down: down, move: move, turn: turn };
  }

  /* ============ ブロック組み立て ============ */
  var SH = [[[1]], [[1, 1]], [[1, 1, 1]], [[1, 1, 1, 1]], [[1], [1]], [[1], [1], [1]], [[1, 1], [1, 1]], [[1, 1, 1], [1, 1, 1], [1, 1, 1]], [[1, 0], [1, 0], [1, 1]], [[0, 1], [0, 1], [1, 1]], [[1, 1, 1], [1, 0, 0], [1, 0, 0]], [[1, 1], [1, 0]], [[1, 1], [0, 1]], [[1, 1, 0], [0, 1, 1]], [[0, 1, 1], [1, 1, 0]], [[1, 1, 1], [0, 1, 0]], [[1, 1, 1, 1, 1]]];
  function block(lv, opt) {
    OPT = opt || null; T0 = Date.now(); rng = opt && opt.seed != null ? seeded(opt.seed) : Math.random; clearT(); lv = lv == null ? (load().bl == null ? 1 : load().bl) : lv; var pool = SH.filter(function (s, i) { return lv === 0 ? i < 7 || i === 11 || i === 12 : lv === 1 ? true : i >= 3; }); var N = 8, nc = 5, grid = [], pcs = [], score = 0, i, j, over = false, combo = 0, cell = 40, drag = null;
    for (i = 0; i < N; i++) { grid.push([0, 0, 0, 0, 0, 0, 0, 0]); }
    A.draw('<h2>積み上げブロック(' + BL[lv][0] + ')</h2><div class="pzh"><span id="zs">0 点</span><span id="zc"></span><span id="ztm"></span></div><div class="bkw" id="bkw" style="position:relative;max-width:380px;margin:0 auto"><div class="bk" id="bk"></div><div id="bfx" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none"></div></div><div class="btray" id="btray"></div><p class="qm" style="margin:2px 0">下のブロックを ドラッグして 盤に おこう。<b>ブロックを ちょんと タップすると 回転</b>します。<b>たて・よこ 1列 すきまなく</b> 埋まると 消えます(色は かんけいなし)。ブロックを 持ちあげると、消える列が 光ります。つづけて 消すと <b>コンボ(ひよこ)で 1.5倍</b>!</p><div id="bend"></div><button class="qb" id="zx">おわる</button>');
    $('#zx').onclick = menu;
    function refill() { pcs = []; for (var k = 0; k < 3; k++) pcs.push({ s: pool[Math.floor(rng() * pool.length)], c: 1 + Math.floor(rng() * nc), used: false }); }
    function fits(s, r, c) { for (var y = 0; y < s.length; y++) for (var x = 0; x < s[0].length; x++) if (s[y][x]) { var rr = r + y, cc = c + x; if (rr < 0 || rr >= N || cc < 0 || cc >= N || grid[rr][cc]) return false; } return true; }
    function rotS(s) { var h = s.length, w = s[0].length, n = []; for (var x = 0; x < w; x++) { var row = []; for (var y = h - 1; y >= 0; y--) row.push(s[y][x]); n.push(row); } return n; }
    function canAny() { return pcs.some(function (p) { if (p.used) return false; var s = p.s; for (var k = 0; k < 4; k++) { for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (fits(s, r, c)) return true; s = rotS(s); } return false; }); }
    function paint(prev, ok, hl, pc) {
      var h = ''; for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) { var v = grid[r][c], cl = v ? 'f' : '', st = v ? ' style="background:' + COL[v] + '"' : ''; if (prev && prev[r + ',' + c]) { cl += ok ? ' ok' : ''; if (!v) st = ' style="background:' + (ok ? 'rgba(255,235,59,.55)' : 'rgba(255,80,80,.35)') + '"'; } if (hl && hl[r + ',' + c]) { cl += ' pv f'; if (!v) st = ' style="background:' + COL[pc] + '"'; } h += '<i class="' + cl + '"' + st + ' data-r="' + r + '" data-c="' + c + '"></i>'; }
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
      var lines = rows.length + cols.length, gh = {}; rows.forEach(function (rr) { for (j = 0; j < N; j++) gh[rr + ',' + j] = { r: rr, c: j, v: grid[rr][j], f: rr }; }); cols.forEach(function (cc) { for (j = 0; j < N; j++) if (!gh[j + ',' + cc]) gh[j + ',' + cc] = { r: j, c: cc, v: grid[j][cc], f: 10 + cc }; });
      rows.forEach(function (rr) { for (j = 0; j < N; j++) grid[rr][j] = 0; }); cols.forEach(function (cc) { for (j = 0; j < N; j++) grid[j][cc] = 0; });
      var big = lines >= 3, empty = lines > 0 && grid.every(function (r0) { return r0.every(function (v) { return !v; }); });
      combo = lines ? combo + 1 : 0; var gain = n + lines * 10 * lines + (big ? 100 : 0) + (empty ? 100 : 0), cmb = lines && combo > 1; if (cmb) gain = Math.round(gain * 1.5) + combo * 5; score += gain; $('#zs').textContent = score + ' 点'; $('#zc').innerHTML = lines ? ('+' + gain + (cmb ? ' <span class="cbn">🐥 コンボ ' + combo + ' ・ 1.5倍</span>' : '')) : (combo === 0 && score ? '' : '');
      if (pcs.every(function (q) { return q.used; })) refill();
      paint(); tray(); if (lines) { ghosts(gh, big, empty); ptpop(gain); } if (cmb) chicks(combo);
      if (!canAny()) finish();
    }
    /* 消えるときの 動き: うずまき / 上に のぼる / バチん / もくもく / パチん / 回転(ラインごとに ランダム)。2列いじょう 同時なら とくべつ(ドカーン) */
    function ghosts(gh, big, empty) {
      var fx = $('#bfx'), bk = $('#bk'); if (!fx || !bk) return; var cs = bk.children, bw = bk.offsetWidth, ch = bk.offsetHeight, out = '', tier = empty ? 'al' : big ? 'mu' : 'n';
      Object.keys(gh).forEach(function (key) { var o = gh[key], el = cs[o.r * N + o.c]; if (!el) return;
        var dx = bw / 2 - (el.offsetLeft + el.offsetWidth / 2), dy = ch / 2 - (el.offsetTop + el.offsetHeight / 2), dist = Math.abs(o.r - 3.5) + Math.abs(o.c - 3.5);
        var d = tier === 'al' ? (o.r + o.c) * 55 : tier === 'mu' ? dist * 40 : (o.f < 10 ? o.c : o.r) * 40, sh = '', ns = tier === 'n' ? 4 : 6;
        for (var q = 0; q < ns; q++) sh += '<u style="background:' + (tier === 'al' ? 'hsl(' + Math.floor(Math.random() * 360) + ',95%,62%)' : COL[o.v]) + ';--sx:' + ((q % 2 ? 1 : -1) * (14 + Math.random() * (tier === 'n' ? 22 : 40))).toFixed(0) + 'px;--sy:' + ((q % 3 ? -1 : 1) * (14 + Math.random() * (tier === 'n' ? 22 : 40))).toFixed(0) + 'px;animation-delay:' + (d + 0) + 'ms"></u>';
        out += '<b class="gh ' + (tier === 'n' ? 'cb' : tier) + '" style="color:' + COL[o.v] + ';left:' + el.offsetLeft + 'px;top:' + el.offsetTop + 'px;width:' + el.offsetWidth + 'px;height:' + el.offsetHeight + 'px;background:' + COL[o.v] + ';--dx:' + dx + 'px;--dy:' + dy + 'px;animation-delay:' + d + 'ms">' + sh + '</b>'; });
      Array.prototype.forEach.call(fx.querySelectorAll('.gh,.bztxt'), function (e) { e.remove(); }); fx.insertAdjacentHTML('beforeend', out); var w = $('#bkw'); if (tier !== 'n' && w) { w.classList.remove('shake'); void w.offsetWidth; w.classList.add('shake'); }
      
      timers.push(setTimeout(function () { var f2 = $('#bfx'); if (f2) Array.prototype.forEach.call(f2.querySelectorAll('.gh,.bztxt'), function (e) { e.remove(); }); }, tier === 'n' ? 1400 : 2200));
    }
    /* コンボ(2回いじょう れんぞくで 消す): ひよこが ぴょんぴょん とんでいく。この回の 点数は 1.5倍 */
    var CHICK = '<svg viewBox="0 0 44 44"><ellipse cx="22" cy="40" rx="11" ry="2.4" fill="rgba(0,0,0,.18)"/><path d="M16 35 l-2 5 M22 36 l0 5 M28 35 l2 5" stroke="#f08a1c" stroke-width="2.2" stroke-linecap="round"/><circle cx="22" cy="22" r="16" fill="#ffd84a"/><ellipse cx="7" cy="25" rx="4.5" ry="7" fill="#f6c126" transform="rotate(14 7 25)"/><ellipse cx="37" cy="25" rx="4.5" ry="7" fill="#f6c126" transform="rotate(-14 37 25)"/><path d="M19 7 q-1 -5 2 -6 M23 6 q1 -5 4 -5" stroke="#f6c126" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="15" cy="26" r="2.6" fill="#ffb09a" opacity=".7"/><circle cx="29" cy="26" r="2.6" fill="#ffb09a" opacity=".7"/><circle cx="16" cy="19" r="2.2" fill="#222"/><circle cx="28" cy="19" r="2.2" fill="#222"/><polygon points="19,23 25,23 22,28" fill="#f08a1c"/></svg>';
    function chicks(cb) {
      var fx = $('#bfx'), bk = $('#bk'); if (!fx || !bk) return; var n = Math.min(Math.max(cb - 1, 1), 5), out = '';
      for (var k = 0; k < n; k++) out += '<div class="chk" style="left:' + (4 + k * 6) + 'px;top:' + (18 + (k % 3) * 38 + 80 * (k % 2)) + 'px;--cw:' + Math.max(160, bk.offsetWidth - 60) + 'px;animation-delay:' + (k * 160) + 'ms">' + CHICK + '</div>';
      fx.insertAdjacentHTML('beforeend', out); timers.push(setTimeout(function () { var f2 = $('#bfx'); if (f2) Array.prototype.forEach.call(f2.querySelectorAll('.chk'), function (e) { e.remove(); }); }, 1500 + n * 170));
    }
    var fin = false;
    function finish() {
      if (fin) return; fin = true; over = true; hideCd(); LASTMS = Date.now() - T0; bigResult(tleft0 && tleft <= 0 ? 'timeup' : 'over', { score: score, time: fmtT(LASTMS), ms: opt ? 1700 : 0 }); var nb = addBest('block', score), gain = Math.min(10, Math.floor(score / 100)); try { if (A.addXp) A.addXp(gain); } catch (e) { /* 無視 */ }
      $('#bend').innerHTML = overHtml('block', score, nb, gain, tleft0 && tleft <= 0, !!opt) + '<button class="qb pri" id="zag">もういちど</button>'; $('#zag').onclick = function () { block(lv); }; if (!opt) overRank('block'); try { $('#bend').scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* 無視 */ }
      if (opt) { $('#zag').style.display = 'none'; timers.push(setTimeout(function () { opt.onEnd(score, LASTMS); }, 1800)); }
    }
    var tleft0 = GT, tleft = GT; function tshow() { var e = $('#ztm'); if (e && GT) e.textContent = '⏱ ' + Math.floor(tleft / 60) + ':' + ('0' + (tleft % 60)).slice(-2); cd(GT && !over ? tleft : 99); }
    if (GT) { tshow(); var tv = setInterval(function () { if (!$('#bk') || over) { clearInterval(tv); return; } tleft--; tshow(); if (tleft <= 0) { clearInterval(tv); finish(); } }, 1000); timers.push(tv); }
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
      drag.gp = gp; drag.ok = ok; var hl = null; if (ok) { var g2 = grid.map(function (rw) { return rw.slice(); }); for (y = 0; y < s.length; y++) for (x = 0; x < s[0].length; x++) if (s[y][x]) g2[gp.r + y][gp.c + x] = 1; hl = {}; for (var q = 0; q < N; q++) { if (g2[q].every(function (z) { return z; })) for (var w2 = 0; w2 < N; w2++) hl[q + ',' + w2] = 1; var fullc = true; for (var w3 = 0; w3 < N; w3++) if (!g2[w3][q]) fullc = false; if (fullc) for (var w4 = 0; w4 < N; w4++) hl[w4 + ',' + q] = 1; } }
      paint(pv, ok, hl, drag.p.c);
    }
    root.addEventListener('pointermove', function (e) { if (drag) { mv(e); e.preventDefault(); } }, { passive: false });
    function rot(p) { p.s = rotS(p.s); }
    function up() { if (!drag) return; var d = drag; drag = null; d.g.remove(); if (!d.moved) { rot(d.p); paint(); tray(); return; } if (d.ok) place(d.p, d.gp.r, d.gp.c); else paint(); }
    root.addEventListener('pointerup', up); root.addEventListener('pointercancel', function () { if (drag) { drag.g.remove(); drag = null; paint(); } });
    refill(); paint(); tray();
    A._bz = { grid: grid, pcs: function () { return pcs; }, place: place, fits: fits };
  }

  /* ============ テトリス風(上から おちてくる ブロック) ============ */
  var TS = [[[1, 1, 1, 1]], [[1, 1], [1, 1]], [[0, 1, 0], [1, 1, 1]], [[0, 1, 1], [1, 1, 0]], [[1, 1, 0], [0, 1, 1]], [[1, 0, 0], [1, 1, 1]], [[0, 0, 1], [1, 1, 1]]], TC = ['', '#3fd0e0', '#ffd23f', '#b46bff', '#4cd964', '#ff5c7a', '#3fa9ff', '#ff9f43'];
  function tetris(lv, opt) {
    OPT = opt || null; T0 = Date.now(); rng = opt && opt.seed != null ? seeded(opt.seed) : Math.random; clearT(); hideBig(); lv = lv == null ? (load().bl == null ? 1 : load().bl) : lv;
    var TW = 10, TH = 16, CZ = 28, g = [], i, j, cur = null, nxt = null, score = 0, lines = 0, over = false, busy = false, fin = false, parts = [], flash = null, speed = BL[lv] ? PL[lv][1] : 650, gt = 0, ctx;
    for (i = 0; i < TH; i++) { var row = []; for (j = 0; j < TW; j++) row.push(0); g.push(row); }
    A.draw('<h2>落下ブロック(' + BL[lv][0] + ')</h2><div class="pzh"><span id="zs">0 点</span><span id="zc"></span><span id="zn"></span><span id="ztm"></span></div><canvas class="pzc" id="tcv" width="' + TW * CZ + '" height="' + TH * CZ + '" style="width:min(100%,' + TW * CZ + 'px);height:auto"></canvas>' +
      '<div class="pzp" id="tpz"><button id="zl" aria-label="ひだり">◀</button><button id="zr" aria-label="みぎ">▶</button><button id="zt" class="rot" aria-label="まわす">⟳</button><button id="zd" aria-label="した">▼</button><button id="zh" aria-label="いっきに おとす">⏬</button></div><p class="qm" style="margin:2px 0">よこ 1列 すきまなく そろうと 消えます(いちどに 4列まで)。消えると、上の ブロックが 下に おちてきます。画面を タップで まわす・よこに スワイプで うごかす。⏬ で いっきに おとします。</p><div id="bend"></div><button class="qb" id="zx">おわる</button>');
    ctx = $('#tcv').getContext('2d');
    function rotM(m) { var h = m.length, w = m[0].length, n = []; for (var x = 0; x < w; x++) { var r = []; for (var y = h - 1; y >= 0; y--) r.push(m[y][x]); n.push(r); } return n; }
    function mk() { var t = Math.floor(rng() * 7); return { t: t + 1, m: TS[t].map(function (r) { return r.slice(); }), r: 0, c: 0 }; }
    function fits(m, r, c) { for (var y = 0; y < m.length; y++) for (var x = 0; x < m[0].length; x++) if (m[y][x]) { var rr = r + y, cc = c + x; if (cc < 0 || cc >= TW || rr >= TH || (rr >= 0 && g[rr][cc])) return false; } return true; }
    function cell(x, y, k, a) { ctx.globalAlpha = a == null ? 1 : a; ctx.fillStyle = TC[k]; ctx.fillRect(x * CZ + 1, y * CZ + 1, CZ - 2, CZ - 2); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x * CZ + 1, y * CZ + 1, CZ - 2, 5); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(x * CZ + 1, y * CZ + CZ - 6, CZ - 2, 5); ctx.globalAlpha = 1; }
    function draw() {
      ctx.fillStyle = '#1b1633'; ctx.fillRect(0, 0, TW * CZ, TH * CZ); ctx.strokeStyle = 'rgba(255,255,255,.06)';
      for (i = 1; i < TW; i++) { ctx.beginPath(); ctx.moveTo(i * CZ, 0); ctx.lineTo(i * CZ, TH * CZ); ctx.stroke(); } for (i = 1; i < TH; i++) { ctx.beginPath(); ctx.moveTo(0, i * CZ); ctx.lineTo(TW * CZ, i * CZ); ctx.stroke(); }
      for (i = 0; i < TH; i++) for (j = 0; j < TW; j++) if (g[i][j]) { if (flash && flash.rows.indexOf(i) >= 0) { cell(j, i, g[i][j]); ctx.fillStyle = flash.multi ? 'hsla(' + Math.floor((j * 36 + flash.n * 70) % 360) + ',95%,60%,.8)' : 'rgba(255,255,255,' + (0.35 + 0.5 * Math.abs(Math.sin(flash.n))) + ')'; ctx.fillRect(j * CZ, i * CZ, CZ, CZ); } else cell(j, i, g[i][j]); }
      if (cur && !flash) { var gr = cur.r; while (fits(cur.m, gr + 1, cur.c)) gr++; if (gr !== cur.r) for (var y = 0; y < cur.m.length; y++) for (var x = 0; x < cur.m[0].length; x++) if (cur.m[y][x]) cell(cur.c + x, gr + y, cur.t, .22);   // おちる場所の かげ
        for (y = 0; y < cur.m.length; y++) for (x = 0; x < cur.m[0].length; x++) if (cur.m[y][x] && cur.r + y >= 0) cell(cur.c + x, cur.r + y, cur.t); }
      parts.forEach(function (p) { ctx.globalAlpha = Math.max(0, p.l / 26); ctx.fillStyle = p.k; ctx.fillRect(p.x, p.y, p.s, p.s); }); ctx.globalAlpha = 1;
    }
    function nextShow() { var e = $('#zn'); if (e && nxt) e.textContent = 'つぎ ' + ['', '▬', '■', '⊥', 'S', 'Z', 'J', 'L'][nxt.t]; }
    function spawn() {
      if (over) return; cur = nxt || mk(); nxt = mk(); cur.r = 0; cur.c = Math.floor((TW - cur.m[0].length) / 2); nextShow();
      if (!fits(cur.m, cur.r, cur.c)) { over = true; cur = null; draw(); end(false); }
    }
    function sched() { clearTimeout(gt); gt = setTimeout(function () { if (!$('#tcv') || over) return; if (!busy && cur) down(); sched(); }, Math.max(140, speed - lines * 12)); timers.push(gt); }
    function pop(rows) {   // 1列: パーン!と 色の かけらに はじける / 2列いじょう: にじ色で ぐるぐる 大きくはじける(とくべつ)
      var multi = rows.length >= 2;
      rows.forEach(function (r) { for (var c = 0; c < TW; c++) for (var q = 0; q < (multi ? 6 : 3); q++) { var an = Math.random() * 6.283, sp = multi ? 4 + Math.random() * 9 : 1 + Math.random() * 7; parts.push({ x: c * CZ + CZ / 2, y: r * CZ + CZ / 2, vx: multi ? Math.cos(an) * sp : (Math.random() - .5) * 9, vy: multi ? Math.sin(an) * sp - 3 : -Math.random() * 7 - 1, s: multi ? 4 + Math.random() * 8 : 5 + Math.random() * 6, k: multi ? 'hsl(' + Math.floor(Math.random() * 360) + ',95%,62%)' : TC[g[r][c]], l: multi ? 34 : 26 }); } });
    }
    function lock() {
      for (var y = 0; y < cur.m.length; y++) for (var x = 0; x < cur.m[0].length; x++) if (cur.m[y][x]) { var rr = cur.r + y; if (rr < 0) { over = true; cur = null; draw(); end(false); return; } g[rr][cur.c + x] = cur.t; }
      cur = null; var rows = []; for (i = 0; i < TH; i++) if (g[i].every(function (v) { return v; })) rows.push(i);
      if (!rows.length) { spawn(); draw(); return; }
      busy = true; flash = { rows: rows, n: 0, multi: rows.length >= 2 }; pop(rows); var step = 0; if (rows.length >= 2) { var cvs = $('#tcv'); if (cvs) { cvs.classList.remove('shake'); void cvs.offsetWidth; cvs.classList.add('shake'); } }
      var iv = setInterval(function () {
        step++; if (flash) flash.n += 1.2; parts.forEach(function (p) { p.x += p.vx; p.y += p.vy; p.vy += .5; p.l--; }); parts = parts.filter(function (p) { return p.l > 0; });
        if (step === (flash && flash.multi ? 11 : 7)) { rows.forEach(function (r) { g.splice(r, 1); g.unshift(new Array(TW).fill(0)); }); flash = null; var n = rows.length, add = [0, 100, 300, 500, 800][n] || 800; lines += n; score += add; $('#zs').textContent = score + ' 点'; $('#zc').textContent = '+' + add; ptpop(add); busy = false; if (!over) spawn(); }
        draw(); if (step >= 30 || !$('#tcv')) { clearInterval(iv); parts = []; draw(); }
      }, 33); timers.push(iv);
    }
    function move(d) { if (!cur || busy || over) return; if (fits(cur.m, cur.r, cur.c + d)) { cur.c += d; draw(); } }
    function turn() { if (!cur || busy || over) return; var m = rotM(cur.m), ks = [0, -1, 1, -2, 2]; for (var k = 0; k < ks.length; k++) if (fits(m, cur.r, cur.c + ks[k])) { cur.m = m; cur.c += ks[k]; draw(); return; } }
    function down() { if (!cur || busy || over) return; if (fits(cur.m, cur.r + 1, cur.c)) { cur.r++; score += 1; $('#zs').textContent = score + ' 点'; draw(); } else lock(); }
    function drop() { if (!cur || busy || over) return; var n = 0; while (fits(cur.m, cur.r + 1, cur.c)) { cur.r++; n++; } score += n * 2; $('#zs').textContent = score + ' 点'; lock(); if (!over) draw(); }
    function end(timeUp) {
      if (fin) return; fin = true; over = true; clearTimeout(gt); hideCd(); LASTMS = Date.now() - T0; bigResult(timeUp ? 'timeup' : 'over', { score: score, time: fmtT(LASTMS), ms: opt ? 1700 : 0 });
      var b = load(), nb = score > (b.tet || 0); if (nb) { b.tet = score; save(b); } var gain = Math.min(10, Math.floor(score / 100)); try { if (A.addXp) A.addXp(gain); } catch (e) { /* 無視 */ }
      $('#bend').innerHTML = overHtml('tet', score, nb, gain, timeUp, true) + '<button class="qb pri" id="zag">もういちど</button>'; $('#zag').onclick = function () { tetris(lv); };
      if (opt) { $('#zag').style.display = 'none'; timers.push(setTimeout(function () { opt.onEnd(score, LASTMS); }, 1800)); }
      try { $('#bend').scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { /* 無視 */ }
    }
    function hold(id, fn) { var iv = null, el = $(id); function stop() { if (iv) { clearInterval(iv); iv = null; } } el.addEventListener('pointerdown', function (e) { e.preventDefault(); fn(); stop(); iv = setInterval(fn, 110); timers.push(iv); }); ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (n) { el.addEventListener(n, stop); }); }
    hold('#zl', function () { move(-1); }); hold('#zr', function () { move(1); }); hold('#zd', down); $('#zt').onclick = turn; $('#zh').onclick = drop;
    var sx = null, sy0 = null, swiped = false; $('#tcv').addEventListener('pointerdown', function (e) { sx = e.clientX; sy0 = e.clientY; swiped = false; });
    $('#tcv').addEventListener('pointermove', function (e) { if (sx == null) return; var dx = e.clientX - sx; if (Math.abs(dx) > 26) { move(dx > 0 ? 1 : -1); sx = e.clientX; swiped = true; } });
    $('#tcv').addEventListener('pointerup', function (e) { if (!swiped && sx != null && Math.abs(e.clientY - sy0) < 10) turn(); sx = null; });
    $('#zx').onclick = menu;
    var kh = function (e) { if (!$('#tcv')) { document.removeEventListener('keydown', kh); return; } if (e.key === 'ArrowLeft') move(-1); else if (e.key === 'ArrowRight') move(1); else if (e.key === 'ArrowUp') turn(); else if (e.key === 'ArrowDown') down(); else if (e.key === ' ') { e.preventDefault(); drop(); } }; document.addEventListener('keydown', kh);
    var tleft = GT; function tshow() { var e = $('#ztm'); if (e && GT) e.textContent = '⏱ ' + Math.floor(tleft / 60) + ':' + ('0' + (tleft % 60)).slice(-2); cd(GT && !over ? tleft : 99); }
    if (GT) { tshow(); var tv = setInterval(function () { if (!$('#tcv') || over) { clearInterval(tv); return; } tleft--; tshow(); if (tleft <= 0) { clearInterval(tv); end(true); } }, 1000); timers.push(tv); }
    spawn(); draw(); sched();
    A._tt = { g: g, get cur() { return cur; }, down: down, move: move, turn: turn, drop: drop };
  }
  window.HmtPuzzle = { start: function (api, which) { A = api; sty(); STYLE = load().sty === 'tetris' ? 'tetris' : 'blast'; var go = function () { stylePick(); }; if (window.HmtMode) go(); else { var sc = document.createElement('script'); sc.src = 'quiz-mode.js?v=3'; sc.onload = go; document.head.appendChild(sc); } }, _t: { tetris: function (lv, o) { tetris(lv, o); }, block: function (lv, o) { block(lv, o); }, big: function (t, o) { bigResult(t, o); }, setA: function (x) { A = x; sty(); }, setGT: function (n) { GT = n; }, modes: modes, net: function (rr, kind, lv) { A = A || window.api; netPlay(rr); } } };
})();
