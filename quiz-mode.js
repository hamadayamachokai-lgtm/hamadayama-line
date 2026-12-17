/* 3つのあそびかた(ひとり / みんなで1台 / オンライン)の えらびかた と、オンラインの おしゃべり(チャット)。
   使い方: HmtMode.pick(A, { title, game, solo:{…}|null, hot:{…}|null, net:{ min, max, cfg, cfgText, init(R), …}|null, onSolo(), onHot(), onNet(R), back() }) */
(function () {
  'use strict';
  var A = null, dock = null, tmr = 0;
  function esc(s) { return A.esc(s); }
  /* あそびかたの えらびかた。ボタンは 名前だけ(うすい いろ・ばらばら)。せつめいは ボタンを 長押しすると 出る */
  var MODES = [['solo', 'ひとりモード', '#d9f3e5', '#8fcfae'], ['hot', 'みんなでモード', '#ffe8cc', '#efbd82'], ['net', 'オンラインモード', '#e8defb', '#b9a3ea']];
  var MV = { solo: ['👤', '#2c9a63', '#7be0a8'], hot: ['👥', '#e08a2c', '#ffd08a'], net: ['🌐', '#6a4bd6', '#b9a3ea'] };
  function pick(a, sp) {
    A = a; chatOff();
    if (window.HmtSel) {   // 大きなカードを、スライドで えらぶ
      var items = [];
      MODES.forEach(function (m) { var o = sp[m[0]]; if (!o) return; items.push({ id: m[0], name: m[1], desc: o.desc || (m[0] === 'net' ? (sp.net.min + '〜' + sp.net.max + '人。たりない ところは ロボット') : ''), vis: MV[m[0]][0], c1: MV[m[0]][1], c2: MV[m[0]][2] }); });
      return window.HmtSel.show({ draw: a.draw, top: '<h2 class="hph">' + esc(sp.title) + '</h2>', title: 'MODE SELECT', key: 'mode' + items.length, items: items,
        onPick: function (id) { if (id === 'solo') sp.onSolo(); else if (id === 'hot') sp.onHot(); else net(sp); }, onBack: function () { chatOff(); (sp.back || a.hub)(); } });
    }
    var h = '<h2>' + esc(sp.title) + '</h2><div class="qc"><p class="qm" style="margin:0">あそびかたを えらんでね<br><small>(ボタンを 長押しすると せつめいが 出ます)</small></p></div>', ds = {};
    MODES.forEach(function (m) {
      var o = sp[m[0]]; if (!o) return;
      ds[m[0]] = o.desc || (m[0] === 'net' ? (sp.net.min + '〜' + sp.net.max + '人。たりない ところは ロボット') : '');
      h += '<button class="qb mdb" id="md' + m[0] + '" type="button" style="background:' + m[2] + ';border:2px solid ' + m[3] + ';color:#2b3345;font-weight:800;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none">' + m[1] + '</button>';
    });
    h += '<div id="mddesc" style="display:none;margin:4px 0 10px;padding:10px 12px;border-radius:12px;background:#fff;border:2px solid #cfc7b4;font-size:.92em;line-height:1.55"></div><button class="qb" id="mdback">もどる</button>'; a.draw(h);
    var r = a.root(), q = function (x) { return r.querySelector(x); }, box = q('#mddesc'), longed = false, tm = 0, hide = 0;
    function show(k) { box.textContent = ds[k] || 'せつめいは ありません'; box.style.display = 'block'; clearTimeout(hide); hide = setTimeout(function () { box.style.display = 'none'; }, 6000); }
    MODES.forEach(function (m) {
      var el = q('#md' + m[0]); if (!el) return;
      var start = function () { longed = false; clearTimeout(tm); tm = setTimeout(function () { longed = true; show(m[0]); }, 420); }, stop = function () { clearTimeout(tm); };
      el.addEventListener('pointerdown', start); ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { el.addEventListener(ev, stop); });
      el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      el.onclick = function (e) { if (longed) { longed = false; e.preventDefault(); return; } if (m[0] === 'solo') sp.onSolo(); else if (m[0] === 'hot') sp.onHot(); else net(sp); };
    });
    q('#mdback').onclick = function () { chatOff(); (sp.back || a.hub)(); };
  }
  function net(sp) {
    var n = sp.net;
    A.withRoom(function (RM) {
      RM.lobby(A, { game: sp.game, title: sp.title, cfg: n.cfg || {}, min: n.min, max: n.max, cfgText: n.cfgText || (n.min + '〜' + n.max + '人(たりない ところは ロボット)'), cfgTextFor: n.cfgTextFor, back: function () { pick(A, sp); },
        init: function (R) { var s = n.init(R); s.phase = 'play'; return s; }, onStart: function (R) { sp.onNet(R); } });
    });
  }
  /* ---- おしゃべり: ゲーム画面の下に、べつの枠として置く(ゲームの画面を 描きなおしても 入力中の文字が消えない) ---- */
  function chatOn(R, opt) {
    chatOff(); opt = opt || {};
    var root = A.root(); dock = document.createElement('div'); dock.id = 'mdchat'; dock.setAttribute('style', 'max-width:560px;margin:10px auto 24px;border:2px solid #d9d4c4;border-radius:14px;background:#fff;padding:8px 10px');
    dock.innerHTML = '<div style="font-weight:800;margin-bottom:4px">💬 おしゃべり</div><div id="mdlog" style="max-height:170px;overflow-y:auto;font-size:.9em;line-height:1.5;background:#faf8f1;border-radius:10px;padding:6px 8px;min-height:44px"></div>' +
      '<div style="display:flex;gap:6px;margin-top:6px"><input id="mdin" maxlength="60" placeholder="ひとこと(60字まで)" style="flex:1;min-width:0;min-height:44px;font-size:16px;border:2px solid #cfc7b4;border-radius:10px;padding:4px 10px"><button type="button" id="mdsend" style="min-height:44px;padding:0 16px;border:0;border-radius:10px;background:#6a4fd8;color:#fff;font-weight:800">送る</button></div>' +
      '<div id="mdsel" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"></div><div id="mdq" style="display:flex;flex-wrap:wrap;gap:4px;margin-top:6px"></div>';
    root.parentNode.insertBefore(dock, root.nextSibling);
    var inp = dock.querySelector('#mdin'), snd = dock.querySelector('#mdsend');
    var sel = dock.querySelector('#mdsel'), SS = 'min-height:40px;font-size:15px;border:2px solid #cfc7b4;border-radius:10px;padding:2px 6px;background:#fff';
    if (opt.speakers) { sel.insertAdjacentHTML('beforeend', '<label style="font-size:.85em">話す人 <select id="mdsp" style="' + SS + '">' + opt.speakers.map(function (n) { return '<option>' + esc(n) + '</option>'; }).join('') + '</select></label>'); }
    if (opt.targets) { sel.insertAdjacentHTML('beforeend', '<label style="font-size:.85em">あいて <select id="mdtg" style="' + SS + '">' + opt.targets.map(function (n) { return '<option>' + esc(n) + '</option>'; }).join('') + '</select></label>'); }
    function go(t) { t = (t || inp.value).trim(); if (!t) return; var tg = dock.querySelector('#mdtg'), sp = dock.querySelector('#mdsp'); t = t.replace(/\{X\}/g, tg ? tg.value : ''); inp.value = ''; R.say(t, sp ? sp.value : undefined).then(function () { R.poke && R.poke(); }, function (e) { A.toast(e.message || '送れませんでした'); }); }
    snd.onclick = function () { go(); }; inp.onkeydown = function (e) { if (e.key === 'Enter') go(); };
    var q = dock.querySelector('#mdq'); (opt.quick || ['よろしく!', 'なるほど', 'あやしい…', 'わからない', 'ぼくは大丈夫']).forEach(function (t) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-q', t); b.textContent = t; b.setAttribute('style', 'min-height:34px;padding:0 10px;border:1px solid #cfc7b4;border-radius:99px;background:#fff;font-size:.85em'); b.onclick = function () { go(t); }; q.appendChild(b); });
    var tgs = dock.querySelector('#mdtg'); function lbl() { Array.prototype.forEach.call(q.querySelectorAll('button'), function (b) { b.textContent = b.getAttribute('data-q').replace(/\{X\}/g, tgs ? tgs.value : ''); }); } if (tgs) { tgs.onchange = lbl; lbl(); }
    chatSync(R);
  }
  function chatSync(R) {
    if (!dock || !document.body.contains(dock)) return; var log = dock.querySelector('#mdlog'); if (!log) return; var near = log.scrollHeight - log.scrollTop - log.clientHeight < 40;
    log.innerHTML = (R.chat || []).map(function (m) { return '<div><b>' + esc(m.n) + '</b>: ' + esc(m.t) + '</div>'; }).join('') || '<span style="color:#999">まだ だれも はなしていません</span>'; if (near) log.scrollTop = log.scrollHeight;
  }
  function chatOff() { if (dock && dock.parentNode) dock.parentNode.removeChild(dock); dock = null; }
  /* 部屋の更新を見はる(ゲームの callback の前に、チャットも更新する) */
  function watch(R, cb) { R.watch(function (r, e) { chatSync(r); cb(r, e); }); }
  /* 部屋の state を、ぶつからないように かきかえる(手番でない人が、自分の分だけ かくとき用)。fn(state) が false を返したら やめる */
  function update(R, fn, tries) {
    tries = tries == null ? 6 : tries; var s = JSON.parse(JSON.stringify(R.state)); if (fn(s) === false) return Promise.resolve(false);
    return R.set(s).then(function (ok) { if (ok) return true; if (tries <= 0) return false; return update(R, fn, tries - 1); });
  }
  window.HmtMode = { pick: pick, chatOn: chatOn, chatOff: chatOff, watch: watch, update: update, sync: chatSync };
})();
