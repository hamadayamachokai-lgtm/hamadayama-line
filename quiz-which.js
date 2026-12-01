/* どっちが正解?(quiz.js の GAME メニューから呼ばれます: HmtWhich.start(api))
   微妙にちがう2つ(絵・写真ふうの図)から、正しい方をえらびます。1回10問。ひとりで あそびます。
   カテゴリ: 道路・マーク / LINEとスマホ / 学校と身のまわり / 実はある?ない? / 法律になってる?ない? */
(function () {
  'use strict';
  var A, KEY = 'hmt_which_v1', Q = [], idx = 0, score = 0, cat = '';
  var CSS = '#qz .wcards{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}#qz .wc{all:unset;box-sizing:border-box;cursor:pointer;background:#fff;border:3px solid #d9d4c4;border-radius:18px;padding:8px;text-align:center;font-weight:800;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:150px;touch-action:manipulation}' +
    '#qz .wc svg{width:100%;max-width:150px;height:auto}#qz .wc .wl{font-size:.95em;line-height:1.3}#qz .wc.ok{border-color:#1f9d57;background:#e6f6ec}#qz .wc.ng{border-color:#d33;background:#fdeaea}#qz .wc:disabled{cursor:default}' +
    '#qz .wq{font-size:1.15em;font-weight:800;line-height:1.5;margin:8px 0}#qz .wex{margin:10px 0;padding:10px 12px;border-radius:14px;background:#fff8e6;border:2px solid #f0d48a;line-height:1.6}' +
    '#qz .wbig{font-size:46px;line-height:1}#qz .wtag{display:inline-block;padding:2px 10px;border-radius:99px;background:#efe8ff;color:#5a3fb0;font-size:.8em;font-weight:800}';
  /* ---- 絵(SVG) ---- */
  function sv(w, h, inner) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + inner + '</svg>'; }
  function phone(inner) { return sv(120, 150, '<rect x="4" y="2" width="112" height="146" rx="14" fill="#e9eef5" stroke="#556" stroke-width="3"/><rect x="12" y="14" width="96" height="122" rx="4" fill="#9fb4d1"/>' + inner); }
  function bub(x, y, w, col, txt, tailRight, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="24" rx="10" fill="' + col + '"/><path d="' + (tailRight ? 'M' + (x + w - 2) + ' ' + (y + 6) + ' l8 6 l-10 4z' : 'M' + (x + 2) + ' ' + (y + 6) + ' l-8 6 l10 4z') + '" fill="' + col + '"/><text x="' + (x + w / 2) + '" y="' + (y + 16) + '" font-size="11" text-anchor="middle" fill="#222" font-family="sans-serif">' + txt + '</text>' + (extra || ''); }
  var SVG = {
    mineRight: phone(bub(18, 24, 50, '#fff', 'やあ', false) + bub(46, 62, 52, '#7ede63', 'OK!', true) + '<text x="44" y="90" font-size="8" text-anchor="end" fill="#234" font-family="sans-serif">既読</text>'),
    mineLeft: phone(bub(52, 24, 50, '#fff', 'やあ', true) + bub(20, 62, 52, '#7ede63', 'OK!', false) + '<text x="76" y="90" font-size="8" fill="#234" font-family="sans-serif">既読</text>'),
    readLeft: phone(bub(18, 24, 50, '#fff', 'ねえ', false) + bub(40, 62, 56, '#7ede63', 'いいよ', true) + '<text x="36" y="86" font-size="9" text-anchor="end" fill="#123" font-family="sans-serif">既読</text>'),
    readRight: phone(bub(18, 24, 50, '#fff', 'ねえ', false) + bub(40, 62, 56, '#7ede63', 'いいよ', true) + '<text x="100" y="92" font-size="9" fill="#123" font-family="sans-serif">既読</text>'),
    tomareDown: sv(120, 120, '<polygon points="10,14 110,14 60,108" fill="#fff" stroke="#d11" stroke-width="10" stroke-linejoin="round"/><polygon points="26,26 94,26 60,90" fill="#d11"/><text x="60" y="50" font-size="17" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">止まれ</text>'),
    tomareUp: sv(120, 120, '<polygon points="60,10 112,104 8,104" fill="#fff" stroke="#d11" stroke-width="10" stroke-linejoin="round"/><polygon points="60,32 92,90 28,90" fill="#d11"/><text x="60" y="84" font-size="15" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">止まれ</text>'),
    noEntry: sv(120, 120, '<circle cx="60" cy="60" r="52" fill="#d11"/><rect x="22" y="50" width="76" height="20" rx="2" fill="#fff"/>'),
    noPark: sv(120, 120, '<circle cx="60" cy="60" r="52" fill="#1d4ed8"/><circle cx="60" cy="60" r="44" fill="none" stroke="#fff" stroke-width="4"/><path d="M30 30 L90 90 M90 30 L30 90" stroke="#d11" stroke-width="10" stroke-linecap="round"/>'),
    sigGood: sv(150, 70, '<rect x="5" y="8" width="140" height="54" rx="27" fill="#2b2f3a"/><circle cx="35" cy="35" r="17" fill="#18b86b"/><circle cx="75" cy="35" r="17" fill="#f6c915"/><circle cx="115" cy="35" r="17" fill="#e5322b"/>'),
    sigBad: sv(150, 70, '<rect x="5" y="8" width="140" height="54" rx="27" fill="#2b2f3a"/><circle cx="35" cy="35" r="17" fill="#e5322b"/><circle cx="75" cy="35" r="17" fill="#f6c915"/><circle cx="115" cy="35" r="17" fill="#18b86b"/>'),
    yubinGood: sv(100, 100, '<g stroke="#d11" stroke-width="10" stroke-linecap="butt"><line x1="14" y1="26" x2="86" y2="26"/><line x1="24" y1="46" x2="76" y2="46"/><line x1="50" y1="26" x2="50" y2="90"/></g>'),
    yubinBad: sv(100, 100, '<g stroke="#d11" stroke-width="10" stroke-linecap="butt"><line x1="24" y1="26" x2="76" y2="26"/><line x1="14" y1="46" x2="86" y2="46"/><line x1="50" y1="26" x2="50" y2="90"/></g>'),
    boardGreen: sv(140, 90, '<rect x="6" y="6" width="128" height="62" rx="4" fill="#2f5d46" stroke="#b58b52" stroke-width="6"/><text x="70" y="44" font-size="16" text-anchor="middle" fill="#fff" font-family="sans-serif">あいうえお</text><rect x="20" y="72" width="60" height="8" fill="#b58b52"/>'),
    boardBlack: sv(140, 90, '<rect x="6" y="6" width="128" height="62" rx="4" fill="#161616" stroke="#b58b52" stroke-width="6"/><text x="70" y="44" font-size="16" text-anchor="middle" fill="#fff" font-family="sans-serif">あいうえお</text><rect x="20" y="72" width="60" height="8" fill="#b58b52"/>'),
    coin1: sv(100, 100, '<circle cx="50" cy="50" r="38" fill="#cfd5dc" stroke="#8a929c" stroke-width="4"/><text x="50" y="62" font-size="34" font-weight="900" text-anchor="middle" fill="#59616b" font-family="sans-serif">1</text><path d="M10 84 q40 14 80 0" stroke="#4aa3e0" stroke-width="5" fill="none"/>'),
    pencil: sv(120, 60, '<polygon points="8,30 28,18 28,42" fill="#f3d9a8"/><polygon points="8,30 15,26 15,34" fill="#333"/><rect x="28" y="18" width="70" height="24" fill="#f5b800"/><rect x="98" y="18" width="14" height="24" fill="#e57"/>')
  };
  function emo(e, t) { return '<div class="wbig">' + e + '</div>'; }
  function T(a, b) { return [a, b]; }
  /* L/R の書き方: {h: 絵(html), l: ラベル}。a: 正しい方('L' か 'R')、x: 解説。出すときに 左右を ランダムに入れかえます */
  var BANK = [
    { c: '道路・マーク', q: '「止まれ」の標識は どっち?', L: { h: SVG.tomareDown, l: '▽ さかさ三角' }, R: { h: SVG.tomareUp, l: '△ ふつうの三角' }, a: 'L', x: '日本の「止まれ」は、さかさ三角(逆三角形)。ほかの標識とまちがえにくい、世界でもめずらしい形です。' },
    { c: '道路・マーク', q: '車が入ってはいけない「進入禁止」は どっち?', L: { h: SVG.noEntry, l: '赤い丸に 白い横棒' }, R: { h: SVG.noPark, l: '青い丸に 赤いバツ' }, a: 'L', x: '赤い丸に白い横棒が「車両進入禁止」。青い丸に赤いバツは「駐停車禁止」です。' },
    { c: '道路・マーク', q: '日本の たてならび でない 信号。左から ならんでいるのは どっち?', L: { h: SVG.sigGood, l: '青・黄・赤' }, R: { h: SVG.sigBad, l: '赤・黄・青' }, a: 'L', x: '日本の横型の信号は、左から「青・黄・赤」の順です。(縦型は 上が赤、下が青)' },
    { c: '道路・マーク', q: '郵便マーク「〒」は どっち?', L: { h: SVG.yubinBad, l: '上の横棒が みじかい' }, R: { h: SVG.yubinGood, l: '上の横棒が ながい' }, a: 'R', x: '「〒」は、上の横棒の方が長く、2本目はそれより短くなっています。' },
    { c: 'LINEとスマホ', q: 'LINEで じぶんが送った ふきだし(みどり)は?', L: { h: SVG.mineLeft, l: '画面の 左がわ' }, R: { h: SVG.mineRight, l: '画面の 右がわ' }, a: 'R', x: '自分のふきだしは 右がわ(緑)、相手のふきだしは 左がわ(白)に出ます。' },
    { c: 'LINEとスマホ', q: '「既読」が出るのは どっち?', L: { h: SVG.readLeft, l: 'ふきだしの 左(よこ)' }, R: { h: SVG.readRight, l: 'ふきだしの 右(よこ)' }, a: 'L', x: '自分のふきだしの 左がわに「既読」が出ます。' },
    { c: '学校と身のまわり', q: '学校の黒板、実際に いちばん多い色は?', L: { h: SVG.boardBlack, l: '黒' }, R: { h: SVG.boardGreen, l: '深い緑' }, a: 'R', x: '名前は「黒板」ですが、目にやさしい深い緑色のものが多いです。' },
    { c: '学校と身のまわり', q: '学校の「百葉箱(ひゃくようそう)」で はかるのは?', L: { h: emo('🌡️'), l: '気温・湿度' }, R: { h: emo('🌧️'), l: '雨の量' }, a: 'L', x: '白い木の箱の中に温度計・湿度計が入っていて、直射日光や雨風を さけて気温や湿度をはかります。' },
    { c: '学校と身のまわり', q: '学校給食の 牛乳びん(パック)の ふつうの量は?', L: { h: emo('🥛'), l: '200ml' }, R: { h: emo('🥛'), l: '500ml' }, a: 'L', x: '学校給食用の牛乳は、1本 200ml が基本です。' },
    { c: '学校と身のまわり', q: 'ランドセルの 名前のもとの 言葉は どこの国の言葉?', L: { h: emo('🎒'), l: 'オランダ語(ransel)' }, R: { h: emo('🎒'), l: 'フランス語' }, a: 'L', x: 'ランドセルは、オランダ語で「背のう(せおう かばん)」をいう ransel(ランセル)がもとだといわれます。' },
    { c: '実はある?ない?', q: '1円玉は 水に うく?', L: { h: SVG.coin1, l: '実は うく' }, R: { h: SVG.coin1, l: 'うかない(しずむ)' }, a: 'L', x: '1円玉は アルミニウム製で とても軽く、そっと置くと 表面張力で 水にうきます。' },
    { c: '実はある?ない?', q: 'えんぴつの芯(しん)の 中身は?', L: { h: SVG.pencil, l: '鉛(なまり)' }, R: { h: SVG.pencil, l: '黒鉛(こくえん)と粘土' }, a: 'R', x: '名前は「鉛筆」ですが、鉛は入っていません。黒鉛(炭素)と粘土でできています。' },
    { c: '実はある?ない?', q: '金魚に「胃」は?', L: { h: emo('🐠'), l: '胃がある' }, R: { h: emo('🐠'), l: '実は 胃がない' }, a: 'R', x: '金魚(コイのなかま)には 胃がありません。食べたものは 腸でどんどん運ばれます。' },
    { c: '実はある?ない?', q: '東京タワーと エッフェル塔、高いのは?', L: { h: emo('🗼'), l: '東京タワー(333m)' }, R: { h: emo('🗼'), l: 'エッフェル塔(330m)' }, a: 'L', x: '東京タワーは 333m、エッフェル塔は 約330m。東京タワーの方が 少し高いです。' },
    { c: '実はある?ない?', q: '日本の硬貨で まん中に 穴があるのは?', L: { h: emo('🪙'), l: '5円玉と50円玉' }, R: { h: emo('🪙'), l: '10円玉と100円玉' }, a: 'L', x: '穴があいているのは 5円玉と50円玉です。' },
    { c: '法律になってる?', q: '自転車に乗るときの ヘルメット。法律で…', L: { h: emo('🚲'), l: '全年齢で 努力義務(2023年〜)' }, R: { h: emo('🚲'), l: '法律では なにも決まっていない' }, a: 'L', x: '2023年4月から、自転車に乗る 全ての人が ヘルメットをかぶるよう努める「努力義務」になりました(罰則はなし)。' },
    { c: '法律になってる?', q: '「歩きスマホ」を 全国で禁止する 法律は?', L: { h: emo('📱'), l: 'ある(罰則つき)' }, R: { h: emo('📱'), l: '全国一律の法律は ない' }, a: 'R', x: '歩きスマホを全国一律で禁止する法律はありません。(一部の自治体の条例や、鉄道会社のよびかけなどです)' },
    { c: '法律になってる?', q: '自転車の「ながらスマホ」は?', L: { h: emo('🚴'), l: '罰則つきで 禁止されている' }, R: { h: emo('🚴'), l: '禁止されていない' }, a: 'L', x: '自転車の運転中のスマホ使用は 禁止で、2024年11月から 罰則も強化されました。' },
    { c: '法律になってる?', q: '自転車の「酒気帯び運転」は?', L: { h: emo('🍺'), l: '罰則つきで 禁止' }, R: { h: emo('🍺'), l: '自転車は OK' }, a: 'L', x: '自転車でも 酒気帯び運転は禁止です(2024年11月から 罰則が新しく)。' },
    { c: '法律になってる?', q: '成人の年れいは?', L: { h: emo('🎓'), l: '18歳(2022年4月〜)' }, R: { h: emo('🎓'), l: '20歳のまま' }, a: 'L', x: '2022年4月から、民法上の成人年れいは 18歳になりました。(お酒・たばこ は20歳のまま)' },
    { c: '法律になってる?', q: '20歳 未満の お酒は?', L: { h: emo('🍶'), l: '法律で 禁止' }, R: { h: emo('🍶'), l: '18歳なら OK' }, a: 'L', x: '飲酒は 今も20歳から。成人年れいが18歳になっても 変わりません。' },
    { c: '法律になってる?', q: '年賀状を出さないと…', L: { h: emo('✉️'), l: '罰則がある' }, R: { h: emo('✉️'), l: '罰則など ない' }, a: 'R', x: '年賀状は 出さなくても 法律上の罰則はありません。' },
    { c: '法律になってる?', q: 'レジ袋の 有料化は?', L: { h: emo('🛍️'), l: '全国で 義務(2020年7月〜)' }, R: { h: emo('🛍️'), l: '店の自由で 決まりはない' }, a: 'L', x: '2020年7月から、プラスチック製のレジ袋は 全国のお店で 有料化が義務になりました。' },
    { c: '法律になってる?', q: '自転車の「ふたり乗り」は?', L: { h: emo('🚲'), l: '原則 禁止' }, R: { h: emo('🚲'), l: '自由に OK' }, a: 'L', x: '自転車の二人乗りは 原則禁止です(幼児を 決まった座席に のせる場合などを のぞく)。' }
  ];
  /* ---- 画面 ---- */
  function $(s) { return A.root().querySelector(s); }
  function esc(s) { return A.esc(s); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* 保存できなくても あそべる */ } }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function home() {
    var s = load(), cats = ['ぜんぶ'].concat(BANK.map(function (b) { return b.c; }).filter(function (c, i, ar) { return ar.indexOf(c) === i; }));
    A.draw('<h2>どっちが正解?</h2><div class="qc"><p class="qm" style="margin:0 0 8px">ちょっとだけ ちがう ふたつから、正しい方を えらぼう。1回 10問。</p>' +
      '<label style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0;font-weight:800"><span>カテゴリ</span><select id="wcat" style="flex:1;max-width:65%;min-height:46px;font-size:1em;font-weight:700;border-radius:12px">' + cats.map(function (c) { return '<option value="' + (c === 'ぜんぶ' ? '' : esc(c)) + '"' + ((c === 'ぜんぶ' ? '' : c) === cat ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') + '</select></label>' +
      '<p class="qm" style="margin:6px 0 0">ベスト: ' + (s.best == null ? 'まだ なし' : s.best + ' / 10') + '</p></div>' +
      '<button class="qb pri" id="wgo">スタート</button><button class="qb" id="wback">GAMEにもどる</button>');
    $('#wcat').onchange = function () { cat = this.value; }; $('#wgo').onclick = start; $('#wback').onclick = function () { A.hub(); };
  }
  function start() {
    var pool = BANK.filter(function (b) { return !cat || b.c === cat; });
    Q = shuffle(pool).slice(0, 10); idx = 0; score = 0; ask();
  }
  function ask() {
    if (idx >= Q.length) return fin();
    var b = Q[idx], flip = Math.random() < .5, L = flip ? b.R : b.L, R = flip ? b.L : b.R, ans = flip ? (b.a === 'L' ? 'R' : 'L') : b.a;
    A.draw('<h2>どっちが正解?</h2><div class="qm" style="display:flex;justify-content:space-between"><span class="wtag">' + esc(b.c) + '</span><span>' + (idx + 1) + ' / ' + Q.length + '  ⭕' + score + '</span></div><div class="wq">' + esc(b.q) + '</div>' +
      '<div class="wcards"><button type="button" class="wc" data-s="L" aria-label="左: ' + esc(L.l) + '">' + L.h + '<span class="wl">' + esc(L.l) + '</span></button><button type="button" class="wc" data-s="R" aria-label="右: ' + esc(R.l) + '">' + R.h + '<span class="wl">' + esc(R.l) + '</span></button></div><div id="wfb"></div>');
    A.bind('.wc', function (btn) {
      var ok = btn.dataset.s === ans; if (ok) score++;
      Array.prototype.forEach.call(A.root().querySelectorAll('.wc'), function (c) { c.disabled = true; if (c.dataset.s === ans) c.classList.add('ok'); else if (c === btn) c.classList.add('ng'); });
      $('#wfb').innerHTML = '<div class="wex"><b>' + (ok ? '⭕ 正解!' : '❌ ざんねん…') + '</b><br>' + esc(b.x) + '</div><button class="qb pri" id="wnx">' + (idx + 1 >= Q.length ? '結果を見る' : 'つぎへ') + '</button>';
      $('#wnx').onclick = function () { idx++; ask(); };
    });
  }
  function fin() {
    var s = load(); if (s.best == null || score > s.best) { s.best = score; save(s); }
    A.draw('<h2>けっか</h2><div class="qc" style="text-align:center"><div class="wbig">' + (score >= 9 ? '🏆' : score >= 6 ? '🎉' : '📘') + '</div><p style="font-size:1.6em;font-weight:900;margin:6px 0">' + score + ' / ' + Q.length + '</p><p class="qm">' + (score >= 9 ? 'すごい! ものしり博士です。' : score >= 6 ? 'いいかんじ! もう少しで 博士です。' : 'おもしろい ちしき、いっぱい 見つかったね。') + '</p></div><button class="qb pri" id="wag">もう一回</button><button class="qb" id="wh">メニューへ</button>');
    $('#wag').onclick = start; $('#wh').onclick = home;
  }
  function startGame(api) {
    A = api; var r = A.root(); if (!document.getElementById('wcss')) { var st = document.createElement('style'); st.id = 'wcss'; st.textContent = CSS; document.head.appendChild(st); }
    cat = ''; home();
  }
  window.HmtWhich = { start: startGame, _bank: BANK };
  if (typeof module !== 'undefined') module.exports = window.HmtWhich;
})();
