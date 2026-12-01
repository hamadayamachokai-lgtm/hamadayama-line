/* パーティーゲーム(quiz.js の GAME メニューから呼ばれます: HmtParty.start(api, 'ito'|'jinro'|'life'))
   ひとつの スマホを みんなで まわして あそぶ ゲームです(2〜6人)。サーバーは使いません。 */
(function () {
  'use strict';
  var A, N = 3, names = [];
  var CSS = '#qz .pnum{font-size:64px;font-weight:900;text-align:center;margin:10px 0}#qz .pcard{all:unset;box-sizing:border-box;display:block;width:100%;text-align:center;border:3px dashed #8a7fd0;border-radius:18px;padding:22px 10px;background:#f4f1ff;font-weight:800;cursor:pointer;margin:8px 0}' +
    '#qz .prow{display:flex;gap:6px;align-items:center;justify-content:space-between;margin:6px 0}#qz .pn{all:unset;box-sizing:border-box;flex:1;min-height:46px;border:2px solid #d9d4c4;border-radius:12px;padding:6px 10px;background:#fff;font-weight:700;cursor:pointer;touch-action:manipulation}' +
    '#qz .pn.on{border-color:#6a4fd8;background:#efe8ff}#qz .pbig{font-size:1.25em;font-weight:900;text-align:center;margin:8px 0;line-height:1.5}#qz .ptrack{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin:8px 0}' +
    '#qz .pt{border-radius:8px;padding:3px 2px;min-height:48px;font-size:.62em;line-height:1.2;text-align:center;background:#fff;border:1.5px solid #d9d4c4;position:relative;overflow:hidden}#qz .pt.p{background:#e6f6ec}#qz .pt.m{background:#fdeaea}#qz .pt.s{background:#fff6d8}#qz .pt .tk{position:absolute;right:1px;bottom:0;font-size:1.3em}' +
    '#qz .pnl{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0}#qz .pnl .qb{flex:1;min-width:30%}#qz .pdice{font-size:72px;text-align:center;margin:6px 0;line-height:1}';
  function $(s) { return A.root().querySelector(s); }
  function esc(s) { return A.esc(s); }
  function sty() { if (!document.getElementById('pycss')) { var st = document.createElement('style'); st.id = 'pycss'; st.textContent = CSS; document.head.appendChild(st); } }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nm(i) { return names[i] || ('プレイヤー' + (i + 1)); }
  function menu() {
    A.draw('<h2>パーティーゲーム</h2><div class="qc"><p class="qm" style="margin:0">1台の スマホを みんなで まわして あそびます。(2〜6人)</p></div>' +
      '<button class="qb pri" id="pi">🔢 ito(イト)</button><button class="qb pri" id="pj">🐺 人狼カード(ワンナイト)</button><button class="qb pri" id="pl">🎲 人生ゲーム</button><button class="qb" id="pb">GAMEにもどる</button>');
    $('#pi').onclick = function () { setup('ito'); }; $('#pj').onclick = function () { setup('jinro'); }; $('#pl').onclick = function () { setup('life'); }; $('#pb').onclick = function () { A.hub(); };
  }
  function setup(g) {
    var min = g === 'jinro' ? 3 : 2, max = g === 'life' ? 4 : 6; if (N < min) N = min; if (N > max) N = max;
    var title = g === 'ito' ? 'ito(イト)' : g === 'jinro' ? '人狼カード' : '人生ゲーム';
    var rule = g === 'ito' ? '1〜100の 数字カードが ひとりに1まい くばられます。お題に ちなんだ「ことば」で 数字の大きさを つたえあい、小さい順に ならべられたら 成功!(数字そのものは 言わない)' : g === 'jinro' ? '役: おおかみ・うらない師・怪盗・むらびと。夜に こっそり 役を見て、昼に 話しあって 投票。おおかみを つるせば むらびと側の勝ち!' : 'ルーレットを まわして ゴールを めざそう。マスの できごとで お金が ふえたり へったり。ゴール時に 持ち金が いちばん多い人の勝ち!';
    A.draw('<h2>' + title + '</h2><div class="qc"><p class="qm" style="margin:0">' + rule + '</p></div><div class="qc"><b>人数</b><div class="prow"><button class="qb" id="pm">−</button><b style="font-size:1.6em" id="pnn">' + N + '人</b><button class="qb" id="pp">＋</button></div><div id="pnames"></div></div><button class="qb pri" id="pgo">はじめる</button><button class="qb" id="pk">もどる</button>');
    function nameBoxes() { var h = ''; for (var i = 0; i < N; i++) h += '<input class="pnm" data-i="' + i + '" placeholder="プレイヤー' + (i + 1) + 'の名前" maxlength="8" value="' + esc(names[i] || '') + '" style="width:100%;box-sizing:border-box;min-height:44px;border-radius:10px;border:2px solid #d9d4c4;padding:4px 10px;margin:3px 0;font-size:1em">'; $('#pnames').innerHTML = h; $('#pnn').textContent = N + '人'; }
    function keep() { Array.prototype.forEach.call(A.root().querySelectorAll('.pnm'), function (e) { names[+e.dataset.i] = e.value.trim(); }); }
    nameBoxes(); $('#pm').onclick = function () { keep(); if (N > min) N--; nameBoxes(); }; $('#pp').onclick = function () { keep(); if (N < max) N++; nameBoxes(); };
    $('#pgo').onclick = function () { keep(); (g === 'ito' ? ito : g === 'jinro' ? jinro : life)(); }; $('#pk').onclick = menu;
  }
  /* 手わたし画面: 「○○さんに わたしてね」→タップ→ 中身を見せる */
  function pass(i, label, then) {
    A.draw('<h2>' + esc(label) + '</h2><div class="pbig">📱 ' + esc(nm(i)) + ' さんに<br>スマホを わたしてね</div><p class="qm" style="text-align:center">ほかの人は 画面を 見ないでね</p><button class="pcard" id="pshow">タップして 見る</button>');
    $('#pshow').onclick = then;
  }

  /* ---------------- ito ---------------- */
  var THEMES = ['あったらうれしい もの(ほしさ)', '「大きい」と おもう 生き物(大きさ)', 'いきたい 場所(いきたさ)', 'こわいもの(こわさ)', 'おいしい たべもの(おいしさ)', '町会で あったら いいな と思う 行事(にぎやかさ)', 'ねぼうしたときの やばさ(やばさ)', '重いと おもう もの(重さ)', 'あつい と感じる もの(あつさ)', '持っていると 自まんできる もの(すごさ)'];
  var it = null;
  function ito() {
    var nums = shuffle(Array.apply(null, Array(100)).map(function (_, i) { return i + 1; })).slice(0, N);
    it = { nums: nums, theme: THEMES[Math.floor(Math.random() * THEMES.length)], order: [] }; itoShow(0);
  }
  function itoShow(i) {
    if (i >= N) return itoTheme();
    pass(i, 'ito', function () {
      A.draw('<h2>' + esc(nm(i)) + ' さんの 数字</h2><div class="pnum">' + it.nums[i] + '</div><p class="qm" style="text-align:center">1〜100 の うち、これが あなたの 数字。<br>おぼえたら「かくす」を おして ね。</p><button class="qb pri" id="phide">かくす</button>');
      $('#phide').onclick = function () { itoShow(i + 1); };
    });
  }
  function itoTheme() {
    A.draw('<h2>ito</h2><div class="qc"><p class="qm" style="margin:0">お題</p><div class="pbig">' + esc(it.theme) + '</div></div><p class="qm">みんな、この お題に あう「ことば」で 自分の 数字の大きさを 言います。(数字そのものは NG)<br>話しあって、小さい順に 下で タップして ならべてね。</p><div id="plist"></div><div class="pnl"><button class="qb" id="prs">ならびなおし</button><button class="qb pri" id="pok">これで けってい</button></div>');
    function paint() {
      var h = ''; for (var i = 0; i < N; i++) { var pos = it.order.indexOf(i); h += '<button type="button" class="pn' + (pos >= 0 ? ' on' : '') + '" data-i="' + i + '">' + (pos >= 0 ? (pos + 1) + '番め  ' : '') + esc(nm(i)) + '</button>'; }
      $('#plist').innerHTML = h; A.bind('#plist .pn', function (b) { var i = +b.dataset.i, p = it.order.indexOf(i); if (p >= 0) it.order.splice(p, 1); else it.order.push(i); paint(); });
    }
    paint(); $('#prs').onclick = function () { it.order = []; paint(); }; $('#pok').onclick = function () { if (it.order.length < N) { A.toast && A.toast('ぜんいん ならべてね'); return; } itoEnd(); };
  }
  function itoEnd() {
    var ok = true; for (var i = 1; i < N; i++) if (it.nums[it.order[i - 1]] > it.nums[it.order[i]]) ok = false;
    var rows = it.order.map(function (p) { return '<div class="prow"><span>' + esc(nm(p)) + '</span><b style="font-size:1.4em">' + it.nums[p] + '</b></div>'; }).join('');
    A.draw('<h2>けっか</h2><div class="pbig">' + (ok ? '🎉 せいこう!' : '😢 ざんねん…') + '</div><div class="qc">' + rows + '</div><p class="qm">' + (ok ? 'ぴったり 小さい順に ならびました。' : '小さい順に なっていませんでした。つぎは ことばの えらびかたを 工夫してみよう。') + '</p><button class="qb pri" id="pag">もういちど</button><button class="qb" id="pmn">メニューへ</button>');
    $('#pag').onclick = ito; $('#pmn').onclick = menu;
  }

  /* ---------------- 人狼カード(ワンナイト) ---------------- */
  var RN = { wolf: '🐺 おおかみ', seer: '🔮 うらない師', thief: '🦝 怪盗', vill: '🧑‍🌾 むらびと' };
  var J = null;
  function jinro() {
    var deck = ['wolf', 'wolf', 'seer', 'thief']; while (deck.length < N + 2) deck.push('vill');
    deck = shuffle(deck); J = { role: deck.slice(0, N), mid: deck.slice(N), act: [], votes: [] }; jNight(0);
  }
  function jNight(i) {
    if (i >= N) return jDay();
    pass(i, '夜', function () {
      var r = J.role[i], h = '<h2>' + esc(nm(i)) + ' さんの 役</h2><div class="pbig">' + RN[r] + '</div>';
      if (r === 'wolf') { var mate = J.role.map(function (x, k) { return x === 'wolf' && k !== i ? nm(k) : null; }).filter(Boolean); h += '<p class="qm" style="text-align:center">' + (mate.length ? '仲間のおおかみ: <b>' + esc(mate.join('、')) + '</b>' : '仲間は いません(もうひとりは 場に ふせた カード)') + '</p><button class="qb pri" id="pdone">かくす</button>'; A.draw(h); $('#pdone').onclick = function () { jNight(i + 1); }; }
      else if (r === 'seer') { h += '<p class="qm" style="text-align:center">だれかの 役を ひとり 見られます。</p><div id="pl"></div>'; A.draw(h); var ol = ''; for (var k = 0; k < N; k++) if (k !== i) ol += '<button type="button" class="pn" data-k="' + k + '">' + esc(nm(k)) + ' を 見る</button>'; ol += '<button type="button" class="pn" data-k="mid">場の2まいを 見る</button>'; $('#pl').innerHTML = ol;
        A.bind('#pl .pn', function (b) { var k = b.dataset.k; $('#pl').innerHTML = '<div class="pbig">' + (k === 'mid' ? J.mid.map(function (x) { return RN[x]; }).join('<br>') : esc(nm(+k)) + ' は ' + RN[J.role[+k]]) + '</div><button class="qb pri" id="pdone">かくす</button>'; $('#pdone').onclick = function () { jNight(i + 1); }; }); }
      else if (r === 'thief') { h += '<p class="qm" style="text-align:center">だれかと 役を 入れかえます(自分の新しい役は あとで しるされます)。</p><div id="pl"></div>'; A.draw(h); var o2 = ''; for (var k2 = 0; k2 < N; k2++) if (k2 !== i) o2 += '<button type="button" class="pn" data-k="' + k2 + '">' + esc(nm(k2)) + ' と かえる</button>'; o2 += '<button type="button" class="pn" data-k="none">かえない</button>'; $('#pl').innerHTML = o2;
        A.bind('#pl .pn', function (b) { var k = b.dataset.k; if (k !== 'none') { J.act.push([i, +k]); $('#pl').innerHTML = '<div class="pbig">' + esc(nm(+k)) + ' の 役は<br>' + RN[J.role[+k]] + ' でした。<br>あなたは これに なります</div><button class="qb pri" id="pdone">かくす</button>'; } else $('#pl').innerHTML = '<div class="pbig">そのまま。</div><button class="qb pri" id="pdone">かくす</button>'; $('#pdone').onclick = function () { jNight(i + 1); }; }); }
      else { h += '<p class="qm" style="text-align:center">とくに することは ありません。昼に ふつうの人を よそおおう。</p><button class="qb pri" id="pdone">かくす</button>'; A.draw(h); $('#pdone').onclick = function () { jNight(i + 1); }; }
    });
  }
  var jt = null;
  function jDay() {
    J.act.forEach(function (a) { var t = J.role[a[0]]; J.role[a[0]] = J.role[a[1]]; J.role[a[1]] = t; });   // 怪盗の入れかえ(夜の おわりに ぜんぶ反映)
    var left = 180;
    A.draw('<h2>昼の 話しあい</h2><div class="pnum" id="ptm">3:00</div><p class="qm">だれが おおかみか 話しあおう。じぶんの 役は うそを ついてもOK。<br>※ 怪盗は 入れかえで 役が かわっているかも…</p><button class="qb pri" id="pvt">投票へ すすむ</button>');
    clearInterval(jt); jt = setInterval(function () { if (!$('#ptm')) { clearInterval(jt); return; } left--; $('#ptm').textContent = Math.floor(left / 60) + ':' + ('0' + (left % 60)).slice(-2); if (left <= 0) { clearInterval(jt); jVote(0); } }, 1000);
    $('#pvt').onclick = function () { clearInterval(jt); jVote(0); };
  }
  function jVote(i) {
    if (i >= N) return jEnd();
    pass(i, '投票', function () {
      var h = '<h2>' + esc(nm(i)) + ' さんの 投票</h2><p class="qm">いちばん あやしい人を ひとり えらんでね。</p><div id="pl">'; for (var k = 0; k < N; k++) if (k !== i) h += '<button type="button" class="pn" data-k="' + k + '">' + esc(nm(k)) + '</button>'; A.draw(h + '</div>');
      A.bind('#pl .pn', function (b) { J.votes[i] = +b.dataset.k; jVote(i + 1); });
    });
  }
  function jEnd() {
    var cnt = []; for (var i = 0; i < N; i++) cnt.push(0); J.votes.forEach(function (v) { cnt[v]++; });
    var mx = Math.max.apply(null, cnt), out = []; cnt.forEach(function (c, i) { if (c === mx) out.push(i); });
    var wolves = J.role.map(function (r, i) { return r === 'wolf' ? i : -1; }).filter(function (x) { return x >= 0; });
    var villWin;
    if (!wolves.length) villWin = mx === 1 && out.length === N; else villWin = out.some(function (k) { return J.role[k] === 'wolf'; });
    var rows = J.role.map(function (r, i) { return '<div class="prow"><span>' + esc(nm(i)) + (out.indexOf(i) >= 0 ? ' 🪢' : '') + '</span><span>' + RN[r] + '(' + cnt[i] + '票)</span></div>'; }).join('');
    A.draw('<h2>けっか</h2><div class="pbig">' + (villWin ? '🎉 むらびと側の 勝ち!' : '🐺 おおかみ側の 勝ち!') + '</div><div class="qc">' + rows + '<p class="qm" style="margin:6px 0 0">場のカード: ' + J.mid.map(function (x) { return RN[x]; }).join(' / ') + (wolves.length ? '' : '<br>(おおかみが 場にいました。みんなが 1票ずつなら 平和むらで 勝ち)') + '</p></div><button class="qb pri" id="pag">もういちど</button><button class="qb" id="pmn">メニューへ</button>');
    $('#pag').onclick = jinro; $('#pmn').onclick = menu;
  }

  /* ---------------- 人生ゲーム ---------------- */
  var SQ = [
    ['スタート', 'n', 0], ['入学 おめでとう', 'p', 100], ['アルバイトで 稼ぐ', 'p', 150], ['ともだちと 旅行', 'm', -100], ['資格に 合格!', 'p', 200], ['就職!', 's', 300],
    ['残業で お給料アップ', 'p', 200], ['スマホを 買いかえる', 'm', -150], ['町会の 夏まつりで 大活躍', 'p', 120], ['けっこん!', 's', 400], ['ご祝儀を もらう', 'p', 300], ['新居を 買う', 'm', -500],
    ['赤ちゃん 誕生', 's', 250], ['家族で キャンプ', 'm', -120], ['昇進!', 'p', 400], ['車が こわれた', 'm', -300], ['宝くじ 当たり!', 'p', 600], ['子どもの 入学式', 'm', -200],
    ['マイホームの 修理', 'm', -250], ['趣味が 仕事に', 'p', 350], ['町会の 役員に えらばれる', 's', 200], ['病気で 入院', 'm', -300], ['ボーナス!', 'p', 500], ['孫が 生まれる', 's', 300],
    ['同窓会', 'm', -80], ['ご近所で おすそわけ', 'p', 100], ['健康診断で 良好', 'p', 150], ['旅行券が 当たる', 'p', 250], ['のんびり 老後', 's', 100], ['ゴール!', 'g', 1000]
  ];
  var LF = null;
  function life() {
    LF = { pos: [], money: [], turn: 0, log: '', done: [], rolling: false }; for (var i = 0; i < N; i++) { LF.pos.push(0); LF.money.push(1000); LF.done.push(false); } lfDraw();
  }
  function lfDraw() {
    var tr = ''; SQ.forEach(function (s, i) { var tk = ''; LF.pos.forEach(function (p, k) { if (p === i) tk += ['🔴', '🔵', '🟢', '🟡'][k]; }); tr += '<div class="pt ' + (s[1] === 'p' ? 'p' : s[1] === 'm' ? 'm' : s[1] === 's' ? 's' : '') + '"><b>' + i + '</b><br>' + esc(s[0]) + '<span class="tk">' + tk + '</span></div>'; });
    var sc = LF.money.map(function (m, k) { return '<div class="prow"><span>' + ['🔴', '🔵', '🟢', '🟡'][k] + ' ' + esc(nm(k)) + (LF.done[k] ? ' 🏁' : '') + (k === LF.turn && !LF.over ? ' ◀' : '') + '</span><b>' + m + ' 万円</b></div>'; }).join('');
    A.draw('<h2>人生ゲーム</h2><div class="qc">' + sc + '</div><div class="ptrack">' + tr + '</div><div class="pdice" id="pdi">🎲</div><div class="pbig" id="plg" style="white-space:pre-line">' + esc(LF.log || (nm(LF.turn) + ' さんの番です')) + '</div>' + (LF.over ? '<button class="qb pri" id="pag">もういちど</button><button class="qb" id="pmn">メニューへ</button>' : '<button class="qb pri" id="proll">🎲 ルーレットを まわす</button><button class="qb" id="pq">やめる</button>'));
    if (LF.over) { $('#pag').onclick = life; $('#pmn').onclick = menu; return; }
    $('#proll').onclick = roll; $('#pq').onclick = menu;
  }
  function roll() {
    if (LF.rolling) return; LF.rolling = true; var n = 0, v = 1, d = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'], k = LF.turn;
    var iv = setInterval(function () { v = 1 + Math.floor(Math.random() * 6); var e = $('#pdi'); if (e) e.textContent = d[v - 1]; if (++n >= 10) { clearInterval(iv); LF.rolling = false; move(k, v); } }, 80);
  }
  function move(k, v) {
    var np = Math.min(LF.pos[k] + v, SQ.length - 1); LF.pos[k] = np; var s = SQ[np], t = nm(k) + ' は ' + v + ' 進んで「' + s[0] + '」';
    if (s[1] === 'p') { LF.money[k] += s[2]; t += ' → +' + s[2] + '万円'; } else if (s[1] === 'm') { LF.money[k] += s[2]; t += ' → ' + s[2] + '万円'; } else if (s[1] === 's') { LF.money[k] += s[2]; t += ' → 人生のイベント +' + s[2] + '万円'; }
    else if (s[1] === 'g') { LF.money[k] += s[2] - 0; LF.done[k] = true; t += ' → ゴール! ボーナス +' + s[2] + '万円'; }
    if (np === SQ.length - 1) { LF.done[k] = true; }
    if (LF.done.every(function (x) { return x; })) { LF.over = true; var bi = 0; LF.money.forEach(function (m, i) { if (m > LF.money[bi]) bi = i; }); t += '\n🏆 ' + nm(bi) + ' さんの 勝ち! (' + LF.money[bi] + '万円)'; LF.log = t; return lfDraw(); }
    var nx = k; for (var i = 1; i <= N; i++) { var c = (k + i) % N; if (!LF.done[c]) { nx = c; break; } }
    LF.turn = nx; LF.log = t + '\n→ つぎは ' + nm(nx) + ' さん'; lfDraw();
  }
  function startGame(api, which) { A = api; sty(); if (which === 'ito' || which === 'jinro' || which === 'life') setup(which); else menu(); }
  window.HmtParty = { start: startGame, _SQ: SQ };
})();
