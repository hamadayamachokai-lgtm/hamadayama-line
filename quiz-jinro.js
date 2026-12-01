/* 人狼(ワンナイト・かんたん版): HmtJinro.start(api)
   役: おおかみ(2) / うらない師 / 怪盗 / むらびと(のこり)。夜に こっそり 動いて、昼に「おしゃべり」して、投票。
   ・ひとり … あなた + ロボット(3〜6人)。ロボットが しゃべります。
   ・みんなで … 1台を まわして(夜・投票)。昼は 同じ画面で おしゃべり(ロボットも入れられる)。
   ・オンライン … へやを つくって、足りない席は ロボット。昼は チャットで おしゃべり。 */
(function () {
  'use strict';
  var A, T = [], RN = { wolf: '🐺 おおかみ', seer: '🔮 うらない師', thief: '🦝 怪盗', vill: '🧑‍🌾 むらびと' };
  var ROBO = ['ロボ太', 'ロボ子', 'ロボ吉', 'ロボ美', 'ロボ助'];
  var CSS = '#qz .jn{border-radius:12px;background:#1d1a33;color:#f1ecff;padding:10px 12px;margin:8px 0;line-height:1.7}#qz .jn b{color:#ffd84a}#qz .jnb{display:block;width:100%;box-sizing:border-box;min-height:48px;margin:6px 0;border-radius:12px;border:2px solid #6a4fd8;background:#fff;font-weight:800;font-size:1em;cursor:pointer;touch-action:manipulation}#qz .jnb.pri{background:#6a4fd8;color:#fff}' +
    '#qz .jnbig{font-size:1.4em;font-weight:900;text-align:center;margin:8px 0;line-height:1.5}#qz .jnr{display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #eee}';
  function $(s) { return A.root().querySelector(s); }
  function esc(s) { return A.esc(s); }
  function later(f, ms) { var t = setTimeout(f, ms); T.push(t); return t; }
  function clearT() { T.forEach(function (t) { clearTimeout(t); clearInterval(t); }); T = []; }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sty() { if (!document.getElementById('jncss')) { var st = document.createElement('style'); st.id = 'jncss'; st.textContent = CSS; document.head.appendChild(st); } }
  function leave() { clearT(); if (window.HmtMode) HmtMode.chatOff(); }
  /* ---- ゲームの中身(だれが見ても同じ結果になる計算) ---- */
  function deal(n) { var deck = ['wolf', 'wolf', 'seer', 'thief']; while (deck.length < n + 2) deck.push('vill'); deck = shuffle(deck); return { role: deck.slice(0, n), mid: deck.slice(n) }; }
  function san(n) { return n === 'あなた' ? 'あなた' : n + 'さん'; }
  function lab(r) { return r === 'wolf' ? '人狼' : '村人側'; }
  function robotNight(S, i) {   // ロボットの夜の行動
    var r = S.role[i]; if (r === 'seer') { if (Math.random() < .7) { var k; do { k = rnd(S.n); } while (k === i); return { t: 'seer', k: k }; } return { t: 'seer', k: 'mid' }; }
    if (r === 'thief') { if (Math.random() < .65) { var j; do { j = rnd(S.n); } while (j === i); return { t: 'thief', k: j }; } return { t: 'thief', k: -1 }; } return null;
  }
  function finalRoles(S) { var f = S.role.slice(); for (var i = 0; i < S.n; i++) { var a = S.act[i]; if (a && a.t === 'thief' && a.k >= 0) { var t = f[i]; f[i] = f[a.k]; f[a.k] = t; } } return f; }
  function robotLines(S, i) {   // ロボットの 昼の はつげん(さいしょの ぶんだけ)
    var me = S.names[i], role = S.role[i], a = S.act[i], fin = S.final[i], lines = [], others = []; for (var k = 0; k < S.n; k++) if (k !== i) others.push(k);
    var pickOther = function (nw) { var c = others.filter(function (k) { return !nw || S.final[k] !== 'wolf'; }); return c[rnd(c.length)]; };
    if (role === 'seer' && a) {
      if (a.k === 'mid') lines.push('私は占い師です。場の2枚は ' + RN[S.mid[0]].replace(/^\S+\s/, '') + ' と ' + RN[S.mid[1]].replace(/^\S+\s/, '') + ' でした。');
      else lines.push('私は占い師です。' + san(S.names[a.k]) + 'は ' + lab(S.role[a.k]) + 'でした。');
    } else if (role === 'thief') {
      if (a && a.k >= 0) lines.push('私は怪盗でした。' + san(S.names[a.k]) + 'と 入れかえて、今は ' + RN[fin].replace(/^\S+\s/, '') + ' です。'); else lines.push('私は怪盗でしたが、入れかえませんでした。');
    } else if (fin === 'wolf') {   // おおかみ(うそを つく)
      var v = pickOther(true); if (Math.random() < .55 && v != null) { lines.push('私は占い師です。' + san(S.names[v]) + 'は ' + (Math.random() < .5 ? '人狼' : '村人側') + 'でした。'); } else lines.push('私は村人です。ふつうの村人です。');
    } else lines.push('私は村人です。なにも 見ていません。');
    if (Math.random() < .6) { var s = pickOther(false); if (s != null) lines.push(san(S.names[s]) + 'が 怪しいと 思います。'); }
    return lines;
  }
  function suspicion(S, log) {   // しゃべった内容(文字)から、あやしさの点を つける
    var sc = []; for (var k = 0; k < S.n; k++) sc.push(0);
    log.forEach(function (m) { for (var k2 = 0; k2 < S.n; k2++) { var nm = S.names[k2]; if (m.n === nm || m.t.indexOf(nm) < 0) continue; if (/人狼でした/.test(m.t)) sc[k2] += 3; else if (/村人側でした/.test(m.t)) sc[k2] -= 2; else if (/怪しい|あやしい/.test(m.t)) sc[k2] += 1; } });
    return sc;
  }
  function robotVote(S, i, log) {
    var sc = suspicion(S, log), best = [], mx = -99, mates = S.role[i] === 'wolf' ? S.role.map(function (r, k) { return r === 'wolf' && k !== i ? k : -1; }).filter(function (x) { return x >= 0; }) : [];
    for (var k = 0; k < S.n; k++) { if (k === i) continue; var s = sc[k] + Math.random() * .8; if (S.final[i] === 'wolf' && S.role[i] === 'wolf') { if (mates.indexOf(k) >= 0) s -= 9; if (S.hum[k]) s += .5; } if (s > mx) { mx = s; best = [k]; } }
    return best[0];
  }
  function tally(S) {
    var cnt = []; for (var i = 0; i < S.n; i++) cnt.push(0); for (var k in S.votes) cnt[S.votes[k]]++;
    var mx = Math.max.apply(null, cnt), out = []; cnt.forEach(function (c, i) { if (c === mx) out.push(i); });
    var wolves = S.final.map(function (r, i) { return r === 'wolf' ? i : -1; }).filter(function (x) { return x >= 0; }), vw;
    if (!wolves.length) vw = mx === 1 && out.length === S.n; else vw = out.some(function (k) { return S.final[k] === 'wolf'; });
    return { cnt: cnt, out: out, vw: vw };
  }
  function resultHtml(S, res, mine) {
    var rows = S.final.map(function (r, i) { return '<div class="jnr"><span>' + esc(S.names[i]) + (res.out.indexOf(i) >= 0 ? ' 🪢' : '') + (i === mine ? '(あなた)' : '') + '</span><span>' + RN[r] + (S.role[i] !== r ? '(はじめは ' + RN[S.role[i]].replace(/^\S+\s/, '') + ')' : '') + ' ・ ' + res.cnt[i] + '票</span></div>'; }).join('');
    var meWin = mine == null ? null : (S.final[mine] === 'wolf' ? !res.vw : res.vw);
    return '<div class="jnbig">' + (res.vw ? '🎉 むらびと側の 勝ち!' : '🐺 おおかみ側の 勝ち!') + (meWin == null ? '' : '<br><small>' + (meWin ? 'あなたは 勝ち!' : 'あなたは 負け…') + '</small>') + '</div><div class="qc">' + rows + '<p class="qm" style="margin:6px 0 0">場のカード: ' + S.mid.map(function (x) { return RN[x]; }).join(' / ') + (S.final.indexOf('wolf') < 0 ? '<br>(おおかみが 場にいました。みんなが 1票ずつなら 平和むらで 勝ち)' : '') + '</p></div>';
  }
  /* ---- 夜の画面(1人ぶん) ---- */
  function nightScreen(S, i, done, passInfo) {
    var r = S.role[i], h = '<h2>' + esc(S.names[i]) + ' さんの 夜</h2><div class="jn"><div class="jnbig">' + RN[r] + '</div>';
    if (r === 'wolf') { var mate = S.role.map(function (x, k) { return x === 'wolf' && k !== i ? S.names[k] : null; }).filter(Boolean); h += '<p style="margin:0;text-align:center">' + (mate.length ? '仲間のおおかみ: <b>' + esc(mate.join('、')) + '</b>' : '仲間は いません(もうひとりは 場に ふせた カード)') + '</p></div><button class="jnb pri" id="jok">OK(かくす)</button>'; A.draw(h); $('#jok').onclick = function () { done(null); }; return; }
    if (r === 'seer') { h += '<p style="margin:0;text-align:center">だれかの 役を ひとり 見られます。</p></div><div id="jl"></div>'; A.draw(h); var o = ''; for (var k = 0; k < S.n; k++) if (k !== i) o += '<button class="jnb" data-k="' + k + '">' + esc(S.names[k]) + ' を 見る</button>'; o += '<button class="jnb" data-k="mid">場の2まいを 見る</button>'; $('#jl').innerHTML = o;
      A.bind('#jl .jnb', function (b) { var k2 = b.dataset.k === 'mid' ? 'mid' : +b.dataset.k; $('#jl').innerHTML = '<div class="jn"><div class="jnbig">' + (k2 === 'mid' ? S.mid.map(function (x) { return RN[x]; }).join('<br>') : esc(S.names[k2]) + ' は<br>' + RN[S.role[k2]]) + '</div></div><button class="jnb pri" id="jok">OK(かくす)</button>'; $('#jok').onclick = function () { done({ t: 'seer', k: k2 }); }; }); return; }
    if (r === 'thief') { h += '<p style="margin:0;text-align:center">だれかと 役を 入れかえます。</p></div><div id="jl"></div>'; A.draw(h); var o2 = ''; for (var k3 = 0; k3 < S.n; k3++) if (k3 !== i) o2 += '<button class="jnb" data-k="' + k3 + '">' + esc(S.names[k3]) + ' と かえる</button>'; o2 += '<button class="jnb" data-k="-1">かえない</button>'; $('#jl').innerHTML = o2;
      A.bind('#jl .jnb', function (b) { var k4 = +b.dataset.k; $('#jl').innerHTML = '<div class="jn"><div class="jnbig">' + (k4 >= 0 ? esc(S.names[k4]) + ' の 役は<br>' + RN[S.role[k4]] + '<br><small>あなたは これに なります</small>' : 'そのまま') + '</div></div><button class="jnb pri" id="jok">OK(かくす)</button>'; $('#jok').onclick = function () { done({ t: 'thief', k: k4 }); }; }); return; }
    h += '<p style="margin:0;text-align:center">夜は することが ありません。昼に ふつうの人を よそおおう。</p></div><button class="jnb pri" id="jok">OK(かくす)</button>'; A.draw(h); $('#jok').onclick = function () { done(null); };
  }
  function voteScreen(S, i, done) {
    var h = '<h2>' + esc(S.names[i]) + ' さんの 投票</h2><p class="qm">いちばん あやしい人を ひとり えらんでね。</p><div id="jl">'; for (var k = 0; k < S.n; k++) if (k !== i) h += '<button class="jnb" data-k="' + k + '">' + esc(S.names[k]) + '</button>'; A.draw(h + '</div>'); A.bind('#jl .jnb', function (b) { done(+b.dataset.k); });
  }
  var PHRASES = ['私は村人です', '私は占い師です', '私は怪盗です', '私は人狼では ありません', '{X}が 怪しい', '{X}は 人狼でした(占い)', '{X}は 村人側でした(占い)', '{X}に 同意'];
  /* ---- 昼(ローカル: ひとり / みんなで) ---- */
  function localRoom(S, speakFn) {
    var R = { chat: [], cv: 0, my: 0, say: function (t, as) { var nm = as || S.names[S.humIdx[0]]; R.chat.push({ n: nm, t: t }); window.HmtMode.sync(R); speakFn && speakFn(nm, t); return Promise.resolve(); } };
    return R;
  }
  function robotsReact(S, R, who, text) {   // 人が はなしたら、ロボットが ときどき へんじする
    var robos = []; for (var i = 0; i < S.n; i++) if (!S.hum[i]) robos.push(i); if (!robos.length) return;
    var accused = null; robos.forEach(function (i) { if (text.indexOf(S.names[i]) >= 0 && /怪しい|人狼でした/.test(text)) accused = i; });
    if (accused != null) return later(function () { var lines = S.claims[accused] || ['私は村人です']; R.chat.push({ n: S.names[accused], t: 'ちがいますよ! ' + (lines[0].replace(/。.*$/, '') || '私は村人です') + '。' }); window.HmtMode.sync(R); }, 1100);
    if (Math.random() < .45) { var r = robos[rnd(robos.length)], sc = suspicion(S, R.chat), best = -1, mx = -99; for (var k = 0; k < S.n; k++) { if (k === r) continue; if (sc[k] + Math.random() > mx) { mx = sc[k] + Math.random(); best = k; } } later(function () { R.chat.push({ n: S.names[r], t: san(S.names[best]) + 'が 気になりますね。' }); window.HmtMode.sync(R); }, 1500); }
  }
  function dayLocal(S, humIdx, onVote) {
    S.humIdx = humIdx; var humNames = humIdx.map(function (i) { return S.names[i]; }), left = 180, ended = false;
    A.draw('<h2>昼の おしゃべり</h2><div class="jn"><div class="jnbig" id="jt">3:00</div><p style="margin:0;font-size:.9em">下の「おしゃべり」で はなしあおう。うそを ついてもOK! 準備ができたら「投票へ」。</p></div><button class="jnb pri" id="jgo">投票へ すすむ</button><button class="jnb" id="jq">やめる</button>');
    var R = localRoom(S, function (nm, t) { robotsReact(S, R, nm, t); });
    var targets = S.names.filter(function (n, i) { return humIdx.length === 1 ? i !== humIdx[0] : true; });
    HmtMode.chatOn(R, { quick: PHRASES, targets: targets, speakers: humIdx.length > 1 ? humNames : null });
    var order = shuffle(S.names.map(function (n, i) { return i; }).filter(function (i) { return !S.hum[i]; })), t0 = 1200;
    S.claims = {}; order.forEach(function (i) { S.claims[i] = robotLines(S, i); S.claims[i].forEach(function (ln) { later(function () { R.chat.push({ n: S.names[i], t: ln }); HmtMode.sync(R); }, t0); t0 += 1700; }); });
    var iv = setInterval(function () { if (!$('#jt')) { clearInterval(iv); return; } left--; $('#jt').textContent = Math.floor(left / 60) + ':' + ('0' + (left % 60)).slice(-2); if (left <= 0 && !ended) { ended = true; clearInterval(iv); go(); } }, 1000); T.push(iv);
    function go() { ended = true; clearInterval(iv); HmtMode.chatOff(); onVote(R.chat); }
    $('#jgo').onclick = go; $('#jq').onclick = function () { leave(); menu(); };
  }
  /* ---- ひとり / みんなで ---- */
  function localGame(humIdx, names) {
    var n = names.length, d = deal(n), S = { n: n, names: names, hum: names.map(function (x, i) { return humIdx.indexOf(i) >= 0; }), role: d.role, mid: d.mid, act: {}, votes: {} };
    var qi = 0;
    function nightNext() {
      if (qi >= humIdx.length) { for (var i = 0; i < n; i++) if (!S.hum[i]) { var a = robotNight(S, i); if (a) S.act[i] = a; } S.final = finalRoles(S); return dayLocal(S, humIdx, voteStart); }
      var hi = humIdx[qi]; if (humIdx.length > 1) { A.draw('<h2>夜</h2><div class="jnbig">📱 ' + esc(S.names[hi]) + ' さんに<br>スマホを わたしてね</div><p class="qm" style="text-align:center">ほかの人は 画面を 見ないでね</p><button class="jnb pri" id="jshow">タップして 見る</button>'); $('#jshow').onclick = function () { nightScreen(S, hi, got); }; } else nightScreen(S, hi, got);
      function got(a) { if (a) S.act[hi] = a; qi++; nightNext(); }
    }
    var vi = 0;
    function voteStart(log) {
      S.log = log; vi = 0; voteNext();
    }
    function voteNext() {
      if (vi >= humIdx.length) { for (var i = 0; i < n; i++) if (!S.hum[i]) S.votes[i] = robotVote(S, i, S.log); var res = tally(S); return finish(res); }
      var hi = humIdx[vi]; var show = function () { voteScreen(S, hi, function (k) { S.votes[hi] = k; vi++; voteNext(); }); };
      if (humIdx.length > 1) { A.draw('<h2>投票</h2><div class="jnbig">📱 ' + esc(S.names[hi]) + ' さんに<br>スマホを わたしてね</div><button class="jnb pri" id="jshow">タップして 投票する</button>'); $('#jshow').onclick = show; } else show();
    }
    function finish(res) { var mine = humIdx.length === 1 ? humIdx[0] : null; A.draw('<h2>けっか</h2>' + resultHtml(S, res, mine) + '<button class="jnb pri" id="jag">もういちど</button><button class="jnb" id="jmn">メニューへ</button>'); if (mine != null && (S.final[mine] === 'wolf' ? !res.vw : res.vw)) { try { A.addXp && A.addXp(5); } catch (e) { /* 無視 */ } } $('#jag').onclick = function () { localGame(humIdx, names); }; $('#jmn').onclick = menu; }
    nightNext();
  }
  /* ---- オンライン ---- */
  function netGame(R) {
    var my = R.my, S0 = R.state, host = my === 0, lastPhase = '', started = false, robotTimers = false, handled = 0, voted = false, claimsLocal = null;
    HmtMode.chatOn(R, { quick: PHRASES, targets: S0.names });
    function paint() {
      var S = R.state, ph = S.phase2;
      if (ph === lastPhase) return; lastPhase = ph; clearT();
      if (ph === 'night') {
        if (S.done && S.done[my]) { A.draw('<h2>夜</h2><div class="jnbig">🌙 みんなが 終わるのを<br>まっています…</div>'); return; }
        nightScreen(S, my, function (a) { HmtMode.update(R, function (s) { if (a) s.act[my] = a; s.done[my] = 1; }); lastPhase = ''; paintWait(); });
      } else if (ph === 'day') {
        var fin = S.final[my]; var seen = S.act[my]; var note = '';
        A.draw('<h2>昼の おしゃべり</h2><div class="jn"><div class="jnbig" id="jt">3:00</div><p style="margin:0;font-size:.9em">あなたは ' + RN[S.role[my]] + (fin !== S.role[my] ? ' → いまは ' + RN[fin] : '') + '。下の「おしゃべり」で はなしあおう。うそを ついてもOK!</p></div><button class="jnb pri" id="jgo">投票へ すすむ(みんなが そろうと 始まります)</button>');
        var iv = setInterval(function () { var e = $('#jt'); if (!e) { clearInterval(iv); return; } var l = Math.max(0, Math.ceil((S.dayEnd - Date.now()) / 1000)); e.textContent = Math.floor(l / 60) + ':' + ('0' + (l % 60)).slice(-2); if (host && l <= 0 && R.state.phase2 === 'day') toVote(); }, 1000); T.push(iv);
        $('#jgo').onclick = function () { this.disabled = true; this.textContent = 'みんなを まっています…'; HmtMode.update(R, function (s) { s.ready[my] = 1; }); };
        if (host) startRobots();
      } else if (ph === 'vote') {
        HmtMode.chatOff(); if (S.votes && S.votes[my] != null) { A.draw('<h2>投票</h2><div class="jnbig">🗳 みんなの 投票を<br>まっています…</div>'); return; }
        voteScreen(S, my, function (k) { HmtMode.update(R, function (s) { s.votes[my] = k; }); lastPhase = ''; paintWait(); });
      } else if (ph === 'end') {
        HmtMode.chatOff(); var res = S.res; A.draw('<h2>けっか</h2>' + resultHtml(S, res, my) + '<button class="jnb" id="jmn">メニューへ</button>'); $('#jmn').onclick = function () { R.leave(); leave(); menu(); };
        if (S.final[my] === 'wolf' ? !res.vw : res.vw) { try { A.addXp && A.addXp(5); } catch (e) { /* 無視 */ } }
      }
    }
    function paintWait() { var S = R.state; if (S.phase2 === 'night') A.draw('<h2>夜</h2><div class="jnbig">🌙 みんなが 終わるのを<br>まっています…</div>'); else if (S.phase2 === 'vote') A.draw('<h2>投票</h2><div class="jnbig">🗳 みんなの 投票を<br>まっています…</div>'); }
    /* --- ホストが まとめ役(ロボットの行動・場面のきりかえ・集計) --- */
    function humans() { var a = []; for (var i = 0; i < R.state.n; i++) if (R.state.hum[i]) a.push(i); return a; }
    function hostStep() {
      if (!host) return; var S = R.state;
      if (S.phase2 === 'night' && humans().every(function (i) { return S.done[i]; })) {
        HmtMode.update(R, function (s) { if (s.phase2 !== 'night') return false; for (var i = 0; i < s.n; i++) if (!s.hum[i]) { var a = robotNight(s, i); if (a) s.act[i] = a; } s.final = finalRoles(s); s.phase2 = 'day'; s.dayEnd = Date.now() + 180000; });
      } else if (S.phase2 === 'day' && humans().every(function (i) { return S.ready[i]; })) toVote();
      else if (S.phase2 === 'vote' && humans().every(function (i) { return S.votes[i] != null; })) {
        HmtMode.update(R, function (s) { if (s.phase2 !== 'vote') return false; for (var i = 0; i < s.n; i++) if (!s.hum[i]) s.votes[i] = robotVote(s, i, R.chat.map(function (m) { return { n: m.n, t: m.t }; })); s.res = tally(s); s.phase2 = 'end'; });
      }
    }
    function toVote() { HmtMode.update(R, function (s) { if (s.phase2 !== 'day') return false; s.phase2 = 'vote'; }); }
    function startRobots() {
      if (robotTimers) return; robotTimers = true; var S = R.state, t0 = 1200; claimsLocal = {};
      for (var i = 0; i < S.n; i++) { if (S.hum[i]) continue; (function (i) { var lines = robotLines(S, i); claimsLocal[i] = lines; lines.forEach(function (ln) { later(function () { R.say(ln, S.names[i]); }, t0); t0 += 1900; }); })(i); }
      handled = (R.chat || []).length + 99;   // さいしょの はつげんが ふえる ぶんは とばす
    }
    function react() {   // 人の はつげんに ロボットが へんじ
      if (!host || R.state.phase2 !== 'day') return; var S = R.state, ch = R.chat || []; if (!claimsLocal) return;
      var latest = ch[ch.length - 1]; if (!latest || latest.by == null || !S.hum[latest.by] || latest.at === react.last) return; react.last = latest.at;
      var robos = []; for (var i = 0; i < S.n; i++) if (!S.hum[i]) robos.push(i); if (!robos.length) return;
      var acc = null; robos.forEach(function (i) { if (latest.t.indexOf(S.names[i]) >= 0 && /怪しい|人狼でした/.test(latest.t)) acc = i; });
      if (acc != null) return later(function () { R.say('ちがいますよ! ' + ((claimsLocal[acc] || ['私は村人です'])[0].replace(/。.*$/, '')) + '。', S.names[acc]); }, 1200);
      if (Math.random() < .5) { var r = robos[rnd(robos.length)], sc = suspicion(S, ch), best = -1, mx = -99; for (var k = 0; k < S.n; k++) { if (k === r) continue; var v = sc[k] + Math.random(); if (v > mx) { mx = v; best = k; } } later(function () { R.say(san(S.names[best]) + 'が 気になりますね。', S.names[r]); }, 1600); }
    }
    HmtMode.watch(R, function (r, err) { if (err) { leave(); A.toast('へやが きえました'); return menu(); } paint(); hostStep(); react(); });
    paint(); hostStep();
  }
  /* ---- 入口 ---- */
  var N = 4;
  function menu() {
    leave(); sty();
    HmtMode.pick(A, { title: '人狼(ワンナイト)', game: 'jinro', back: function () { A.hub(); },
      solo: { desc: 'あなた + ロボット。ロボットが しゃべります' }, hot: { desc: '1台を まわして。昼は みんなで おしゃべり' }, net: { min: 2, max: 6, desc: '2〜6人。たりない席は ロボット(昼は チャット)', cfg: { n: 5 }, cfgText: '合計5人(たりない席は ロボット)',
        init: function (R) { var n = Math.min(6, Math.max(5, R.players.length)), names = R.players.slice(), hum = R.players.map(function () { return true; }), ri = 0; while (names.length < n) { names.push(ROBO[ri++ % ROBO.length]); hum.push(false); } var d = deal(n); return { n: n, names: names, hum: hum, role: d.role, mid: d.mid, act: {}, done: {}, ready: {}, votes: {}, phase2: 'night' }; } },
      onSolo: function () { setupSolo(); }, onHot: function () { setupHot(); }, onNet: function (R) { netGame(R); } });
  }
  function setupSolo() {
    A.draw('<h2>人狼 ・ ひとり</h2><div class="qc"><p class="qm" style="margin:0">役: おおかみ・うらない師・怪盗・むらびと。夜に 役を見て、昼は ロボットと おしゃべりして、おおかみを さがそう。</p></div><div class="qc"><b>人数(あなた + ロボット)</b><div style="display:flex;gap:6px;align-items:center;margin:6px 0"><button class="jnb" id="jm" style="width:56px;margin:0">−</button><b style="flex:1;text-align:center;font-size:1.5em" id="jn">' + N + '人</b><button class="jnb" id="jp" style="width:56px;margin:0">＋</button></div></div><button class="jnb pri" id="jgo">はじめる</button><button class="jnb" id="jbk">もどる</button>');
    $('#jm').onclick = function () { if (N > 3) N--; $('#jn').textContent = N + '人'; }; $('#jp').onclick = function () { if (N < 6) N++; $('#jn').textContent = N + '人'; };
    $('#jgo').onclick = function () { var names = ['あなた']; for (var i = 1; i < N; i++) names.push(ROBO[i - 1]); localGame([0], names); }; $('#jbk').onclick = menu;
  }
  function setupHot() {
    var H = 3, R2 = 0, nm = [];
    function paint() { var h = '<h2>人狼 ・ みんなで</h2><div class="qc"><b>人間の人数</b><div style="display:flex;gap:6px;align-items:center;margin:6px 0"><button class="jnb" id="jm" style="width:56px;margin:0">−</button><b style="flex:1;text-align:center;font-size:1.5em">' + H + '人</b><button class="jnb" id="jp" style="width:56px;margin:0">＋</button></div><b>ロボットを 足す</b><div style="display:flex;gap:6px;align-items:center;margin:6px 0"><button class="jnb" id="rm" style="width:56px;margin:0">−</button><b style="flex:1;text-align:center;font-size:1.5em">' + R2 + '体</b><button class="jnb" id="rp" style="width:56px;margin:0">＋</button></div>'; for (var i = 0; i < H; i++) h += '<input class="jin" data-i="' + i + '" maxlength="6" placeholder="プレイヤー' + (i + 1) + 'の名前" value="' + esc(nm[i] || '') + '" style="width:100%;box-sizing:border-box;min-height:44px;border-radius:10px;border:2px solid #d9d4c4;padding:4px 10px;margin:3px 0;font-size:16px">'; A.draw(h + '</div><button class="jnb pri" id="jgo">はじめる</button><button class="jnb" id="jbk">もどる</button>'); bind(); }
    function keep() { Array.prototype.forEach.call(A.root().querySelectorAll('.jin'), function (e) { nm[+e.dataset.i] = e.value.trim(); }); }
    function bind() {
      $('#jm').onclick = function () { keep(); if (H > 2) H--; paint(); }; $('#jp').onclick = function () { keep(); if (H + R2 < 6) H++; paint(); }; $('#rm').onclick = function () { keep(); if (R2 > 0) R2--; paint(); }; $('#rp').onclick = function () { keep(); if (H + R2 < 6) R2++; paint(); };
      $('#jgo').onclick = function () { keep(); if (H + R2 < 3) { A.toast('合計3人いじょうに してね'); return; } var names = [], used = {}; for (var i = 0; i < H; i++) { var x = nm[i] || ('プレイヤー' + (i + 1)); while (used[x]) x += '2'; used[x] = 1; names.push(x); } for (var j = 0; j < R2; j++) names.push(ROBO[j]); localGame(names.slice(0, H).map(function (x, i) { return i; }), names); }; $('#jbk').onclick = menu;
    }
    paint();
  }
  window.HmtJinro = { start: function (api) { A = api; sty(); var go = function () { menu(); }; if (window.HmtMode) go(); else { var sc = document.createElement('script'); sc.src = 'quiz-mode.js?v=2'; sc.onload = go; document.head.appendChild(sc); } }, _t: { deal: deal, tally: tally, robotLines: robotLines, robotVote: robotVote, robotNight: robotNight, finalRoles: finalRoles } };
})();
