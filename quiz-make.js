<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>浜田山町会 LINE会員</title>
<style>
:root{
  --bg:#f3efe6; --card:#fffdf8; --ink:#1b2438; --sub:#667085; --line:#e4ddcf;
  --navy:#1f3a5f; --navy2:#2f4b7c; --navy3:#12243f; --gold:#b8934a; --red:#c4472f;
  --ok:#1f7a4d; --ok-bg:#e3f3ea; --warn:#9a5b00; --warn-bg:#fcefd3; --bad:#b3261e; --bad-bg:#fbe5e2; --mute-bg:#ece8de;
  --r:16px; --sh:0 1px 2px rgba(27,36,56,.06),0 6px 20px rgba(27,36,56,.07);
}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
a,button,input,select,textarea,label,summary{touch-action:manipulation}   /* ダブルタップの待ち時間をなくして、ボタンの反応を速くする */
html,body{margin:0;background:var(--bg);color:var(--ink);
  font:17px/1.65 "Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP","Yu Gothic",system-ui,sans-serif;-webkit-text-size-adjust:100%}
body{padding-bottom:env(safe-area-inset-bottom)}
button,input,textarea{font:inherit;color:inherit}
a{color:var(--navy2)}
#app{max-width:520px;margin:0 auto;min-height:100vh}body.deskmode #app{max-width:1100px}
.pad{padding:16px}
h1,h2,h3{margin:0;line-height:1.35}
.muted{color:var(--sub);font-size:14px}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}

/* 上部バー */
.top{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:4px;padding:8px 8px 8px 4px;background:rgba(243,239,230,.97);border-bottom:1px solid var(--line)}
.top .back{width:48px;height:48px;border:0;background:none;border-radius:12px;display:grid;place-items:center;cursor:pointer;color:var(--navy)}
.top .back:active{background:var(--mute-bg)}
.top h1{font-size:18px;font-weight:700;flex:1}
.top .pad-r{width:12px}
.top h1{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hnav{display:flex;align-items:center;gap:4px;flex:none}.hnav .pl{all:unset;box-sizing:border-box;cursor:pointer;height:28px;max-width:62px;padding:0 9px;border-radius:99px;background:#fff;border:1.5px solid var(--line);font-size:12px;font-weight:700;color:var(--navy);display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hnav .pl.add{color:#8a8f98;border-style:dashed;min-width:30px;padding:0 6px}.hnav .pl.off{opacity:.4}.hnav .pl.cb{background:#dbeafe;border-color:#93c5fd}.hnav .pl.cr{background:#fee2e2;border-color:#fca5a5}.hnav .pl.cg{background:#dcfce7;border-color:#86efac}.hnav.ed .pl.sel,.hnav .pl.sel,.hnav .hm.sel{border-style:solid;border-color:#f59e0b;background:#fff3cd;box-shadow:0 0 0 3px rgba(245,158,11,.6);animation:navsel 1s infinite alternate}@keyframes navsel{to{box-shadow:0 0 0 6px rgba(245,158,11,.15)}}.npk .nsel{background:#fff7e0;border:1.5px solid #f59e0b;border-radius:12px;padding:8px 10px;margin:0 0 10px;font-size:14px;font-weight:700;color:#8a5a00}body .npk .npt{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}.npk .npt h3{margin:0}.npk .nfin{all:unset;box-sizing:border-box;cursor:pointer;padding:8px 16px;min-height:40px;border-radius:12px;background:#fff;color:var(--navy);border:2px solid var(--navy);font-size:15px;font-weight:800;text-align:center;white-space:nowrap}.npk .nfin.wide{display:flex;width:100%;align-items:center;justify-content:center;min-height:50px;font-size:16px}body.navsel .top{position:relative;z-index:40}.npg.q4{grid-template-columns:repeat(4,1fr)}.hnav .pl:active{background:var(--mute-bg)}.hnav .hm{all:unset;box-sizing:border-box;cursor:pointer;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;color:var(--navy);background:#fff;border:1.5px solid var(--line);margin-left:2px}.hnav .hm svg{display:block}.hnav .hm span{display:block;font-size:9px;font-weight:700;line-height:1;margin-top:-2px}.mdl .box{max-height:86vh;overflow:auto}.hnav .pe{all:unset;box-sizing:border-box;cursor:pointer;min-width:26px;height:26px;padding:0 5px;border-radius:99px;font-size:13px;font-weight:700;color:#6b7280;display:inline-flex;align-items:center;justify-content:center}.hnav .pe.on{background:var(--navy);color:#fff;font-size:11px;padding:0 9px}.hnav.ed .pl{border-style:dashed;border-color:var(--navy);box-shadow:0 0 0 2px rgba(37,58,92,.15)}.hnav .pl{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}.npk .npl{font-size:12.5px;font-weight:700;color:#6b7280;margin:12px 0 4px}.npg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.npg.two{grid-template-columns:repeat(2,1fr)}.np{all:unset;box-sizing:border-box;cursor:pointer;min-height:44px;padding:4px 2px;border-radius:12px;background:#fff;border:1.5px solid var(--line);font-size:13.5px;font-weight:700;color:var(--navy);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;line-height:1.25}.np small{font-size:10px;font-weight:600;color:#6b7280}.np.on{background:var(--navy);color:#fff;border-color:var(--navy)}.np.on small{color:#dfe6f2}.np.del{width:100%;margin:2px 0 0;color:#b3261e;border-color:#e9a3a0;background:#fff5f4}

/* ヒーロー */
.hero{margin:0;padding:28px 20px 56px;color:#fff;position:relative;overflow:hidden;
  background:radial-gradient(120% 90% at 100% 0%,rgba(184,147,74,.35),transparent 55%),linear-gradient(160deg,var(--navy3),var(--navy) 60%,var(--navy2))}
.hero::before{content:"";position:absolute;inset:0;opacity:.07;
  background:repeating-radial-gradient(circle at 0 100%,transparent 0 14px,#fff 14px 15px)}
.hero .brand{position:relative;font-size:13px;letter-spacing:.28em;opacity:.8}
.hero h1{position:relative;font-size:24px;margin-top:6px;font-weight:700}
.hero .sub{position:relative;opacity:.85;margin-top:2px;font-size:15px}
.chip{display:inline-block;padding:1px 12px;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:.04em;white-space:nowrap}
.chip.role{background:rgba(255,255,255,.16);color:#fff;border:1px solid rgba(255,255,255,.35)}
.chip.ok{background:var(--ok-bg);color:var(--ok)} .chip.warn{background:var(--warn-bg);color:var(--warn)}
.chip.bad{background:var(--bad-bg);color:var(--bad)} .chip.mute{background:var(--mute-bg);color:var(--sub)}
.sheet{margin:-36px 12px 0;position:relative}
.sheet.flat{margin-top:0}
.hero.short{padding-bottom:28px}.hnotes{position:relative;margin-top:14px;display:grid;gap:8px}.hq{padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.28);color:#fff}.hqt{font-size:15px;line-height:1.5;font-weight:700}.hqb{display:flex;gap:10px;margin-top:8px}.hqy{all:unset;box-sizing:border-box;flex:1;text-align:center;cursor:pointer;padding:11px 8px;border-radius:12px;background:#fde4e4;border:2px solid #f0aaaa;color:#8a1c1c;font-weight:800;font-size:17px}.hqy:active{background:#f8cccc}.hqy[disabled]{opacity:.55}.hn{all:unset;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.28);cursor:pointer;color:#fff}.hn.ntred{background:#fde6e6;border-color:#f0a3a3;color:#8a1313}.hn.ntred .hni svg{stroke:#c62828}.hn.ntred .hni small{opacity:1;color:#a31515}
.ntc{border:1px solid var(--line);border-radius:14px;padding:12px;margin:0 0 10px;background:var(--card,#fff)}.ntc.red{background:#fde6e6;border-color:#f0a3a3}.ntc h3{margin:0 0 6px;font-size:15px}
.sfq{font-weight:700;margin:14px 0 6px;color:var(--navy)}.sfch{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}.sfg{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}.sfw{font-size:12px;color:var(--sub)}.sfw.su{color:#c62828}.sfw.sa{color:#1565c0}.sfd{all:unset;box-sizing:border-box;cursor:pointer;padding:9px 0;border-radius:10px;background:#fff;border:1px solid var(--line);font-size:15px}.sfd.td{border-color:var(--navy);font-weight:800}.sfd.on{background:var(--navy);color:#fff}.sfrow{display:flex;gap:10px;margin-top:10px}.sfrow label{flex:1;font-size:13px;color:var(--sub)}.sfrow input{display:block;width:100%;margin-top:2px}.sfo{all:unset;box-sizing:border-box;cursor:pointer;padding:7px 11px;border-radius:999px;border:1px solid var(--line);background:#fff;font-size:14px}.sfo[aria-pressed=true]{background:var(--navy);color:#fff;border-color:var(--navy)}.sfo small{opacity:.75}
.hnt{font-size:14.5px;line-height:1.5;font-weight:600}.hni{display:flex;flex-direction:column;align-items:center;gap:2px;flex-shrink:0;min-width:52px}.hni svg{width:26px;height:26px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.hni small{font-size:10.5px;opacity:.85;white-space:nowrap}

/* カード・ボタン */
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--sh);padding:18px;margin-bottom:14px}
.card h2{font-size:16px;margin-bottom:10px;display:flex;align-items:center;gap:8px}
.card h2::before{content:"";width:4px;height:1em;border-radius:2px;background:var(--red)}
.btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:54px;padding:12px 18px;border:0;border-radius:14px;
  background:var(--navy);color:#fff;font-weight:700;font-size:17px;cursor:pointer;box-shadow:0 2px 0 rgba(0,0,0,.12)}
.btn:active{transform:translateY(1px);box-shadow:none}
.btn.ghost{background:transparent;color:var(--navy);border:1.5px solid var(--navy);box-shadow:none}
.btn.red{background:var(--red)}
.btn[disabled]{opacity:.55}
.btns{display:grid;gap:10px;margin-top:16px}

/* メニュー */
.sec{margin:22px 4px 8px;font-size:13px;font-weight:700;letter-spacing:.14em;color:var(--sub);display:flex;align-items:center;gap:10px}
.sec::after{content:"";flex:1;height:1px;background:var(--line)}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.tile{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:98px;padding:12px 4px;
  background:var(--card);border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--sh);cursor:pointer;text-align:center;font-weight:700;font-size:13px;line-height:1.3;word-break:keep-all;overflow-wrap:anywhere}
.tile svg{width:32px;height:32px;stroke:var(--navy);fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.tile:active{transform:scale(.97)}
.tile.soon{background:#f7f4ec;box-shadow:none}
.tile.soon svg{stroke:#a3a9b5} .tile.soon{color:#7d8696}
.tile .tag{position:absolute;top:6px;right:6px;font-size:10px;font-weight:700;color:var(--sub);background:var(--mute-bg);padding:0 6px;border-radius:999px;line-height:1.7}
.tile.officer svg{stroke:var(--red)}
.inp::placeholder{color:#b8b8b8;opacity:1}
.fyt{display:flex;gap:8px;margin:0 0 10px}.fyt button{flex:1;padding:10px 6px;border-radius:10px;border:1px solid #cfd8dc;background:#fff;font-weight:700;font-size:15px}.fyt button.on{background:#1b7f5c;color:#fff;border-color:#1b7f5c}.fyc{background:#fff;border-radius:12px;box-shadow:0 1px 4px rgba(0,0,0,.12);margin:0 0 12px;overflow:hidden}.fyc img{display:block;width:100%;height:auto;cursor:zoom-in}.fyc .fb{padding:10px 12px}.fyc .fti{font-weight:800;font-size:17px;margin:0 0 6px}.fyc .fr{font-size:14px;margin:2px 0}.fyc .fr b{color:#555;margin-right:6px}.fyc .fn{font-size:14px;margin-top:6px;white-space:pre-wrap}.fyc.past{opacity:.85}.fzm{position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:9999;display:flex;align-items:center;justify-content:center;overflow:auto}.fzm img{max-width:100%;max-height:100%}
/* イベントチラシ: 町の掲示板(緑の枠・ガラス・画びょうで貼ったチラシ)。助け合いのコルクとは別の見た目 */
.tbd{position:relative;background:linear-gradient(145deg,#3b6b47,#25492f);padding:34px 12px 14px;border-radius:14px;box-shadow:0 6px 16px rgba(0,0,0,.28),inset 0 0 0 2px #1a3523;margin:6px 0 14px}
.tbd .tpl{position:absolute;top:-4px;left:50%;transform:translateX(-50%);background:#f6f1e1;color:#25492f;font-weight:900;letter-spacing:.2em;font-size:15px;padding:5px 22px;border-radius:0 0 10px 10px;border:2px solid #c9b66a;border-top:0;white-space:nowrap}
.tbd .tin{position:relative;background:#efe9d6 repeating-linear-gradient(0deg,rgba(0,0,0,.025) 0 2px,transparent 2px 5px);border-radius:6px;padding:20px 12px 8px;box-shadow:inset 0 2px 8px rgba(0,0,0,.28);min-height:220px;overflow:hidden}
.tbd .tin::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.28) 0,rgba(255,255,255,0) 28%,rgba(255,255,255,0) 62%,rgba(255,255,255,.16) 78%,rgba(255,255,255,0) 90%);pointer-events:none}
.tbd .fyc{position:relative;overflow:visible;border-radius:2px;margin:0 auto 22px;width:94%;box-shadow:0 3px 6px rgba(0,0,0,.35);transform:rotate(-1.2deg);background:#fff}
.tbd .fyc:nth-child(even){transform:rotate(1.4deg);width:90%}.tbd .fyc:nth-child(3n){transform:rotate(-.4deg)}
.tbd .fyc::before{content:"";position:absolute;z-index:2;top:-9px;left:50%;margin-left:-9px;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle at 35% 32%,#ff9a9a 0 18%,#d32f2f 45%,#8e1b1b 100%);box-shadow:0 3px 3px rgba(0,0,0,.45)}
.tbd .fyc:nth-child(3n+2)::before{background:radial-gradient(circle at 35% 32%,#fff3a0 0 18%,#f2b705 45%,#a07400 100%)}.tbd .fyc:nth-child(3n)::before{background:radial-gradient(circle at 35% 32%,#a9d4ff 0 18%,#1e78d6 45%,#0f4a8a 100%)}
.tbd .fyc.past{opacity:.78;filter:grayscale(.5)}.tbd .empty{background:#fffdf2;border:2px dashed #b9a86a;border-radius:4px;padding:18px;text-align:center;color:#6a5d2a;font-weight:700;transform:rotate(-.8deg)}
.tile.hot{background:#fde6e6;border-color:#f0a3a3;box-shadow:0 2px 8px rgba(214,70,70,.22)}.tile.hot svg{stroke:#c62828}.tile.hot span:last-child{color:#a31515;font-weight:800}.tile .tag.urg{background:#d42b2b;color:#fff}

/* フォーム */
.field{margin-bottom:18px}
.field label.l{display:block;font-weight:700;margin-bottom:2px}
.field .req{color:var(--red);font-size:12px;margin-left:6px;font-weight:700}
.field .hint{font-size:13.5px;color:var(--sub);margin:0 0 6px;line-height:1.5}
.inp{width:100%;min-height:52px;padding:10px 14px;border:1.5px solid var(--line);border-radius:12px;background:#fff;outline:none}
.inp:focus{border-color:var(--navy2);box-shadow:0 0 0 3px rgba(47,75,124,.15)}
textarea.inp{min-height:96px;resize:vertical}
.opts{display:grid;gap:8px}
.opt{display:flex;align-items:center;gap:12px;min-height:54px;padding:10px 14px;border:1.5px solid var(--line);border-radius:12px;background:#fff;cursor:pointer;font-weight:600}
.opt input{width:22px;height:22px;accent-color:var(--navy)}
.opt:has(input:checked){border-color:var(--navy2);background:#eef2f9}
.err{color:var(--bad);font-size:14px;margin-top:6px;font-weight:600}
.notice-box{border-left:4px solid var(--gold);background:#fbf6e9;padding:12px 14px;border-radius:0 12px 12px 0;font-size:14.5px;margin-bottom:16px}

/* 状況画面 */
.center{text-align:center;padding:36px 8px 8px}
.bigicon{width:76px;height:76px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;background:var(--mute-bg)}
.bigicon svg{width:38px;height:38px;stroke:var(--navy);fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.bigicon.bad{background:var(--bad-bg)} .bigicon.bad svg{stroke:var(--bad)}
.bigicon.warn{background:var(--warn-bg)} .bigicon.warn svg{stroke:var(--warn)}
.kv{display:grid;grid-template-columns:7.2em 1fr;gap:6px 10px;font-size:15px;margin:0}
.kv dt{color:var(--sub)} .kv dd{margin:0;word-break:break-all}

/* 会員証 */
.mcard{position:relative;border-radius:22px;overflow:hidden;color:#fff;padding:22px 20px 20px;box-shadow:0 14px 30px rgba(18,36,63,.35);
  background:radial-gradient(120% 80% at 100% 0%,rgba(184,147,74,.45),transparent 55%),linear-gradient(155deg,var(--navy3),var(--navy) 60%,var(--navy2))}
.mcard::before{content:"";position:absolute;inset:0;opacity:.07;background:repeating-radial-gradient(circle at 0 100%,transparent 0 14px,#fff 14px 15px)}
.mcard>*{position:relative}
.mcard .t1{font-size:12px;letter-spacing:.3em;opacity:.8}
.mcard .t2{font-size:20px;font-weight:700;margin-bottom:14px}
.mcard .nm{font-size:26px;font-weight:700;line-height:1.3;word-break:break-all}
.mcard .row{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin-top:12px;font-size:14px;opacity:.95}
.mcard .no{font-size:20px;font-weight:700;letter-spacing:.04em}
.qrbox{background:#fff;border-radius:16px;padding:10px;margin:18px auto 8px;width:min(66vw,260px);aspect-ratio:1}
.qrbox svg{display:block;width:100%;height:100%}
.mcard .code{text-align:center;font-size:20px;letter-spacing:.24em;font-weight:700;font-variant-numeric:tabular-nums}
.mcard .gold{height:2px;background:linear-gradient(90deg,transparent,var(--gold),transparent);margin:14px 0}

/* ダッシュボード */
.feebig{display:flex;align-items:center;gap:14px}
.feebig .dot{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;flex:none}
.feebig .dot svg{width:30px;height:30px;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.feebig.ok .dot{background:var(--ok-bg)} .feebig.ok .dot svg{stroke:var(--ok)}
.feebig.warn .dot{background:var(--warn-bg)} .feebig.warn .dot svg{stroke:var(--warn)}
.feebig.mute .dot{background:var(--mute-bg)} .feebig.mute .dot svg{stroke:var(--sub)}
.feebig .big{font-size:22px;font-weight:700;line-height:1.2}
.years{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.ntc{border-top:1px solid var(--line);padding:12px 0}
.ntc:first-child{border-top:0;padding-top:0}
.ntc button{all:unset;display:block;width:100%;cursor:pointer}
.ntc .d{font-size:12.5px;color:var(--sub)}
.ntc .ti{font-weight:700}
.ntc .bd{display:block;margin-top:6px;white-space:pre-wrap;word-break:break-word;font-size:15.5px}
.ntc.open .bd{display:block}

/* 天気・防災 */
.banner{border-radius:var(--r);padding:16px;display:flex;gap:12px;align-items:flex-start;margin-bottom:14px}
.banner.ok{background:var(--ok-bg);color:#14583a} .banner.advisory{background:var(--warn-bg);color:#6e4100}
.banner.warning{background:#fbe0dc;color:#8d1d16} .banner.special{background:#5a1d6b;color:#fff}
.banner b{font-size:17px}
.wlist{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px}
.wlist li{display:flex;justify-content:space-between;gap:8px;font-weight:700}
.links{display:grid;gap:8px}
.links a{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:52px;padding:10px 14px;border:1px solid var(--line);border-radius:12px;background:#fff;text-decoration:none;color:var(--ink);font-weight:600}
.links a::after{content:"›";font-size:22px;color:var(--sub)}
.today{display:flex;align-items:center;gap:16px}
.today svg.wi{width:84px;height:84px;flex:none}
.today .tx{font-size:20px;font-weight:700;line-height:1.35}
.tm{display:flex;gap:18px;margin-top:10px;font-weight:700}
.tm .lo{color:#2563a8} .tm .hi{color:var(--red)}
.pops{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px}
.pops div{background:#fff;border:1px solid var(--line);border-radius:12px;padding:6px 4px;text-align:center;font-size:13px}
.pops b{display:block;font-size:18px}
.wk{display:grid;grid-template-columns:5.6em 34px 1fr auto;gap:8px;align-items:center;padding:8px 0;border-top:1px solid var(--line);font-size:15px}
.wk:first-of-type{border-top:0}
.wk svg{width:30px;height:30px}
.wk .tt{text-align:right;font-weight:700;white-space:nowrap}
.skel{height:84px;border-radius:var(--r);background:linear-gradient(90deg,#ebe6da,#f5f1e8,#ebe6da);background-size:200% 100%;animation:sk 1.4s infinite linear;margin-bottom:12px}
@keyframes sk{to{background-position:-200% 0}}
#toast{position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translate(-50%,20px);max-width:88vw;background:var(--ink);color:#fff;padding:12px 18px;border-radius:14px;font-weight:600;font-size:15px;opacity:0;pointer-events:none;transition:.25s;z-index:20;text-align:center}
#toast.on{opacity:1;transform:translate(-50%,0)}
/* 下のタブ(どの画面からでも、閉じずに移動できる) */
.bnav{overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-overflow-scrolling:touch;position:fixed;left:50%;transform:translateX(-50%);bottom:0;z-index:6;width:min(100%,520px);display:flex;background:rgba(255,253,248,.98);border-top:1px solid var(--line);padding:4px 2px calc(4px + env(safe-area-inset-bottom))}
.bnav button{all:unset;position:relative;flex:0 0 auto;width:calc(100% / 5.5);box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:1px;min-height:54px;justify-content:center;font-size:11px;font-weight:700;color:var(--sub);cursor:pointer;border-radius:12px}
.bnav button svg{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.bnav button[aria-current=page]{color:var(--navy);background:#eef2f9}
.bnav::-webkit-scrollbar{display:none}
.bnav button{scroll-snap-align:start}
.bnav button.off{color:var(--red)}
.bnav button.soon svg,.bnav button.soon span{opacity:.5}
.bnav button span{white-space:nowrap}
.bdg{position:absolute;top:2px;left:calc(50% + 6px);min-width:18px;height:18px;padding:0 5px;box-sizing:border-box;border-radius:9px;background:#d92d20;color:#fff;font-size:11px;line-height:18px;text-align:center;font-weight:700;border:2px solid #fffdf8;line-height:14px}
.tile .bdg{top:8px;left:8px}
.chpick{display:block;width:100%;text-align:left;padding:12px;margin:6px 0;border:2px solid var(--line);border-radius:12px;background:#fff;font:inherit;font-size:17px;color:inherit}.chpick[aria-pressed=true]{border-color:#1e3a5f;background:#eef3fb}.chpick:disabled{opacity:.55}
.bdg.g{background:#2e9e5b}.bdg.y{background:#e8a317;color:#3a2a00}.bdg.r{background:#d92d20}
.sch{border:1px solid var(--line);border-radius:14px;padding:12px;margin:10px 0;background:var(--card)}
.sch .hd{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.sch .dt{font-weight:800;font-size:17px}
.sch .tt{font-size:16px;font-weight:700;margin:6px 0 0}.sch .pl{color:var(--sub);font-size:14px}
.lvc{display:inline-block;padding:1px 10px;border-radius:999px;font-size:13px;font-weight:800}.lvc.g{background:#e3f5ea;color:#1e7a45}.lvc.y{background:#fff1c9;color:#8a5a00}.lvc.r{background:#fde4e1;color:#b42318}
.ans{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.ans button{padding:11px 4px;border-radius:10px;border:1.5px solid #cfc8b8;background:#fff;font-size:15px;font-weight:700;color:var(--ink)}
.ans button.on.a0{background:#2e9e5b;color:#fff;border-color:#2e9e5b}.ans button.on.a1{background:#d92d20;color:#fff;border-color:#d92d20}.ans button.on.a2{background:#6b7280;color:#fff;border-color:#6b7280}
.sch .cn{font-size:13px;color:var(--sub);margin-top:8px}.sch details{margin-top:6px;font-size:14px}.sch summary{cursor:pointer;color:var(--navy);font-weight:700}.sch .nm{margin:4px 0}
.sch .note{margin-top:8px;padding:8px 10px;border-left:4px solid var(--gold);background:#fbf5e6;border-radius:6px;font-size:14px}.sch .note b{display:block}.sch .note .by{color:var(--sub);font-size:12px}.sch .note .nb{white-space:pre-wrap;word-break:break-word}.sch .note img{max-width:100%;border-radius:8px;margin-top:6px;display:block}.sch .note a.fl{display:inline-block;margin-top:6px;margin-right:8px;padding:6px 10px;border:1px solid var(--navy);border-radius:8px;color:var(--navy);font-weight:700;text-decoration:none;font-size:13px}.sch .nx{float:right;border:0;background:#eee;border-radius:6px;font-size:12px;padding:2px 8px}.sch .nform{margin-top:8px;padding:8px;border:1px dashed #cfc8b8;border-radius:8px}.sch .nform input[type=text],.sch .nform textarea{width:100%;margin-bottom:6px}
.pvrow{display:flex;gap:8px;align-items:flex-start;border-bottom:1px solid var(--line);padding:8px 0}.pvrow .x{flex:none;border:0;background:#eee;border-radius:8px;padding:4px 10px;font-weight:700}
.bnav button:active{background:var(--mute-bg)}
body.hasnav #app{padding-bottom:calc(76px + env(safe-area-inset-bottom))}
/* 役員画面 */
.seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;border:1.5px solid var(--navy);border-radius:12px;overflow:hidden;margin-bottom:12px}
.seg button{all:unset;text-align:center;padding:10px 4px;font-weight:700;color:var(--navy);cursor:pointer;min-height:24px;box-sizing:border-box;font-size:14px}
.seg button[aria-pressed=true]{background:var(--navy);color:#fff}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
.chips button{all:unset;padding:8px 14px;border-radius:999px;border:1.5px solid var(--line);background:#fff;font-weight:700;font-size:14px;cursor:pointer}
.chips button[aria-pressed=true]{background:var(--navy);color:#fff;border-color:var(--navy)}
.gh{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:6px}
.gh .hd{font-weight:700;font-size:17px}
.mrow{display:grid;grid-template-columns:1fr;gap:6px;padding:10px 0;border-top:1px solid var(--line)}
.mrow.first{border-top:0}
.mrow .nm{font-weight:700}
.mrow .ad{font-size:14px;color:var(--sub)}
.mrow .cad{font-size:21px;font-weight:800;color:var(--navy);margin-left:10px;display:inline-block;letter-spacing:.01em}.mrow .cad.none{font-size:14px;font-weight:600;color:var(--sub)}
.mrow.done .nm{opacity:.55}
.mrow .acts{display:flex;flex-wrap:wrap;gap:8px}
.sbtn{all:unset;white-space:nowrap;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:44px;padding:0 14px;border-radius:12px;border:1.5px solid var(--navy);color:var(--navy);font-weight:700;font-size:14.5px;cursor:pointer;box-sizing:border-box}
.sbtn.fill{background:var(--navy);color:#fff}
.sbtn.blue{background:#1b5fc4;border-color:#1b5fc4;color:#fff}
.sbtn.ok{background:var(--ok);border-color:var(--ok);color:#fff}
.sbtn[disabled]{opacity:.5}
.bar{height:10px;background:#e3e8ef;border-radius:5px;overflow:hidden}.bar i{display:block;height:100%;background:var(--ok)}
.big{font-size:34px;font-weight:700;line-height:1.1}
.mis{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px}
.mi{display:inline-flex;align-items:center;gap:4px;font-size:13px;font-weight:700;padding:4px 10px;border-radius:999px;background:var(--mute-bg);color:var(--sub);border:0;font-family:inherit}
button.mi{cursor:pointer;min-height:32px}
.mi.warn{background:var(--warn-bg);color:var(--warn);box-shadow:inset 0 0 0 1.5px var(--warn)}.mi.ok{background:var(--ok-bg);color:var(--ok)}
.dot2{display:inline-block;width:22px;height:22px;border-radius:50%;vertical-align:-4px;margin-right:4px}
.dot2.on{background:var(--red)} .dot2.off{border:2px solid var(--line)}
.stable{width:100%;border-collapse:collapse;font-size:14.5px}.stable th,.stable td{padding:7px 4px;border-top:1px solid var(--line);text-align:right}.stable th:first-child,.stable td:first-child{text-align:left}.stable th{font-size:12.5px;color:var(--sub);border-top:0}
.scanres{border-left:5px solid var(--navy)}
.scanres.good{border-left-color:var(--ok)} .scanres.warn{border-left-color:var(--warn)}
.inrow{display:flex;gap:8px}.inrow input{flex:1;min-width:0;min-height:48px;border:1.5px solid var(--line);border-radius:12px;padding:0 12px;font-size:17px;letter-spacing:.1em;text-transform:uppercase;background:#fff}
/* チャット */
.ml{all:unset;display:block;box-sizing:border-box;width:100%;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:8px 12px 7px 26px;margin-bottom:5px;position:relative;cursor:pointer}
.ml:active{transform:scale(.99)}
.ml .dt{position:absolute;left:10px;top:14px;width:9px;height:9px;border-radius:50%;background:#d92d20}
.ml .sj{font-size:15px;line-height:1.35;display:flex;align-items:center;gap:5px;min-width:0}.ml .sx{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ml .rc{font-size:12px;color:var(--sub);flex-shrink:0}.ml .at{flex-shrink:0}.at.imp{background:#fde3e3;color:#c0322b}
.ml.un .sj{font-weight:700}
.ml.done{background:#eef0f2;border-color:#dfe2e6}.ml.done .sj,.ml.done .mt{color:#9aa0a8}.ml.done .at,.ml.done .rc,.ml.done .rdm{opacity:.6}.ml.done .sti{color:#9aa0a8}
.stbar.done{background:#eef0f2;border-radius:10px;padding:2px 8px;color:#8a8f98}
.cacts{display:flex;justify-content:center;gap:22px;margin:2px 0 14px}.cacts button{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px;font-weight:700;color:var(--sub);padding:4px 8px;border-radius:10px}.cacts button:active{background:var(--mute-bg)}.cacts #cdel{color:var(--bad)}
.bov{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-top:8px;background:#fff}.bov .h{font-weight:700}.bov .m{font-size:13.5px;color:var(--sub);white-space:pre-wrap;margin-top:3px}
.supck{font-size:16px}.supck .bx{font-size:20px;vertical-align:-2px}.supck.on{color:var(--ok)}
.supb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:6px}.supb .ok{font-weight:700;color:var(--ok)}.supb .mini{all:unset;cursor:pointer;font-size:12px;color:var(--sub);text-decoration:underline}
.mlw{position:relative;overflow:hidden;border-radius:12px}.mlf{position:relative;touch-action:pan-y;transition:transform .18s ease;will-change:transform}.mlf.drag{transition:none}
.swa{position:absolute;top:0;bottom:5px;display:flex;align-items:stretch}.swa.l{left:0}.swa.r{right:0}.swa button{all:unset;box-sizing:border-box;min-width:84px;flex:1;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:15px;font-weight:700;color:#fff;padding:0 8px;white-space:nowrap}
.mlw:not([data-sw=l]) .swa.l,.mlw:not([data-sw=r]) .swa.r{visibility:hidden}


.swa.l button[data-pin]{background:#e0a100;font-size:24px;min-width:72px}.swa.r button{background:#6b7280}.swa.r button+button,.swa.l button+button{border-left:1px solid rgba(255,255,255,.3)}
.swa.r button[data-sst=対応中],.swa.r button[data-sst=進行中]{background:#2563eb}.swa.r button[data-sst=クローズ]{background:#16a34a}.swa.r button[data-sst=キャンセル]{background:#6b7280}.swa.r button[aria-pressed=true]{box-shadow:inset 0 0 0 3px rgba(255,255,255,.7)}.swa .sti{color:#fff}
.pin{font-size:12px;margin-right:3px}
.rdm{font-weight:700;color:var(--sub)}.rdm.un{color:#c25a00}#mf{gap:4px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}#mf button[hidden]{display:none}#mf button{padding:6px 8px;font-size:12.5px;border-width:1px;flex:0 0 auto;white-space:nowrap}.mlw .ml{padding-right:40px}
.mdx{all:unset;position:absolute;right:6px;top:50%;transform:translateY(-50%);width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;color:var(--sub);cursor:pointer}.mdx:active{background:var(--bad-bg);color:var(--bad)}
.sti{display:inline-flex;vertical-align:-3px}.sti.s0{color:#d97706}.sti.s1{color:#2563eb}.sti.s2{color:#16a34a}.sti.s3{color:#6b7280}.sti.s4{color:#d92d20}
.swa.l button[data-hide]{background:#6b7280}.swa.l button[data-stop]{background:#c0322b}
.stbar{display:flex;align-items:center;gap:4px;margin:0 4px 8px;font-size:12px;color:var(--sub)}
.stbar button{all:unset;box-sizing:border-box;padding:4px 14px;border-radius:999px;border:1.5px solid var(--line);font-size:13px;font-weight:700;color:var(--sub);cursor:pointer}.stbar button[aria-pressed=true]{color:#fff;border-color:transparent}.stbar button[data-st=対応中][aria-pressed=true],.stbar button[data-st=進行中][aria-pressed=true]{background:#2563eb}.stbar button[data-st=クローズ][aria-pressed=true]{background:#16a34a}.stbar button[data-st=キャンセル][aria-pressed=true]{background:#6b7280}.stbar button:disabled{opacity:.5}
.stt{display:inline-block;font-size:10.5px;font-weight:700;line-height:1.5;padding:0 7px;border-radius:999px;color:#fff;vertical-align:1px}.stt.s0{background:#d97706}.stt.s1{background:#2563eb}.stt.s2{background:#16a34a}.stt.s3{background:#6b7280}.stt.s4{background:#d92d20}.ml.done .stt{background:#aab0b8}
.wbn{margin:0 0 10px;padding:8px 12px;border-radius:12px;background:var(--mute-bg);font-size:12.5px;line-height:1.5;color:var(--sub)}.wbn b{color:var(--ink,#222)}
.wbn .wr{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px}.wbn .rd{font-size:11.5px;font-weight:700;padding:1px 8px;border-radius:999px;background:#fff;border:1px solid var(--line)}.wbn .rd.un{background:var(--warn-bg);color:var(--warn);border-color:transparent}
.wbn #mstop{all:unset;margin-left:auto;font-size:11.5px;font-weight:700;padding:2px 9px;border-radius:999px;border:1px solid var(--bad);color:var(--bad);cursor:pointer}
.ml .mt{font-size:11.5px;color:var(--sub);margin-top:1px}
.tg{display:inline-block;font-size:11.5px;font-weight:700;padding:1px 8px;border-radius:999px;margin:6px 6px 0 0;background:var(--mute-bg);color:var(--sub)}
.tg.imp{background:#fde4e1;color:#b3261e} .tg.warn{background:var(--warn-bg);color:var(--warn)} .tg.ok{background:var(--ok-bg);color:var(--ok)}
.rxrow{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:12px 0 0}
.rxp{display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 11px 0 9px;border-radius:999px;border:1.5px solid var(--line);background:#fff;font:inherit;font-size:13.5px;font-weight:700;color:var(--sub);cursor:pointer}
.rxp .e{font-size:16px;line-height:1}.rxp.on{border-color:var(--navy);background:#eef3fb;color:var(--navy)}.rxp:active,.rxt button:active{transform:scale(.94)}
.rxadd{display:inline-flex;align-items:center;justify-content:center;width:36px;height:30px;padding:0;border-radius:999px;border:1.5px dashed #b9b2a3;background:transparent;color:var(--sub);cursor:pointer}
.rxadd[aria-expanded=true]{border-style:solid;border-color:var(--navy);color:var(--navy);background:#eef3fb}
.rxt{display:grid;grid-template-columns:repeat(5,1fr);gap:2px;margin:8px 0 0;padding:6px;border:1.5px solid var(--line);border-radius:16px;background:#fff;box-shadow:0 8px 22px rgba(31,58,95,.12)}
.rxt button{display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 0 4px;border:0;border-radius:12px;background:none;font:inherit;color:var(--sub);cursor:pointer}
.rxt button .e{font-size:22px;line-height:1.2}.rxt button .t{font-size:10px;font-weight:700;line-height:1.2;text-align:center;word-break:break-all}.rxt button.on{background:#eef3fb;color:var(--navy)}
.rp .rxrow{margin-top:8px}.rp .rxp{height:26px;font-size:12.5px;padding:0 9px 0 7px}.rp .rxp .e{font-size:14px}.rp .rxadd{height:26px;width:32px}.rp .rxt{box-shadow:0 6px 16px rgba(31,58,95,.1)}
/* チャット: 左バー(AIに聞く・役員から返信 / 役員は 未対応・返信済・クローズ の件数) */
.chm{display:flex;gap:10px;align-items:flex-start}
.cbar{flex:0 0 108px;position:sticky;top:8px;display:flex;flex-direction:column;gap:3px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:6px}
.cbar button{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:3px;padding:9px 5px;border-radius:10px;cursor:pointer;font-size:12px;white-space:nowrap;font-weight:700;color:var(--sub);position:relative}
.cbar button[hidden]{display:none}.cbar button[aria-pressed=true]{background:#e3f4e0;color:#14532d}.cbar .pinb{background:#f4f8f2}.cbar .pinb[aria-pressed=true]{background:#d4efce}
.cbar .ci{font-size:16px;flex:0 0 auto}.cbar .cl{flex:1 1 auto;min-width:0;line-height:1.25}.cbar .cn{flex:0 0 auto;font-size:10px;font-weight:700;background:#e5e7eb;color:#4b5563;border-radius:999px;padding:0 5px;line-height:1.55}.cbar .cn[hidden]{display:none}.cbar [data-f=unread] .cn{background:#d92d20;color:#fff}
.cbar .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.cbar .cbh{font-size:10.5px;color:var(--sub);padding:6px 6px 0}
.cmain{flex:1 1 auto;min-width:0}
.chm{display:block}.ctop{display:flex;gap:8px;margin:0 0 8px}.ctb{all:unset;box-sizing:border-box;flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:11px 8px;border-radius:12px;background:var(--card);border:1px solid var(--line);font-weight:700;font-size:14px;cursor:pointer;min-height:44px}.ctb.new{background:#06c755;border-color:#06c755;color:#fff}.ctb[aria-pressed=true]{background:#d4efce}
.cdir{display:flex;gap:0;margin:0 0 8px;border-radius:12px;overflow:hidden;border:2px solid #2f6b46}.cdir button{all:unset;box-sizing:border-box;flex:1;text-align:center;padding:9px 4px;font-weight:800;font-size:14px;cursor:pointer;background:#fff;color:#2f6b46;min-height:40px}.cdir button+button{border-left:2px solid #2f6b46}.cdir button[aria-pressed=true]{background:#2f6b46;color:#fff}
.cgl{font-size:11.5px;font-weight:800;color:var(--sub);margin:4px 2px 2px}.cgr{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 4px}
.cchips{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;scrollbar-width:none}nav#cbar.cchips{display:block;overflow:visible}.cchips button{all:unset;box-sizing:border-box;flex:0 0 auto;display:flex;align-items:center;gap:4px;padding:7px 11px;border-radius:99px;background:var(--card);border:1px solid var(--line);font-size:13px;font-weight:700;cursor:pointer;min-height:36px}.cchips button[aria-pressed=true]{background:#e3f4e0;border-color:#86c98a;color:#14532d}.cchips button[hidden]{display:none}.cchips .cn{font-size:10px;background:#d92d20;color:#fff;border-radius:99px;padding:0 6px}.cchips .cn[hidden]{display:none}
.mls{font-size:12px;font-weight:700;color:var(--sub);margin:12px 4px 5px;letter-spacing:.04em}.mls span{background:#e5e7eb;border-radius:99px;padding:0 7px;margin-left:4px;color:#4b5563}
.ml.mln{display:flex;align-items:center;gap:11px;padding:10px 12px;text-align:left}.lav{position:relative;flex:0 0 44px;width:44px;height:44px;border-radius:50%;background:#e8efe6;display:flex;align-items:center;justify-content:center;font-size:22px}.lav .dt{position:absolute;right:-1px;top:-1px;width:12px;height:12px;border-radius:50%;background:#d92d20;border:2px solid #fff}
.lav .av{width:44px;height:44px;font-size:24px;border-radius:50%}.lav .av img{width:100%;height:100%;border-radius:50%;object-fit:cover}.lbd{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.lt1,.lt2{display:flex;align-items:center;gap:6px;min-width:0}.lnm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px}.ml.un .lnm{color:#111}.ldt{flex:0 0 auto;padding-right:0;font-size:11px;color:var(--sub)}.lsb{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;color:var(--sub)}.lt2 .stt{flex:0 0 auto}.ml.done .lnm{color:var(--sub)}
.lav.mic{flex:0 0 78px;width:78px;height:78px;border-radius:50%;background:linear-gradient(135deg,var(--g1),var(--g2));flex-direction:column;justify-content:flex-start;overflow:visible;box-shadow:0 2px 6px rgba(80,40,90,.2)}.lav.mic svg{display:block;width:40px;height:28px;margin-top:13px}.lav.mic .mnm{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;max-width:64px;margin-top:3px;font-size:11px;line-height:1.2;font-weight:800;color:#fff;text-align:center;text-shadow:0 1px 3px rgba(60,20,70,.6);word-break:break-all}
.lav.mic .mun{position:absolute;right:-6px;top:-4px;padding:2px 7px;border-radius:999px;background:#d92d20;color:#fff;font-size:11px;font-weight:800;font-style:normal;border:2px solid #fff}.lav.mic .mlk{position:absolute;left:-4px;top:-2px;width:24px;height:24px;border-radius:50%;background:#4b5563;color:#fff;font-size:12px;line-height:24px;text-align:center;font-style:normal;border:2px solid #fff}.lav.mic .mdn{position:absolute;right:-4px;bottom:-2px;width:26px;height:26px;border-radius:50%;background:#16a34a;color:#fff;font-size:12px;line-height:22px;text-align:center;font-style:normal;font-weight:800;border:2px solid #fff}
.ml.mln{padding-right:44px}
.stbar{flex-wrap:wrap;gap:5px;margin:0 4px 6px;font-size:11.5px}.stbar>span:first-child{white-space:nowrap;font-weight:700}
.stbar button{padding:2px 10px;font-size:12px;font-weight:600;white-space:nowrap;border-width:1px}.stbar .stwho{font-size:11px;color:var(--sub);opacity:.8;margin-left:2px}
.dact.dact{gap:6px;margin:0 4px 8px}.dact.dact button{padding:5px 12px;font-size:12px;font-weight:600;white-space:nowrap;border-width:1px}
.mamal{margin:0 6px 8px;font-size:11px;color:var(--sub);word-break:break-all}
.mgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px 4px;padding:6px 0 4px}
.mt{position:relative;display:flex;flex-direction:column;align-items:center;min-width:0}
.mt .mti{all:unset;cursor:pointer;display:block;-webkit-tap-highlight-color:transparent;border-radius:50%}
.mt .lav.mic{margin:0}
.mt .mti.un .lav.mic{animation:mglow 1.6s ease-in-out infinite}
@keyframes mglow{0%,100%{box-shadow:0 0 0 0 rgba(239,68,68,.0),0 2px 6px rgba(80,40,90,.2)}50%{box-shadow:0 0 0 5px rgba(239,68,68,.35),0 0 18px 6px rgba(239,68,68,.55)}}
@media (prefers-reduced-motion:reduce){.mt .mti.un .lav.mic{animation:none;box-shadow:0 0 0 4px rgba(239,68,68,.5)}}

.mt .mlk2{position:absolute;right:4px;top:54px;width:22px;height:22px;border-radius:50%;background:#4b5563;color:#fff;font-size:11px;line-height:22px;text-align:center;border:2px solid #fff;pointer-events:none}
.mt .mdm{all:unset;cursor:pointer;position:absolute;right:6px;top:0;width:18px;height:18px;border-radius:50%;background:rgba(75,85,99,.55);color:#fff;font-size:13px;font-weight:600;line-height:18px;text-align:center;z-index:2}.mt .mdm:active{background:#dc2626}
.mt .mtgs{display:flex;align-items:center;align-content:flex-start;flex-wrap:wrap;justify-content:center;gap:3px;margin-top:5px;min-height:18px}
.mt .mtg{font-size:10px;font-weight:700;line-height:1;padding:3px 6px;border-radius:99px;background:#e5e7eb;color:#4b5563;white-space:nowrap}
.mt .mtg.nw{background:#d92d20;color:#fff}.mt .mtg.rq,.mt .mtg.rp{background:#2563eb;color:#fff}.mt .mtg.cl{background:#6b7280;color:#fff}.mt .mtg.ma{background:#fde68a;color:#7a4b00}
.mt .msw{all:unset;cursor:pointer;display:flex;align-items:center;gap:3px;margin-top:5px;font-size:10px;font-weight:700;color:#4b5563}
.mt .msw i{position:relative;width:30px;height:16px;border-radius:99px;background:#cbd5e1;transition:background .15s}.mt .msw i::after{content:"";position:absolute;left:2px;top:2px;width:12px;height:12px;border-radius:50%;background:#fff;transition:left .15s;box-shadow:0 1px 2px rgba(0,0,0,.3)}
.mt .msw[aria-checked=true] i{background:#4b5563}.mt .msw[aria-checked=true] i::after{left:16px}.mt .msw:disabled{opacity:.5}.mdx{top:auto!important;bottom:6px;transform:none!important}.mmore{all:unset;box-sizing:border-box;position:absolute;right:6px;top:4px;width:30px;height:30px;text-align:center;line-height:26px;font-size:20px;color:var(--sub);cursor:pointer;border-radius:8px}
.lsw{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:space-between;width:100%;padding:11px 14px;margin:5px 0;border:1px solid var(--line);border-radius:12px;background:var(--card);font-size:15px;font-weight:700}
.lsw i{position:relative;flex:0 0 46px;width:46px;height:26px;border-radius:99px;background:#cbd5e1;transition:background .15s}.lsw i::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .15s;box-shadow:0 1px 3px rgba(0,0,0,.35)}
.lsw[aria-checked=true] i{background:#16a34a}.lsw[aria-checked=true] i::after{left:23px}.lsw:disabled{opacity:.6}
.mt .mun2.bl{background:#2563eb}.mt .mun2.gy{background:#9ca3af}.mt .mtg.nd{background:#f59e0b;color:#fff}.mt .mtg.nn{background:#e5e7eb;color:#6b7280}.ndrow{display:flex;align-items:center;gap:8px;margin:0 2px 6px;font-size:13.5px;font-weight:700}.ndrow input{width:20px;height:20px;accent-color:#2563eb}.cbar .cn.bl,.cchips .cn.bl{background:#2563eb;color:#fff}.cchips .cn.rd{background:#d92d20;color:#fff}.mt .mun2{position:absolute;left:-4px;top:-4px;min-width:22px;height:22px;padding:0 6px;box-sizing:border-box;border-radius:11px;background:#d92d20;color:#fff;font-size:12px;font-weight:800;line-height:18px;text-align:center;border:2px solid #fff;z-index:2;pointer-events:none}
.qkrow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:0 0 12px}.qk{all:unset;box-sizing:border-box;position:relative;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 4px;border-radius:14px;background:#e3f4e0;border:1px solid #86c98a;font-size:12px;font-weight:800;text-align:center;color:#14532d}.qk svg{width:30px;height:30px;stroke:currentColor;fill:none;stroke-width:1.7}.qk .bdg{top:4px;left:4px}
.tpl .tpr{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid var(--line)}.tpl .tpr:last-child{border-bottom:0}.tpn{display:flex;align-items:center;gap:8px;min-width:0;font-weight:700;font-size:14px}.tpn svg{flex:0 0 22px;width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.7}.tpb{display:flex;align-items:center;gap:4px;flex:0 0 auto}
.tpp{padding:8px 4px 10px;border-bottom:1px solid var(--line)}.tpcs{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 8px}.tpc{all:unset;cursor:pointer;box-sizing:border-box;width:30px;height:30px;border-radius:50%;border:2px solid #cbd5e1;text-align:center;line-height:26px;font-size:12px;color:#94a3b8}.tpc.on{box-shadow:0 0 0 3px #1e3a5f}
.tpsel{display:block;width:100%;margin-top:4px;padding:9px;border:1px solid var(--line);border-radius:10px;background:#fff;font:inherit;font-size:15px}
.tpi{all:unset;cursor:pointer;width:32px;height:32px;border-radius:8px;border:1px solid var(--line);text-align:center;line-height:32px;font-size:13px;background:var(--card)}.tpi:disabled{opacity:.3}.tpi.star{font-size:17px;color:#b8860b}.tpi.star.on{background:#fff4c2;border-color:#e8c547}
.lsw.tps{width:auto;margin:0;padding:4px;border:0;background:none;gap:0}.lsw.tps i{flex:0 0 38px;width:38px;height:22px}.lsw.tps i::after{width:16px;height:16px}.lsw.tps[aria-checked=true] i::after{left:19px}
.bsr{display:flex;align-items:center;gap:8px;margin:0 0 6px;padding:8px 12px;border:1px solid var(--line);border-radius:99px;background:var(--card)}.bsr input{all:unset;flex:1;min-width:0;font-size:16px}.bsr button{all:unset;cursor:pointer;padding:0 6px;font-size:18px;color:var(--sub)}.bsr button[hidden]{display:none}
@keyframes brise{0%{opacity:0;transform:translateY(90px) scale(.35)}55%{opacity:1;transform:translateY(-10px) scale(1.08)}75%{transform:translateY(4px) scale(.97)}100%{opacity:1;transform:none}}
.bln.rise{animation:brise .8s cubic-bezier(.22,1,.36,1) var(--rd,0s) both}
@media (prefers-reduced-motion:reduce){.bln.rise{animation:none}}
.mt .mpin{position:absolute;left:50%;top:-8px;transform:translateX(-50%);font-size:13px;pointer-events:none}
.msheet{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:90;display:flex;align-items:flex-end;justify-content:center}.msheet>div{background:var(--card);width:100%;max-width:560px;border-radius:18px 18px 0 0;padding:16px;max-height:80vh;overflow:auto}.msheet button.o{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:8px;width:100%;padding:12px;margin-top:6px;border:1px solid var(--line);border-radius:12px;font-weight:700;cursor:pointer}.msheet button.o[aria-pressed=true]{background:#e3f4e0}
@media(min-width:700px){.cbar{flex-basis:190px}.cbar button{font-size:14px}}
.aibar{display:block}.aiin{display:flex;gap:8px;align-items:center}.aiin .inp{flex:1;min-width:0}
.gsec{display:flex;align-items:center;justify-content:space-between;gap:6px 8px;flex-wrap:wrap}.gdb{all:unset;white-space:nowrap;cursor:pointer;box-sizing:border-box;padding:7px 12px;border-radius:999px;border:2px solid var(--line);background:#fff;font-size:14px;font-weight:800;color:var(--sub);min-height:38px}.gdb.on{background:#fff6b8;border-color:#e0b400;color:#5a4100}
.gdp{background:#fffbdc;border:2px solid #ecd35a;border-radius:16px;padding:14px;margin:0 0 14px;color:#2a2400}.gdq{font-size:19px;font-weight:800;line-height:1.5;margin:0 0 10px}.gdg{display:flex;flex-direction:column;gap:8px;margin:0 0 12px}
.gdw{all:unset;cursor:pointer;box-sizing:border-box;width:100%;padding:13px 14px;border-radius:12px;background:#fff;border:1.5px solid #e0b400;font-size:17px;font-weight:700;color:#2a2400;min-height:48px}.gdw.ai{background:#fff6b8;margin:0 0 10px}.gdw.back{background:#f1f1f1;border-color:#bbb;color:#444;margin-top:4px}
.gdo{font-size:14px;line-height:1.6;margin:4px 0 8px}.gdd{margin:0 0 12px}.gdd summary{cursor:pointer;font-weight:800;font-size:16px;padding:10px 0}.gdd .gdw{margin:0 0 8px}.gdh{font-size:15px;font-weight:800;margin:8px 0 8px;padding-top:8px;border-top:1.5px dashed #ecd35a}
.gdt{font-size:21px;font-weight:800;margin:0 0 4px}.gdh0{font-size:15px;font-weight:800;margin:14px 0 6px;padding-top:10px;border-top:1.5px dashed #ecd35a}.gdh1{font-size:14px;font-weight:800;margin:0 0 6px;opacity:.8}.gdc{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 8px}.gdw.s{width:auto;flex:1 1 auto;min-width:calc(33% - 8px);padding:9px 10px;min-height:44px;font-size:15px;text-align:center;display:flex;align-items:center;justify-content:center}.gdw.s.ai{flex-basis:100%;background:#dff0ff;border-color:#6aaee8}.gdw.s.rd{flex-basis:100%;background:#ffe3e3;border-color:#e88a8a}.gdin{all:unset;box-sizing:border-box;width:100%;padding:11px 12px;border:2px solid #e0b400;border-radius:12px;background:#fff;font-size:17px;color:#2a2400;min-height:46px}#gdres{margin:8px 0 0}#gdres .gdw{margin:0 0 6px;font-size:15px}.gdd .gdc{margin-top:2px}.aiimgs{margin:-4px 0 10px 44px}.aiimgs figure{margin:0 0 10px}.aiimgs img{display:block;width:100%;max-width:300px;border:1.5px solid var(--line);border-radius:14px}.aiimgs figcaption{font-size:12px;opacity:.7;margin-top:4px}
.aiact button.go.tr{background:#fff7d6;border-color:#e0a800;color:#5a4100;font-size:15px}.aiact button.ask{background:#fff;border-color:#c0392b;color:#c0392b;font-size:15px}
.tourhole{position:fixed;z-index:99990;pointer-events:none;border:4px solid #ffd43b;border-radius:14px;box-shadow:0 0 0 100vmax rgba(0,0,0,.62);transition:all .25s}.tourhole.act{border-color:#ff1f1f;animation:tourred 1s ease-in-out infinite}@keyframes tourred{0%,100%{box-shadow:0 0 0 100vmax rgba(0,0,0,.62),0 0 6px 2px rgba(255,31,31,.7)}50%{box-shadow:0 0 0 100vmax rgba(0,0,0,.62),0 0 22px 8px rgba(255,31,31,1)}}.tourb.act{border-color:#ff1f1f}.tourb .tnx{margin-top:8px;padding:6px 8px;border-radius:10px;background:#eef3ff;border:2px solid #3b6fe0;color:#1d3fa0;font-weight:800;font-size:.85em;line-height:1.4}.tourb .tact{margin-top:8px;padding:6px 8px;border-radius:10px;background:#ffecec;border:2px solid #ff1f1f;color:#c40000;font-weight:900;font-size:.88em;line-height:1.4}
.tourb{position:fixed;z-index:99991;width:min(320px,calc(100vw - 24px));box-sizing:border-box;background:#fff;color:#1a1a1a;border:3px solid #ffd43b;border-radius:16px;padding:14px 14px 12px;font-size:20px;font-weight:800;line-height:1.5;box-shadow:0 8px 24px rgba(0,0,0,.4)}
.tourb .th{font-size:34px;line-height:1;display:inline-block;animation:tourbn .7s infinite alternate}.tourb .tn{font-size:13px;opacity:.6;font-weight:600;margin-bottom:4px}
.tourb .tb{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}.tourb button{all:unset;cursor:pointer;box-sizing:border-box;padding:10px 16px;border-radius:12px;font-size:16px;font-weight:800;background:#06c755;color:#fff;min-height:44px}.tourb button.q{background:#eee;color:#444}
.tsr{display:flex;gap:8px;margin:0 0 12px}.tsr input{flex:1;min-width:0;font-size:16px;padding:10px 12px;box-sizing:border-box;border:2px solid var(--line);border-radius:12px;background:#fff}
.tourb.sm{font-size:15px;line-height:1.45;padding:9px 11px;border-radius:14px;width:min(300px,calc(100vw - 24px))}.tourb.sm .tb{margin-top:7px;gap:6px}.tourb.sm button{padding:6px 11px;min-height:36px;font-size:14px;border-radius:10px}.tourb.sm .tn{font-size:12px;margin-bottom:2px}
.tourb.shake{animation:tourshk .35s}@keyframes tourbn{from{transform:translateY(0)}to{transform:translateY(7px)}}@keyframes tourshk{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.aiact{display:flex;flex-wrap:wrap;gap:6px;margin:-4px 0 12px 44px}.aiact button{all:unset;cursor:pointer;padding:7px 12px;border-radius:999px;font-size:14px;font-weight:700;border:1.5px solid var(--navy);color:var(--navy);background:#fff}.aiact button.go{background:var(--navy);color:#fff}
.aifq{display:flex;flex-direction:column;gap:6px;margin:0 0 12px 44px}.aifq button{all:unset;cursor:pointer;padding:9px 12px;border-radius:12px;font-size:14.5px;background:#fff;border:1px solid var(--line);color:var(--ink,#222)}
.rdel{all:unset;cursor:pointer;color:var(--bad);font-weight:700;margin-left:6px}.aibd{margin:10px 0}.aibt{color:var(--sub);font-weight:800;font-size:15px;margin:0 2px 10px}.afg{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.aft,.afq,.afb{all:unset;box-sizing:border-box;cursor:pointer;color:var(--navy);background:#fff;border:1.5px solid var(--line);border-radius:14px;font-weight:800;font-size:17px;min-height:56px;display:flex;align-items:center;justify-content:center;gap:8px;text-align:center;padding:8px 10px}
.aft span{font-size:24px}.afq{margin:0 0 10px;width:100%}.afb{border-color:transparent;background:transparent;font-size:14px;min-height:40px;text-decoration:underline;color:var(--sub)}.aft:active,.afq:active{background:#eef3ee}
#aiL .brow:not(.me) .bb{background:linear-gradient(135deg,rgba(255,255,255,.05),transparent 40%),#2f4a3f;color:#f3f1e6;border:5px solid #9a6b3a;border-radius:10px;box-shadow:inset 0 0 12px rgba(0,0,0,.35);font-weight:700}
.dact .cdl{color:var(--bad)!important;border-color:#e8c4c4!important}.dact{display:flex;flex-wrap:wrap;gap:8px;margin:0 4px 10px}.dact button{all:unset;cursor:pointer;padding:9px 14px;border-radius:999px;font-size:14px;font-weight:700;border:1.5px solid var(--line);background:#fff;color:var(--ink,#222)}.dact .cl{background:#fff;border-color:#16a34a;color:#16a34a}.dact .asg{border-color:var(--navy);color:var(--navy)}.dact button:disabled{opacity:.5}
.asgp{margin:0 4px 10px;padding:8px;border:1px solid var(--line);border-radius:12px;background:#fff}.asgp button{all:unset;cursor:pointer;display:block;padding:9px 10px;border-radius:8px;font-size:14.5px}.asgp button:active{background:#eef3fb}
/* つぶやき投稿中: 雨水が蒸発して、雲(つぶやき)ができる */
.rnov{position:fixed;left:0;right:0;top:0;bottom:0;z-index:99000;background:linear-gradient(#5f84ab,#9dbbd9 55%,#d9e7f3);overflow:hidden;animation:rnin .3s both}.rnov.out{animation:rnout .5s forwards}@keyframes rnin{from{opacity:0}to{opacity:1}}@keyframes rnout{to{opacity:0}}
.rncl{position:absolute;left:50%;top:15%;width:min(78vw,300px);aspect-ratio:10/7.4;transform:translateX(-50%) scale(.05);transform-origin:50% 100%;opacity:0;animation:rncg 3s ease-out .5s forwards}@keyframes rncg{0%{transform:translateX(-50%) scale(.05);opacity:0}25%{opacity:.9}100%{transform:translateX(-50%) scale(1);opacity:1}}
.rnclb{position:absolute;left:0;right:0;top:0;bottom:0;animation:rncb 2.2s ease-in-out 3.5s infinite alternate}@keyframes rncb{to{transform:translateY(-8px)}}.rnclb .cl{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}
.rnt{position:absolute;left:16%;right:16%;top:20%;bottom:16%;display:flex;align-items:center;justify-content:center;text-align:center;font-size:15px;line-height:1.45;color:#222;opacity:0;overflow:hidden;word-break:break-word;animation:rnin .6s 2.6s forwards}
.rnpd{position:absolute;left:50%;bottom:16%;width:min(70vw,260px);height:34px;transform:translateX(-50%)}.rnpd b{position:absolute;left:0;right:0;top:0;bottom:0;border-radius:50%;background:radial-gradient(#5db0f0,#2b7bc4);animation:rnpuddle 3.6s ease-in forwards}.rnpd b+b{background:none;border:2px solid #d6ecff;animation:rnrip 1.1s ease-out infinite}
@keyframes rnpuddle{0%{transform:scaleX(1);opacity:.95}100%{transform:scaleX(.35);opacity:.45}}@keyframes rnrip{0%{transform:scale(.3);opacity:1}100%{transform:scale(1);opacity:0}}
.rnd{position:absolute;top:-4%;left:var(--x);width:6px;height:16px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#5db0f0;opacity:0;animation:rnfall 1.1s var(--d) ease-in 3}@keyframes rnfall{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(86vh);opacity:0}}
.rnv{position:absolute;bottom:17%;left:var(--x);width:var(--s);height:var(--s);border-radius:50%;background:radial-gradient(rgba(255,255,255,.95),rgba(255,255,255,0) 70%);opacity:0;animation:rnup 2.4s var(--d) ease-out infinite}@keyframes rnup{0%{transform:translate(0,0) scale(.4);opacity:0}20%{opacity:.85}60%{transform:translate(var(--sw,12px),-32vh) scale(1.1)}100%{transform:translate(calc(var(--sw,12px)*-1),-50vh) scale(1.6);opacity:0}}
.rncap{position:absolute;left:0;right:0;bottom:6%;margin:0;text-align:center;color:#fff;font-weight:800;font-size:17px;text-shadow:0 1px 4px rgba(0,0,0,.45)}@media (prefers-reduced-motion:reduce){.rnd,.rnv{display:none}}
/* つぶやき投稿中: 20パターン(ランダム) */
.rncl.pop{transform-origin:50% 60%;animation:rncp 1s 2s both}@keyframes rncp{0%{transform:translateX(-50%) scale(0);opacity:0}60%{transform:translateX(-50%) scale(1.15);opacity:1}100%{transform:translateX(-50%) scale(1);opacity:1}}
.rncl.up{animation:rncu 1.8s 1.6s both ease-out}@keyframes rncu{0%{transform:translateX(-50%) translateY(45vh) scale(.3);opacity:0}100%{transform:translateX(-50%) translateY(0) scale(1);opacity:1}}
.rncl.drop{animation:rncd 1.2s 1.8s both cubic-bezier(.3,1.5,.6,1)}@keyframes rncd{0%{transform:translateX(-50%) translateY(-60vh);opacity:0}100%{transform:translateX(-50%) translateY(0);opacity:1}}
.rncl.slide{animation:rncs 1.6s 1.4s both ease-out}@keyframes rncs{0%{transform:translateX(-170%);opacity:0}100%{transform:translateX(-50%);opacity:1}}
.rncl.up .rnt,.rncl.slide .rnt{animation-delay:3.1s}
.rpa{position:absolute;left:var(--x);top:var(--y);font-size:var(--fs,28px);line-height:1;opacity:1;pointer-events:none;filter:hue-rotate(var(--h,0deg));animation:var(--an) var(--t,1.6s) var(--d,0s) var(--it,1) both ease-in-out}
@keyframes rpfly{0%{transform:translate(0,0) scale(1);opacity:0}15%{opacity:1}100%{transform:translate(var(--tx),var(--ty)) scale(.3);opacity:0}}
@keyframes rpup{0%{transform:translate(0,0);opacity:0}15%{opacity:1}80%{opacity:1}100%{transform:translate(var(--tx,0px),var(--ty));opacity:0}}
@keyframes rppop{0%{transform:scale(0);opacity:0}35%{transform:scale(1.35);opacity:1}55%{transform:scale(1);opacity:1}85%{opacity:1}100%{transform:scale(1);opacity:0}}
@keyframes rppst{0%{transform:scale(0);opacity:0}60%{transform:scale(1.3);opacity:1}100%{transform:scale(1);opacity:1}}
@keyframes rpmarch{0%{transform:translate(-75vw,0);opacity:1}10%{transform:translate(-65vw,-14px)}20%{transform:translate(-56vw,0)}30%{transform:translate(-47vw,-14px)}40%{transform:translate(-38vw,0)}50%{transform:translate(-30vw,-14px)}60%{transform:translate(-22vw,0)}70%{transform:translate(-14vw,-14px)}80%{transform:translate(-7vw,0)}90%{transform:translate(-2vw,-10px)}100%{transform:translate(0,0);opacity:1}}
@keyframes rpbeat{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
@keyframes rpspin{to{transform:rotate(360deg)}}
@keyframes rpbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes rpwave{0%,100%{transform:rotate(-35deg)}50%{transform:rotate(35deg)}}
@keyframes rpsway{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}
@keyframes rpshow{0%{opacity:0}100%{opacity:1}}
@keyframes rpsun{0%{transform:translateY(40vh);opacity:1}100%{transform:translateY(0);opacity:1}}
@keyframes rpfl{0%{opacity:0}10%{opacity:.95}100%{opacity:0}}
@keyframes rpri{0%{transform:translate(-50%,-50%) scale(.2);opacity:1}100%{transform:translate(-50%,-50%) scale(5);opacity:0}}
@keyframes rpbur{0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(var(--tx),var(--ty)) scale(.2);opacity:0}}
.rpfl{position:absolute;left:0;right:0;top:0;bottom:0;background:#fff;opacity:0;animation:rpfl .5s var(--d,2.2s) both;pointer-events:none}
.rpri{position:absolute;left:50%;top:44%;width:120px;height:120px;border-radius:50%;border:5px solid #fff;opacity:0;animation:rpri .9s var(--d,2.2s) both ease-out;pointer-events:none}
.rpbub{position:absolute;left:var(--x);top:var(--y);width:var(--s,26px);height:var(--s,26px);border-radius:50%;border:2px solid rgba(255,255,255,.9);background:radial-gradient(circle at 30% 30%,rgba(255,255,255,.9),rgba(255,255,255,.15) 55%);opacity:0;animation:rpfly 1.8s var(--d,0s) 2 both ease-in}
.rpst{position:absolute;left:var(--x);top:var(--y);width:var(--s,34px);height:var(--s,34px);border-radius:50%;background:radial-gradient(rgba(255,255,255,.95),rgba(255,255,255,0) 70%);opacity:0;animation:rpup 2s var(--d,0s) infinite both ease-out}
.rpbd{position:absolute;left:var(--x);top:var(--y);width:8px;height:8px;border-radius:50%;background:var(--c,#ffd54f);opacity:0;animation:rpbur 1s var(--d,0s) 2 both ease-out}
@media (prefers-reduced-motion:reduce){.rpa,.rpbub,.rpst,.rpbd{display:none}}
/* つぶやき(雲) */
.blw{display:flex;flex-wrap:wrap;gap:14px 10px;justify-content:center;padding:8px 2px 28px}
.bln{position:relative;width:calc(50% - 6px);max-width:230px;aspect-ratio:10/8.2;cursor:pointer;-webkit-tap-highlight-color:transparent}.bln:nth-child(-n+4){animation:blf 6s ease-in-out infinite;animation-delay:var(--d,0s)}
.bln .cl,.blbig .cl{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.cl path{fill:var(--bc,#fff);stroke:#111;stroke-width:3.2;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.bln .bo{position:absolute;inset:0;padding:20% 17% 17%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#222;min-width:0}
.bln .bx{flex:0 0 auto;max-width:100%;font-size:14px;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word}
.bln .bm{font-size:10.5px;color:#555a66;margin-top:2px}.bln .bl2{font-size:10px;color:#6b7080;margin-top:1px}
.bln .av{flex:0 0 auto;width:22px;height:22px;font-size:13px;margin:0 0 2px}.bln .bm,.bln .bl2{flex:0 0 auto}
@keyframes blf{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
.bln.swirl{animation:blsw 2.4s cubic-bezier(.5,0,.8,.4) forwards;pointer-events:none}@keyframes blsw{0%{transform:rotate(0) scale(1);opacity:1}60%{transform:rotate(540deg) scale(.55);opacity:.8}100%{transform:rotate(1080deg) scale(0);opacity:0}}
.bln .cc{position:absolute;width:56%;aspect-ratio:10/7;z-index:0}.bln .cc svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.bln .cc .cl path,.cb path{fill:#d6eaff}.bln .cc span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18% 16% 14%;font-size:9.5px;line-height:1.25;color:#1f3a63;text-align:center;overflow:hidden}.bln .cc.c0{right:-5%;bottom:-16%}.bln .cc.c1{left:-12%;bottom:-20%;width:50%}.bln .cc.c2{right:6%;top:-17%;width:44%}.bln.hc{margin-bottom:22px}.bln .cl,.bln .bo{z-index:1}
.blcms{width:100%;max-width:440px;margin:-34px auto 0;position:relative}.blcm{position:relative;width:74%;min-height:92px;padding:30px 30px 26px;box-sizing:border-box;font-size:14px;line-height:1.5;color:#1f3a63;word-break:break-word;cursor:pointer;margin-top:-26px}.blcm:nth-child(even){margin-left:auto}.blcm .cl{position:absolute;inset:0;width:100%;height:100%}.blcm .cl path{fill:#d6eaff}.blcm span{position:relative;display:block;text-align:center}
.bsm{all:unset;cursor:pointer;box-sizing:border-box;padding:6px 13px;border-radius:999px;border:1.5px solid #111;background:#fff;color:#000;font-size:13px;font-weight:700;line-height:1.2}.bsm.go{background:#1f3a5f;color:#fff;border-color:#1f3a5f}.bsm:disabled{opacity:.5}
.blbt{display:flex;gap:8px;justify-content:center;margin-top:10px;flex-wrap:wrap}
.rpb{position:relative;width:100%;max-width:400px;margin:18px auto 0;padding:12px;border-radius:20px;background:#fff;box-shadow:0 3px 12px rgba(0,0,0,.25);box-sizing:border-box}.rpb .rpt{position:absolute;top:-9px;left:42px;border-left:9px solid transparent;border-right:9px solid transparent;border-bottom:10px solid #fff}.rpb textarea{width:100%;box-sizing:border-box;border:0;outline:0;resize:none;font-size:16px;line-height:1.5;font-family:inherit;background:transparent}.rpr{display:flex;justify-content:flex-end;gap:8px;margin-top:4px}
#blrw{width:100%}
.glass{position:fixed;inset:0;z-index:8100;overflow:auto;padding:0 20px 80px;box-sizing:border-box;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);
  background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cfilter id='f' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.5' numOctaves='3' seed='7' stitchTiles='stitch' result='n'/%3E%3CfeDiffuseLighting in='n' lighting-color='%23fff' surfaceScale='2.6'%3E%3CfeDistantLight azimuth='225' elevation='52'/%3E%3C/feDiffuseLighting%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E") 0 0/260px 260px,
  radial-gradient(ellipse at 25% 8%,rgba(255,226,240,.95),transparent 38%),radial-gradient(ellipse at 85% 6%,rgba(190,225,255,.95),transparent 40%),radial-gradient(ellipse at 55% 38%,rgba(120,140,100,.75),transparent 34%),radial-gradient(ellipse at 20% 55%,rgba(235,240,245,.9),transparent 38%),radial-gradient(ellipse at 70% 80%,rgba(225,232,236,.85),transparent 40%),linear-gradient(180deg,#d9e3ea 0%,#b9c4c8 45%,#6f8586 85%,#4d6666 100%);background-blend-mode:soft-light,normal,normal,normal,normal,normal,normal}
.bln{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.bln .bsb{all:unset;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;box-sizing:border-box;border-radius:50%;border:2px dashed #b9ada0;color:#4a5d78;-webkit-tap-highlight-color:transparent}.bln .bsb svg{width:19px;height:19px}.bln .bsb:active{transform:scale(.92)}
.blm-bg{position:fixed;left:0;right:0;top:0;bottom:0;z-index:8999}.blm{position:fixed;left:8px;right:8px;z-index:9000;display:flex;flex-wrap:wrap;gap:4px 6px;justify-content:center;animation:rnin .15s both}
.blt{all:unset;cursor:pointer;position:relative;min-width:56px;height:40px;padding:0 16px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:#222;-webkit-tap-highlight-color:transparent}.blt .cl{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}.blt span{position:relative;white-space:nowrap}.blt.st{min-width:44px;height:44px;padding:0 8px;font-size:22px;background:#fff;border-radius:50%;box-shadow:0 1px 5px rgba(0,0,0,.28)}.bint{position:fixed;inset:0;z-index:9000;background:rgba(20,30,50,.55);display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box}.bint>div{max-width:360px;width:100%;max-height:88vh;overflow:auto;background:linear-gradient(#fff,#eef7ff);border-radius:22px;padding:20px 18px;box-shadow:0 8px 30px rgba(0,0,0,.35);font-size:16px;line-height:1.7;color:#1b2438}.bint h3{margin:0 0 8px;font-size:18px;text-align:center}.bint p{margin:0 0 10px}.bint button{all:unset;box-sizing:border-box;display:block;width:100%;min-height:48px;text-align:center;border-radius:14px;background:#16a34a;color:#fff;font-weight:800;font-size:17px;line-height:48px;cursor:pointer}.blt{--bc:#ffdfe9}.blt.inf{min-width:0;height:auto;padding:2px 8px;color:#333;font-size:20px;font-weight:800;cursor:default;background:none;text-shadow:0 0 4px #fff,0 0 4px #fff}
.bln .bsts{display:flex;flex-wrap:wrap;justify-content:center;gap:2px 4px;margin-top:2px;font-size:15px;line-height:1.2}.bln .bst i{font-style:normal;font-size:10px;font-weight:700;color:#4b5563;margin-left:1px}.bln .bst.me{filter:drop-shadow(0 0 3px #f59e0b)}.ckov{position:fixed;left:0;right:0;top:0;bottom:0;z-index:99000;background:rgba(255,248,225,.88);display:flex;align-items:center;justify-content:center;animation:rnin .2s both}.ckc{background:#fff;border:3px solid #0c1b3a;border-radius:20px;padding:20px 22px 16px;width:min(82vw,320px);text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.2)}.ckc .gtrk{margin:22px 22px 0 2px}.ckc b{display:block;margin-top:14px;font-size:16px;color:#0c1b3a}
.gload{padding:6px 0 0}.gload b{display:block;margin-top:8px;font-size:15px;color:#0c1b3a;text-shadow:0 0 3px rgba(255,255,255,.8)}.gtrk{position:relative;height:16px;border-radius:9px;background:rgba(255,255,255,.55);border:2px solid #0c1b3a;overflow:visible;margin:10px 18px 0 2px}.gtrk i{position:absolute;left:0;top:0;bottom:0;width:100%;border-radius:7px;background:#ffd23f;transform-origin:left;animation:gtfill 2.4s ease-in-out infinite}.gtrk span{position:absolute;top:-12px;left:0;font-size:26px;line-height:1;animation:gtchick 2.4s ease-in-out infinite}@keyframes gtfill{0%{transform:scaleX(.04)}85%,100%{transform:scaleX(1)}}@keyframes gtchick{0%{left:0}85%,100%{left:calc(100% - 4px)}}.gtm{display:flex;align-items:center;gap:12px;margin-top:10px;opacity:0;animation:gphin .8s ease-out forwards}.gtm b{font-size:calc(var(--gl,22px) * .72);color:#0c1b3a;font-weight:700;text-shadow:0 0 3px rgba(255,255,255,.8)}.gtm svg{filter:drop-shadow(0 2px 3px rgba(0,0,0,.3))}
.glass::before{content:"";position:fixed;inset:0;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cfilter id='f' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.5' numOctaves='3' seed='7' stitchTiles='stitch' result='n'/%3E%3CfeDiffuseLighting in='n' lighting-color='%23fff' surfaceScale='2.6'%3E%3CfeDistantLight azimuth='225' elevation='52'/%3E%3C/feDiffuseLighting%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E") 0 0/260px 260px;mix-blend-mode:soft-light;opacity:.38}
.glass .gtop{position:sticky;top:0;display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap;padding:14px 0 10px;z-index:2}.gph{display:flex;gap:8px;flex-wrap:wrap;margin:-8px 0 18px;opacity:0;animation:gphin .8s ease-out forwards}.gph img{max-width:46vw;max-height:30vh;border-radius:8px;border:3px solid rgba(255,255,255,.75);box-shadow:0 2px 8px rgba(0,0,0,.3)}@keyframes gphin{to{opacity:1}}.gsm{margin:6px 0 14px;padding:10px;border-radius:16px;background:rgba(255,255,255,.82)}.rpv{display:flex;gap:6px;flex-wrap:wrap}.rpv img{width:64px;height:64px;object-fit:cover;border-radius:8px}
.glass .gtx{padding-top:30px;position:relative;font-family:'Yomogi','Zen Kurenaido','Hiragino Maru Gothic ProN',cursive,sans-serif}
.gl{margin:0 0 18px;font-size:var(--gl,22px);line-height:1.55;font-weight:700;color:#0c1b3a;text-shadow:0 0 3px rgba(255,255,255,.7),0 1px 4px rgba(255,255,255,.5);word-break:break-word;clip-path:inset(0 100% 0 0);animation:glw 1.4s ease-out forwards}.gl .gw{opacity:.65;font-size:.75em;margin-right:4px}
@keyframes glw{to{clip-path:inset(-12px -12px -12px -12px)}}
@media(prefers-reduced-motion:reduce){.gl{animation:none;clip-path:none}}
.bln.v-poof{animation:blpf 1.3s ease-in forwards;pointer-events:none}@keyframes blpf{0%{transform:scale(1)}25%{transform:scale(1.18,.86)}45%{transform:scale(.9,1.12)}100%{transform:scale(.05);opacity:0}}
.bln .pfx{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font-weight:800;font-size:22px;color:#e0554a;text-shadow:0 0 4px #fff;opacity:0;animation:pfx 1.2s ease-out .25s forwards;z-index:3;white-space:nowrap}@keyframes pfx{0%{opacity:0;transform:translate(-50%,-30%) scale(.5)}30%{opacity:1}100%{opacity:0;transform:translate(-50%,-140%) scale(1.3)}}
.bln .pfp{position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px;border-radius:50%;background:#fff;border:2px solid #111;opacity:0;animation:pfp .9s ease-out .25s forwards;z-index:2}@keyframes pfp{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(var(--x),var(--y)) scale(.4)}}
.bln.v-bounce{animation:blbn 2.4s ease-in-out forwards;pointer-events:none}@keyframes blbn{0%{transform:translateY(0) scale(1)}14%{transform:translateY(-46px) scale(1.04,.96)}28%{transform:translateY(0) scale(1.08,.9)}42%{transform:translateY(-30px)}56%{transform:translateY(0) scale(1.05,.94)}70%{transform:translateY(-16px)}82%{transform:translateY(0);opacity:1}100%{transform:translateY(-10px) scale(.1);opacity:0}}
.bln.v-burst{z-index:60;animation:blbu 2s ease-in forwards;pointer-events:none}@keyframes blbu{0%{transform:scale(1)}12%{transform:scale(1.12,.9)}24%{transform:scale(.95,1.1)}36%{transform:scale(1.3)}60%{transform:scale(3.4)}62%{transform:scale(3.6);opacity:1}63%,100%{transform:scale(3.6);opacity:0}}
.bflash{position:fixed;inset:0;z-index:99;pointer-events:none;background:#fff;display:flex;align-items:center;justify-content:center;font-size:72px;font-weight:900;color:#e53935;-webkit-text-stroke:3px #fff;paint-order:stroke fill;animation:bfl 1s ease-out forwards}@keyframes bfl{0%{opacity:.95;transform:scale(.8)}100%{opacity:0;transform:scale(1.4)}}
.bln.v-fly,.bln.v-melt,.bln.v-roll,.bln.v-raijin,.bln.v-kita,.bln.v-kitaminami{pointer-events:none;z-index:20;animation:none}
.bln.v-fly{animation:blfl 2.2s ease-in forwards}@keyframes blfl{0%{transform:translate(0,0) rotate(0) scale(1)}15%{transform:translate(0,8px) rotate(-6deg) scale(1.05,.92)}100%{transform:translate(260px,-520px) rotate(720deg) scale(.1);opacity:0}}
.bln.v-melt{transform-origin:50% 100%;animation:blme 2.2s ease-in forwards}@keyframes blme{0%{transform:scale(1)}15%{transform:scale(1.04,.98) rotate(-2deg)}30%{transform:scale(.97,1.03) rotate(2deg)}55%{transform:scale(1.12,.6)}80%{transform:scale(1.5,.14);opacity:.8}100%{transform:scale(1.7,.02);opacity:0}}
.bln.v-roll{animation:blro 2.4s cubic-bezier(.5,0,.8,.6) forwards}@keyframes blro{0%{transform:translateX(0) rotate(0)}12%{transform:translateX(-14px) rotate(-14deg)}100%{transform:translateX(-120vw) rotate(-1080deg)}}
.bln .fbye{position:absolute;left:50%;top:-6px;transform:translateX(-50%);white-space:nowrap;font-weight:800;font-size:15px;color:#e0554a;-webkit-text-stroke:3px #fff;paint-order:stroke fill;z-index:5;opacity:0;animation:fby 1.4s ease-out .2s forwards}@keyframes fby{0%{opacity:0;transform:translate(-50%,6px) scale(.6)}30%{opacity:1;transform:translate(-50%,-6px) scale(1.1)}100%{opacity:0;transform:translate(-50%,-30px)}}
.bln.v-raijin>:not(.rj):not(.rjt){animation:rjc 4.8s forwards}@keyframes rjc{0%,56%{scale:1;opacity:1}72%{scale:.12;translate:0 28%;opacity:1}76%,100%{scale:0;opacity:0}}
.bln .rj{position:absolute;left:50%;bottom:-8px;width:46px;height:54px;margin-left:-23px;z-index:5;animation:rjw 4.8s linear forwards}@keyframes rjw{0%{transform:translateX(-200px)}52%{transform:translateX(0)}84%{transform:translateX(0);opacity:1}100%{transform:translateX(200px);opacity:0}}
.bln .rj svg{display:block;animation:rjb .34s steps(2) infinite}@keyframes rjb{0%{transform:translateY(0)}100%{transform:translateY(-4px)}}
.bln .rj .lg1{transform-origin:17px 45px;animation:rjl .34s steps(2) infinite}.bln .rj .lg2{transform-origin:28px 45px;animation:rjl .34s steps(2) infinite reverse}@keyframes rjl{0%{transform:rotate(-18deg)}100%{transform:rotate(18deg)}}
.bln .rj .mo{transform-origin:23px 29px;animation:rjm 4.8s forwards}@keyframes rjm{0%,48%{transform:scale(1)}56%,70%{transform:scale(1.8,5)}78%,100%{transform:scale(1)}}
.bln .rjt{position:absolute;left:50%;top:6%;margin-left:-28px;z-index:6;font-size:20px;font-weight:900;color:#e53935;-webkit-text-stroke:3px #fff;paint-order:stroke fill;opacity:0;animation:rjt 4.8s forwards}@keyframes rjt{0%,70%{opacity:0;transform:scale(.5)}78%{opacity:1;transform:scale(1.2)}92%{opacity:1}100%{opacity:0}}
.bln.v-kita>:not(.kz):not(.wl):not(.wt){animation:kcl 2.8s ease-in forwards}@keyframes kcl{0%{translate:0;rotate:0;opacity:1}15%{translate:10px;rotate:3deg}28%{translate:-4px;rotate:-2deg}40%{translate:16px;rotate:5deg;opacity:1}100%{translate:420px -30px;rotate:40deg;scale:.5;opacity:0}}
.bln .kz,.bln .ms{position:absolute;top:34%;z-index:5;width:46px;height:46px;animation:kzp 1s ease-in-out infinite}.bln .kz{left:-10px}.bln .ms{right:-10px}@keyframes kzp{0%,100%{scale:1}50%{scale:1.18}}
.bln .wl{position:absolute;left:30px;width:60px;height:3px;border-radius:3px;background:rgba(111,159,208,.85);opacity:0;z-index:5;animation:wlm .7s ease-out infinite}.bln .wl.wr{left:auto;right:30px;background:rgba(240,138,60,.85);animation-name:wlr}
@keyframes wlm{0%{opacity:0;transform:translateX(0)}25%{opacity:1}100%{opacity:0;transform:translateX(150px)}}@keyframes wlr{0%{opacity:0;transform:translateX(0)}25%{opacity:1}100%{opacity:0;transform:translateX(-150px)}}
.bln .wt{position:absolute;left:50%;top:-4%;transform:translateX(-50%);z-index:6;white-space:nowrap;font-size:16px;font-weight:900;color:#2a5d9f;-webkit-text-stroke:3px #fff;paint-order:stroke fill;opacity:0}.bln .kt1{animation:wtk 2.8s forwards}@keyframes wtk{0%{opacity:0}10%,80%{opacity:1}100%{opacity:0}}
.bln.v-kitaminami>:not(.kz):not(.ms):not(.wl):not(.wt){animation:kmc 5.6s ease-in-out forwards}@keyframes kmc{0%{translate:0;rotate:0;scale:1;opacity:1}18%{translate:34px;rotate:5deg}36%{translate:-34px;rotate:-5deg}54%{translate:58px;rotate:9deg}72%{translate:-58px;rotate:-9deg}84%{translate:0;rotate:0;scale:1;opacity:1}86%{translate:4px}88%{translate:-4px}100%{translate:0;scale:0;opacity:0}}
.bln .kt2{animation:wk2 5.6s forwards}.bln .kt3{color:#c25b00;animation:wk3 5.6s forwards}.bln .kt4{left:50%;top:30%;font-size:26px;color:#e53935;animation:wk4 5.6s forwards}
@keyframes wk2{0%{opacity:1}18%{opacity:1}22%,36%{opacity:0}40%{opacity:0}54%{opacity:1}58%,100%{opacity:0}}@keyframes wk3{0%,20%{opacity:0}22%,36%{opacity:1}40%,56%{opacity:0}58%,72%{opacity:1}76%,100%{opacity:0}}@keyframes wk4{0%,86%{opacity:0;transform:translateX(-50%) scale(.5)}90%{opacity:1;transform:translateX(-50%) scale(1.3)}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.bln .wl,.bln .rj svg{animation:none}}
.bln.v-rain{animation:blrn 2.6s ease-in forwards;pointer-events:none}@keyframes blrn{0%{filter:none;transform:scale(1);opacity:1}45%{filter:brightness(.72) saturate(.6);transform:scale(1)}100%{filter:brightness(.6);transform:scale(.7) translateY(14px);opacity:0}}
.bln .rd{position:absolute;top:70%;width:2px;height:16px;border-radius:2px;background:#4a8fe0;opacity:0;animation:rdrop .55s linear infinite;z-index:3}@keyframes rdrop{0%{opacity:0;transform:translateY(-6px)}20%{opacity:.9}100%{opacity:0;transform:translateY(70px)}}
.blov{position:fixed;inset:0;z-index:8000;background:rgba(30,40,60,.5);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;justify-content:center;padding:22px 12px 30px;overflow:auto;box-sizing:border-box}
.blbig{position:relative;width:100%;max-width:440px;margin:auto;padding:84px 62px 76px;min-height:300px;animation:blinf .6s cubic-bezier(.2,1.5,.4,1);transform-origin:50% 60%;box-sizing:border-box}
.blbig .cl{filter:drop-shadow(0 6px 14px rgba(0,0,0,.3))}.blbig .blc{position:relative}
.blbig .blin{background:transparent;overflow-wrap:anywhere}
.blbig .blx{display:block;width:100%;margin:12px 0 0;padding:12px;border-radius:14px;border:2px solid #111;background:#fff;color:#000;font-size:16px;font-weight:700;cursor:pointer}
@keyframes blinf{0%{transform:scale(.12)}100%{transform:scale(1)}}
@media(prefers-reduced-motion:reduce){.bln,.blbig{animation:none}}
/* つぶやき(吹き出し) */
body.bchat #app{padding-bottom:calc(150px + env(safe-area-inset-bottom))}
.tile.glow{--g:255,120,120;--gb:#ffe9e9;animation:kcg 1.3s ease-in-out infinite;border-color:#f0a3a3}.tile.glow.gb{--g:90,150,240;--gb:#e6f0ff;border-color:#9bbcf0}.tile.glow.gy{--g:240,200,40;--gb:#fff8d6;border-color:#ecd567}@keyframes kcg{0%,100%{box-shadow:0 0 0 0 rgba(var(--g),0);background:#fff}50%{box-shadow:0 0 14px 4px rgba(var(--g),.65);background:var(--gb)}}@media(prefers-reduced-motion:reduce){.tile.glow{animation:none;background:var(--gb);box-shadow:0 0 10px 3px rgba(var(--g),.55)}}.kcmsg{margin:0 0 10px;padding:12px 14px;border-radius:14px;background:#fff3e0;border:1px solid #f5c58a;color:#8a4b00;font-weight:800;text-align:center;line-height:1.6}.pbent{position:relative;display:block;margin:4px 10px 22px;padding:16px 14px 14px;border-radius:22px;background:#dcebfa;border:4px solid #b3262e;color:#b3262e;text-align:center;text-decoration:none;box-shadow:0 4px 12px rgba(179,38,46,.22)}.pbent:after{content:'';position:absolute;left:34px;bottom:-22px;border:12px solid transparent;border-top:14px solid #b3262e;border-bottom:0}.pbent .pe1{display:block;font-size:13px;font-weight:800;color:#1f4f9c}.pbent .pe2{display:block;font-size:24px;line-height:1.3;font-weight:900;margin:2px 0;background:linear-gradient(transparent 62%,#b9d3f2 62%);display:inline-block}.pbent .pe3{display:block;color:#e0a800;letter-spacing:.3em;font-size:15px;margin:2px 0}.pbent .pe4{display:block;font-size:13px;font-weight:800;color:#b3262e}.pbent .pe5{display:inline-block;margin-top:8px;padding:8px 22px;border-radius:999px;background:#b3262e;color:#fff;font-size:15px;font-weight:900}.pbent .pes{position:absolute;color:#e0a800;font-size:20px;animation:pes 1.6s ease-in-out infinite}@keyframes pes{50%{opacity:.25;transform:scale(.7)}}@media(prefers-reduced-motion:reduce){.pbent .pes{animation:none}}.pbent_old{display:block;margin:0 8px 8px;padding:9px 12px;border-radius:12px;background:#fff7e0;border:1px solid #ecd9a0;color:#7a5a00;font-size:13.5px;font-weight:700;text-align:center;text-decoration:none}.pbk{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}.pbk[hidden]{display:none}.pbk .ch{all:unset;cursor:pointer;font-size:14px;font-weight:700;padding:7px 12px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--sub)}.pbk .ch.on{background:var(--navy);border-color:var(--navy);color:#fff}.pbmat{background:#6b5a4e;padding:12px;border-radius:4px;box-shadow:0 3px 10px rgba(60,40,20,.25);transition:transform .65s ease-in,opacity .65s ease-in}.pbmat.fly{transform:translateY(150px) scale(.25);opacity:0}.pbpaper{position:relative;background:#fff;padding:14px 16px 12px;border-radius:2px;font-family:'Yomogi','Zen Kurenaido','Hiragino Maru Gothic ProN','Klee',cursive,sans-serif;color:#3b3b44}.pbdeco{display:block;margin:0 0 2px -4px}.pbto{text-align:center;font-size:17px;line-height:36px;border-bottom:1px solid #cfd2d6;margin-bottom:0}.pbpaper textarea{display:block;width:100%;box-sizing:border-box;border:0;background:repeating-linear-gradient(transparent,transparent 35px,#cfd2d6 35px,#cfd2d6 36px);line-height:36px;font-size:18px;font-family:inherit;color:#3b3b44;resize:none;outline:none;padding:0 2px;letter-spacing:.04em}.pbfr{text-align:right;font-size:16px;line-height:36px;padding-right:18px;margin-top:0}.pbsm{font-size:11px;color:#9aa0a8;margin:10px 4px;line-height:1.5;text-align:center}
.pbpost{text-align:center;padding:10px 0}.pbpost .pbbox{font-size:64px}.pbmail{font-size:34px;transition:transform .7s ease-in,opacity .7s;opacity:1}.pbmail.drop{transform:translateY(46px) scale(.4);opacity:0}.sld{position:relative;width:100%;max-width:260px;height:44px;border-radius:22px;background:#e4e9f2;border:1px solid #c5cfe0;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:none}.sld .sldt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding-left:34px;font-size:15px;font-weight:800;color:#2c3a56;pointer-events:none}.sld .sldk{position:absolute;left:2px;top:2px;width:38px;height:38px;border-radius:50%;background:var(--navy);color:#fff;font-style:normal;font-size:26px;line-height:36px;text-align:center;cursor:grab;box-shadow:0 1px 4px rgba(0,0,0,.3);touch-action:none}.sld.ld .sldk{background:#7a8aa8}.sld.ok{background:#d5f0df;border-color:#8fcca8}.sld.ok .sldt{color:#1d6b3c;padding-left:0}.sld.ok .sldk{display:none}.nmr{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:7px 0;border-bottom:1px solid var(--line);font-size:15px}.nmr>span:last-child{text-align:right}.nmin{width:90px!important;display:inline-block}.ppc{all:unset;display:block;box-sizing:border-box;width:100%;cursor:pointer;background:#fff;border:2px solid var(--line);border-radius:12px;padding:10px 12px;margin:0 0 8px;font-size:16px}.ppc:active{border-color:var(--navy)}.kcbar{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px}.kcbar .ch{all:unset;cursor:pointer;font-size:14px;font-weight:700;padding:7px 12px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--sub)}.kcbar .ch.on{background:var(--navy);border-color:var(--navy);color:#fff}.kcst{font-size:16px;margin:2px 0 8px}.kcst b{font-size:20px}.kcn{width:90px!important;display:inline-block}.kcl{font-size:12px;font-weight:700;color:var(--sub);margin:6px 0 4px}.kcp{background:#fffdf4;border:1px solid #eadfc2;border-radius:8px;padding:8px 10px;margin:6px 0}
.pbstar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0 0;font-family:'Yomogi','Zen Kurenaido',cursive,sans-serif;color:#3b3b44;flex-wrap:wrap}.pbsl{font-size:13px;color:#7b7f88}.pbss button{all:unset;cursor:pointer;font-size:30px;line-height:1;color:#d3d6db;padding:2px 3px}.pbss button.on{color:#b3262e}
.pbph{margin:10px 0 0}.pbpv{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.kct{display:inline-block;margin:0 0 4px;padding:1px 8px;border-radius:999px;background:#eef3fa;color:#1f3a63;font-size:12px;font-weight:800}.kcrh{margin:12px 0 2px;padding:5px 10px;border-radius:8px;background:#eef3fa;font-weight:800;font-size:14px;color:#1f3a63}.kcrd{display:flex;align-items:center;gap:6px;margin:4px 0}.kcrd .kcn{width:70px!important}.kcrd .kcd{flex:1;min-width:0}
.kcrv{display:flex;align-items:flex-start;gap:14px;margin:14px 0;font-family:'Yomogi','Zen Kurenaido','Hiragino Maru Gothic ProN',cursive,sans-serif}.kcrv.r{flex-direction:row-reverse}.kcrv .av{flex:0 0 auto}.kcrv .av svg{display:block}
.kcrv .bb{position:relative;flex:1;min-width:0;background:#fff;border:2px solid #222;padding:10px 12px;color:#2b2b30}.kcrv .bb:before{content:'';position:absolute;top:24px;width:13px;height:0;border-top:2px solid #222}.kcrv:not(.r) .bb:before{left:-14px;transform:rotate(25deg);transform-origin:right}.kcrv.r .bb:before{right:-14px;transform:rotate(-25deg);transform-origin:left}
.kcrv .rt{font-size:15px;margin-bottom:4px;color:#8a8f98}.kcrv .rt b{color:#b3262e;letter-spacing:.05em;font-weight:400}.kcrv .tx{font-size:17px;line-height:1.7;word-break:break-word}.kcrv .ft{font-size:12px;color:#8a8f98;margin-top:6px;font-family:inherit}.kcrv .bph{max-width:100%;border-radius:6px;margin-top:6px}
.kcavg{font-family:'Yomogi','Zen Kurenaido',cursive,sans-serif;font-size:16px;color:#b3262e;margin:0 0 6px}.bnote{font-size:11.5px;color:var(--sub);text-align:center;margin:2px 8px 10px}
.brow{display:flex;gap:8px;align-items:flex-start;margin:0 0 12px;max-width:100%}.brow.me{justify-content:flex-end}
.bcol{display:flex;flex-direction:column;align-items:flex-start;min-width:0;max-width:calc(100% - 46px)}.brow.me .bcol{align-items:flex-end;max-width:86%}
.av{flex:0 0 auto;width:36px;height:36px;border-radius:50%;background:#e6ebf4;display:inline-flex;align-items:center;justify-content:center;font-size:20px;line-height:1;margin-top:2px}.av.sm{width:28px;height:28px;font-size:16px;margin:0 8px 0 4px;vertical-align:middle}.av.lg{width:64px;height:64px;font-size:36px}
.bb{max-width:100%;box-sizing:border-box;padding:9px 12px 8px;border-radius:4px 18px 18px 18px;background:#fff;border:1px solid var(--line);box-shadow:0 1px 2px rgba(31,58,95,.05)}
.brow.me .bb{border-radius:18px 4px 18px 18px;background:#d9f2c9;border-color:#c5e6b2}
.bt{font-size:16px;line-height:1.55;white-space:pre-wrap;word-break:break-word;cursor:pointer}.bt.clamp{display:-webkit-box;-webkit-line-clamp:8;-webkit-box-orient:vertical;overflow:hidden}
.ats{display:flex;gap:4px;margin:0 0 4px;flex-wrap:wrap}.at{font-size:10.5px;font-weight:700;line-height:1;padding:3px 6px;border-radius:999px;background:#eef1f6;color:#5b6678}.at.sm{background:#e3eefc;color:#2a5fa8}.at.sf{background:#fde8f0;color:#b03a6a}.at.c{background:#fff4d6;color:#8a6410}
.bmeta{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:3px 6px 0;font-size:11.5px;color:var(--sub)}
.bmeta .bl{color:var(--navy);font-weight:700;text-decoration:none}
.bph{display:block;max-width:100%;max-height:300px;border-radius:12px;margin-top:6px;background:#eee}.bt .bph:first-child{margin-top:0}
.bpvs{display:flex;gap:8px;padding:0 2px 8px;overflow-x:auto}.bpv{position:relative;flex:0 0 auto;width:64px;height:64px;border-radius:10px;overflow:hidden;background:#eee;font-size:11px;display:flex;align-items:center;justify-content:center}.bpv img{width:100%;height:100%;object-fit:cover}.bpv button{all:unset;position:absolute;top:0;right:0;width:22px;height:22px;text-align:center;line-height:22px;background:rgba(0,0,0,.55);color:#fff;font-size:15px;cursor:pointer}
.brw .ch.ph{background:#eef3fb;color:var(--navy);border-color:#cdd9ee}
.opt2{font-weight:400;color:var(--sub);font-size:12px;margin-left:4px}.at.sn{background:#eef1f6;color:#5b6678}
.rfold{all:unset;box-sizing:border-box;width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:10px;padding:9px 12px;border-radius:10px;background:#eef3fb;color:var(--navy);font-size:14px;font-weight:700;cursor:pointer}
.battr{max-height:38vh;overflow-y:auto;-webkit-overflow-scrolling:touch}
.icg{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px}.icg button{all:unset;cursor:pointer;aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:22px;border-radius:12px;border:2px solid transparent;background:#f3efe6}.icg button.on{border-color:var(--navy);background:#e6ebf4}
body.kb .bnav{display:none}body.kb .bcomp:not(.inl){bottom:var(--kb,0px);padding-bottom:8px}.bemo[hidden]{display:none}.bemo{display:flex;flex-wrap:wrap;gap:2px;padding:4px 2px 6px}.bemo button{all:unset;font-size:24px;width:40px;height:38px;text-align:center;cursor:pointer;border-radius:8px}.bemo button:active{background:#eef1f6}.bcomp.inl{position:static;transform:none;width:auto;box-sizing:border-box;border:1px solid var(--line);border-radius:16px;margin:0 0 12px;bottom:auto}
.av img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}
.tw{display:flex;gap:10px;padding:12px 2px;border-bottom:1px solid var(--line)}.tw.gone{opacity:.6}.tw .thr{flex:1;min-width:0}.tw .bt{margin-top:4px}.tw .ats{margin-top:3px}.tw .rxbox{margin-top:6px}#blist .tw:first-child{padding-top:4px}
.hcrow{display:flex;gap:12px;align-items:center;padding:12px 6px;border-bottom:1px solid var(--line);cursor:pointer}.hcrow input{width:24px;height:24px;flex:none;accent-color:var(--navy)}.hcrow.on{background:#eef4ff}.hcrow b{font-size:17px}
.thf{margin-top:4px}.th{display:flex;gap:10px;padding:12px 2px;border-bottom:1px solid var(--line)}.th.gone{opacity:.6}.thl{display:flex;flex-direction:column;align-items:center}.thline{flex:1;width:2px;background:var(--line);margin:6px 0 2px;border-radius:2px;min-height:10px}
.thr{flex:1;min-width:0}.thh{display:flex;gap:6px;align-items:baseline;flex-wrap:wrap}.thno{margin-left:auto;font-size:10px;color:#b9b3a6}
.tk{font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:999px}.tk.w{background:#fde4e1;color:#b3261e}.tk.o{background:var(--ok-bg);color:var(--ok)}
.tgs{display:flex;gap:4px;flex-wrap:wrap;margin-top:3px}.thb{font-size:16px;line-height:1.55;margin-top:4px;white-space:pre-wrap;word-break:break-word}
.tha{display:flex;gap:16px;margin-top:6px;align-items:center}.thbtn{all:unset;cursor:pointer;font-size:14px;color:var(--sub);display:inline-flex;gap:4px;align-items:center;min-height:34px}
.hph{font-size:20px;margin:0 0 12px}.hpbig{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;align-items:center;gap:14px;min-height:92px;padding:16px 18px;margin:0 0 14px;border-radius:18px;color:#fff;box-shadow:var(--sh);position:relative}
.hpbig.c1{background:#d9552b}.hpbig.c2{background:#2c7a4b}.hpbig.c3{background:#1b5fc4}.hpbig.c4{background:#2c7a4b}
.hpbig:active{filter:brightness(.92)}.hpbi{font-size:34px;flex:0 0 auto}.hpbt{display:flex;flex-direction:column;gap:4px;min-width:0}.hpbt b{font-size:21px;line-height:1.25}.hpbt small{font-size:14px;opacity:.95}
.hpn{font-style:normal;margin-left:auto;background:#fff;color:#c0322b;border-radius:999px;min-width:26px;height:26px;padding:0 7px;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;box-sizing:border-box}
.hpsm{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;align-items:center;justify-content:center;gap:8px;min-height:54px;border:2px solid var(--navy);border-radius:14px;color:var(--navy);font-weight:700;font-size:16px;text-align:center;padding:8px 12px}
.hpsm .hpn{margin-left:0;background:#c0322b;color:#fff}
.hpl{font-weight:800;font-size:16px;margin:16px 0 8px}.hpq .hpl:first-child{margin-top:0}
.hpchs{display:flex;flex-wrap:wrap;gap:8px}.hpch{all:unset;cursor:pointer;box-sizing:border-box;min-height:46px;padding:0 16px;display:inline-flex;align-items:center;border-radius:999px;border:2px solid var(--line);background:#fff;color:var(--ink,#222);font-size:16px;font-weight:700}
.hpch.on{background:var(--navy);border-color:var(--navy);color:#fff}
.hpal{border:2px solid #d9552b}.hppp .hpf{margin-top:10px;border-top:1px solid var(--line);padding-top:10px}
.sbtn.xs{min-height:28px;padding:0 10px;font-size:12px;border-radius:9px;border-width:1px}.sbtn.xs.big,.sbtn.big{min-height:44px;padding:0 22px;font-size:15px}.sbtn.xs.ur{color:#c0322b;border-color:#c0322b}.sbtn.xs.on{background:#c0322b;color:#fff;border-color:#c0322b}.sbtn.xs.dg{color:var(--bad);border-color:var(--bad)}.hpops{margin-top:8px;flex-wrap:wrap;gap:6px}.tk.urg{background:#c0322b;color:#fff}.at.urg{background:#fde3e3;color:#c0322b}.hptp{margin:0 0 8px;padding:8px;border-radius:12px;background:#f3f6fb}.hpf{margin-top:8px}.hpm{margin-top:10px;padding:10px 12px;border-radius:12px;background:#f3f6fb}.hpmg{margin-top:6px;padding:6px 10px;background:#fff;border-radius:10px;border:1px solid var(--line)}
.hav{all:unset;cursor:pointer;display:inline-flex;vertical-align:middle;margin-right:8px}
:root{--hp:#5b2d8e}
.cbar .newb{background:#06c755;color:#fff;margin-bottom:4px}.cbar .newb:active{filter:brightness(.92)}.cbar [data-f=helpchat] .cn{background:#d92d20;color:#fff}
.hcn{margin:0 0 10px;padding:10px 12px;border-radius:12px;background:#f1ebfa;color:#3b1f63;font-size:14px;line-height:1.5}.hcn b{font-size:15px}
.hnote{margin:0 0 12px;padding:12px 14px;border-radius:14px;background:#f1ebfa;color:#2b1650;font-size:14.5px;line-height:1.6;white-space:pre-wrap;word-break:break-word}
.hhead{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 10px;font-size:13px;color:#4a2c7a;font-weight:700}.hhead .hd{background:var(--hp);color:#fff;border-radius:999px;padding:3px 10px;font-size:12px}
.hdet{margin:0 0 12px;border:1px solid #d9cdee;border-radius:12px;background:#fff}.hdet summary{cursor:pointer;padding:12px 14px;font-weight:700;color:var(--hp);list-style:none}.hdet[open] summary{border-bottom:1px solid #eadff7}.hdet .hdf{padding:10px 14px 14px}
.hc .brow.me .bb{background:#dccbf5;border-color:#cdb7ee}.hc .brow:not(.me) .bb{background:#f1f2f4;border-color:#e3e5e9}
.hptabs{display:grid;grid-template-columns:repeat(6,1fr);margin:0 0 12px;background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden}
.hptabs button:nth-child(-n+3){grid-column:span 2}.hptabs button:nth-child(n+4){grid-column:span 3;border-top:1px solid var(--line)}.hptabs button{all:unset;box-sizing:border-box;text-align:center;padding:12px 2px;font-weight:700;font-size:12.5px;color:var(--sub);cursor:pointer}.hptabs button[aria-pressed=true]{color:var(--hp);box-shadow:inset 0 -3px 0 var(--hp);background:#f6f1fc}
.hptabs i{font-style:normal;margin-left:4px;background:#c0322b;color:#fff;border-radius:999px;font-size:11px;padding:1px 6px}
.hcnote{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 12px;padding:10px 12px;border-radius:12px;background:#f1ebfa;color:#3b1f63;font-size:14px;line-height:1.5}.hcnote button{margin-left:auto}
.hpseg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 12px}.hpseg button{all:unset;box-sizing:border-box;text-align:center;padding:14px 6px;border-radius:14px;font-weight:800;font-size:17px;cursor:pointer;border:2px solid #d9cdee;color:var(--hp);background:#fff}.hpseg button[aria-pressed=true]{background:var(--hp);border-color:var(--hp);color:#fff}
.hpflt{background:#eef0f4;border-radius:12px;padding:10px 12px;margin:0 0 12px}.hpflt .hpchs{gap:6px}.hpflt .hpch{min-height:38px;font-size:14px;padding:0 12px;border-width:1px}.hpflt .hpch.on{background:var(--hp);border-color:var(--hp)}
.hpsrch{all:unset;box-sizing:border-box;cursor:pointer;display:block;margin:12px auto 0;min-width:150px;text-align:center;background:var(--hp);color:#fff;font-weight:800;border-radius:8px;padding:11px 28px;font-size:15px}
.cork{background:#c99a62 radial-gradient(rgba(90,55,20,.28) 1.2px,transparent 1.6px) 0 0/9px 9px;border:10px solid #8a5a2b;border-radius:14px;padding:22px 12px 16px;display:grid;grid-template-columns:1fr 1fr;gap:22px 14px;box-shadow:inset 0 2px 10px rgba(0,0,0,.35);margin:0 0 6px}.cork.empty{grid-template-columns:1fr}
.cnt{all:unset;box-sizing:border-box;position:relative;display:flex;flex-direction:column;gap:4px;min-height:150px;padding:20px 10px 10px;background:var(--nc,#fff4a8);color:#2b2b2b;border-radius:3px;box-shadow:2px 5px 7px rgba(0,0,0,.32);transform:rotate(var(--r,0deg));cursor:pointer;transition:transform .15s}.cnt:active{transform:rotate(0) scale(1.03)}.cnt b{font-size:14px;line-height:1.3}.cnt .nb{font-size:13px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;word-break:break-all}.cnt .nm{font-size:12px;font-weight:800;color:#8a3a10}.cnt .nd{font-size:11px;color:#6b6b6b;margin-top:auto}.cnt .tgs{margin:0}.cnt .at{font-size:10px}
.n0{--nc:#fff4a8}.n1{--nc:#ffd6e0}.n2{--nc:#cfeaff}.n3{--nc:#d9f2c6}
.mk{position:absolute;top:-2px;left:-6px;padding:1px 8px;background:#d42b2b;color:#fff;font-size:10px;font-weight:800;border-radius:3px;transform:rotate(-6deg);box-shadow:1px 2px 3px rgba(0,0,0,.3);z-index:3}.mk.b{background:#2f7fd0}.mk.g{background:#7a8294}.cnt.off{filter:grayscale(.55);opacity:.88}.hdc .mk{top:-8px;left:10px}
/* サポーター募集: 黒板風の壁(助け合いはコルク。ここは黒板+チョーク+マグネット) */
.sbb{background:linear-gradient(135deg,rgba(255,255,255,.05),transparent 40%),#2f4a3f;border:11px solid #9a6b3a;border-bottom-width:16px;border-radius:8px;padding:18px 12px 16px;display:grid;grid-template-columns:1fr 1fr;gap:18px 12px;box-shadow:inset 0 0 22px rgba(0,0,0,.55),0 3px 8px rgba(0,0,0,.3);margin:0 0 6px;color:#f3f1e6}.sbb.empty{grid-template-columns:1fr}
.swc{all:unset;box-sizing:border-box;position:relative;display:flex;flex-direction:column;gap:5px;min-height:150px;padding:16px 10px 10px;border:2px dashed rgba(243,241,230,.75);border-radius:6px;color:#f7f5ea;cursor:pointer;text-shadow:0 0 1px rgba(255,255,255,.5);transform:rotate(var(--r,0deg))}.swc:active{background:rgba(255,255,255,.08)}.swc b{font-size:15px;line-height:1.35;color:#fff7c2}.swc .nb{font-size:13px;line-height:1.5;color:#e8efe4;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;word-break:break-all}.swc .nm{font-size:12.5px;font-weight:800;color:#ffc9d4}.swc .tgs{margin:0}.swc .at{font-size:10px;background:transparent;color:#cfe6ff;border:1px solid rgba(207,230,255,.6)}
.swc .scm{position:absolute;top:-10px;left:50%;margin-left:-9px;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#e0a43a 55%,#8b5a10);box-shadow:1px 3px 4px rgba(0,0,0,.5)}.swc .sur{position:absolute;top:-13px;right:4px;padding:1px 8px;border:2px solid #ff8f8f;border-radius:50%;color:#ff8f8f;font-size:11px;font-weight:900;transform:rotate(10deg);background:rgba(0,0,0,.18)}
.bbtray{height:6px;margin:-2px 14px 8px;background:#b9895a;border-radius:0 0 4px 4px;box-shadow:0 2px 3px rgba(0,0,0,.3)}
.bbd{position:relative;width:100%;max-width:420px;background:#2f4a3f;color:#f3f1e6;border:9px solid #9a6b3a;border-radius:8px;padding:22px 16px 16px;box-shadow:0 8px 24px rgba(0,0,0,.5),inset 0 0 18px rgba(0,0,0,.5)}.bbd .hdx{color:#fff}.bbd .small{color:#cfd8cf}.bbd .tgs{margin:6px 0 0}.bbd .at{background:transparent;color:#cfe6ff;border:1px solid rgba(207,230,255,.6)}.bbd .sr{margin:7px 0}.bbd .sk{display:block;font-size:12px;font-weight:700;color:#ffd98a}.bbd .sv{font-size:15.5px;line-height:1.6;color:#f7f5ea}.bbd .ttl{font-size:12px;color:#ffd98a;font-weight:800;margin:2px 0 6px;letter-spacing:.06em}.bbd .ur{display:inline-block;padding:1px 9px;border:2px solid #ff8f8f;border-radius:50%;color:#ff8f8f;font-size:12px;font-weight:900;transform:rotate(-6deg);margin-left:6px}
.bbd .hmg{background:#f3f1e6;color:#2f4a3f}.bbd .sbtn{background:transparent;color:#f3f1e6;border:2px solid #f3f1e6;border-radius:12px;font-weight:700}.sq{font-size:17px;line-height:1.7;margin:10px 0 8px}.apstep{font-size:13px;color:var(--muted,#6b7280);margin:2px 0 4px}.apc{border:1.5px solid var(--line,#d9dfea);border-radius:12px;padding:6px 12px}.apc div{padding:8px 0;border-bottom:1px solid var(--line,#e5e7eb)}.apc div:last-child{border-bottom:0}.apc span{display:block;font-size:13px;color:var(--muted,#6b7280)}.apc b{font-size:17px;word-break:break-all}.so{padding:12px;margin:0 0 10px}.so b{font-size:15px}.so .sm{color:var(--sub);font-size:13px;margin:3px 0}.so .urg{display:inline-block;background:#d42b2b;color:#fff;font-size:11px;font-weight:800;padding:1px 7px;border-radius:4px;margin-left:6px}.so .ap{font-size:13px;font-weight:700;color:#8a3a10}
i.pin{position:absolute;top:-9px;left:50%;margin-left:-10px;width:20px;height:20px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff9a9a,#d42b2b 60%,#8e1414);box-shadow:2px 4px 4px rgba(0,0,0,.4);z-index:2}
.nu{position:absolute;top:8px;right:6px;padding:1px 7px;border:2px solid #d42b2b;border-radius:6px;color:#d42b2b;font-size:11px;font-weight:900;transform:rotate(8deg)}
.hdov{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:60;display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto}.hdc{position:relative;width:100%;max-width:420px;background:var(--nc,#fff4a8);color:#2b2b2b;border-radius:6px;padding:26px 18px 16px;box-shadow:0 8px 24px rgba(0,0,0,.4)}.hdc .hms{color:#555}.hdc .hmw{color:#2b2b2b}.hdc .small{color:#555}.hdx{all:unset;position:absolute;top:6px;right:10px;font-size:26px;line-height:1;cursor:pointer;padding:4px 8px}
.hmc{display:flex;gap:14px;padding:14px 2px;border-bottom:1px solid var(--line)}.hmc .av{width:62px;height:62px;font-size:32px;margin:0}.hmcl{flex:0 0 auto}
.hmr{flex:1;min-width:0}.hmr>b{font-size:17px}.hms{font-size:12.5px;color:var(--sub);margin:2px 0 4px}
.hmw{display:flex;justify-content:space-between;gap:10px;font-size:14px;margin:3px 0}.hmw i{font-style:normal;color:var(--sub);flex:0 0 auto}
.hmb{font-size:15px;line-height:1.5;margin:4px 0;word-break:break-word;max-height:4.6em;overflow:hidden}
.hmg{all:unset;box-sizing:border-box;cursor:pointer;margin-top:8px;display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 20px;border-radius:12px;background:var(--hp);color:#fff;font-weight:800;font-size:16px}.hmg:disabled{opacity:.6}.hmg.wide{display:flex;width:100%;margin:12px 0 0}.hmg.alt{background:#fff;color:var(--hp);border:2px solid var(--hp)}

.bname{font-size:11.5px;color:var(--sub);margin:0 6px 2px}
.bq{all:unset;cursor:pointer;font-size:10.5px;color:#a39d90;padding:6px 2px;min-height:16px}.bq:disabled{opacity:.6;cursor:default}
.bb .rxrow{margin-top:6px}.bb .rxp{height:24px;font-size:12px;padding:0 8px 0 6px;border-width:1px}.bb .rxp .e{font-size:13px}.bb .rxadd{height:24px;width:28px;border-width:1px}.bb .rxt{grid-template-columns:repeat(5,1fr)}
.bsep{text-align:center;font-size:12px;color:var(--sub);margin:14px 0 10px;font-weight:700}
.bcomp{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(64px + env(safe-area-inset-bottom));width:min(100%,520px);box-sizing:border-box;z-index:5;background:rgba(255,253,248,.97);border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:8px 10px 10px}
.brw{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:6px}.brw .ch{all:unset;cursor:pointer;font-size:12px;font-weight:700;padding:5px 10px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--sub)}.brw .ch.on{background:var(--navy);border-color:var(--navy);color:#fff}
.brw2{display:flex;gap:8px;align-items:flex-end}
.brw2 textarea{flex:1;min-width:0;box-sizing:border-box;font:inherit;font-size:16px;line-height:1.4;padding:9px 12px;border:1.5px solid var(--line);border-radius:20px;background:#fff;resize:none;max-height:130px}
.bsend{all:unset;cursor:pointer;flex:0 0 auto;width:40px;height:40px;border-radius:50%;background:#06c755;color:#fff;display:flex;align-items:center;justify-content:center}.bsend svg{width:20px;height:20px;stroke:#fff;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.bsend:disabled{opacity:.5}
.batt{all:unset;cursor:pointer;flex:0 0 auto;width:34px;height:40px;text-align:center;font-size:20px;color:var(--sub);line-height:40px}.batt.on{color:var(--navy)}
.mbody{white-space:pre-wrap;word-break:break-word;line-height:1.7;margin:10px 0 0}
.small{font-size:12px;color:var(--sub);line-height:1.6}
.rp{padding:10px 12px;border-radius:12px;background:#eef2f9;margin:8px 0;max-width:92%}
.rp.me{background:#e3f3ea;margin-left:auto}
.rp .who{font-size:12px;color:var(--sub);margin-bottom:2px}
.rp .tx{white-space:pre-wrap;word-break:break-word}
.plist{max-height:240px;overflow:auto;border:1.5px solid var(--line);border-radius:12px;background:#fff;padding:4px 10px}
.plist label{display:flex;gap:10px;align-items:center;min-height:44px}
.plist input{width:22px;height:22px}
/* モーダル(選択) */
.mdl{position:fixed;inset:0;z-index:30;background:rgba(16,35,63,.5);display:flex;align-items:flex-end;justify-content:center}
.mdl .box{background:#fffdf8;width:min(100%,520px);border-radius:20px 20px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));max-height:80vh;overflow:auto}
.mdl h3{font-size:17px;margin-bottom:10px}
.mdl .sbtn{display:flex;width:100%;margin-bottom:8px;min-height:50px}
/* 推理 */
.hscroll{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 10px;margin:0 -16px;padding-left:16px;padding-right:16px;scrollbar-width:none}
.hscroll::-webkit-scrollbar{display:none}
.wc{flex:0 0 84%;scroll-snap-align:center;background:var(--card);border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--sh);overflow:hidden}
.wc .wf{position:relative;background:#1b1520;overflow:hidden}.wc .wf img{display:block;width:100%;aspect-ratio:1/1;max-height:300px;object-fit:cover;object-position:50% 25%;background:#1b1520;transform-origin:50% 80%}
.mpk{display:grid;grid-template-columns:1fr 1fr;gap:10px}.mpkb{border:2px solid var(--line);border-radius:12px;background:#fff;padding:8px 6px;text-align:center;font:inherit;cursor:pointer;display:flex;flex-direction:column;gap:2px}.mpkb:active{background:#fff4e0}.mpkb small{color:var(--sub,#667)}.mhc{display:flex;gap:12px;align-items:center;margin:8px 0 12px;background:#fff8e8;border:1px solid #d9b44a;border-radius:12px;padding:10px}.mhcf{flex:0 0 42%;text-align:center}.mhct{flex:1;min-width:0;line-height:1.7}.mhcn{font-size:20px;font-weight:800;color:#8e1f14;font-family:serif}.mhcr{font-size:12px;color:#7a5a2a;margin-bottom:4px}.mhct p{margin:0;font-size:14px}
.mflame{transform-box:fill-box;transform-origin:50% 100%;animation:mfl .7s ease-in-out infinite alternate}@keyframes mfl{0%{transform:translateX(-2.5px) skewX(-7deg) scale(1,.9)}50%{transform:translateX(1px) skewX(2deg) scale(.95,1.05)}100%{transform:translateX(2.5px) skewX(7deg) scale(.92,1.12)}}.mshake{display:inline-block;animation:msh .45s linear infinite}@keyframes msh{0%{transform:translate(0,0) rotate(0)}15%{transform:translate(-4px,2px) rotate(-2deg)}30%{transform:translate(3px,-3px) rotate(1.5deg)}45%{transform:translate(-3px,-2px) rotate(-1deg)}60%{transform:translate(4px,3px) rotate(2deg)}80%{transform:translate(-2px,-3px) rotate(-1.5deg)}100%{transform:translate(0,0) rotate(0)}}.mfire{position:relative}.mflms{position:absolute;left:0;right:0;bottom:-4px;width:100%;height:auto;pointer-events:none}@media (prefers-reduced-motion:reduce){.mflame,.mshake{animation:none}}
.wf{position:relative;overflow:hidden}.wx{position:absolute;left:10px;top:10px;max-width:70%;background:#fff;color:#1b2438;border-radius:14px;padding:6px 12px;font-weight:700;font-size:16px;box-shadow:0 2px 8px #0006}.wx:after{content:"";position:absolute;left:18px;bottom:-8px;border:8px solid transparent;border-top-color:#fff;border-bottom:0}
@keyframes mythink{0%,100%{transform:rotate(-2deg) scale(1.03)}50%{transform:rotate(2.5deg) translateY(-4px) scale(1.05)}}@keyframes mysweat{0%,100%{transform:translateX(0) scale(1.04)}20%{transform:translateX(-6px) scale(1.04)}40%{transform:translateX(6px) scale(1.04)}60%{transform:translateX(-4px) scale(1.04)}80%{transform:translateX(4px) scale(1.04)}}@keyframes mysmirk{0%,100%{transform:scale(1.02)}50%{transform:scale(1.09) translateY(-5px)}}@keyframes myangry{0%,100%{transform:scale(1.03)}10%,30%{transform:scale(1.08) rotate(-1.5deg)}20%,40%{transform:scale(1.08) rotate(1.5deg)}}@keyframes mybob{0%,100%{transform:translateY(0) scale(1.03)}50%{transform:translateY(-6px) scale(1.03)}}
.wf.think img{animation:mythink 3s ease-in-out infinite}.wf.sweat img{animation:mysweat .9s ease-in-out infinite}.wf.smirk img{animation:mysmirk 2.6s ease-in-out infinite}.wf.angry img{animation:myangry 1.2s ease-in-out infinite}.wf.calm img{animation:mybob 3.2s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.wf img{animation:none!important}}
.myrole{display:inline-block;padding:2px 10px;border-radius:99px;font-size:13px;font-weight:700;margin-left:6px}.myrole.c{background:#fbe5e2;color:#b3261e}.myrole.a{background:#fcefd3;color:#9a5b00}.myrole.n{background:#e8edf5;color:#475467}
.mycast{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.mycast .pc{border:2px solid var(--line);border-radius:14px;background:#fff;overflow:hidden;padding:0;cursor:pointer;text-align:center;font-family:inherit;font-size:16px;font-weight:700;color:var(--ink)}.mycast .pc img{display:block;width:100%;aspect-ratio:1/1;object-fit:cover;object-position:50% 25%;background:#1b1520}.mycast .pc span{display:block;padding:8px 4px}
.wc .in{padding:14px 16px 16px}
.wc .pn{font-size:20px;font-weight:700}
.wc .q{font-size:14px;font-weight:700;color:#475467;margin-top:8px}
.wc .a{margin-top:8px;padding:12px;border-radius:10px;background:#f5f7fa;line-height:1.7}
.dots{display:flex;justify-content:center;gap:6px;margin:0 0 12px}.dots i{width:7px;height:7px;border-radius:50%;background:#cfd6e2}.dots i.on{background:var(--navy)}
.rk td.me,.rk tr.me td{font-weight:700;background:#fff7dd}
.thumbs{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 10px}
.thumbs button{all:unset;position:relative;width:76px;height:52px;border-radius:8px;overflow:hidden;border:1.5px solid var(--line);background:#fff;cursor:pointer}
.thumbs img{width:100%;height:100%;object-fit:cover}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
.qrs{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;-webkit-overflow-scrolling:touch}.qrs[hidden]{display:none}.qrs .qrq{flex:none;white-space:nowrap;padding:6px 12px;font-size:14px}.bsep.sysn{margin:14px 8px;padding:10px 12px;background:#fdecea;color:#b3261e;border-radius:10px;font-size:14px;text-align:center}.qrq{border:1px solid #06c755;background:#fff;color:#06a147;border-radius:20px;padding:8px 14px;font-size:15px}.qrq:disabled{opacity:.5}
.dlgx{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:24px}.dlgb{background:#fff;border-radius:16px;max-width:360px;width:100%;padding:20px 18px 14px;box-shadow:0 8px 30px rgba(0,0,0,.3)}.dlgm{font-size:16px;line-height:1.7;color:#222;word-break:break-all;margin-bottom:16px}.dlgbt{display:flex;gap:10px}.dlgbt button{flex:1;min-height:46px;font-size:16px;border-radius:12px}

/* 総会: 事業報告・計画 / 総会資料 */
.kbtpl{border:1.5px solid #cfd6dd;background:#fbf8ec;border-radius:12px;padding:10px;margin:0 0 12px}.kbtpl .kbtr{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.kbtpl select,.kbtpl input{flex:1;min-width:140px;font:inherit;padding:7px;border:1px solid #cfd6dd;border-radius:8px;background:#fff}.kbtpl button{border:1px solid #cfd6dd;background:#fff;border-radius:8px;padding:6px 12px;font:inherit;font-size:13px;cursor:pointer}.kbtpl .kbtd{color:#b00020}.kbtpl .kbtn{margin:6px 0 0;font-size:12.5px;color:#777}
.wz .wzh{display:flex;align-items:center;gap:10px;margin:0 0 6px}.wz .wzn{font-size:30px;line-height:1;color:var(--brand,#06c755);font-weight:700}.wz .wzp{font-size:12.5px;color:#6b7785}.wz .wzbar{height:6px;background:#e9edf1;border-radius:3px;margin:0 0 12px;overflow:hidden}.wz .wzbar i{display:block;height:100%;background:var(--brand,#06c755)}.wz .wzq{margin:0 0 12px;font-size:19px;line-height:1.4}
.wz .wzin{width:100%;box-sizing:border-box;font:inherit;padding:10px;border:1.5px solid #cfd6dd;border-radius:10px}.wz .wzopt{display:block;width:100%;text-align:left;background:#fff;border:1.5px solid #cfd6dd;border-radius:12px;padding:12px 14px;margin:0 0 8px;font:inherit;cursor:pointer}.wz .wzopt small{display:block;color:#6b7785;margin-top:2px}.wz .wzopt2{border-style:dashed}
.wz .wzchips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.wz .wzcol{display:flex;flex-direction:column;gap:6px;margin:6px 0}.wz .wzchip{border:1.5px solid #cfd6dd;background:#f6f8fa;border-radius:999px;padding:7px 13px;font:inherit;font-size:13.5px;cursor:pointer;text-align:left}.wz .wzcol .wzchip{border-radius:10px}
.wz .wzl{margin:0 0 10px;padding:0 0 0 22px}.wz .wzl li{margin:0 0 6px;padding:6px 0;border-bottom:1px dotted #d6dbe1}.wz .wzl li span{display:inline-block;max-width:62%;vertical-align:middle}.wz .wzl li em{float:right;font-style:normal}.wz .wzl li em button{border:1px solid #cfd6dd;background:#fff;border-radius:8px;padding:3px 9px;margin-left:4px;font:inherit}.wz .wzl li em button:disabled{opacity:.3}
.wz .wztabs,.wz .wzsl{display:flex;gap:6px;margin:0 0 10px}.wz .wztabs button,.wz .wzsl button,.wz .wzlay{border:1.5px solid #cfd6dd;background:#fff;border-radius:999px;padding:6px 14px;font:inherit;font-size:13.5px;cursor:pointer}.wz .wztabs button.on,.wz .wzsl button.on{background:var(--brand,#06c755);border-color:var(--brand,#06c755);color:#fff}.wz .wzcl{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0 0}.wz .wzlay{padding:3px 10px;font-size:12.5px}
.wz .wzrow{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.wz .sec2{background:#fff;color:var(--brand,#06c755);border:1.5px solid currentColor}.wz .wzbtn{margin-top:16px}.wz .wzback{margin-top:8px;background:#fff;color:#555;border:1.5px solid #ccc}.wz .wzpv{margin-top:14px}.wz .wzpv summary{cursor:pointer;color:#555;font-size:13.5px}.wz .wzempty{margin:0 0 8px}
.kbed .kbhist{margin-top:6px}.kbed .kbhist summary{cursor:pointer;font-size:12.5px;color:#555}
.kbw{width:360px;max-width:100%;margin:0 auto;font-family:"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans JP",sans-serif;color:#000;background:#fff}
.kbw .kb{background:#fff;border:2px solid #222;padding:14px 8px 12px;text-align:center;box-sizing:border-box}
.kbw .kr{color:#e60012}
.kbw .kbd{font-size:30px;line-height:1.25;font-weight:500}.kbw .kbp{font-size:22px;line-height:1.3}.kbw .kbo{font-size:19px;line-height:1.35}
.kbw .kbm{display:flex;flex-direction:row-reverse;justify-content:center;gap:8px;margin:10px 0 8px}
.kbw .kbm>div{display:flex;flex-direction:column;align-items:center}.kbw .kbm .c{display:block;line-height:1.08;height:1.08em;white-space:nowrap}.kbw .kbm .c.g{height:.5em}
.kbw .kbm .kbt{font-weight:500}
.kbw .kbf{font-size:15px;text-align:left;margin:3px 0 0 14px;line-height:1.4}
.kbw .kbm>.kbnh{display:block;text-align:left;align-self:center;line-height:1.4}.kbw .kbn{font-size:16px;line-height:1.4;margin-top:6px}
.kbw .kbx{font-size:11.5px;line-height:1.4;margin:8px 10px 0;padding:0 4px}
.kbw .kbl{display:flex;justify-content:space-around;padding:0 74px}.kbw .kbl i{display:block;width:16px;height:46px;background:#666}
.kbed .kbfld{margin:0 0 12px}.kbed .kbfld>label{display:block;font-weight:700;margin:0 0 4px}
.kbed input[type=text],.kbed input[type=date],.kbed input[type=time],.kbed textarea{width:100%;box-sizing:border-box;font:inherit;padding:9px;border:1.5px solid #cfd6dd;border-radius:10px;background:#fff}
.kbed .kbpre{display:flex;gap:6px;flex-wrap:wrap;margin:5px 0 0}.kbed .kbpre button{border:1px solid #cfd6dd;background:#f6f7f9;border-radius:999px;padding:4px 10px;font:inherit;font-size:12.5px;cursor:pointer}
.kbed details.kbred{margin-top:5px}.kbed details.kbred summary{cursor:pointer;color:#e60012;font-size:13px}
.kbed .kbch{display:flex;flex-wrap:wrap;gap:3px;margin-top:6px}.kbed .kbch br{flex-basis:100%;height:0}
.kbed .kbc{min-width:30px;height:32px;border:1px solid #cfd6dd;background:#fff;border-radius:6px;font:inherit;font-size:16px;padding:0 4px;cursor:pointer}.kbed .kbc.on{background:#e60012;border-color:#e60012;color:#fff}
.kbed .kbal{display:flex;gap:6px;align-items:center;margin:6px 0 0;font-size:13px}.kbed .kbal button{border:1px solid #cfd6dd;background:#f6f7f9;border-radius:8px;padding:4px 12px;font:inherit;font-size:13px;cursor:pointer}.kbed .kbal button.on{background:#1f7a4d;border-color:#1f7a4d;color:#fff}
.kbed .kbbt{display:flex;gap:6px;margin:6px 0 0}.kbed .kbbt button{border:1px solid #cfd6dd;background:#f6f7f9;border-radius:8px;padding:5px 10px;font:inherit;font-size:12.5px;cursor:pointer}

.fc{border:1.5px solid var(--line);border-radius:14px;padding:10px 12px;margin:0 0 10px;background:#fff}.fc.ex{opacity:.5}.fc.ex .gt{text-decoration:line-through}.fc .gt{font-weight:700;margin:0 0 6px;white-space:pre-wrap}.fc .fr{display:flex;align-items:center;gap:8px;margin:5px 0}.fc .fr label{flex:0 0 5.6em;font-size:13px;color:var(--sub)}.fc .fr input,.fc .fr textarea{flex:1;min-width:0;box-sizing:border-box;font:inherit;padding:9px;border-radius:10px;border:1.5px solid var(--line)}.fc .fr .u{flex:0 0 auto;font-size:13px;color:var(--sub)}.calov{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:flex-end;justify-content:center}.calbx{background:#fff;width:100%;max-width:480px;border-radius:18px 18px 0 0;padding:14px 14px 18px;box-sizing:border-box}.calbx .ch{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;font-weight:700}.calbx .ch button{border:0;background:#eef1f4;border-radius:10px;padding:8px 14px;font:inherit}.calg{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}.calg .w{font-size:12px;color:var(--sub)}.calg button{border:0;background:#f6f7f9;border-radius:10px;padding:10px 0;font:inherit}.calg button.sel{background:var(--brand,#06c755);color:#fff;font-weight:700}.calg .e{visibility:hidden}.calsel{margin:10px 0;font-size:13px;min-height:2.6em;word-break:break-all}.calbt{display:flex;gap:8px}.calbt button{flex:1;padding:12px;border-radius:12px;border:0;font:inherit;font-weight:700}.fc .cal{flex:0 0 auto;border:0;background:#eef1f4;border-radius:10px;padding:8px 10px;font-size:16px}
.fc .rpbt{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.fc{position:relative}.fc .gt{padding-right:36px}.fc .xb{position:absolute;top:8px;right:8px;width:30px;height:30px;border:0;border-radius:50%;background:#eef1f4;color:#555;font-size:15px;line-height:1;cursor:pointer}.fc .pv{display:flex;gap:8px;margin:4px 0;align-items:flex-start}.fc .pv label{flex:0 0 6.5em;font-size:13px;color:#6b7683;padding-top:2px}.fc .pvt{flex:1;white-space:pre-wrap;word-break:break-all;font-size:15px}.fc .pe{background:#fff;border:1.5px solid currentColor;color:var(--brand,#06c755);border-radius:10px;padding:6px 12px;font:inherit;font-size:13px}
.rpflow{display:flex;gap:6px;align-items:stretch;margin:0 0 10px;font-size:12.5px}.rpflow .st{flex:1;background:#fff;border:1.5px solid var(--line);border-radius:12px;padding:7px 8px;text-align:center;line-height:1.35}.rpflow .st b{display:block;font-size:13px}.rpflow .st.ok{border-color:#06c755;background:#effaf3}.rpflow .st{position:relative}.rpflow .st.now{border-color:#f5b800;background:#fff3b0;box-shadow:0 0 0 2px #ffd400}.rpflow .st .here{display:block;font-style:normal;font-size:10.5px;font-weight:700;background:#222;color:#ffd400;border-radius:8px;padding:0 6px;margin:-2px auto 3px;width:max-content}.rpflow .ar{align-self:center;color:var(--sub)}
.rpnext{margin:12px 0}.fc .ped{all:unset;font-family:'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif;cursor:pointer;flex:0 0 auto;width:30px;height:30px;line-height:30px;text-align:center;border-radius:50%;background:#eef1f4;font-size:14px}.fc .fr .ped.fok{background:#06c755;color:#fff}.poolnote{border:2px solid #e60012;background:#fff5f5;color:#b00020;border-radius:12px;padding:9px 12px;margin:0 0 10px;font-size:13.5px;line-height:1.6}.poolnote b{color:#7a0010}.cxrow{display:flex;gap:10px;flex-wrap:wrap;margin:8px 0 2px}.cx{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:700;padding:8px 14px;border:1.5px solid var(--line);border-radius:12px;background:#fff;cursor:pointer;user-select:none}.cx input{width:22px;height:22px;margin:0;accent-color:var(--brand,#06c755)}.cx.skip{color:#c0392b;border-color:#e5b4b4}.cx.skip input{accent-color:#c0392b}
.ptb{display:inline-block;font-size:11px;font-weight:700;color:#1f6f4a;background:#e3f4ea;border-radius:999px;padding:1px 8px;margin-left:4px;vertical-align:middle}.calbx .ptsec{font-size:12.5px;color:#6b7683;margin:8px 0 0}.calbx .xm.pt{display:block;width:100%;margin:6px 0;padding:10px 12px;border:1.5px solid var(--line);border-radius:12px;background:#fff;font:inherit;text-align:left}.calbx .xm.pt small{display:block;font-weight:400;font-size:11.5px;color:#6b7683}.calbx .xm.pt.on{border-color:var(--brand,#06c755);background:#f0faf4}.poolg{background:#e9ecef;border-radius:12px;padding:10px 12px;margin:0 0 10px;pointer-events:none;user-select:none}.poolg .gt{color:#8a949e;font-weight:700;margin:0 0 8px}.poolg .poolnote{margin:0}
.fc .fadd{margin:6px 0 2px}.fc .fadd-t,.fc .fadd-l button{all:unset;cursor:pointer;font-size:12.5px;color:var(--brand,#06c755);border:1.5px dashed currentColor;border-radius:999px;padding:3px 10px;margin:0 6px 4px 0}.fc .fadd-l button{border-style:solid}.fc .xb{width:26px;height:26px;font-size:13px}.fc .pe{font-size:12px;padding:5px 10px}.fc .pe.pr{color:#e60012}.fc .pe.pg{color:#6b7683}.fc .fr{display:flex;align-items:center;gap:6px;margin:5px 0}.fc .fr label{flex:0 0 6.5em;font-size:13px;color:#6b7683}.fc .fr input.fi{flex:1;min-width:0}.rpadd2 textarea{flex:1;font:inherit;padding:9px 10px;border:1.5px solid var(--line);border-radius:10px;min-width:0;box-sizing:border-box;resize:vertical}.rpnext .rpyel{display:block;width:100%;background:#ffe100;color:#000;font-weight:800;border:0;border-radius:14px;padding:14px;font-size:16px;box-shadow:0 2px 0 #c9b000}.rpnext .rpyel[disabled]{opacity:.45}.rpnext .rptmp{display:block;width:100%;margin-top:8px;background:#fff;color:#333;border:1.5px solid #cfd6dd;border-radius:14px;padding:12px;font:inherit}.rpnext .btn[disabled]{opacity:.45}.rpnext .why{font-size:12.5px;color:var(--sub);margin:6px 2px 0}.rpsubm{border:2px solid var(--line);border-radius:14px;padding:12px;margin:12px 0;background:#fff}.rpsubm.done{border-color:#06c755;background:#effaf3}.rpsubm .why{font-size:12.5px;color:var(--sub);margin:6px 2px 0}.rpitem .pd{width:100%;box-sizing:border-box;font:inherit;padding:8px;border-radius:10px;border:1.5px solid var(--line);margin:4px 0}
.rpseg{display:flex;gap:6px;margin:0 0 10px}.rpseg button{all:unset;flex:1;text-align:center;padding:10px 0;border-radius:12px;background:#e8ecf4;font-weight:700;color:var(--sub);cursor:pointer}.rpseg button.on{background:var(--navy);color:#fff}
.rpitem{border-top:1px solid var(--line);padding:10px 0}.rpitem:first-of-type{border-top:0}.rpitem .rd{font-size:13px;color:var(--sub)}.rpitem .rc{white-space:pre-wrap;margin:2px 0}.rpitem .rm{font-size:13px;color:var(--sub)}
.rpitem .rb{display:flex;gap:8px;margin-top:4px}.rpitem .rb button{all:unset;cursor:pointer;font-size:13px;font-weight:700;color:var(--navy);padding:4px 10px;border-radius:8px;background:#eef2f9}
.rpform label{display:block;font-size:13px;color:var(--sub);margin:8px 0 2px}.rpform input,.rpform select,.rpform textarea{width:100%;box-sizing:border-box;font:inherit;padding:9px 10px;border:1.5px solid var(--line);border-radius:10px;background:#fff}
.rpform .two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.rpck{display:flex;align-items:flex-start;gap:8px;border-top:1px solid var(--line);padding:10px 0}.rpck:first-of-type{border-top:0}.rpck label{flex:1;display:flex;gap:12px;align-items:flex-start;font-size:16px;line-height:1.5;cursor:pointer}.rpck input[type=checkbox]{width:26px;height:26px;flex:none;margin-top:1px}.rpck .x{all:unset;cursor:pointer;color:#b3261e;font-size:13px;font-weight:700;padding:4px 8px;border-radius:8px;background:#fdecea}
.rpck.ex,.rpgrp.ex{opacity:.5}.rpck.ex span,.rpgrp.ex .gt{text-decoration:line-through}.rpbt{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}.rpck .rpbt{flex-direction:column;align-items:flex-end;margin:0}.rpbt .x.o{background:#eef2f9;color:var(--navy)}.rpgrp{border-top:1px solid var(--line);padding:10px 0}.rpgrp:first-of-type{border-top:0}.rpgrp .gt{font-weight:700;margin-bottom:6px}.rpgrp .gr{display:flex;gap:6px;align-items:center;margin:6px 0}.rpgrp input,.rpadd2 input,.rpck input[type=text]{font:inherit;padding:9px 10px;border:1.5px solid var(--line);border-radius:10px;min-width:0;box-sizing:border-box}.rpgrp .gr input{flex:1 1 0;min-width:72px;width:0}.rpgrp .gr input[type=date]{flex:1.7 1 0;min-width:136px}.rpgrp .gr span{flex:none}.rpgrp .nt{width:100%}.rpsub{font-weight:700;margin:12px 0 2px;color:var(--navy)}.rpadd2{display:flex;gap:6px;margin:10px 0 2px}.rpadd2 input{flex:1}.rpadd2 button,.rpgrp .ad{all:unset;cursor:pointer;font-weight:700;color:var(--brand,#06c755);border:1.5px solid currentColor;border-radius:10px;padding:8px 12px;text-align:center;font-size:14px}.rphint{font-size:13px;color:var(--sub);margin:0 0 6px}
.skdoc{display:flex;gap:12px;align-items:center;padding:12px 0;border-top:1px solid var(--line);cursor:pointer}.skdoc:first-of-type{border-top:0}.skdoc img{width:54px;height:72px;object-fit:cover;border-radius:6px;background:#eee;border:1px solid var(--line)}
.pgv{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;gap:10px;margin:0 -4px;padding:0 4px}.pgv .pgi{flex:0 0 100%;scroll-snap-align:center;overflow:auto;max-height:calc(100vh - 170px)}.pgv .pgi img{width:100%;display:block;border-radius:6px;background:#eee}
.pgv.zm{scroll-snap-type:none}.pgv.zm .pgi img{width:220%;max-width:none}
.pgn{text-align:center;font-weight:700;margin:8px 0;color:var(--sub)}

/* ---- 登録後はじめて開いたときの案内(30秒で自動で閉じる) ---- */
#wel{position:fixed;left:0;right:0;top:0;z-index:9000;pointer-events:none;display:flex;justify-content:center;padding:max(8px,env(safe-area-inset-top,0px)) 10px 0}
#wel .wb{pointer-events:auto;background:#fff;border-radius:18px;max-width:420px;width:100%;padding:12px 16px 10px;box-shadow:0 8px 30px rgba(0,0,0,.38);font-size:15.5px;line-height:1.55;color:#1f2a37;border:2px solid #cfd8e6}
#wel h2{margin:0 0 2px;font-size:21px;color:var(--navy)}#wel p{margin:5px 0}
#wel .btn{min-height:44px;padding:8px 14px}
#welsp{position:fixed;z-index:8990;pointer-events:none;border-radius:16px;box-shadow:0 0 0 100vmax rgba(52,58,68,.62);transition:opacity .2s}
#wel .wchip{display:inline-block;border-radius:999px;padding:1px 12px;font-weight:800;transition:background .2s}
#wel .ca{background:#fff3cf;color:#6b4a00;box-shadow:0 0 0 2px #e0b45a inset}#wel .cb{background:#dcebff;color:#12407a;box-shadow:0 0 0 2px #5b9be6 inset}#wel .cc{background:#d9f3e4;color:#14603a;box-shadow:0 0 0 2px #46b27a inset}
/* 光らせる(文の中の言葉 と 画面の本物のボタン。ガイド=黄色 / 検索窓=青 / 説明書=緑) */
.welhi{animation:welglow 1.3s ease-in-out infinite;position:relative;z-index:3}
.welhi.wa{--gc:224,160,20}.welhi.wb2{--gc:50,125,230}.welhi.wc{--gc:40,170,100}
@keyframes welglow{0%,100%{box-shadow:0 0 0 2px rgba(var(--gc),.55),0 0 6px 1px rgba(var(--gc),.4)}50%{box-shadow:0 0 0 4px rgba(var(--gc),.95),0 0 20px 8px rgba(var(--gc),.75)}}
.bnav button.welhi{animation:welnav 1.3s ease-in-out infinite;border-radius:12px;box-shadow:inset 0 0 0 3px rgba(var(--gc),.8)}
@keyframes welnav{0%,100%{box-shadow:inset 0 0 0 2px rgba(var(--gc),.5),inset 0 0 6px 1px rgba(var(--gc),.3)}50%{box-shadow:inset 0 0 0 4px rgba(var(--gc),.95),inset 0 0 18px 5px rgba(var(--gc),.7)}}
@media (prefers-reduced-motion:reduce){.bnav button.welhi{animation:none}.welhi{animation:none;box-shadow:0 0 0 4px rgba(var(--gc),.95),0 0 14px 5px rgba(var(--gc),.7)}}
#wel .wt{font-size:12.5px;color:#6b7785;text-align:center;margin:6px 0 0}
</style>
</head>
<body>
<div id="app" aria-live="polite"><div class="pad"><div class="skel"></div><div class="skel"></div></div></div>
<div id="toast" role="status"></div>
<link rel="preconnect" href="https://script.google.com"><link rel="preconnect" href="https://script.googleusercontent.com" crossorigin>
<script src="config.js"></script>
<script src="qr.js"></script>
<script async src="https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js"></script>
<script charset="utf-8" src="https://static.line-scdn.net/liff/edge/2/sdk.js"></script>
<script>
/* 画面のいちばん上に、まぎれこんだ文字(ファイルを手で直したときの入力ミスなど)があれば消す */
(function () { try { Array.prototype.slice.call(document.body.childNodes).forEach(function (n) { if (n.nodeType === 3 && n.nodeValue.trim()) n.parentNode.removeChild(n); }); } catch (e) { /* 消せなくても使える */ } })();
</script>
<script>
(function () {
'use strict';
var CFG = window.APP_CONFIG || {};
var S = { me: null, tab: '' };
var $ = function (s, el) { return (el || document).querySelector(s); };
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function linkify(s) { return esc(s).replace(/https?:\/\/[^\s<]+/g, function (u) { return '<a href="' + u + '" target="_blank" rel="noopener">' + u + '</a>'; }); }
var toastT;
var DLGQ = null;
function dlg(msg, yes, ok, no) {
  var old = document.getElementById('dlgx'); if (old) old.remove();
  var w = document.createElement('div'); w.id = 'dlgx'; w.className = 'dlgx';
  var h = '<div class="dlgb"><div class="dlgm">' + esc(msg).replace(/\n/g, '<br>') + '</div><div class="dlgbt">' + (yes ? '<button type="button" class="ghost" id="dlgn">' + esc(no || 'やめる') + '</button>' : '') + '<button type="button" id="dlgy">' + esc(ok || (yes ? 'はい' : 'OK')) + '</button></div></div>';
  w.innerHTML = h; document.body.appendChild(w);
  var close = function () { w.remove(); };
  document.getElementById('dlgy').onclick = function () { close(); if (yes) yes(); else if (DLGQ) { var f = DLGQ; DLGQ = null; f(); } };
  if (yes) document.getElementById('dlgn').onclick = close;
  w.onclick = function (ev) { if (ev.target === w && yes) close(); };
}
function cf(msg, yes, ok) { dlg(msg, yes, ok); }
function nt(msg, done) { DLGQ = done || null; dlg(msg, null, 'OK'); }
function toast(m) { var t = $('#toast'); t.textContent = m; t.className = 'on'; clearTimeout(toastT); toastT = setTimeout(function () { t.className = ''; }, 2600); }

/* ---------- アイコン ---------- */
var IC = {
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6.5 16c.6-1.5 4.4-1.5 5 0M14 10h4M14 13h3"/>',
  dashboard: '<path d="M5 20V11M11 20V4M17 20v-6M3 20h18"/>',
  flyer: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
  mail: '<path d="M5 4h14a2 2 0 012 2v9a2 2 0 01-2 2h-8l-5 4v-4H5a2 2 0 01-2-2V6a2 2 0 012-2z"/><path d="M8 9h8M8 12.5h5"/>',
  event: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  help: '<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>',
  suginami: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M12 8v5M12 16v.5"/>',
  tv: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M9 3l3 3 3-3M9 21h6"/>',
  weather: '<circle cx="8" cy="8" r="3"/><path d="M8 2v1M2 8h1M3.8 3.8l.7.7M12.2 3.8l-.7.7"/><path d="M8 19h9a4 4 0 000-8 5 5 0 00-9.6 1.5A3.3 3.3 0 008 19z"/>',
  tips: '<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="15.5" cy="11.5" r=".9"/><circle cx="18" cy="13.5" r=".9"/>',
  mystery: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l6 6"/>',
  headchg: '<path d="M17 3l4 4-4 4M21 7H8a4 4 0 00-4 4M7 21l-4-4 4-4M3 17h13a4 4 0 004-4"/>',
  supporter: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M18 4v6M15 7h6"/>', o_supporter: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M18 4v6M15 7h6"/>',
  blog: '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 19V5M8 8h7M8 12h7"/>',
  board: '<circle cx="6" cy="6" r="2.6"/><path d="M6 9v6"/><circle cx="6" cy="18" r="2"/><path d="M12 5.5h9M12 9.5h6M12 17h9"/>',
  o_summary: '<circle cx="12" cy="12" r="9"/><path d="M12 3v9h9M12 12l-6.4 6.4"/>',
  o_sched: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 14h4M7 17h7"/>',
  o_report: '<path d="M14 3H6a1 1 0 00-1 1v16a1 1 0 001 1h12a1 1 0 001-1V8z"/><path d="M14 3v5h5M8 12.5l1.5 1.5 3-3M8 18h8"/>',
  o_kuchi: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  o_kanban: '<rect x="6" y="3" width="12" height="13" rx="1.5"/><path d="M9 16v5M15 16v5M9 7h6M9 10h6"/>',
  o_sokai: '<path d="M3 6c3-1.5 6-1.5 9 0v13c-3-1.5-6-1.5-9 0zM21 6c-3-1.5-6-1.5-9 0v13c3-1.5 6-1.5 9 0z"/>',
  manual: '<path d="M6 3h11a2 2 0 012 2v16H8a2 2 0 01-2-2z"/><path d="M6 19a2 2 0 012-2h11"/><path d="M10 8h5M10 11h5"/>',
  a_sched: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>',
  o_unpaid: '<circle cx="12" cy="12" r="9"/><path d="M8.5 7l3.5 5 3.5-5M12 12v5M9 13h6M9 15.5h6"/>',
  o_circ: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.3"/><path d="M17 14c2.5 0 4.5 2 4.5 4.5"/>',
  o_mama: '<path d="M5 4h14l-1.5 7a4.5 4.5 0 01-4.5 3.5h0A4.5 4.5 0 018.5 11L5 4zM12 14.5V20M8.5 20h7"/>',
  o_checkin: '<path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3M8 12h8"/>',
  o_desk: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M8 9h8M8 12h5"/>',
  o_roster: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M8 9.5h5M8 12.5h3"/>',
  a_admin: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
  a_image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 9"/>',
  a_disaster: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
  a_notice: '<path d="M18 8a6 6 0 10-12 0c0 7-3 8-3 8h18s-3-1-3-8M13.7 20a2 2 0 01-3.4 0"/>',
  a_mama: '<path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>',
  a_event: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 15l3 3 5-5"/>',
  a_approve: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6M16 14l2 2 3-3"/>',
  a_store: '<path d="M3 7h7l2 2h9v11H3z"/><path d="M12 12v5M9.5 14.5L12 12l2.5 2.5"/>',
  a_num: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  a_paper: '<path d="M14 3H6a1 1 0 00-1 1v16a1 1 0 001 1h12a1 1 0 001-1V8z"/><path d="M14 3v5h5"/><circle cx="12" cy="14" r="2.5"/>',
  a_flyer: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
  a_docs: '<path d="M14 3H6a1 1 0 00-1 1v16a1 1 0 001 1h12a1 1 0 001-1V8z"/><path d="M14 3v5h5M8 13h8M8 17h5"/>',
  home: '<path d="M3 11l9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/>',
  officer: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  pin: '<path d="M12 21s-6-5.5-6-10a6 6 0 0112 0c0 4.5-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
  back: '<path d="M15 5l-7 7 7 7"/>', send: '<path d="M4 12l16-8-6 16-2-7z"/>', hourglass: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>',
  stop: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>', x: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', alert: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>', dash: '<path d="M6 12h12"/>', person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>'
};
function svg(k, cls) { return '<svg viewBox="0 0 24 24" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '>' + IC[k] + '</svg>'; }
var LABEL = {
  tv: 'テレビ番組表',
  card: '会員証', dashboard: '掲示板・口コミ', mail: 'チャット', event: 'イベント', flyer: 'イベントチラシ', help: '助け合い', suginami: '杉並(防災)', weather: '天気',
  tips: 'GAME', mystery: '歴史推理', blog: '町会ブログ', board: 'つぶやき', headchg: '回覧元変更', supporter: 'サポーター募集', o_supporter: 'サポーター募集',
  o_mama: 'スナックママ', o_sched: '役員の予定', o_report: '事業報告・計画', o_sokai: '総会', o_kanban: '捨て看板依頼', o_kuchi: '各種口コミ', a_sched: '予定の登録', o_summary: '集計結果', o_unpaid: '未納者', o_circ: '回覧元', o_roster: '会員名簿', o_checkin: 'QR', o_desk: 'QR受付画面',
  a_admin: '管理システム', a_disaster: '災害モード', a_image: '画像アップ', a_notice: '掲示板更新', a_mama: 'ママ管理', a_approve: '承認申請', a_store: '書類の格納', a_flyer: 'イベントチラシ', a_num: '数値管理', a_paper: '演芸会紙申込登録', a_event: 'イベント登録'
};
/* ---- ボタンのハッシュタグ(検索ワード)。管理システム「LINE管理」→「ハッシュタグ」で変えられます。サーバーの値があれば、そちらを使います ---- */
var TAGS_ = {
  card: 'カイインショウ かいいんしょう 祭礼 演芸会 災害 会員証 引換券',
  dashboard: 'ケイジバン けいじばん お知らせ 掲示板 口コミ クチコミ 投稿BOX 投稿ボックス お手紙 ご意見 町会から',
  mail: 'ちゃっと メール 連絡 通知 チャット',
  event: 'いべんと 申請 祭礼菓子配布 演芸会 菓子申込 お土産申込 申込 イベント',
  supporter: 'さぽーたー お手伝い HELP 募集 サポート サポーター',
  flyer: 'ちらし 祭礼菓子配布 演芸会 ピラティス コンサート チラシ イベント通知 イベント',
  help: '災害 水害 地震 助けて 助ける どうしたらいい お手伝い マッチング',
  suginami: '杉並区 気象庁 防災 注意 警報 情報',
  weather: '浜田山 天気 気象 ウェザーニュース',
  tips: 'トランプ ゲーム 暇つぶし 隙間時間 歴史 学び おえかき',
  blog: 'ホームページ 町会 浜田山町会ホームページ 事業部 防災部 防犯部 活動 浜田山町会',
  board: 'つぶやき 雲 ひとこと 一言 1日で消える 消える 渦 悩み 匿名 匿名掲示板 気軽に ツイート コメント',
  headchg: '変更 回覧 申請 回覧元 代表者変更',
  o_supporter: 'お手伝い 募集', o_sched: 'カレンダー 予定', o_report: '提出物', o_sokai: '総会 soukai そうかい', o_kanban: 'すてかん 捨て看板', o_kuchi: '口コミ くちこみ 感想 ご意見 イベント アンケート',
  o_summary: '祭礼 演芸会 会員数 納入 町会費 人数 数値 集計', o_unpaid: '未納 みのう 町会費', o_circ: '回覧元 回覧元変更 変更申請',
  o_roster: 'データ 検索 会員 名簿 会員検索', o_checkin: 'イベント QR 読み込み データ 祭礼 演芸会 申込 申し込み', o_desk: 'QR 受付 イベント 祭礼 演芸会',
  o_mama: '別のLINE スナック まま ママ 入店',
  o_kuchi: '口コミ クチコミ 各種口コミ 感想 ご意見 ★ 星 評価 投稿BOX 祭礼 演芸会 コンサート ヒーローショー ピラティス 全体',
  a_num: '数値 数値管理 数字 集計 人数 追加 編集', a_paper: '紙申込 演芸会 申込書 写真 班 格納書類 申込登録 引換券', a_event: 'イベント登録 LINEカレンダー イベント日 予約 受付 設定 祭礼 演芸会 カレンダー'
};
function tagList_(k) { var v = (S.me && S.me.tags && S.me.tags[k] != null) ? S.me.tags[k] : TAGS_[k]; return String(v || '').split(/[\s#＃、,]+/).filter(Boolean); }
/** 検索用のそろえ方: 全角半角・大文字小文字・カタカナ/ひらがなの差を無くす */
function tagNorm_(t) { return String(t || '').normalize('NFKC').toLowerCase().replace(/[#\s]+/g, '').replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 96); }); }
function tagWords_(q) { return String(q || '').split(/[\s#＃、,]+/).map(tagNorm_).filter(Boolean); }
/** そのボタンが、検索ワードのどれかに合うか */
function tagHit_(k, words) { var hay = tagList_(k).map(tagNorm_).concat([tagNorm_(LABEL[k] || '')]); return words.some(function (w) { return hay.some(function (h) { return h.indexOf(w) >= 0; }); }); }
var SECTION = { common: 'みんなのメニュー', officer: '役員専用(役員だけに表示)', admin: '管理者専用' };

/* ---------- 通信 ---------- */
function api(action, extra) {
  if (window.__previewApi) return window.__previewApi(action, extra || {});
  var body = JSON.stringify(Object.assign({ action: action, idToken: window.liff ? liff.getIDToken() : '' }, extra || {}));
  return fetch(CFG.API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body })
    .then(function (r) { return r.json(); }, function () { throw mkErr('network', '通信できませんでした。電波の良い場所で、もう一度お試しください。'); })
    .then(function (j) {
      if (j && j.ok) return j.data;
      var code = j && j.error;
      if ((code === 'token_expired' || code === 'token_invalid') && window.liff && !window.__previewApi && !window.__relogin) { window.__relogin = true; try { liff.logout(); liff.login({ redirectUri: location.href }); } catch (e) { /* 下で表示 */ } }
      throw mkErr(code || 'server', (j && j.message) || '処理に失敗しました。');
    });
}
/** 一覧の表示を速くする: 前回(または先読み)の結果をすぐ出して、そのあと最新に差し替える */
var MEM = {};
function swrList(action, render, fail) {
  var c = MEM[action], h = location.hash, cj = c ? JSON.stringify(c) : '';
  if (c) { try { render(c); } catch (e) { console.error(e); } }
  return api(action).then(function (d) {
    MEM[action] = d;
    if (location.hash !== h) return;   // もう別の画面にいる
    if (c && JSON.stringify(d) === cj) return;   // 変わっていなければ描き直さない
    render(d);
  }).catch(function (e) { if (!c) fail(e); });
}
var PREF = 0;
/** ホームを開いたあと、よく使う一覧を、こっそり先に読んでおく */
function prefetchLists() {
  if (PREF || !S.me || S.me.state !== 'approved') return; PREF = 1;
  setTimeout(function () {
    var ks = ['mail_list', 'board_list'], hp = (S.me.menu || []).filter(function (m) { return m.key === 'help'; })[0]; if (hp && hp.ready) ks.push('help_list');
    ks.forEach(function (k, i) { setTimeout(function () { api(k).then(function (d) { MEM[k] = d; }).catch(function () {}); }, i * 400); });
  }, 1200);
}
function mkErr(code, msg) { var e = new Error(msg); e.code = code; return e; }

/* ---------- 画面の骨組み ---------- */
function setView(html) { try { camStop(); } catch (e) {} document.body.classList.remove('deskmode'); document.body.classList.remove('bchat'); $('#app').innerHTML = html; try { var pr = document.querySelector('#app .top .pad-r'); if (pr && S.me && S.me.state === 'approved') { pr.outerHTML = navHtml_(); navBind_(); } } catch (e) { /* 無くても動く */ } $('#toast').className = ''; window.scrollTo(0, 0); }
/* ---------- 上のバー右側: 3つの場所(前回・よく使うボタン・好きなボタン)とホーム ---------- */
function lsGet_(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
function lsSet_(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* なくても動く */ } }
var NAV_SHORT = { card: '会員証', dashboard: '掲示板・口コミ', mail: 'チャット', event: 'イベント', flyer: 'チラシ', help: '助け合い', suginami: '杉並', weather: '天気', tips: 'ゲーム', blog: 'ブログ', board: 'つぶやき', headchg: '回覧元変更', supporter: 'サポーター', o_supporter: 'サポーター', o_sched: '予定', o_report: '報告・計画', o_sokai: '総会', o_kanban: '捨て看', o_summary: '集計', o_unpaid: '未納者', o_circ: '回覧元', o_roster: '会員', o_checkin: 'QR', o_mama: 'ママ' };
var NAV_COMMON = ['card', 'dashboard', 'mail', 'event', 'flyer', 'help', 'suginami', 'weather', 'tips', 'blog', 'board', 'headchg'];
var NAV_OFFICER = ['o_supporter', 'o_sched', 'o_report', 'o_sokai', 'o_kanban', 'o_kuchi', 'o_summary', 'o_unpaid', 'o_circ', 'o_roster', 'o_checkin', 'o_mama'];
function navShort_(k) { return NAV_SHORT[k] || LABEL[k] || k; }
function navHas_(k) { return ((S.me && S.me.menu) || []).some(function (m) { return m.key === k && m.ready; }); }
function navRaw_() {   // 3つの場所の中身: 'prev'(前回) / 'top'(よく使う) / 画面の名前 / ''(空)
  var v = lsGet_('hmtNav', null);
  if (!v) { var f = lsGet_('hmtFav', []) || []; v = ['prev', f[0] || '', f[1] || '']; }
  v = v.slice(0, 3); while (v.length < 3) v.push(''); return v;
}
function navSlots_() {
  var raw = navRaw_(), cnt = lsGet_('hmtUse', {}), used = {};
  raw.forEach(function (x) { if (x && x !== 'prev' && x !== 'top') used[x] = 1; });
  var ranked = Object.keys(cnt).filter(function (k) { return navHas_(k) && !used[k]; }).sort(function (a, b) { return cnt[b] - cnt[a]; });
  return raw.map(function (x) {
    if (x === 'prev') return { v: 'prev', kind: 'prev', label: '前回' };
    if (x === 'top') { var k = ranked.shift(); return k ? { v: 'top', kind: 'key', key: k, label: navShort_(k), auto: 1 } : { v: 'top', kind: 'empty', label: '＋' }; }
    if (x && navHas_(x)) return { v: x, kind: 'key', key: x, label: navShort_(x) };
    return { v: '', kind: 'empty', label: '＋' };
  });
}
var NAV_COLS = [['', 'なし'], ['b', '薄い青'], ['r', '薄い赤'], ['g', '薄い緑']];
function navOrd_() { var o = lsGet_('hmtNavOrd', null), d = ['0', '1', '2', 'h']; if (!o || o.length !== 4 || d.some(function (x) { return o.indexOf(x) < 0; })) return d; return o; }
function navCol_() { var c = lsGet_('hmtNavCol', null) || []; return [0, 1, 2].map(function (i) { return /^[brg]$/.test(c[i]) ? c[i] : ''; }); }
function navMove_(id, d) { var o = navOrd_(), i = o.indexOf(id), j = i + d; if (i < 0 || j < 0 || j > 3) return; var t = o[i]; o[i] = o[j]; o[j] = t; lsSet_('hmtNavOrd', o); }
function navHtml_() {
  var sl = navSlots_(), ed = !!S.navEdit, pv = S.prevH || lsGet_('hmtPrev', ''), cl = navCol_(), part = {}, h = '<span class="hnav' + (ed ? ' ed' : '') + '" id="hnav">';
  sl.forEach(function (x, i) {
    var c = (x.kind !== 'empty' && cl[i] ? ' c' + cl[i] : '') + (S.navSel === i ? ' sel' : '');
    if (x.kind === 'prev') part[i] = '<button type="button" class="pl' + c + (pv && pv !== (location.hash || '').replace('#', '') ? '' : ' off') + '" data-nv="slot" data-i="' + i + '" aria-label="前回の画面にもどる">前回</button>';
    else if (x.kind === 'key') part[i] = '<button type="button" class="pl' + c + (x.auto ? ' au' : '') + '" data-nv="slot" data-i="' + i + '" aria-label="' + esc(x.label) + '">' + esc(x.label) + '</button>';
    else part[i] = '<button type="button" class="pl add' + c + '" data-nv="slot" data-i="' + i + '" aria-label="よく使うボタンを置く">＋</button>';
  });
  part.h = '<button type="button" class="pe' + (ed ? ' on' : '') + '" data-nv="edit" aria-label="ボタンの入れかえ">' + (ed ? '完了' : '✏️') + '</button>' + '<button type="button" class="hm' + (S.navSel === 'h' ? ' sel' : '') + '" data-nv="home" aria-label="ホームにもどる"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg><span>ホーム</span></button>';
  navOrd_().forEach(function (k) { h += part[k]; });
  return h + '</span>';
}
function navRefresh_() { var n = $('#hnav'); if (n) { n.outerHTML = navHtml_(); navBind_(); } }
function navPick_(i) {
  var cur = navRaw_()[i], el = document.createElement('div'); el.className = 'mdl'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
  var grid = function (keys) { var l = keys.filter(navHas_); return l.length ? '<div class="npg cat">' + l.map(function (k) { return '<button type="button" class="np' + (cur === k ? ' on' : '') + '" data-v="' + k + '">' + esc(navShort_(k)) + '</button>'; }).join('') + '</div>' : ''; };
  var off = grid(NAV_OFFICER), ord = navOrd_().indexOf(String(i)) + 1, nm = cur === 'prev' ? '前回' : cur === 'top' ? 'よく使う' : cur ? navShort_(cur) : '空き';
  S.navSel = i; document.body.classList.add('navsel'); navRefresh_();
  el.innerHTML = '<div class="box npk"><div class="npt"><h3>この場所に置くボタン</h3><button type="button" class="nfin" data-fin="1">完了する</button></div><div class="nsel">いま入れ替え中: 左から' + ord + '番目のボタン【' + esc(nm) + '】<br><small>上で光っているボタンです</small></div>' + (cur ? '<button type="button" class="np del" data-v="">このボタンを削除</button>' : '') +
    (cur ? '<div class="npl">色(任意)</div><div class="npg q4">' + NAV_COLS.map(function (c) { var on = (navCol_()[i] || '') === c[0], bg = { b: '#dbeafe', r: '#fee2e2', g: '#dcfce7' }[c[0]] || '#fff'; return '<button type="button" class="np" style="background:' + bg + '" data-c="' + c[0] + '">' + (on ? '✓ ' : '') + c[1] + '</button>'; }).join('') + '</div>' : '') +
    '<div class="npl">並び順(ホームも動かせます)</div><div class="npg two"><button type="button" class="np" data-mv="-1">左へ</button><button type="button" class="np" data-mv="1">右へ</button></div>' +
    '<div class="npl">入れ替え</div><div class="npg two"><button type="button" class="np' + (cur === 'prev' ? ' on' : '') + '" data-v="prev">前回</button><button type="button" class="np' + (cur === 'top' ? ' on' : '') + '" data-v="top">よく使う<small>アクセスの多い順</small></button></div>' +
    '<div class="npl">みんなのメニュー</div>' + grid(NAV_COMMON) + (off ? '<div class="npl">役員専用メニュー</div>' + off : '') + '<button type="button" class="nfin wide" data-fin="1" style="margin-top:12px">完了する</button><button type="button" class="sbtn" data-v="__x" style="margin-top:8px">やめる</button></div>';
  document.body.appendChild(el);
  var done = function (v) { S.navSel = null; document.body.classList.remove('navsel'); document.body.removeChild(el); if (v == null || v === '__x') { navRefresh_(); return; } if (v === '') { var cc = navCol_(); cc[i] = ''; lsSet_('hmtNavCol', cc); } var a = navRaw_(); a[i] = v; if (v && v !== 'top') a = a.map(function (x, j) { return j !== i && x === v ? '' : x; }); lsSet_('hmtNav', a); navRefresh_(); };
  el.onclick = function (e) { if (e.target === el) done(null); };
  Array.prototype.forEach.call(el.querySelectorAll('[data-v]'), function (b) { b.onclick = function () { done(b.dataset.v); }; });
  Array.prototype.forEach.call(el.querySelectorAll('[data-fin]'), function (b) { b.onclick = function () { S.navEdit = false; done(null); }; });
  Array.prototype.forEach.call(el.querySelectorAll('[data-c]'), function (b) { b.onclick = function () { var c = navCol_(); c[i] = b.dataset.c; lsSet_('hmtNavCol', c); done(null); navRefresh_(); }; });
  Array.prototype.forEach.call(el.querySelectorAll('[data-mv]'), function (b) { b.onclick = function () { navMove_(String(i), +b.dataset.mv); done(null); navRefresh_(); }; });
}
function navPickHome_() {
  var el = document.createElement('div'); el.className = 'mdl'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
  el.innerHTML = '<div class="box npk"><h3>ホームボタンの並び順</h3><div class="nsel">いま入れ替え中: 【ホーム】ボタン<br><small>上で光っているボタンです</small></div><div class="npg two"><button type="button" class="np" data-mv="-1">左へ</button><button type="button" class="np" data-mv="1">右へ</button></div><button type="button" class="sbtn" data-x="1" style="margin-top:12px">閉じる</button></div>';
  document.body.appendChild(el); S.navSel = 'h'; document.body.classList.add('navsel'); navRefresh_();
  var done = function () { S.navSel = null; document.body.classList.remove('navsel'); try { document.body.removeChild(el); } catch (e) { /* 無視 */ } navRefresh_(); };
  el.onclick = function (e) { if (e.target === el) done(); };
  el.querySelector('[data-x]').onclick = done;
  Array.prototype.forEach.call(el.querySelectorAll('[data-mv]'), function (b) { b.onclick = function () { navMove_('h', +b.dataset.mv); done(); }; });
}
function navBind_() {
  var n = $('#hnav'); if (!n) return;
  Array.prototype.forEach.call(n.querySelectorAll('[data-nv]'), function (b) {
    var k = b.dataset.nv, i = +b.dataset.i, t = null, lp = false;
    if (k === 'slot') {
      b.addEventListener('pointerdown', function () { lp = false; clearTimeout(t); t = setTimeout(function () { lp = true; navPick_(i); }, 600); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, function () { clearTimeout(t); }); });
      b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    }
    b.onclick = function () {
      if (lp) { lp = false; return; }
      if (k === 'home') { if (S.navEdit) return navPickHome_(); return go('home'); }
      if (k === 'edit') { S.navEdit = !S.navEdit; navRefresh_(); return; }
      var x = navSlots_()[i];
      if (S.navEdit || x.kind === 'empty') return navPick_(i);
      if (x.kind === 'prev') { var pv = S.prevH || lsGet_('hmtPrev', ''); if (pv && /^[A-Za-z0-9_\-\/%]+$/.test(pv)) go(pv); else toast('前回の画面は、まだありません'); return; }
      openTile(x.key);
    };
  });
}
function sub(title, body, backTo) {
  setView('<div class="top"><button class="back" id="bk" aria-label="戻る">' + svg('back').replace('<svg', '<svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"') + '</button><h1>' + esc(title) + '</h1><span class="pad-r"></span></div><div class="pad">' + body + '</div>');
  $('#bk').onclick = function () { go(backTo || 'home'); };
}
function isOfficer() { return !!(S.me && S.me.menu && S.me.menu.some(function (m) { return m.section === 'officer'; })); }
function isAdmin() { return !!(S.me && S.me.menu && S.me.menu.some(function (m) { return m.section === 'admin'; })); }
var NAVLABEL = { dashboard: '掲示板・口コミ', suginami: '杉並', blog: 'ブログ', board: 'つぶやき', help: '助け合い' };
var HASH = { card: 'card', dashboard: 'dash', suginami: 'suginami', weather: 'weather' };
function bdgCls(k) { var lv = S.me && S.me.badges && S.me.badges[k + '_lv']; return lv ? ' ' + lv : ''; }
/** TOPのボタンの数字バッジ: そのボタンを開くと消える。あとで数が増えたら、また出る */
function tbSeen_(k, v) { try { var o = JSON.parse(localStorage.getItem('hmd_tb_seen') || '{}'); if (v === undefined) return +o[k] || 0; o[k] = v; localStorage.setItem('hmd_tb_seen', JSON.stringify(o)); } catch (e) { return 0; } return 0; }
function tbOf(k) { var n = badgeOf(k), sn = tbSeen_(k); if (n < sn) { tbSeen_(k, n); sn = n; } return n > sn ? n : 0; }
/** チャットの未読バッジ/光り: ボタン・下の帯・TOPのお知らせ、どこから開いても全部いっしょに消える(数が増えたらまた出る) */
function mailUnseen_() { var n = badgeOf('mail'); try { return n > 0 && glSeen('mail') !== 'n' + n ? n : 0; } catch (e) { return n; } }
function badgeOf(k) { var n = S.me && S.me.badges && +S.me.badges[k]; return n > 0 ? n : 0; }
/* キーボードが出たら、入力欄をキーボードの上に出す(下のメニューは隠す) */
(function () {
  var vv = window.visualViewport; if (!vv) return;
  function fit() {
    try {
      var kb = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)), on = kb > 80 && !!document.querySelector('.bcomp:not(.inl)');
      document.body.classList.toggle('kb', on); document.documentElement.style.setProperty('--kb', on ? kb + 'px' : '0px');
      if (on) { var a = document.activeElement; if (a && a.id === 'bin') setTimeout(function () { try { window.scrollTo(0, document.body.scrollHeight); } catch (e) {} }, 50); }
    } catch (e) {}
  }
  vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit);
  document.addEventListener('focusout', function () { setTimeout(fit, 120); });
})();
function renderNav(h) {
  var el = $('#bnav');
  if (!S.me || S.me.state !== 'approved') { if (el) el.parentNode.removeChild(el); document.body.classList.remove('hasnav'); return; }
  var items = [['home', 'ホーム', 'home', true]];
  S.me.menu.forEach(function (m) { if (m.key === 'mystery' || !LABEL[m.key]) return; if (m.section === 'common') items.push([m.key, NAVLABEL[m.key] || LABEL[m.key], m.key, m.ready]); });
  if (isOfficer()) items.push(['officer', '役員', 'officer', true]);
  items.push(['manual', '説明書', 'manual', true]);
  var cur = !h || h === 'home' ? 'home' : (/^(o_|a_)/.test(h) ? 'officer' : (h === 'dash' ? 'dashboard' : (h === 'mailnew' ? 'mail' : (/^(bosai|profile)/.test(h) ? 'card' : /^ev/.test(h) ? 'event' : ((h === 'boardnew' ? 'board' : (h === 'helpnew' ? 'help' : h)))))));
  var keep = el ? el.scrollLeft : 0;
  if (!el) { el = document.createElement('nav'); el.id = 'bnav'; el.className = 'bnav'; el.setAttribute('aria-label', 'メインメニュー(横にスライドできます)'); document.body.appendChild(el); }
  el.innerHTML = items.map(function (it) {
    var n = it[0] === 'mail' ? mailUnseen_() : badgeOf(it[0]);
    return '<button data-h="' + it[0] + '"' + (it[0] === cur ? ' aria-current="page"' : '') + ' class="' + (it[0] === 'officer' ? 'off ' : '') + (it[3] ? '' : 'soon') + '">' + svg(it[2]) + (n ? '<b class="bdg' + bdgCls(it[0]) + '" aria-label="' + (bdgCls(it[0]) ? '3日以内の予定' : '未読') + n + '件">' + (n > 99 ? '99+' : n) + '</b>' : '') + '<span>' + esc(it[1]) + '</span></button>';
  }).join('');
  Array.prototype.forEach.call(el.querySelectorAll('button'), function (b) {
    b.onclick = function () {
      var k = b.dataset.h;
      if (k === 'home' || k === 'officer' || k === 'manual') return go(k);
      var m = S.me.menu.filter(function (x) { return x.key === k; })[0];
      if (m && !m.ready) return toast(m.note ? '「' + LABEL[k] + '」は、' + m.note + 'です(災害モードがONのときに使えます)' : '「' + LABEL[k] + '」は準備中です。もうしばらくお待ちください');
      openTile(k);
    };
  });
  el.scrollLeft = keep;
  var c = el.querySelector('[aria-current]'); if (c && c.offsetLeft + c.offsetWidth > el.scrollLeft + el.clientWidth || c && c.offsetLeft < el.scrollLeft) el.scrollLeft = Math.max(0, c.offsetLeft - 40);
  document.body.classList.add('hasnav');
}
function go(name) { if (location.hash !== '#' + name) location.hash = name; else route(); }
function fatal(e) {
  setView('<div class="pad"><div class="center"><div class="bigicon bad">' + svg('alert') + '</div><h2>表示できませんでした</h2><p class="muted">' + esc(e && e.message || e) + '</p></div><div class="btns"><button class="btn" id="rt">もう一度読み込む</button></div></div>');
  $('#rt').onclick = function () { location.reload(); };
}

/* ---------- 登録フォーム ---------- */
var FI = { v: '' };
function formView(prefill, isEdit) {
  welMark_();
  var me = S.me, f = prefill || {}, rel = f.relation || '';
  var relHtml = me.relations.map(function (r) {
    return '<label class="opt"><input type="radio" name="rel" value="' + esc(r) + '"' + (rel === r ? ' checked' : '') + '><span>' + esc(r) + '</span></label>';
  }).join('');
  setView('<div class="hero"><div class="brand">HAMADAYAMA</div><h1>' + (isEdit ? '申請内容の修正' : 'LINE会員の登録') + '</h1><div class="sub">浜田山町会</div></div>' +
    '<div class="pad sheet"><div class="card">' +
    '<div class="notice-box">町会費の納入状況を役員が確認して、承認します。<br>承認の連絡は届きませんので、数日後にこの画面をもう一度開いてご確認ください。</div>' +
    '<form id="rf" novalidate>' +
    '<div class="field"><label class="l" for="f1">LINE会員氏名<span class="req">必須</span></label><p class="hint">LINEの表示名(あだ名など)ではなく、ご本人のフルネームをご入力ください。</p><input class="inp" id="f1" autocomplete="name" maxlength="30" placeholder="あなたのフルネームを入力" value="' + esc(f.lineName || '') + '"><div class="err" id="e1"></div></div>' +
    '<div class="field"><label class="l" for="f2">本会員氏名<span class="req">必須</span></label><p class="hint">町会費をお支払いいただいている方(世帯主など)のお名前です。<b>管理組合で加入している場合は、建物名(マンション名)</b>をご入力ください。</p><input class="inp" id="f2" maxlength="60" placeholder="町会費納代表者のフルネーム" value="' + esc(f.payerName || '') + '"><div class="err" id="e2"></div></div>' +
    '<div class="field"><label class="l" for="f3">本会員住所<span class="req">必須</span></label><p class="hint">例えば、<br><b>3-1-1 浜田山町会マンション1120</b><br>のように、町会費納入者の住所を全部記載してください(半角・全角は問いません)。<br>※会員様が管理組合加入者の場合は、こちらに記載していただいた住所が判定基準になります。<br><b>※町会費を管理組合支払いの場合は建物名が必須です</b></p><input class="inp" id="f3" maxlength="100" autocomplete="street-address" placeholder="町会費納代表者のご住所" value="' + esc(f.payerAddress || '') + '"><div class="err" id="e3"></div></div>' +
    '<div class="field"><span class="l" style="display:block;font-weight:700;margin-bottom:6px">アイコン<span class="opt2">(任意)</span></span><p class="hint">つぶやきやチャットの吹き出しに出る絵です。あとから変えられます。決めなければ 👥 になります。</p>' + iconGrid(FI.v) + '</div>' +
    '<div class="field"><span class="l" style="display:block;font-weight:700;margin-bottom:6px">納入者との関係<span class="req">必須</span></span><div class="opts" id="rels" role="radiogroup">' + relHtml + '</div>' +
    '<div id="relnote" style="display:none;margin-top:10px"><p class="hint">状況を教えてください(例: 実家に同居している、マンションの管理人 など)</p><textarea class="inp" id="f4" maxlength="100">' + esc(f.relationNote || '') + '</textarea></div><div class="err" id="e4"></div></div>' +
    '<button class="btn" id="sb" type="submit">' + (isEdit ? 'この内容で修正する' : 'この内容で申請する') + '</button>' +
    (isEdit ? '<div class="btns"><button class="btn ghost" id="cn" type="button">やめる</button></div>' : '') +
    '</form></div></div>');
  Array.prototype.forEach.call(document.querySelectorAll('#icg button'), function (b) { b.onclick = function () { FI.v = FI.v === b.dataset.i ? '' : b.dataset.i; Array.prototype.forEach.call(document.querySelectorAll('#icg button'), function (x) { var on = x.dataset.i === FI.v; x.classList.toggle('on', on); x.setAttribute('aria-checked', String(on)); }); }; });
  function syncNote() { var r = document.querySelector('input[name=rel]:checked'); $('#relnote').style.display = r && r.value === 'どれにしたらいいかわからない' ? 'block' : 'none'; }
  Array.prototype.forEach.call(document.querySelectorAll('input[name=rel]'), function (i) { i.onchange = syncNote; });
  syncNote();
  if (isEdit) $('#cn').onclick = function () { statusView(); };
  $('#rf').onsubmit = function (ev) {
    ev.preventDefault();
    var v = { lineName: $('#f1').value.trim(), payerName: $('#f2').value.trim(), payerAddress: $('#f3').value.trim(), relation: '', relationNote: $('#f4').value.trim(), icon: FI.v };
    var r = document.querySelector('input[name=rel]:checked'); if (r) v.relation = r.value;
    var ok = true;
    function chk(id, cond, msg) { $('#' + id).textContent = cond ? '' : msg; if (!cond) ok = false; }
    chk('e1', v.lineName, 'お名前を入力してください');
    chk('e2', v.payerName, '町会費納入者のお名前を入力してください');
    chk('e3', v.payerAddress, '住所を入力してください');
    chk('e4', v.relation && (v.relation !== 'どれにしたらいいかわからない' || v.relationNote), v.relation ? '状況をご記入ください' : '関係を選んでください');
    if (!ok) { var first = document.querySelector('.err:not(:empty)'); if (first) first.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    var b = $('#sb'); b.disabled = true; b.textContent = '送信中…';
    api('register', { form: v }).then(function (me2) { S.me = me2; statusView(); toast('申請を受け付けました'); })
      .catch(function (e) { b.disabled = false; b.textContent = isEdit ? 'この内容で修正する' : 'この内容で申請する'; toast(e.message); });
  };
}

/* ---------- 承認待ち・否決・停止 ---------- */
var REJ_FORM_ = 'https://forms.gle/NMAAiZ631Xxx2Q9z9';   // 否決されたとき、「絶対に会員のはず」という方の問い合わせフォーム
function profileHtml(p) {
  return '<dl class="kv"><dt>LINE会員氏名</dt><dd>' + esc(p.lineName) + '</dd><dt>納入者</dt><dd>' + esc(p.payerName) + '</dd><dt>住所</dt><dd>' + esc(p.payerAddress) + '</dd><dt>関係</dt><dd>' + esc(p.relation) + (p.relationNote ? '<br><span class="muted">' + esc(p.relationNote) + '</span>' : '') + '</dd></dl>';
}
/** 登録のないIDで開いたとき。LINEの更新(チャネルの作り直し)のあいだは、「再認証を申請中」の画面を出す(管理者に自動で知らせ、管理者が以前の登録に結びつける)。はじめての方は、登録フォームへ */
/* ---------- 登録後はじめて開いた人にだけ出す案内(30秒で自動で閉じる / 閉じるボタン) ---------- */
var WEL_T_ = 0;
function welKey_() { return 'hmtWel_' + (meSub() || 'x'); }
/** 登録の画面(申請前・承認待ち)を見た端末に印をつける。承認後に初めてホームを開いたとき、案内を出す */
function welMark_() { try { if (localStorage.getItem(welKey_()) !== 'd') localStorage.setItem(welKey_(), '1'); } catch (e) { /* なくても動く */ } }
/** 案内の窓: 文の中の[ガイドボタン]→[検索窓]→[説明書]の順に光らせ、同時に、画面の本物のボタンも同じ色で光らせる(くり返し) */
var WEL_ST_ = 0, WEL_I_ = 0, WEL_PAD_ = 0;
function welTargets_() { return [document.getElementById('gdbtn'), document.getElementById('tgq'), document.querySelector('#bnav [data-h="manual"]')]; }
function welStep_(i) {
  var cl = ['wa', 'wb2', 'wc'], chips = ['welc0', 'welc1', 'welc2'], tg = welTargets_();
  for (var k = 0; k < 3; k++) {
    var c = document.getElementById(chips[k]), el = tg[k];
    if (c) { c.classList.remove('welhi', cl[k]); if (k === i) c.classList.add('welhi', cl[k]); }
    if (el) { el.classList.remove('welhi', cl[k]); if (k === i) el.classList.add('welhi', cl[k]); }
  }
  var el2 = tg[i]; if (!el2) return;
  var card = document.querySelector('#wel .wb');
  if (i === 2) { var n = document.getElementById('bnav'); if (n && n.scrollTo) { try { n.scrollTo({ left: n.scrollWidth, behavior: 'smooth' }); } catch (e) { n.scrollLeft = n.scrollWidth; } } }
  else if (card) {   // 窓の下に、そのボタンが見えるように、画面を少しずらす(上に余白を足す/スクロール)
    var app = document.getElementById('app'), need = el2.getBoundingClientRect().top - (card.getBoundingClientRect().bottom + 14), pad = WEL_PAD_;
    if (need < 0) { WEL_PAD_ = pad - need; } else if (need > 0 && pad > 0) { WEL_PAD_ = Math.max(0, pad - need); need -= (pad - WEL_PAD_); }
    if (app) app.style.paddingTop = WEL_PAD_ ? WEL_PAD_ + 'px' : '';
    if (need > 4) window.scrollBy(0, need);
  }
}
/** 光っているボタン以外を、グレーにする(丸いくり抜きが、いまの本物のボタンに付いて動く) */
function welSpot_() {
  var sp = document.getElementById('welsp'); if (!sp) return;
  var el = welTargets_()[WEL_I_]; if (!el || !document.getElementById('wel')) { sp.style.opacity = '0'; return; }
  var r = el.getBoundingClientRect(), p = 8; sp.style.opacity = '1';
  sp.style.left = (r.left - p) + 'px'; sp.style.top = (r.top - p) + 'px'; sp.style.width = (r.width + p * 2) + 'px'; sp.style.height = (r.height + p * 2) + 'px';
}
var WEL_RAF_ = 0;
function welSpotLoop_() { if (!document.getElementById('welsp')) { WEL_RAF_ = 0; return; } welSpot_(); WEL_RAF_ = requestAnimationFrame(welSpotLoop_); }
function welClose_() {
  if (WEL_T_) { clearInterval(WEL_T_); WEL_T_ = 0; } if (WEL_ST_) { clearInterval(WEL_ST_); WEL_ST_ = 0; }
  var w = document.getElementById('wel'); if (w && w.parentNode) w.parentNode.removeChild(w);
  var spx = document.getElementById('welsp'); if (spx && spx.parentNode) spx.parentNode.removeChild(spx);
  if (WEL_PAD_) { WEL_PAD_ = 0; var ap = document.getElementById('app'); if (ap) ap.style.paddingTop = ''; }
  Array.prototype.forEach.call(document.querySelectorAll('.welhi'), function (x) { x.classList.remove('welhi', 'wa', 'wb2', 'wc'); });
}
function welShow_() {
  if (!S.me || S.me.state !== 'approved' || document.getElementById('wel')) return;
  var v = ''; try { v = localStorage.getItem(welKey_()) || ''; } catch (e) { return; } if (v !== '1') return;
  try { localStorage.setItem(welKey_(), 'd'); } catch (e) { return; }
  var w = document.createElement('div'); w.id = 'wel'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'はじめての方へ');
  w.innerHTML = '<div class="wb"><h2>🤖 こんにちは</h2><p><b>登録ありがとうございます</b></p>' +
    '<p>使い方のガイドが必要な方は、<br><span class="wchip ca" id="welc0">ガイドボタン</span> を押すとガイドモードになります</p>' +
    '<p><span class="wchip cb" id="welc1">検索窓</span> からはワードを入力で該当ボタンを出します</p>' +
    '<p>その他詳しい説明は帯ボタンの <span class="wchip cc" id="welc2">説明書</span> をお読みください</p>' +
    '<p>不具合の際には<br>ホームまたは一旦終了してください</p><p>それではお楽しみください</p>' +
    '<button type="button" class="btn" id="welx">閉じる</button><div class="wt" id="welt">30秒で自動で閉じます</div></div>';
  var spd = document.createElement('div'); spd.id = 'welsp'; spd.style.opacity = '0'; document.body.appendChild(spd);
  document.body.appendChild(w); if (!WEL_RAF_) WEL_RAF_ = requestAnimationFrame(welSpotLoop_);
  var left = 30; WEL_T_ = setInterval(function () { left--; var e = document.getElementById('welt'); if (e) e.textContent = left > 0 ? 'あと ' + left + ' 秒で自動で閉じます' : ''; if (left <= 0) welClose_(); }, 1000);
  WEL_I_ = 0; setTimeout(function () { welStep_(0); }, 300);
  WEL_ST_ = setInterval(function () { WEL_I_ = (WEL_I_ + 1) % 3; welStep_(WEL_I_); }, 4000);
  document.getElementById('welx').onclick = welClose_;
  welTargets_().forEach(function (el) { if (el) el.addEventListener('click', welClose_, { once: true }); });
}
window.addEventListener('hashchange', function () { if (document.getElementById('wel')) welClose_(); });
function noneView() {
  var me = S.me;
  if (!me.relinkWait) return formView(null, false);
  setView('<div class="hero"><div class="brand">HAMADAYAMA</div><h1>浜田山町会</h1><div class="sub">LINE会員</div></div><div class="pad sheet"><div class="card"><div class="center" style="padding:12px 0 4px"><div class="bigicon">' + svg('hourglass') + '</div><h2 style="justify-content:center;margin-bottom:6px">再認証を申請しています</h2><p class="muted" style="margin:0">アップデートにより、再認証を申請しています。<br>しばらくお待ちください。</p></div></div><div class="notice-box">すでに会員登録をされている方は、<b>登録し直す必要はありません</b>。町会の役員が確認すると、これまでどおり使えるようになります。(連絡は届きません。しばらくしてから、この画面を開き直してください)</div><div class="btns"><button class="btn" id="rlw">もう一度確認する</button><button class="btn ghost" id="rgw">はじめて登録する方はこちら</button></div></div>');
  $('#rlw').onclick = function () { var b = $('#rlw'); b.disabled = true; loadMe().then(function () { if (S.me.state === 'approved') route(); else { noneView(); toast('まだ確認中です'); } }).catch(function (e) { b.disabled = false; toast(e.message); }); };
  $('#rgw').onclick = function () { formView(null, false); };
}
function statusView() {
  var me = S.me;
  if (me.state === 'pending') welMark_();
  if (me.state === 'none') return noneView();
  if (me.state === 'approved') return route();
  var cfg = {
    pending: { icon: 'hourglass', cls: '', t: '申請を受け付けました', d: '役員が町会費の納入状況を確認しています。承認されると、メニューが使えるようになります。' },
    rejected: { icon: 'x', cls: 'bad', t: '申し訳ございません。', d: '会員状況の確認が取れませんでした。' },
    suspended: { icon: 'stop', cls: 'warn', t: 'ご利用を一時停止しています', d: '詳しくは、町会の役員へお問い合わせください。' },
    removed: { icon: 'stop', cls: 'bad', t: 'ご利用を終了しました', d: '詳しくは、町会の役員へお問い合わせください。' }
  }[me.state];
  if (me.state === 'removed' && me.selfClosed) cfg = { icon: 'stop', cls: 'warn', t: 'LINE会員登録を解除しました', d: 'LINE会員の削除であり、町会退会ではありません。再登録も可能です。もう一度使うときは、登録しなおしてください(役員の承認が必要です)。' };
  if (me.state === 'suspended' && me.selfPaused) cfg = { icon: 'stop', cls: 'warn', t: '会員証を一時停止しています', d: '設定で、あなたが止めました。もう一度使うときは、下の「再開する」を押してください。' };
  var html = '<div class="card"><div class="center" style="padding:12px 0 4px"><div class="bigicon ' + cfg.cls + '">' + svg(cfg.icon) + '</div><h2 style="justify-content:center;margin-bottom:6px">' + cfg.t + '</h2><p class="muted" style="margin:0">' + cfg.d + '</p></div></div>';
  if (me.reason && !me.selfClosed && !me.selfPaused) html += '<div class="card"><h2>' + (me.state === 'rejected' ? '否決の理由' : me.state === 'removed' ? '削除の理由' : '停止の理由') + '</h2><p style="margin:0;white-space:pre-wrap">' + esc(me.reason) + '</p></div>';
  if (me.state !== 'suspended' && me.state !== 'removed') html += '<div class="card"><h2>申請した内容</h2>' + profileHtml(me.profile) + '</div>';
  if (me.state === 'pending') html += '<div class="notice-box">承認の連絡は届きません。数日後に、この画面を開き直してご確認ください。</div><div class="btns"><button class="btn" id="rl">承認されたか確認する</button><button class="btn ghost" id="ed">申請内容を修正する</button></div>';
  if (me.state === 'rejected') html += '<div class="card" style="border:2px solid #e9b6b6"><p style="margin:0 0 10px;font-size:18px;line-height:1.7;font-weight:700">「絶対に会員になっているはず」などの場合は、フォームから問い合わせをお願いします。</p><button class="btn" id="rjform">問い合わせフォームを開く</button><p class="small" style="margin:8px 0 0;word-break:break-all">フォームリンク: ' + esc(REJ_FORM_) + '</p></div><div class="notice-box">※マンション住まいの方などは、住所にマンション名の記載がないと、判定に影響します。</div><div class="btns"><button class="btn" id="ed">もう一度登録する</button></div>';
  if (me.state === 'suspended' && me.selfPaused) html += '<div class="btns"><button class="btn" id="rsm">再開する</button></div>';
  else if (me.state === 'removed' && me.selfClosed) html += '<div class="btns"><button class="btn" id="rg">もう一度登録する</button></div>';
  else if (me.state === 'suspended' || me.state === 'removed') html += '<div class="btns"><button class="btn ghost" id="rl">もう一度確認する</button></div>';
  setView('<div class="hero"><div class="brand">HAMADAYAMA</div><h1>浜田山町会</h1><div class="sub">LINE会員</div></div><div class="pad sheet">' + html + '</div>');
  var rl = $('#rl'), ed = $('#ed'), rg = $('#rg'), rjf = $('#rjform'); if (rjf) rjf.onclick = function () { openExternal(REJ_FORM_); };
  if (rg) rg.onclick = function () { formView(S.me.profile, false); };
  var rsm = $('#rsm'); if (rsm) rsm.onclick = function () { rsm.disabled = true; api('account_resume').then(function () { return loadMe(); }).then(function () { toast('会員証を再開しました'); route(); }).catch(function (e) { rsm.disabled = false; toast(e.message); }); };
  if (rl) rl.onclick = function () { rl.disabled = true; loadMe(true).then(function () { if (S.me.state === 'approved') route(); else { statusView(); toast('まだ承認待ちです'); } }).catch(function (e) { rl.disabled = false; toast(e.message); }); };
  if (ed) ed.onclick = function () { formView(S.me.profile, true); };
}

/* ---------- ホーム ---------- */
function disKindText(k) {
  if (!k) return '';
  if (/^震度/.test(k)) return k + 'の地震です。';
  var m = /^大雨 (.+)$/.exec(k); if (m) return '大雨(' + m[1] + ')です。';
  return k === 'その他' ? '' : k + 'です。';
}
function heroNotes(me) {
  var b = me.badges || {}, n = [], sa = b.sched_ask;
  if (me.disaster && me.drill) n.push({ k: 'help', t: '防災訓練中です。<br>助け合いがデモモードで使えます。', l: '助け合い' });
  else if (me.disaster) n.push({ k: 'help', t: (disKindText(me.disasterKind) ? esc(disKindText(me.disasterKind)) + '<br>' : '') + '災害モードが発動しています。<br>身の安全を第一にしてください。', l: '助け合い' });
  (me.tasks || []).forEach(function (x) { n.unshift({ k: x.key, t: 'あなたにタスクがあります<br>(' + esc(x.title) + ')', l: x.title }); });
  if (me.notifN > 0) n.push({ k: 'a_approve', red: 1, t: '承認待ちの申請が ' + me.notifN + '件 あります。<br>確認してください。', l: '承認申請' });
  var mUn = mailUnseen_(), evU = mUn ? +b.evn || 0 : 0;
  if (evU > 0) n.push({ k: 'mail', t: 'イベントのお知らせ通知です。<br>チャットで確認してください。', l: 'チャット' });
  if (mUn - evU > 0) n.push({ k: 'mail', t: 'チャットに通知がきてます。<br>確認してください。', l: 'チャット' });
  if (+b.dashboard > 0) n.push({ k: 'dashboard', t: '掲示板に新しいお知らせがあります。', l: '掲示板・口コミ' });
  if (+b.o_kuchi > 0) n.push({ k: 'o_kuchi', red: 1, t: '口コミが入りました(' + (+b.o_kuchi) + '件)。<br>「各種口コミ」で読めます。', l: '各種口コミ' });
  if (+b.helpTask > 0) n.push({ k: 'help', tab: 'task', t: '助け合いの「あなたへのタスク」が ' + (+b.helpTask) + '件 あります。<br>終わったら「完了」を押してください。', l: '助け合い' });
  var hnN = tbOf('help') - (+b.helpTask || 0);   // 見たら消える
  if (hnN > 0 && !me.drill) n.push({ k: 'help', t: '助け合いに新しい募集・通知がきてます。<br>確認してください。', l: '助け合い' });
  if (hnN > 0 && me.drill) n.push({ k: 'help', t: '助け合い(訓練)に通知がきてます。<br>確認してください。', l: '助け合い' });
  if (+b.board > 0) n.push({ k: 'board', t: 'あなたのつぶやきに返信がきてます。<br>確認してください。', l: 'つぶやき' });
  if (sa && sa.n) n.push({ k: 'o_sched', t: '役員予定が' + (sa.days <= 0 ? '今日' : sa.days === 1 ? '明日' : sa.days + '日後') + 'にあります。<br>参加の表明ご協力お願いします。', l: '役員予定表' });
  var tq = (b.sched_tag || []).map(function (e) {
    var md = parseInt(e.date.slice(5, 7), 10) + '/' + parseInt(e.date.slice(8, 10), 10) + '(' + e.dow + ')';
    return '<div class="hq" data-sid="' + esc(e.id) + '"><div class="hqt">' + md + ' ' + esc(e.title) + 'は、出席可能ですか?<small style="display:block;font-weight:600;font-size:12px;opacity:.7">(役員・管理者の確認です。対象外もえらべます)</small></div><div class="hqb"><button type="button" class="hqy" data-sans="参加">参加</button><button type="button" class="hqy" data-sans="不参加">不参加</button><button type="button" class="hqy" data-sans="対象外">対象外</button></div></div>';
  }).join('');
  var cmd = new Date(), cmv = (cmd.getMonth() + 1) * 100 + cmd.getDate();
  // おえかき: 「年間お題大賞」(月ごとのお題)と「一筆書きコンクール年間大賞」(12月)のお知らせ。1回開いたら消える
  var dsn = lsGet_('hmtDrSeen', {}), dY = cmd.getFullYear(), dM = cmd.getMonth() + 1;
  var dEv = [['oshogatsu', 'お正月', 1], ['setsubun', '節分', 2], ['valentine', 'バレンタイン', 2], ['hinamatsuri', 'ひな祭り', 3], ['kodomo', 'こどもの日', 5], ['haha', '母の日', 5], ['chichi', '父の日', 6], ['keirou', '敬老の日', 9], ['sports', 'スポーツの日', 10], ['halloween', 'ハロウィン', 10], ['xmas', 'クリスマス', 12]].filter(function (x) { return x[2] === dM; });
  if (dEv.length && !dsn['e' + dY + '-' + dM]) n.push({ k: 'tips', t: '年間お題大賞 ' + dEv.map(function (x) { return esc(x[1]); }).join('・') + ' の絵を募集中!<br>ひとりでかいて、出品できます。', l: 'ゲーム', go: dEv.length === 1 ? 'free:' + dEv[0][0] : 'contest', sk: 'e' + dY + '-' + dM });
  var dPh = cmv >= 1201 && cmv <= 1214 ? 'submit' : cmv >= 1215 && cmv <= 1225 ? 'vote' : cmv >= 1226 && cmv <= 1231 ? 'result' : '';
  if (dPh && !dsn['c' + dY + dPh]) n.push({ k: 'tips', t: '一筆書きコンクール年間大賞 ' + (dPh === 'submit' ? '出品受付中!<br>おえかきゲームの「みんなのコンクール」から出品できます。' : dPh === 'vote' ? '投票受付中!<br>おえかきゲームから投票できます。' : '結果発表!<br>おえかきゲームで見られます。'), l: 'ゲーム', go: 'top', sk: 'c' + dY + dPh });
  return n.length || tq ? '<div class="hnotes">' + tq + n.map(function (x) { return '<button class="hn' + (x.red ? ' ntred' : '') + '" data-hk="' + x.k + '"' + (x.tab ? ' data-ht="' + x.tab + '"' : '') + (x.go ? ' data-hg="' + x.go + '"' : '') + (x.sk ? ' data-hs="' + x.sk + '"' : '') + ' aria-label="' + esc(x.l) + 'を開く"><span class="hnt">' + x.t + '</span><span class="hni">' + svg(x.k) + '<small>' + esc(x.l) + '</small></span></button>'; }).join('') + '</div>' : '';
}
var GD_ = { on: false, pick: null };
try { GD_.on = localStorage.getItem('hmtGuide') === '1'; } catch (e) { /* 保存できなくても動く */ }
var START_MSG_ = '登録ありがとうございます!\nまずは、ボタンを触ってみましょう!\n\n天気を見たり、\n町会ブログを見てもいいですね。\n\nわからなくなったら、一度LINEを終了して、\nもう一度入り直せば大丈夫ですよ。\nこわれたりすることはありません!\n\n慣れてきたら、\nゲームはどうでしょう。\nガイドONでやれば、きっと操作できます。\n一緒に楽しみましょう。\n\nさあ、どこから行きましょうか。';
var REC_ = [['天気', 'weather', 'weather'], ['ブログ', 'blog', 'blog'], ['防災情報', 'bosai', 'suginami'], ['掲示板・口コミ', 'board', 'dashboard'], ['ゲーム', 'game', 'tips'], ['イベント申込者の登録', 'evreg', 'event']];
function recHtml(attr) {
  var has = {}; ((S.me && S.me.menu) || []).forEach(function (m) { has[m.key] = 1; });
  var b = REC_.filter(function (r) { return has[r[2]]; }).map(function (r) { return '<button type="button" class="gdw" ' + attr + '="' + r[1] + '">' + esc(r[0]) + '</button>'; }).join('');
  return b ? '<div class="gdh" style="border:0;padding-top:0">あなたにおすすめ</div><div class="gdg">' + b + '</div>' : '';
}
var GM_ = [   // 1段目: メニュー → 2段目: したいこと → ガイドスタート
  ['card', '会員証', [['見たい(QRコードを出す)', 'card'], ['編集したい', 'cardedit'], ['削除(LINE会員登録の解除)', 'carddel']]],
  ['dashboard', '掲示板・口コミ', [['情報を見たい', 'board'], ['口コミ・ご意見を出したい', 'tweetbox']]],
  ['flyer', 'イベントチラシ', [['チラシを見たい', 'flyer']]],
  ['board', 'つぶやき', [['見たい', 'tweetlook'], ['投稿したい', 'tweetnew'], ['言葉で探したい(自分・3丁目)', 'tweetfind']]],
  ['mail', 'チャット', [['役員に連絡したい(新規作成)', 'chat'], ['使い方を質問したい(ロボット)', 'chatai']]],
  ['event', 'イベント', [['祭礼に申し込みたい', 'evfest'], ['祭礼をキャンセルしたい', 'evfestx'], ['演芸会に申し込みたい', 'evengei'], ['演芸会をキャンセルしたい', 'evgeix'], ['申し込み状況を見たい', 'evstat']]],
  ['help', '助け合い', [['探したい(見てみる)', 'helplook'], ['募集したい', 'helprec']]],
  ['supporter', 'サポーター募集', [['探したい(見てみる)', 'suplook'], ['やってみたい', 'supdo']]],
  ['headchg', '回覧元変更', [['変更したい', 'headchg']]],
  ['suginami', '防災情報', [['情報を見たい', 'bosai']]],
  ['weather', '天気', [['情報を見たい', 'weather']]],
  ['tips', 'ゲーム', [['ゲームで遊びたい', 'gplay'], ['ゲームを探したい(名前・履歴・種類)', 'gfind'], ['ゲームの名前を変えたい', 'gname'], ['「作ってみよう」で遊びたい', 'gmake']]],
  ['blog', '町会ブログ', [['見たい', 'blog']]],
  ['o_roster', '会員検索', [['会員を検索したい', 'm_o_roster']]],
  ['o_circ', '回覧元', [['見る', 'o_circ'], ['変更', 'o_circchg']]],
  ['o_sched', '予定', [['役員の予定を見たい', 'm_o_sched']]],
  ['o_kuchi', '各種口コミ', [['口コミを見たい', 'm_o_kuchi']]],
  ['a_num', '数値管理', [['数字を見たい・直したい', 'm_a_num']]],
  ['a_paper', '演芸会紙申込登録', [['紙の申込を登録したい', 'm_a_paper']]]
];
var GOFF_ = [['o_sched', '役員の予定を見たい'], ['o_circ', '回覧元を見たい'], ['headchg', '回覧元を変更したい'], ['o_roster', '会員情報を見たい(会員検索)'], ['o_report', '事業報告・計画を記載したい'], ['o_mama', 'スナックママの部屋に行きたい'], ['o_supporter', 'サポーターの募集をしたい'], ['o_summary', '集計結果を見たい'], ['o_kanban', '捨て看板を依頼したい'], ['o_sokai', '総会資料を見たい'], ['o_kuchi', '各種口コミを見たい']];
var GDESC_ = { o_unpaid: '未納の方を確認したい', o_checkin: 'QRを読み取りたい', o_desk: 'QR受付画面を開きたい', a_sched: '予定を登録したい', a_image: '画像をアップしたい', a_disaster: '災害モードを切りかえたい', a_notice: '掲示板を更新したい', a_mama: 'ママ管理を開きたい', a_approve: '登録申請を承認したい', a_store: '書類を格納したい', a_flyer: 'イベントチラシを登録したい', a_event: 'イベント登録を設定したい', a_admin: '管理システムを開きたい' };
function gdMenuTour(k) {
  var id = 'm_' + k, lab = LABEL[k] || k;
  if (!TOURS_[id]) TOURS_[id] = { t: '', home: 1, steps: [{ sel: '.tile[data-k="' + k + '"]', say: 'この「' + lab + '」を押します' }] };
  return id;
}
var GDKW_ = { flyer: 'イベントチラシ チラシ ちらし イベント 行事 お知らせ ポスター', card: '会員証 カード QR', cardedit: '会員証 編集 直す 変更 登録内容', carddel: '会員証 削除 解除 登録解除 やめる 退会', board: '掲示板 お知らせ', tweetlook: 'ツイート つぶやき 投稿 見る', tweetnew: 'ツイート つぶやき 投稿 書く つぶやき', chat: 'チャット 連絡 メッセージ 役員 新規', chatai: 'チャット ロボット 質問 使い方', evfest: 'イベント 祭礼 お祭り 申込 申し込み', evfestx: 'イベント 祭礼 キャンセル 取り消し 取消', evengei: 'イベント 演芸会 申込 申し込み', evgeix: 'イベント 演芸会 キャンセル 取り消し 取消', evstat: 'イベント 申し込み状況 申込状況 確認', helplook: '助け合い 見る 災害', helprec: '助け合い 募集 災害', suplook: 'サポーター 募集 見る', supdo: 'サポーター やってみたい 申込 申し込み ボランティア', headchg: '回覧元 変更 組長', bosai: '防災 杉並 災害', weather: '天気 予報 雨', blog: 'ブログ 町会', gplay: 'ゲーム 遊ぶ 遊びたい トランプ 神経衰弱 ババ抜き 7並べ ポーカー カルタ ソリティア', gdoff: 'ガイド 終了 やめる 終わる OFF オフ 消す', o_roster: '会員 検索 名簿 情報', o_circ: '回覧元 検索 見る', o_gift: '商品券 対象 回覧元', o_unpaid: '未納 会費 納入', o_sched: '役員 予定 スケジュール', o_kanban: '捨て看板 依頼 看板', o_report: '事業報告 事業計画 提出', o_supporter: 'サポーター 募集', m_o_sokai: '総会 資料 出席者 出席者数 委任状', o_summary: '集計 結果', o_mama: 'スナック ママ 部屋' };
GDKW_.gfind = 'ゲーム 探す 検索 履歴 前回 さいきん 種類 カード ボード パズル タグ 一覧 スライド'; GDKW_.gname = 'ゲーム名 名前 ニックネーム 変更 ランキング'; GDKW_.gmake = '作ってみよう つくってみよう 料理 スライム シャボン玉 材料 レベル タイムアタック はかる';
GDKW_.tweetbox = '口コミ クチコミ 投稿BOX 投稿ボックス お手紙 ポスト ご意見 感想 ★ 星 評価 ピラティス 祭礼 演芸会 コンサート ヒーローショー 匿名 イベントの口コミ';
GDKW_.m_o_kuchi = '口コミ クチコミ 各種口コミ 感想 ご意見 ★ 星 評価 ピラティス 全体 イベント 参加人数 開催日 光る 点滅 通知';
GDKW_.m_a_num = '数値 数値管理 数字 集計 人数 追加 編集 手動 自動';
GDKW_.m_a_paper = '紙申込 紙の申込 演芸会 申込書 写真 班 格納書類 登録 引換券';
function gdIndex() {
  var has = {}, L = []; S.me.menu.forEach(function (m) { has[m.key] = 1; });
  GM_.forEach(function (m) { if (!has[m[0]]) return; m[2].forEach(function (w) { L.push([m[1] + ':' + w[0], w[1], (GDKW_[w[1]] || '') + ' ' + m[1] + ' ' + tagList_(m[0]).join(' ')]); }); });
  L.push(['何からやればいいかわからない', '__start', '何から はじめて 初めて 最初 わからない 登録したけど']); L.push(['ガイドの終了方法', 'gdoff', GDKW_.gdoff]); L.push(['設定(ボタンの並べ替え・非表示・色・★)', 'tset', '設定 並べ替え 非表示 隠す 消す いらない 色 枠 ★ クイック 行き先 ショートカット 停止 削除 編集 好み 自分用']); L.push(['チャットの見かた(未読・長押し・ロック)', 'chatlong', 'チャット 一覧 未読 長押し ロック クローズ 返信済 ピン留め ママ 転送 既読']); L.push(['つぶやきを言葉で探す', 'tweetfind', 'つぶやき 検索 探す さがす 言葉 もくもく 雲']); L.push(['ショートカット(上のボタン)の登録・削除', 'scut', 'ショートカット 簡易ボタン 上のボタン 他の画面 お好みボタン お気に入り 前回 ホーム 登録 削除 ＋ ✏️']);
  if (isOfficer()) [['o_roster', '会員を検索', 'o_roster'], ['o_circ', '回覧元を検索', 'o_circ'], ['o_gift', '商品券対象者を知りたい', 'o_circ'], ['o_unpaid', '未納者を知りたい', 'o_unpaid'], ['o_sched', '役員の予定', 'o_sched'], ['o_kanban', '捨て看板を依頼したい', 'o_kanban'], ['o_report', '事業報告・計画提出', 'o_report'], ['o_supporter', 'サポーター募集(役員)', 'o_supporter'], ['o_sokai', '総会', 'o_sokai'], ['o_summary', '集計結果', 'o_summary'], ['o_mama', 'スナックママの部屋に行く', 'o_mama'], ['o_kuchi', '各種口コミを見たい', 'o_kuchi'], ['a_num', '数値管理(数字を見る・直す)', 'a_num'], ['a_paper', '演芸会の紙申込を登録したい', 'a_paper']].forEach(function (x) {
    if (!has[x[2]]) return; var id = x[0] === 'o_gift' ? 'o_gift' : gdMenuTour(x[0]); L.push([x[1] + '(役員)', id, (GDKW_[id === 'm_o_sokai' ? 'm_o_sokai' : x[0]] || '') + ' ' + tagList_(x[0] === 'o_gift' ? 'o_circ' : x[0]).join(' ')]);
  });
  return L;
}
function gdNorm(t) { return String(t || '').normalize('NFKC').toLowerCase().replace(/[\s、。,.・!?!?「」()()]+/g, ''); }
function hardRefresh() {
  var urls = [location.pathname.split('?')[0]].concat(Array.prototype.map.call(document.querySelectorAll('script[src]'), function (x) { return x.getAttribute('src'); }));
  toast('最新の画面を取りに行っています…');
  Promise.all(urls.map(function (u) { return fetch(u, { cache: 'reload' }).catch(function () { return null; }); })).then(function () { location.reload(); }, function () { location.reload(); });
}
function gdSearchInit() {
  var q = $('#gdq'), box = $('#gdres'); if (!q || !box) return;
  q.oninput = function () {
    var parts = String(q.value).replace(/[#＃、,]/g, ' ').split(/[\s\u3000]+/).map(gdNorm).filter(Boolean); if (!parts.length) { box.innerHTML = ''; return; }
    var qs = [], i; parts.forEach(function (w) { w = w.replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 96); }); if (w.length < 2) qs.push(w); else for (i = 0; i < w.length - 1; i++) qs.push(w.substr(i, 2)); });
    var need = Math.max(1, Math.ceil(qs.length * 0.5)), res = [];
    gdIndex().forEach(function (e) {
      var hay = gdNorm(String(e[0] + ' ' + e[2]).replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 96); })), sc = 0; qs.forEach(function (g) { if (hay.indexOf(g) >= 0) sc++; });
      if (sc >= need) res.push([sc, e]);
    });
    res.sort(function (a, b) { return b[0] - a[0]; });
    box.innerHTML = res.length ? '<div class="gdo" style="margin:0 0 4px">これでしょうか?(押すとガイドがはじまります)</div>' + res.slice(0, 6).map(function (r) { var id = r[1][1]; return '<button type="button" class="gdw" ' + (id === '__start' ? 'data-gpick="__start"' : 'data-gtour="' + id + '"') + '>' + esc(r[1][0]) + '</button>'; }).join('') : '<div class="gdo">見つかりませんでした。ことばを変えるか、下のボタンから選んでください。(「チャット」の「操作質問」で、ロボットに質問もできます)</div>';
    Array.prototype.forEach.call(box.querySelectorAll('[data-gtour]'), function (b) { b.onclick = function () { tourStart(b.dataset.gtour); }; });
    Array.prototype.forEach.call(box.querySelectorAll('[data-gpick]'), function (b) { b.onclick = function () { GD_.pick = b.dataset.gpick || null; tourStop(true); homeView(); }; });
  };
}
/* ---- 画面チュートリアル: ホームのボタンを、1つずつ 自動で説明する(「ストップ」で止められる) ---- */
var ALLDESC_ = {
  card: 'あなたの会員証です。\nイベント時には引換券の代わりとなります',
  dashboard: '町会からのお知らせ・掲示板・口コミです。\n町会の最新情報が見られます。イベントの口コミや町会へのご意見は、ここの青い吹き出し「投稿BOX」からお手紙で出せます',
  mail: '役員とのチャットです。\n連絡・相談や、使い方をロボットに質問できます',
  event: '祭礼・演芸会などの申し込みをするところです。\n申し込み・キャンセル・状況の確認ができます',
  flyer: 'イベントのチラシを見るところです。\n新しいチラシがあると、ボタンが薄い赤になります',
  help: '町会の助け合いの掲示です。\n手伝ってほしいこと・手伝えることを探したり、募集したりできます',
  suginami: '杉並区の防災情報です。\n災害に備えたいとき、避難情報を見たいときに',
  weather: '浜田山の天気です。\n今日や週間の天気が見られます',
  tips: 'クイズ・カード・パズルなどで遊べるゲームです。\n歴史推理もここにあります',
  blog: '町会ブログです。\n町会の活動の様子が読めます',
  board: 'つぶやき(ひとこと投稿)です。\n会員どうしのひとことが、雲の形で並びます。タップすると、ふくらんで全文が読めます。\n投稿から1日たつと、雲は渦をまいて消えます。\n(イベントの口コミ・町会へのご意見は、「掲示板・口コミ」の「投稿BOX」から、お手紙で出せます)',
  headchg: '回覧元(班の代表者)が替わったことを知らせるところです',
  supporter: 'サポーター募集です。\n町会のお手伝いを探したり、やってみたりできます',
  o_supporter: 'お手伝い(サポーター)の募集を出すところです。\n応募してくれた方も見られます',
  o_mama: '役員用の、スナックママの部屋です',
  o_sched: '役員の予定です。\n役員会などの日程が見られます',
  o_report: '事業報告・計画を記載・提出するところです',
  o_sokai: '総会の資料を見たり、当日の出席者数を入れたりするところです',
  o_kanban: '捨て看板の依頼を出すところです',
  o_kuchi: 'イベントの口コミ・町会へのご意見を、年ごとに読みます。参加人数もわかります',
  o_summary: '会員人数・回覧元・商品券などの集計です',
  o_unpaid: '未納の方を確認するところです',
  o_circ: '今の回覧元を見たり、検索・変更したりするところです。\n商品券の対象も分かります',
  o_roster: '会員を名前・住所などで探して、情報を見るところです',
  o_checkin: '会員証のQRを読み取って、受付や来場を記録するところです',
  o_desk: '大きな画面で受付を進める「QR受付画面」です',
  a_num: '会員数・イベントの人数などの数字を、まとめて見る・直す・追加するところです', a_paper: '紙の演芸会申込書を写真に撮って、申込を登録するところです',
  a_admin: '管理システムを開きます', a_disaster: '災害モードを切りかえます', a_image: '画像をアップします(歴史推理など)', a_notice: '掲示板に載せるお知らせを更新します', a_mama: 'ママの利用者・通知を管理します', a_approve: 'LINE会員の登録申請を承認します', a_store: '書類を回覧元別・会員別に格納します', a_flyer: 'イベントチラシを登録します', a_event: 'イベント登録(イベント日・予約の受付)を設定します', a_sched: '予定を登録します'
};
var ALLSPD_ = [0.5, 1, 1.5, 2, 3];
/** 「詳しいガイドを見たい」: そのメニューの、くわしいガイドへ */
function gdAllMore_(k) {
  var has = false; GM_.forEach(function (m) { if (m[0] === k) has = true; });
  tourStop(true); GD_.on = true; try { localStorage.setItem('hmtGuide', '1'); } catch (e) { /* なくても動く */ }
  if (has) { GD_.pick = k; if ((location.hash || '#') === '#' || location.hash === '#home') homeView(); else go('home'); }
  else tourStart(gdMenuTour(k));
}
function gdAllStart_() {
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.tile[data-k]')).filter(function (t) { return t.style.display !== 'none' && !/^a_/.test(t.dataset.k); }), last = '';
  var steps = [{ sel: '.gsec', next: 1, ms: 9000, dock: 'top', title: '画面ボタンの説明', say: 'ホームのボタンを、ひとつずつ ご説明します。\n自動で動きますが、動きが早ければ「ストップ」してください。\n遅いと感じたら、手動で「次へ」を押してください。\n「倍速」のボタンで、速さを変えられます。' }];
  var NAVSAY_ = 'ホーム以外の画面では、上にこのボタンが出ます。\n・「前回」: ひとつ前に見ていた画面にもどります\n・「＋」: よく使うボタンを置けます(アクセスの多い順に自動で置くこともできます)\n・「✏️」: 前回やボタンの入れかえ・削除ができます\n・「ホーム」: いつでもホームにもどります';
  steps.push({ sel: '.hero', next: 1, ms: 8000, title: 'いちばん上', say: 'あなたのお名前と、ステータス(会員・役員など)です。\n名前の横のアイコンを押すと、アイコンを変えられます。' });
  if (document.querySelector('.hnotes')) steps.push({ sel: '.hnotes', next: 1, ms: 8000, title: 'お知らせの枠', say: '災害・チャットの通知・役員予定・タスクなど、今のお知らせが出ます。\n押すと、その画面が開きます。' });
  steps.push({ sel: function () { var d = document.getElementById('navdemo'); if (!d) { d = document.createElement('div'); d.id = 'navdemo'; d.style.cssText = 'margin:10px 16px;padding:8px 10px;border-radius:12px;background:#fff;border:1.5px solid var(--line);display:flex;justify-content:flex-end;pointer-events:none'; d.innerHTML = navHtml_().replace('id="hnav"', ''); var hr = document.querySelector('.hero'); if (hr && hr.parentNode) hr.parentNode.insertBefore(d, hr.nextSibling); } return d; }, next: 1, ms: 14000, title: '上のボタン(ほかの画面)', say: NAVSAY_ });
  var heads = { officer: 'ここからは「役員専用」のメニューです。', admin: 'ここからは「管理者専用」のメニューです。' };
  tiles.forEach(function (t) {
    var k = t.dataset.k, sec = t.classList.contains('officer') ? 'officer' : /^a_/.test(k) ? 'admin' : 'common', desc = ALLDESC_[k] || 'ここから「' + (LABEL[k] || k) + '」の画面が開きます', say = desc;
    if (sec !== last && heads[sec]) desc = heads[sec] + '\n' + desc;
    last = sec; steps.push({ sel: '.tile[data-k="' + k + '"]', next: 1, dock: 'top', ms: Math.min(14000, 4500 + desc.length * 130), noact: '.tile', noactMsg: '説明中は、ボタンは押せません。「ストップ」か「説明を終わる」を押してください', title: LABEL[k] || k, say: desc, tags: tagList_(k), more: k });
  });
  TOURS_.allmenu = { t: '', home: 1, auto: 1, compact: 1, fin: { say: 'ボタンの説明は以上です。\n気になるボタンを押して、使ってみてください', btn: '説明を終わる', other: '別のガイドをする' }, steps: steps };
  tourStart('allmenu');
}
function lastScr_() { var l = S.lastH || ''; if (!l) { try { l = localStorage.getItem('hmtLast') || ''; } catch (e) { l = ''; } } return /^[A-Za-z0-9_\-\/%]+$/.test(l) ? l : ''; }
function gdPanel() {
  var me = S.me, has = {}; me.menu.forEach(function (m) { has[m.key] = 1; });
  var wish = function (t, tour) { return '<button type="button" class="gdw" data-gtour="' + tour + '">' + esc(t) + '</button>'; }, h = '<div class="gdp">';
  var pk = GD_.pick, M = null;
  if (pk === '__start') return '<div class="gdp">' + mBubble({ mine: false, icon: '🤖', name: 'AIの案内', date: '', body: START_MSG_ }) + recHtml('data-gtour') + '<button type="button" class="gdw back" data-gpick="">メニュー選びにもどる</button></div>'; GM_.forEach(function (m) { if (m[0] === pk && has[m[0]]) M = m; });
  if (M) {
    h += '<div class="gdq">「' + esc(M[1]) + '」で、したいことを選んでください</div><div class="gdg">' + M[2].map(function (w) { return wish(w[0], w[1]); }).join('') + '</div><button type="button" class="gdw back" data-gpick="">メニュー選びにもどる</button>';
  } else {
    var gm = {}; GM_.forEach(function (m) { gm[m[0]] = m; });
    var ord = ['card', 'dashboard', 'flyer', 'board', 'mail', 'event', 'help', 'supporter', 'headchg', 'suginami', 'weather', 'blog', 'tips'];
    var chip = function (t, attr) { return '<button type="button" class="gdw s" ' + attr + '>' + esc(t) + '</button>'; };
    var pickChip = function (k) { return gm[k] && has[k] ? chip(gm[k][1], 'data-gpick="' + k + '"') : ''; };
    var menus = '<div class="gdc">' + chip('何からやればいいかわからない', 'data-gpick="__start"').replace('gdw s', 'gdw s ai') + chip('ガイドの終了方法', 'data-gtour="gdoff"').replace('gdw s', 'gdw s rd') + '</div><div class="gdc">' + ord.map(pickChip).join('') + '</div>';
    var staff = isOfficer();
    h += '<div class="gdt">🤖 私がガイドします</div><div class="gdo" style="margin:6px 0 6px">全体の説明は［画面ボタンの説明］から</div><div style="margin:0 0 8px"><button type="button" id="gdall" class="gdb on">画面ボタンの説明</button></div><div class="gdo">下のボタンまたは検索窓からでもガイドします<br>さあ一緒にやってみましょう！</div>' +
      '<div class="gdh0">よくガイドするタグ</div><div class="gdc">' + (isOfficer() ? ['o_roster', 'o_circ', 'o_sched'] : ['card', 'event', 'tips']).map(pickChip).join('') + '</div>' +
      '<div class="gdh0">テキストで検索</div><input id="gdq" class="gdin" type="search" maxlength="40" placeholder="🔍 ここに知りたいことを入力" autocomplete="off" aria-label="知りたいことを入力"><div class="gdo" style="margin:4px 0 0">例)会員証を編集・イベント申込 など</div><div id="gdres"></div>' +
      '<div class="gdh0">ボタンから検索</div>' +
      (staff ? '<details class="gdd" open><summary>ガイドできる内容</summary>' + menus + '</details>' : '<div class="gdh1">ガイドできる内容</div>' + menus);
    if (staff) {
      var og = [[['o_roster', '会員を検索'], ['o_circ', '回覧元を検索'], ['headchg', '回覧元を変更したい']], [['o_unpaid', '未納者を知りたい'], ['o_gift', '商品券対象者を知りたい', 'o_circ']], [['o_sched', '役員の予定'], ['o_kanban', '捨て看板を依頼したい']], [['o_report', '事業報告・計画提出'], ['o_supporter', 'サポーター募集']], [['o_sokai', '総会'], ['o_summary', '集計結果'], ['o_mama', 'スナックママの部屋に行く']], [['o_kuchi', '各種口コミを見たい'], ['a_num', '数値を見たい・直したい'], ['a_paper', '演芸会の紙申込を登録したい']]];
      var ohtml = og.map(function (row) {
        var c = row.filter(function (x) { return has[x[2] || x[0]]; }).map(function (x) { return chip(x[1], 'data-gtour="' + (x[0] === 'o_gift' ? x[0] : x[0] === 'headchg' ? 'o_circchg' : gdMenuTour(x[0])) + '"'); }).join('');
        return c ? '<div class="gdc">' + c + '</div>' : '';
      }).join('');
      if (ohtml) h += '<details class="gdd"><summary>役員専用</summary>' + ohtml + '</details>';
    }
    h += '<div class="gdo" style="margin:10px 0 0">(「チャット」の「操作質問」で、ロボットに質問もできます)</div>';
  }
  return h + '</div>';
}
/** イベント日〜1週間、「掲示板・口コミ」ボタンを光らせる。いちど開いたら(その期間は)止める */
function kcSeen(v) { try { if (v === undefined) return localStorage.getItem('kc_seen') || ''; localStorage.setItem('kc_seen', v); } catch (e) { return ''; } return ''; }
function glSeen(k, v) { try { var o = JSON.parse(localStorage.getItem('gl_seen') || '{}'); if (v === undefined) return o[k] || ''; o[k] = v; localStorage.setItem('gl_seen', JSON.stringify(o)); } catch (e) { /* 覚えられなくても動く */ } return ''; }
/* 光るボタン: 赤=お知らせ(口コミ・チャット・チラシ・承認) / 青=事業報告 / 黄=イベント申込。開くと消えるもの・やることが終わると消えるもの */
function glowSig_(m) { if (!m) return null; var k = m.key;
  if (k === 'mail') { var n = badgeOf('mail'); return n > 0 ? { c: '', sig: 'n' + n } : null; }
  if (k === 'help') { var hn = badgeOf('help') - (+(S.me && S.me.badges && S.me.badges.helpTask) || 0); return hn > 0 && m.ready ? { c: '', sig: 'n' + hn } : null; }
  if (m.gl && m.gl.c) return { c: m.gl.c, sig: m.gl.sig || '' };
  return null; }
function kcGlow(m) {
  if (!m) return ''; var k = m.key;
  if (k === 'o_kuchi') return badgeOf('o_kuchi') > 0 ? ' glow' : '';
  if (k === 'dashboard') return m.glow && kcSeen() !== m.glow ? ' glow' : '';
  if (k === 'flyer' || k === 'a_approve') return m.hot ? ' glow' : '';
  var g = glowSig_(m); if (!g) return ''; if (g.sig && glSeen(k) === g.sig) return '';
  return ' glow' + (g.c ? ' g' + g.c : '');
}
function glMark_(k) { var m = (S.me.menu || []).filter(function (x) { return x.key === k; })[0], g = glowSig_(m); if (g && g.sig) glSeen(k, g.sig); }
/** ボタンの「設定」: 見せない・並べ替え・クイック操作(この端末に保存) */
function tpGet_(k, def) { try { var v = JSON.parse(localStorage.getItem('hmd_tp_' + k) || 'null'); return v == null ? def : v; } catch (e) { return def; } }
function tpSet_(k, v) { try { localStorage.setItem('hmd_tp_' + k, JSON.stringify(v)); } catch (e) { toast('この端末では設定を保存できませんでした'); } if (k === 'hide' || k === 'quick' || k === 'style') setTimeout(trkFlush_, 2500); }
/* ボタンの利用(押した回数・非表示・★・ショートカット)を、管理システムの「分析」用に送る。個人が分かる形では保存されません */
var trkBusy_ = false;
function trkAdd_(k) { try { var b = lsGet_('hmd_trk', {}); b[k] = (b[k] || 0) + 1; lsSet_('hmd_trk', b); } catch (e) { /* 数えられなくても動く */ } }
function trkFlush_() {
  try {
    if (trkBusy_ || !S.me || S.me.state !== 'approved') return;
    var b = lsGet_('hmd_trk', {}), st = tpGet_('style', {}), sc = [];
    Object.keys(st).forEach(function (k) { if (st[k] && st[k].to && st[k].to !== k && sc.indexOf(st[k].to) < 0) sc.push(st[k].to); });
    var prefs = { hide: tpGet_('hide', []), quick: tpGet_('quick', []), sc: sc }, ps = JSON.stringify(prefs), req = {};
    if (Object.keys(b).length) req.use = b;
    var ac = +lsGet_('hmd_acc', 0) || 0; if (ac) req.acc = ac;
    if (ps !== lsGet_('hmd_trk_ps', '')) req.prefs = prefs;
    if (!req.use && !req.prefs) return;
    trkBusy_ = true; if (req.use) lsSet_('hmd_trk', {}); if (req.acc) lsSet_('hmd_acc', 0);
    api('btn_report', req).then(function () { if (req.prefs) lsSet_('hmd_trk_ps', ps); trkBusy_ = false; }).catch(function () {
      try { if (req.acc) lsSet_('hmd_acc', (+lsGet_('hmd_acc', 0) || 0) + req.acc); if (req.use) { var c = lsGet_('hmd_trk', {}); Object.keys(req.use).forEach(function (k) { c[k] = (c[k] || 0) + req.use[k]; }); lsSet_('hmd_trk', c); } } catch (e) { /* 無視 */ }
      trkBusy_ = false;
    });
  } catch (e) { trkBusy_ = false; }
}
/* LINE(アプリ)を開いた回数: 開いたとき1回。しばらく(15分以上)閉じていて戻ったときも1回 */
function trkAcc_() { try { lsSet_('hmd_acc', (+lsGet_('hmd_acc', 0) || 0) + 1); } catch (e) { /* 数えられなくても動く */ } }
trkAcc_(); var trkHid_ = 0;
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') trkHid_ = Date.now(); else if (trkHid_ && Date.now() - trkHid_ > 15 * 60000) { trkHid_ = 0; trkAcc_(); } });
setInterval(trkFlush_, 60000); setTimeout(trkFlush_, 5000);
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') trkFlush_(); });

var TP_BG = ['', '#fde8e8', '#fdeedd', '#fff6cc', '#e3f4e0', '#dff1f7', '#e6e9fb', '#f1e4f7'], TP_BD = ['', '#e57373', '#f0a35e', '#e8c547', '#6fbf73', '#5bb5d1', '#7b8bd8', '#b27ac9'], TP_NM = ['ふつう', '赤', 'だいだい', '黄', '緑', '水色', '青', '紫'];
var XT_ = { x_profile: { lb: '会員証の編集', ic: 'card' }, x_stop: { lb: '会員の停止(管理システム)', ic: 'a_admin', admin: 1 } };
function tpStyle_(k) { var st = tpGet_('style', {})[k]; if (!st || (!st.bg && !st.bd)) return ''; return ' style="' + (st.bg ? 'background:' + st.bg + ';' : '') + (st.bd ? 'border:2px solid ' + st.bd + ';' : '') + '"'; }
function tpMenu_() { var me = S.me; return me.menu.filter(function (m) { return m.key !== 'mystery' && m.key !== 'tv' && LABEL[m.key]; }); }   // テレビ番組表のボタンは、やめました
function tpOrdered_(list) { var ord = tpGet_('order', []); return list.map(function (m, i) { var p = ord.indexOf(m.key); return { m: m, o: p < 0 ? 1000 + i : p }; }).sort(function (a, b) { return a.o - b.o; }).map(function (x) { return x.m; }); }
function homeView() {
  var me = S.me, sections = {}, order = [], tpHide = tpGet_('hide', []), tpQuick = tpGet_('quick', []);
  tpMenu_();
  tpOrdered_(me.menu).forEach(function (m) { if (m.key === 'mystery') return; /* 歴史推理は GAME の中にあります */ if (tpHide.indexOf(m.key) >= 0 && m.key !== 'a_admin') return; if (!sections[m.section]) { sections[m.section] = []; order.push(m.section); } sections[m.section].push(m); });
  order.sort(function (a, b) { return ['common', 'officer', 'admin'].indexOf(a) - ['common', 'officer', 'admin'].indexOf(b); });
  var html = '<div class="hero"><div class="brand">HAMADAYAMA</div><h1><button class="hav" id="hav" aria-label="アイコンを変える">' + av(me.icon, '', me.photo) + '</button>こんにちは、' + esc(me.profile.lineName) + 'さん</h1><div class="sub"><span class="chip role">' + esc(me.role) + '</span></div>' + heroNotes(me) + '</div><div class="pad sheet flat">' + (tpQuick.length && !GD_.on ? '<div class="qkrow" aria-label="クイック操作">' + tpQuick.map(function (k) { var q = me.menu.filter(function (m) { return m.key === k; })[0]; var xt = XT_[k]; if (xt) return (xt.admin && !me.menu.some(function (m) { return m.key === 'a_admin'; })) ? '' : '<button type="button" class="qk" data-k="' + k + '"' + tpStyle_(k) + '>' + svg(xt.ic) + '<span>' + esc(xt.lb) + '</span></button>'; return q && LABEL[k] ? '<button type="button" class="qk" data-k="' + k + '"' + tpStyle_(k) + '>' + (tbOf(k) ? '<b class="bdg' + bdgCls(k) + '">' + tbOf(k) + '</b>' : '') + svg(k) + '<span>' + esc(LABEL[k]) + '</span></button>' : ''; }).join('') + '</div>' : '') + '<div class="tsr"' + (GD_.on ? ' style="display:none"' : '') + '><input id="tgq" type="search" autocomplete="off" maxlength="60" placeholder="🔍 #タグで ボタンを探す(例: 引換券 祭礼)" aria-label="ハッシュタグでボタンを探す"><button type="button" id="tgx" class="sbtn" style="display:none">全部出す</button></div><div id="tgm" class="muted" role="status" style="margin:-4px 2px 10px;' + (GD_.on ? 'display:none' : '') + '"></div>';
  order.forEach(function (sec) {
    html += '<div class="sec' + (sec === 'common' ? ' gsec' : '') + '">' + SECTION[sec] + (sec === 'common' ? '<span style="display:flex;gap:6px;align-items:center">' + '<button type="button" id="gdlast" class="gdb" aria-label="前に開いていた画面にもどる">前回画面</button>' + '<button type="button" id="gdbtn" class="gdb' + (GD_.on ? ' on' : '') + '" aria-pressed="' + GD_.on + '">ガイド ' + (GD_.on ? 'ON' : 'OFF') + '</button><button type="button" id="tsetbtn" class="gdb" aria-label="ボタンの設定">設定</button></span>' : '') + '</div>' + (sec === 'common' && GD_.on ? gdPanel() : '') + '<div class="grid">' + sections[sec].map(function (m) {
      return '<button class="tile' + (m.ready ? '' : ' soon') + (sec === 'officer' ? ' officer' : '') + (m.hot ? ' hot' : '') + kcGlow(m) + '"' + tpStyle_(m.key) + ' data-k="' + m.key + '">' + (m.hot && m.urgent ? '<span class="tag urg">急募</span>' : '') + (m.ready ? '' : '<span class="tag">' + esc(m.note || '準備中') + '</span>') + (function (nn) { return nn ? '<b class="bdg' + bdgCls(m.key) + '">' + nn + '</b>' : ''; })(m.key === 'mail' ? mailUnseen_() : tbOf(m.key)) + svg(m.key) + '<span>' + esc(LABEL[m.key]) + '</span></button>';
    }).join('') + '</div>';
  });
  html += '</div><p class="small" style="text-align:center;margin:18px 0 0;opacity:.6">画面 20261202-14 / API ' + esc(me.apiVer || '(古い)') + '</p><p style="text-align:center;margin:6px 0 0"><button type="button" id="hrfr" class="sbtn" style="min-height:40px;padding:6px 14px">画面を最新にする</button></p><p class="small" style="text-align:center;margin:4px 0 0;opacity:.6">表示がおかしいときは、これを押してください</p><div style="height:28px"></div>';
  setView(html);
  Array.prototype.forEach.call(document.querySelectorAll('.tile, .qk'), function (b) { b.onclick = function () { openTile(b.dataset.k); }; });
  var tsb = $('#tsetbtn'); if (tsb) tsb.onclick = function () { go('tset'); };
  $('#hav').onclick = function () { go('icon'); };
  var hr = $('#hrfr'); if (hr) hr.onclick = hardRefresh;
  var tq = $('#tgq'), tx = $('#tgx');
  var tgFilter = function () {
    var ws = tagWords_(tq.value), tl = Array.prototype.slice.call(document.querySelectorAll('.tile[data-k]')), n = 0;
    tl.forEach(function (b) { var ok = !ws.length || tagHit_(b.dataset.k, ws); b.style.display = ok ? '' : 'none'; if (ok && ws.length) n++; });
    Array.prototype.forEach.call(document.querySelectorAll('.grid'), function (g) { var any = !!g.querySelector('.tile:not([style*="display: none"])'), h = g.previousElementSibling; while (h && !h.classList.contains('sec')) h = h.previousElementSibling; g.style.display = any ? '' : 'none'; if (h && !h.classList.contains('gsec')) h.style.display = any ? '' : 'none'; });
    tx.style.display = ws.length ? '' : 'none';
    $('#tgm').textContent = !ws.length ? '' : n ? '「' + tq.value.trim() + '」に合うボタン ' + n + '個だけ、出しています(ほかは かくしています)' : '「' + tq.value.trim() + '」に合うボタンは ありません。別のことばで、ためしてください';
  };
  var tgHero = function (focus) {   // 入力中・検索中は、あいさつ(上の部分)をかくして、ボタンを広く見せる
    var hero = document.querySelector('.hero'), on = focus || !!tq.value.trim(); if (hero) hero.style.display = on ? 'none' : '';
    if (on && focus) setTimeout(function () { try { tq.scrollIntoView({ block: 'start' }); } catch (e) { /* 無視 */ } }, 150);
  };
  tq.onfocus = function () { tgHero(true); }; tq.onblur = function () { tgHero(false); };
  tq.oninput = function () { tgFilter(); tgHero(true); }; tx.onclick = function () { tq.value = ''; tgFilter(); tq.blur(); tgHero(false); };
  var gl = $('#gdlast'); if (gl) gl.onclick = function () { var l = lastScr_(); if (l) location.hash = '#' + l; else toast('まだ前の画面がありません。ボタンを押して画面を開くと、次から使えます'); };
  var gb = $('#gdbtn'); if (gb) gb.onclick = function () { GD_.on = !GD_.on; GD_.pick = null; try { localStorage.setItem('hmtGuide', GD_.on ? '1' : '0'); } catch (e) { /* なくても動く */ } tourStop(true); homeView(); };
  Array.prototype.forEach.call(document.querySelectorAll('[data-gtour]'), function (b) { b.onclick = function () { tourStart(b.dataset.gtour); }; });
  var ga = $('#gdall'); if (ga) ga.onclick = gdAllStart_;
  gdSearchInit();
  Array.prototype.forEach.call(document.querySelectorAll('[data-gpick]'), function (b) { b.onclick = function () { GD_.pick = b.dataset.gpick || null; tourStop(true); homeView(); }; });
  Array.prototype.forEach.call(document.querySelectorAll('.hqy'), function (bt) {
    bt.onclick = function () {
      var box = bt.closest('.hq'), id = box.dataset.sid, ans = bt.dataset.sans;
      Array.prototype.forEach.call(box.querySelectorAll('.hqy'), function (x) { x.disabled = true; });
      api('o_sched_answer', { id: id, answer: ans }).then(function () {
        var st = (S.me.badges && S.me.badges.sched_tag) || []; S.me.badges.sched_tag = st.filter(function (e) { return e.id !== id; });
        toast('「' + ans + '」で登録しました'); homeView();
      }).catch(function (e) { Array.prototype.forEach.call(box.querySelectorAll('.hqy'), function (x) { x.disabled = false; }); toast(e.message); });
    };
  });
  Array.prototype.forEach.call(document.querySelectorAll('.hn'), function (b) { b.onclick = function () { window.HP_OPEN = b.dataset.ht || ''; if (b.dataset.hs) { var sn = lsGet_('hmtDrSeen', {}); sn[b.dataset.hs] = 1; lsSet_('hmtDrSeen', sn); } window.HMD_GAME_GO = b.dataset.hg || ''; openTile(b.dataset.hk); }; });
  prefetchLists();
  welShow_();
}
function openTile(k, noRe) {
  if (k === 'x_profile') return go('profile');
  if (k === 'x_stop') return openTile('a_admin', 1);   // 会員の停止は、管理システムで行います
  var m = S.me.menu.filter(function (x) { return x.key === k; })[0];
  if (!noRe) { var to = (tpGet_('style', {})[k] || {}).to; if (to && to !== k) return openTile(to, 1); }   // 「設定」で決めた、行き先(ショートカット)
  try { var uc = lsGet_('hmtUse', {}); uc[k] = (uc[k] || 0) + 1; lsSet_('hmtUse', uc); } catch (e) { /* 数えられなくても動く */ } trkAdd_(k);
  if (!m || !m.ready) return toast(m && m.note ? '「' + LABEL[k] + '」は、' + m.note + 'です(災害モードがONのときに使えます)' : '「' + LABEL[k] + '」は準備中です。もうしばらくお待ちください');
  if (k === 'mail' || k === 'event' || k === 'help') glMark_(k);
  try { var bn = badgeOf(k); if (bn > 0) tbSeen_(k, bn); } catch (e) { /* 無視 */ }
  if (k === 'event') EV.intro = true;
  if (k === 'blog') { openExternal(CFG.BLOG_URL); return; }
  if (k === 'tv') { openExternal('https://thetv.jp/'); return; }   // ザテレビジョン(番組表・番組の紹介)。Yahoo!テレビは終了のため
  if (k === 'headchg') return headchgEntry();
  if (k === 'a_admin') return openLink(k);
  go({ flyer: 'flyer', supporter: 'supporter', o_supporter: 'o_supporter', card: 'card', dashboard: 'dash', suginami: 'suginami', weather: 'weather', o_summary: 'o_sum', o_unpaid: 'o_unpaid', o_circ: 'o_circ', o_roster: 'o_roster', o_checkin: 'o_scan', o_mama: 'o_mama', o_desk: 'o_desk', o_sched: 'o_sched', o_report: 'o_report', o_sokai: 'o_sokai', o_kanban: 'o_kanban', o_kuchi: 'o_kuchi', a_sched: 'a_sched', mail: 'mail', mystery: 'mystery', a_image: 'a_img', a_approve: 'a_approve', a_store: 'a_store', a_flyer: 'a_flyer', a_num: 'a_num', a_paper: 'a_paper', a_disaster: 'a_disaster', a_notice: 'a_notice', a_mama: 'a_mama', a_event: 'a_event', event: 'event', tips: 'tips', board: 'board', help: 'help' }[k]);
}
var TPO_ = '';
function tpPanel_(k, st, list) {
  var sw = function (arr, cur, attr) { return arr.map(function (c, i) { return '<button type="button" class="tpc' + (cur === c || (!cur && !c) ? ' on' : '') + '" ' + attr + '="' + c + '" style="background:' + (c || '#fff') + (attr === 'data-bd' ? ';border-color:' + (c || '#cbd5e1') : '') + '" aria-label="' + TP_NM[i] + '" aria-pressed="' + (cur === c || (!cur && !c)) + '">' + (c ? '' : '✕') + '</button>'; }).join(''); };
  var opts = '<option value="">ふつう(このボタンの画面)</option>' + list.filter(function (m) { return m.key !== k; }).map(function (m) { return '<option value="' + m.key + '"' + (st.to === m.key ? ' selected' : '') + '>' + esc(LABEL[m.key]) + '</option>'; }).join('') + '<option value="x_profile"' + (st.to === 'x_profile' ? ' selected' : '') + '>会員証の編集</option>' + (list.some(function (m) { return m.key === 'a_admin'; }) ? '<option value="x_stop"' + (st.to === 'x_stop' ? ' selected' : '') + '>会員の停止(管理システム)</option>' : '');
  return '<div class="tpp" data-pk="' + k + '"><div class="small">ボタンの色(うすめ)</div><div class="tpcs">' + sw(TP_BG, st.bg || '', 'data-bg') + '</div><div class="small">わくの色</div><div class="tpcs">' + sw(TP_BD, st.bd || '', 'data-bd') + '</div><label class="small" style="display:block;margin-top:6px">おしたときに ひらく画面(ショートカット)<select class="tpsel" data-to>' + opts + '</select></label></div>';
}
function tsetView() {
  var tsNote = false; try { if (!localStorage.getItem('hmd_tsnote')) { tsNote = true; localStorage.setItem('hmd_tsnote', '1'); } } catch (e) { /* 覚えられなければ出さない */ }   // 使い方のメモは、はじめの1回だけ
  var me = S.me; var list = tpMenu_(), secs = ['common', 'officer', 'admin'], NM = { common: 'みんなのメニュー', officer: '役員専用', admin: '管理者専用' };
  function draw() {
    var hide = tpGet_('hide', []), quick = tpGet_('quick', []), h = '<h3 style="margin:6px 4px 6px">会員証</h3><div class="card">' +
      '<button type="button" class="lsw" role="switch" data-ms="pause" aria-checked="false"><span>停止<small class="small" style="display:block;font-weight:400">会員証を一時停止します(「再開する」で、いつでも もどせます)</small></span><i></i></button>' +
      '<button type="button" class="lsw" role="switch" data-ms="del" aria-checked="false"><span>削除<small class="small" style="display:block;font-weight:400">LINE会員登録を解除します(町会の退会ではありません)</small></span><i></i></button>' +
      '<button type="button" class="o" id="msedit" style="all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:8px;width:100%;padding:11px 14px;margin:5px 0 0;border:1px solid var(--line);border-radius:12px;background:var(--card);font-size:15px;font-weight:700">' + ICO_EDIT_ + '編集(会員登録の内容・防災登録など)</button>' +
      '<button type="button" class="o" id="msev" style="all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:8px;width:100%;padding:11px 14px;margin:5px 0 0;border:1px solid var(--line);border-radius:12px;background:var(--card);font-size:15px;font-weight:700">' + ICO_EDIT_ + 'イベント申込対象者登録</button></div>';
    var gz = tpGet_('gsz', 'm');
    h += '<h3 style="margin:16px 4px 6px">つぶやきの文字の大きさ <span class="small">(雲をタップしたあとの文字)</span></h3><div class="card"><div class="cchips" id="gszb" style="padding:2px 0 6px">' + [['s', '小さめ'], ['m', '標準'], ['l', '大きめ']].map(function (x) { return '<button type="button" data-gsz="' + x[0] + '" aria-pressed="' + (gz === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div><p style="margin:4px 2px 0;font-family:Yomogi,Zen Kurenaido,cursive,sans-serif;font-weight:700;color:#0c1b3a;font-size:' + ({ s: 18, m: 22, l: 28 }[gz] || 22) + 'px">こんにちは、いい天気ですね</p></div>';
    var gnk0 = ''; try { gnk0 = localStorage.getItem('hmt_gnick') || ''; } catch (e) { /* 無視 */ }
    h += '<h3 style="margin:16px 4px 6px">ゲームの名前 <span class="small">(ランキングに出ます)</span></h3><div class="card"><input id="gnkin" maxlength="12" autocomplete="off" placeholder="ニックネーム(12文字まで)" value="' + esc(gnk0) + '" style="width:100%;box-sizing:border-box;min-height:46px;font-size:16px;border:2px solid var(--line);border-radius:12px;padding:4px 12px;background:var(--card);color:inherit"><p class="small" style="margin:6px 2px">空のままにすると「会員1」のように、番号になります。</p><button type="button" class="sbtn" id="gnkok">この名前にする</button></div>';
    secs.forEach(function (sc) {
      var items = tpOrdered_(list.filter(function (m) { return m.section === sc; })); if (!items.length) return;
      h += '<h3 style="margin:16px 4px 6px">' + NM[sc] + '</h3>' + (sc === 'common' && tsNote ? '<p class="small" style="margin:-2px 4px 8px;color:var(--sub);line-height:1.6">▲▼ 順番入れ替え　★ ショートカット　🎨 カラー変更　スイッチボタン 表示・非表示切り替え</p>' : '') + '<div class="card tpl">' + items.map(function (m, i) {
        var off = hide.indexOf(m.key) >= 0, q = quick.indexOf(m.key) >= 0;
        var stl2 = tpGet_('style', {})[m.key] || {}, op = TPO_ === m.key;
        return '<div class="tpr" data-k="' + m.key + '"><div class="tpn">' + svg(m.key) + '<span>' + esc(LABEL[m.key]) + '</span></div><div class="tpb">' +
          '<button type="button" class="tpi" data-up="' + m.key + '" aria-label="' + esc(LABEL[m.key]) + 'を上へ"' + (i === 0 ? ' disabled' : '') + '>▲</button><button type="button" class="tpi" data-dn="' + m.key + '" aria-label="' + esc(LABEL[m.key]) + 'を下へ"' + (i === items.length - 1 ? ' disabled' : '') + '>▼</button>' +
          '<button type="button" class="tpi star' + (q ? ' on' : '') + '" data-q="' + m.key + '" aria-pressed="' + q + '" aria-label="' + esc(LABEL[m.key]) + 'をクイック操作に">' + (q ? '★' : '☆') + '</button>' +
          '<button type="button" class="tpi' + (op ? ' on' : '') + '" data-sty="' + m.key + '" aria-expanded="' + op + '" aria-label="' + esc(LABEL[m.key]) + 'の色・行き先">🎨</button>' +
          '<button type="button" class="lsw tps" role="switch" data-v="' + m.key + '" aria-checked="' + (!off) + '" aria-label="' + esc(LABEL[m.key]) + 'を表示"><i></i></button></div></div>' + (op ? tpPanel_(m.key, stl2, list) : '');
      }).join('') + '</div>';
    });
    h += '<p style="text-align:center;margin:16px 0"><button type="button" class="sbtn" id="tpreset">ぜんぶ もとにもどす</button></p>';
    sub('ボタンの設定', h, 'home');
    var up = function (k, d) { var ord = tpOrdered_(list).map(function (m) { return m.key; }), sec = list.filter(function (m) { return m.key === k; })[0].section, inSec = ord.filter(function (x) { return list.filter(function (m) { return m.key === x; })[0].section === sec; }), i = inSec.indexOf(k), j = i + d; if (j < 0 || j >= inSec.length) return; var t = inSec[i]; inSec[i] = inSec[j]; inSec[j] = t; var rest = ord.filter(function (x) { return inSec.indexOf(x) < 0; }); tpSet_('order', rest.concat(inSec)); draw(); };
    var gk = document.getElementById('gnkok'); if (gk) gk.onclick = function () { var v = (document.getElementById('gnkin').value || '').trim(); api('game_nick', { nick: v }).then(function (r) { try { localStorage.setItem('hmt_gnick', r.nick || ''); localStorage.setItem('hmt_gname', r.name || ''); } catch (e) { /* 無視 */ } toast(r.nick ? 'ゲームの名前を「' + r.nick + '」にしました' : 'ゲームの名前は「' + r.name + '」になりました'); }).catch(function (e) { toast(e.message || '保存できませんでした'); }); };
    api('game_sync', {}).then(function (r) { try { localStorage.setItem('hmt_gnick', r.nick || ''); localStorage.setItem('hmt_gname', r.name || ''); } catch (e) { /* 無視 */ } var gi = document.getElementById('gnkin'); if (gi && !gi.value && r.nick) gi.value = r.nick; }).catch(function () { /* 古いサーバーでも画面は使える */ });
    Array.prototype.forEach.call(document.querySelectorAll('[data-gsz]'), function (b) { b.onclick = function () { tpSet_('gsz', b.dataset.gsz); pbFont(); draw(); }; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-up]'), function (b) { b.onclick = function () { up(b.dataset.up, -1); }; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-dn]'), function (b) { b.onclick = function () { up(b.dataset.dn, 1); }; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-q]'), function (b) { b.onclick = function () { var q2 = tpGet_('quick', []), k = b.dataset.q, i = q2.indexOf(k); if (i >= 0) q2.splice(i, 1); else { if (q2.length >= 4) return toast('クイック操作は4つまでです'); q2.push(k); } tpSet_('quick', q2); draw(); }; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-v]'), function (b) { b.onclick = function () { var h2 = tpGet_('hide', []), k = b.dataset.v, i = h2.indexOf(k); if (i >= 0) h2.splice(i, 1); else h2.push(k); tpSet_('hide', h2); draw(); }; });
    window.HMD_msBusy = false; var mp = document.querySelector('[data-ms=pause]');
    if (mp) mp.onclick = function () {
      if (isOfficer()) return toast('役員・管理者の方は、先に管理者に役割を外してもらってから停止してください。');
      mp.setAttribute('aria-checked', 'true');
      var back = setInterval(function () { if (document.getElementById('dlgx')) return; clearInterval(back); if (location.hash === '#tset' && !window.HMD_msBusy) draw(); }, 300);
      cf('会員証を一時停止します。会員証・申込・チャットなどが使えなくなります。\n「再開する」ボタンで、いつでも もどせます。よろしいですか?', function () {
        window.HMD_msBusy = true; api('account_pause').then(function () { return loadMe(); }).then(function () { toast('会員証を一時停止しました'); statusView(); }).catch(function (e) { window.HMD_msBusy = false; toast(e.message); draw(); });
      }, '停止する');
    };
    var ms = document.querySelector('[data-ms=del]'), me2 = S.me;
    if (ms) ms.onclick = function () {
      if (isOfficer()) return toast('役員・管理者の方は、先に管理者に役割を外してもらってから解除してください。');
      ms.setAttribute('aria-checked', 'true');
      var back = setInterval(function () { if (document.getElementById('dlgx')) return; clearInterval(back); if (location.hash === '#tset' && !window.HMD_msBusy) draw(); }, 300);
      cf('LINE会員の削除であり、町会退会ではありません。\n再登録も可能です。\n\nLINEの会員登録を解除します。会員証・申込などが使えなくなります。よろしいですか?', function () {
        cf('本当に解除しますか?\n(LINE会員の削除であり、町会退会ではありません。再登録も可能です)', function () {
          window.HMD_msBusy = true; api('account_close').then(function () { return loadMe(); }).then(function () { toast('登録を解除しました'); statusView(); }).catch(function (e) { window.HMD_msBusy = false; toast(e.message); draw(); });
        }, '解除する');
      }, '次へ');
    };
    var me4 = $('#msev'); if (me4) me4.onclick = function () {
      askChoice('登録するイベント', ['祭礼(菓子配布)の対象者登録', '演芸会(お土産引換)の対象者登録']).then(function (v) { if (v) go('evreg/' + encodeURIComponent(v.indexOf('祭礼') === 0 ? '祭礼' : '演芸会')); });
    };
    var me3 = $('#msedit'); if (me3) me3.onclick = function () {
      askChoice('編集するもの', ['会員登録の内容', '防災登録(世帯ごと)', '祭礼菓子配布の対象者登録', '演芸会(お土産引換)の対象者登録']).then(function (v) {
        if (!v) return;
        go(v === '会員登録の内容' ? 'profile' : v.indexOf('防災') === 0 ? 'bosai' : v.indexOf('祭礼') === 0 ? 'evreg/' + encodeURIComponent('祭礼') : 'evreg/' + encodeURIComponent('演芸会'));
      });
    };
    Array.prototype.forEach.call(document.querySelectorAll('[data-sty]'), function (b) { b.onclick = function () { TPO_ = TPO_ === b.dataset.sty ? '' : b.dataset.sty; draw(); }; });
    function stSet(k, f) { var all = tpGet_('style', {}), o = all[k] || {}; f(o); if (!o.bg && !o.bd && !o.to) delete all[k]; else all[k] = o; tpSet_('style', all); draw(); }
    Array.prototype.forEach.call(document.querySelectorAll('.tpp [data-bg]'), function (b) { b.onclick = function () { stSet(b.closest('.tpp').dataset.pk, function (o) { o.bg = b.dataset.bg; }); }; });
    Array.prototype.forEach.call(document.querySelectorAll('.tpp [data-bd]'), function (b) { b.onclick = function () { stSet(b.closest('.tpp').dataset.pk, function (o) { o.bd = b.dataset.bd; }); }; });
    Array.prototype.forEach.call(document.querySelectorAll('.tpp [data-to]'), function (b) { b.onchange = function () { stSet(b.closest('.tpp').dataset.pk, function (o) { o.to = b.value; }); }; });
    $('#tpreset').onclick = function () { cf('ボタンの 表示・並び順・クイック操作・色・行き先を、ぜんぶ もとにもどします。よろしいですか?', function () { tpSet_('hide', []); tpSet_('order', []); tpSet_('quick', []); tpSet_('style', {}); toast('もとにもどしました'); draw(); }); };
  }
  draw();
}
function openLink(k) {
  api('o_links').then(function (d) { var u = d.admin; if (!u) return toast('リンク先が未設定です'); openExternal(u); }).catch(function (e) { toast(e.message); });
}
function openExternal(url) { try { if (window.liff && liff.isInClient && liff.isInClient()) { liff.openWindow({ url: url, external: true }); return; } } catch (e) { /* 下へ */ } window.open(url, '_blank', 'noopener'); }

/* ---------- 会員証 ---------- */
var FEE = {
  paid: ['ok', '納入済み', 'check'], unpaid: ['warn', '未納', 'alert'], exempt: ['mute', '対象外', 'dash'], na: ['mute', 'お休み中', 'dash'], unlinked: ['mute', '確認中', 'dash']
};
function cardView() {
  sub('会員証', '<div class="skel" style="height:420px"></div>');
  api('card').then(function (c) {
    var f = FEE[c.fee] || FEE.unlinked;
    var qr = ''; try { qr = window.qrSvg ? qrSvg('HMD1:' + c.code) : ''; } catch (e) { qr = ''; }
    sub('会員証', '<div class="mcard"><div class="t1">HAMADAYAMA NEIGHBORHOOD ASSOCIATION</div><div class="t2">浜田山町会 会員証</div>' +
      '<div class="nm">' + esc(c.name) + '</div><div class="row"><span class="chip role">' + esc(c.role) + '</span><span class="no">' + (c.memberNo ? esc(c.memberNo) : '会員番号 未設定') + '</span></div>' +
      '<div class="gold"></div><div class="qrbox">' + (qr || '<div style="display:grid;place-items:center;height:100%;color:#1b2438;font-weight:700">QRを表示できません</div>') + '</div><div class="code">' + esc(c.code) + '</div></div>' +
      '<div class="card" style="margin-top:16px"><div class="feebig ' + f[0] + '"><div class="dot">' + svg(f[2]) + '</div><div><div class="muted">' + (c.feeYear || c.year) + '年度 町会費</div><div class="big">' + f[1] + '</div></div></div></div>' +
      '<div class="cacts"><button type="button" id="cedit" aria-label="編集">' + ICO_EDIT_ + '編集</button><button type="button" id="cdel" aria-label="削除(LINE会員登録の解除)">' + ICO_TRASH_ + '削除</button></div>' +
      '<p class="muted" style="text-align:center">受付では、この画面を見せてください。<br>画面の明るさを上げると読み取りやすくなります。</p>');
    $('#cedit').onclick = function () {
      askChoice('編集するもの', ['会員登録の内容', '防災登録(世帯ごと)', '祭礼菓子配布の対象者登録', '演芸会(お土産引換)の対象者登録']).then(function (v) {
        if (!v) return;
        go(v === '会員登録の内容' ? 'profile' : v.indexOf('防災') === 0 ? 'bosai' : v.indexOf('祭礼') === 0 ? 'evreg/' + encodeURIComponent('祭礼') : 'evreg/' + encodeURIComponent('演芸会'));
      });
    };
    $('#cdel').onclick = function () {
      if (isOfficer()) return toast('役員・管理者の方は、先に管理者に役割を外してもらってから解除してください。');
      cf('LINE会員の削除であり、町会退会ではありません。\n再登録も可能です。\n\nLINEの会員登録を解除します。会員証・申込などが使えなくなります。よろしいですか?', function () {
        cf('本当に解除しますか?\n(LINE会員の削除であり、町会退会ではありません。再登録も可能です)', function () {
          window.HMD_msBusy = true; api('account_close').then(function () { return loadMe(); }).then(function () { toast('登録を解除しました'); statusView(); }).catch(function (e) { toast(e.message); });
        }, '解除する');
      }, '次へ');
    };
  }).catch(function (e) { sub('会員証', errCard(e)); });
}
var ICO_EDIT_ = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4"/></svg>';
var ICO_TRASH_ = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a1.5 1.5 0 0 0 1.5 1.4h7a1.5 1.5 0 0 0 1.5-1.4L18 7M9 7V4.5h6V7"/></svg>';

/* ---------- 会員証から: 会員登録の編集・防災登録 ---------- */
function profileView() {
  var me = S.me, f = me.profile || {};
  var relHtml = me.relations.map(function (r) { return '<label class="opt"><input type="radio" name="rel" value="' + esc(r) + '"' + (f.relation === r ? ' checked' : '') + '><span>' + esc(r) + '</span></label>'; }).join('');
  sub('会員登録の内容', '<div class="card"><div class="field"><label class="l" for="pf1">LINE会員氏名<span class="req">必須</span></label><input class="inp" id="pf1" maxlength="30" placeholder="あなたのフルネームを入力" value="' + esc(f.lineName || '') + '"></div>' +
    '<div class="field"><span class="l" style="display:block;font-weight:700;margin-bottom:6px">納入者との関係<span class="req">必須</span></span><div class="opts" id="rels" role="radiogroup">' + relHtml + '</div>' +
    '<div id="relnote" style="display:none;margin-top:10px"><textarea class="inp" id="pf4" maxlength="100" placeholder="状況を教えてください">' + esc(f.relationNote || '') + '</textarea></div></div>' +
    '<dl class="kv" style="margin:6px 0 10px"><dt>納入者</dt><dd>' + esc(f.payerName) + '</dd><dt>住所</dt><dd>' + esc(f.payerAddress) + '</dd></dl><p class="small" style="margin:0 0 12px">納入者・住所を変えたいときは、役員へご連絡ください。</p>' +
    '<button class="btn" id="pfsv">保存する</button></div>', 'card');
  function syncNote() { var r = document.querySelector('input[name=rel]:checked'); $('#relnote').style.display = r && r.value === 'どれにしたらいいかわからない' ? 'block' : 'none'; }
  Array.prototype.forEach.call(document.querySelectorAll('input[name=rel]'), function (i) { i.onchange = syncNote; }); syncNote();
  $('#pfsv').onclick = function () {
    var r = document.querySelector('input[name=rel]:checked'), b = $('#pfsv'); b.disabled = true;
    api('profile_save', { form: { lineName: $('#pf1').value.trim(), relation: r ? r.value : '', relationNote: $('#pf4').value.trim() } }).then(function (m2) { S.me = m2; toast('保存しました'); go('card'); }).catch(function (e) { b.disabled = false; toast(e.message); });
  };
}
var BO = { state: null };
function bosaiView() {
  sub('防災登録', '<div class="skel" style="height:260px"></div>', 'card');
  api('bo_state').then(function (s) {
    BO.state = s;
    var h = '<div class="notice-box">災害のとき、町会の役員が会員証のQRを読むと、ここに登録した内容が見えます。<b>登録は任意です</b>(必須ではありません)。世帯ごとに登録できます(本世帯・息子さん夫婦世帯など)。</div>' +
      '<div class="card"><h2>登録した世帯</h2>' + (s.households.length ? s.households.map(function (x) {
        return '<button type="button" class="bov" data-id="' + esc(x.id) + '" style="all:unset;display:block;box-sizing:border-box;width:100%;border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-top:8px;background:#fff;cursor:pointer"><div class="h" style="font-weight:700">' + esc(x.label) + ' ・ ' + x.count + '人</div>' +
          (x.members ? '<div class="m" style="font-size:13.5px;color:var(--sub);white-space:pre-wrap;margin-top:3px">' + esc(x.members) + '</div>' : '') + (x.care ? '<div class="m" style="font-size:13.5px;margin-top:3px">配慮: ' + esc(x.care) + '</div>' : '') + '</button>';
      }).join('') : '<p class="muted" style="margin:0">まだ登録がありません。</p>') + (s.households.length < s.max ? '<button class="btn" id="boadd" style="margin-top:12px">＋ 世帯を登録する</button>' : '') + '</div>' +
      '<div class="card"><h2>LINE登録のご家族</h2>' + (s.family.length ? s.family.map(function (f) { return '<div style="padding:3px 0"><b>' + esc(f.name) + '</b> <span class="muted">' + esc(f.relation) + '</span></div>'; }).join('') : '<p class="muted" style="margin:0">なし</p>') + '<p class="small" style="margin:8px 0 0">同じ会員番号でLINE登録されている方です。役員の画面にも表示されます。</p></div>';
    sub('防災登録', h, 'card');
    $('#boadd') && ($('#boadd').onclick = function () { go('bosaiedit/new'); });
    Array.prototype.forEach.call(document.querySelectorAll('.bov'), function (b) { b.onclick = function () { go('bosaiedit/' + b.dataset.id); }; });
  }).catch(function (e) { offErr('防災登録', e, 'card'); });
}
/** 世帯の呼び名: プルダウン(本世帯・別世帯１〜５・＋世帯を追加)。選んだ内容は #bl の入力欄に入る */
var HH_NAMES = ['本世帯', '別世帯１', '別世帯２', '別世帯３', '別世帯４', '別世帯５'];
function hhLabelHtml(cur, used) {
  used = used || [];
  var val = cur || HH_NAMES.filter(function (n) { return used.indexOf(n) < 0; })[0] || '', inList = HH_NAMES.indexOf(val) >= 0;
  return '<select class="inp" id="bls">' + HH_NAMES.map(function (n) { return '<option value="' + esc(n) + '"' + (inList && n === val ? ' selected' : '') + '>' + esc(n) + (used.indexOf(n) >= 0 ? '(登録済み)' : '') + '</option>'; }).join('') +
    '<option value="__new"' + (inList ? '' : ' selected') + '>＋世帯を追加(名前を自分で入れる)</option></select>' +
    '<input class="inp" id="bl" maxlength="30" style="margin-top:8px;' + (inList ? 'display:none' : '') + '" placeholder="例: 息子さん夫婦世帯" value="' + esc(val) + '">';
}
function hhLabelBind() {
  var sel = $('#bls'), inp = $('#bl'); if (!sel || !inp) return;
  sel.onchange = function () { if (sel.value === '__new') { inp.value = ''; inp.style.display = ''; inp.focus(); } else { inp.value = sel.value; inp.style.display = 'none'; } };
}
function bosaiEditView(id) {
  var go2 = function (s) {
    var x = id === 'new' ? null : s.households.filter(function (h) { return h.id === id; })[0];
    if (id !== 'new' && !x) return go('bosai');
    x = x || { label: '', count: '', members: '', care: '', tel: '', note: '' };
    var usedL = s.households.filter(function (h) { return h.id !== id; }).map(function (h) { return h.label; });
    sub(id === 'new' ? '世帯を登録' : '世帯を直す', '<div class="card">' +
      '<div class="field"><label class="l" for="bl">世帯の呼び名<span class="req">必須</span></label>' + hhLabelHtml(x.label, usedL) + '</div>' +
      '<div class="field"><label class="l" for="bc">世帯の人数<span class="req">必須</span></label><input class="inp" id="bc" inputmode="numeric" maxlength="2" placeholder="例: 4" value="' + esc(x.count) + '"></div>' +
      '<div class="field"><label class="l" for="bm">世帯のメンバー<span class="opt2">(任意)</span></label><textarea class="inp" id="bm" maxlength="300" placeholder="お名前を1人ずつ(改行で区切る)">' + esc(x.members) + '</textarea></div>' +
      '<div class="field"><label class="l" for="bk2">配慮が必要な方<span class="opt2">(任意)</span></label><textarea class="inp" id="bk2" maxlength="200" placeholder="例: 90歳の祖母(車いす)、乳児、持病の薬 など">' + esc(x.care) + '</textarea></div>' +
      '<div class="field"><label class="l" for="bt">連絡先<span class="opt2">(任意)</span></label><input class="inp" id="bt" maxlength="30" inputmode="tel" value="' + esc(x.tel) + '"></div>' +
      '<div class="field"><label class="l" for="bn">メモ<span class="opt2">(任意)</span></label><textarea class="inp" id="bn" maxlength="300" placeholder="例: 2階の寝室に1人">' + esc(x.note) + '</textarea></div>' +
      '<button class="btn" id="bsv">保存する</button>' + (id !== 'new' ? '<div style="height:10px"></div><button class="btn ghost" id="bdl" style="color:var(--bad);border-color:var(--bad)">この世帯の登録を削除する</button>' : '') + '</div>', 'bosai');
    hhLabelBind();
    $('#bsv').onclick = function () {
      var b = $('#bsv'); b.disabled = true;
      api('bo_save', { id: id === 'new' ? '' : id, label: $('#bl').value, count: $('#bc').value, members: $('#bm').value, care: $('#bk2').value, tel: $('#bt').value, note: $('#bn').value }).then(function () { toast('保存しました'); go('bosai'); }).catch(function (e) { b.disabled = false; toast(e.message); });
    };
    var d = $('#bdl'); if (d) d.onclick = function () { cf('「' + x.label + '」の登録を削除します。よろしいですか?', function () { d.disabled = true; api('bo_delete', { id: id }).then(function () { toast('削除しました'); go('bosai'); }).catch(function (e) { d.disabled = false; toast(e.message); }); }); };
  };
  if (BO.state) go2(BO.state); else api('bo_state').then(function (s) { BO.state = s; go2(s); }).catch(function (e) { offErr('防災登録', e, 'bosai'); });
}
function errCard(e) { return '<div class="center"><div class="bigicon bad">' + svg('alert') + '</div><p>' + esc(e.message) + '</p></div>'; }

/* ---------- ダッシュボード ---------- */
function dashView() {
  sub('掲示板・口コミ', '<div class="skel"></div><div class="skel"></div>');
  api('dashboard').then(function (d) {
    var kw = d.kuchi || {}; if (kw.sig) { kcSeen(kw.sig); (S.me.menu || []).forEach(function (m) { if (m.key === 'dashboard') m.glow = ''; }); }
    var f = FEE[d.fee.state] || FEE.unlinked;
    var h = (kw.events && kw.events.length ? '<div class="kcmsg">🎉 ' + kw.events.map(function (e) { return esc(e.name); }).join('・') + ' ありがとうございました<br>参加してくださった方は是非口コミお願いします</div>' : '') +
      '<a href="#postbox" class="pbent" aria-label="投稿BOX 口コミ・ご意見をお手紙で出す"><span class="pes" style="right:12px;top:8px">✦</span><span class="pes" style="left:10px;bottom:46px;animation-delay:.6s">✦</span><span class="pe1">📮 イベントの感想・町会へのご意見を</span><span class="pe2">口コミ投稿を<br>お願いします</span><span class="pe3">★★★★★</span><span class="pe4">皆さまの声を、お手紙で お聞かせください</span><span class="pe5">✉️ 投稿BOXを開く</span></a>' +
      '<div class="card"><h2>町会からのお知らせ</h2>' + (d.notices.length ? d.notices.map(function (n) {
      return '<div class="ntc open"><div class="d">' + (n.isNew ? '<span class="tg imp" style="margin:0 6px 0 0">新着</span>' : '') + esc(n.date) + '</div><div class="ti">' + esc(n.title) + '</div><div class="bd">' + linkify(n.body) + '</div></div>';
    }).join('') : '<p class="muted" style="margin:0">いまのところ、お知らせはありません。</p>') + '</div>' +
      (d.sched && d.sched.length ? '<div class="card" id="dsch"><h2>役員の予定(3日以内)</h2>' + d.sched.map(function (e) { return schedCard(e, false); }).join('') + '<p class="muted" style="margin:8px 0 0">役員・管理者だけに表示されます。</p></div>' : '');
    sub('掲示板・口コミ', h);
    schedBind(document);
    if (S.me.badges && S.me.badges.dashboard) { S.me.badges.dashboard = 0; renderNav('dash'); }
  }).catch(function (e) { sub('掲示板・口コミ', errCard(e)); });
}

/* ---------- イベントチラシ ---------- */
var FLY = { tab: 'now' };
function flyerView() {
  sub('イベントチラシ', '<div class="skel"></div><div class="skel"></div>');
  api('flyer_list').then(function (d) {
    (S.me.menu || []).forEach(function (m) { if (m.key === 'flyer') m.hot = false; });
    var card = function (f, past) {
      var rows = '';
      if (f.date) rows += '<div class="fr"><b>日時</b>' + esc(f.date) + (f.time ? ' ' + esc(f.time) : '') + '</div>';
      else if (f.time) rows += '<div class="fr"><b>日時</b>' + esc(f.time) + '</div>';
      if (f.place) rows += '<div class="fr"><b>場所</b>' + esc(f.place) + '</div>';
      return '<div class="fyc' + (past ? ' past' : '') + '">' + (f.img ? '<img src="' + esc(f.img) + '" alt="チラシ" loading="lazy">' : '') + '<div class="fb"><div class="fti">' + (f.isNew ? '<span class="tg imp" style="margin:0 6px 0 0">NEW</span>' : '') + esc(f.title) + '</div>' + rows + (f.note ? '<div class="fn">' + linkify(f.note) + '</div>' : '') + '</div></div>';
    };
    var draw = function () {
      var list = FLY.tab === 'past' ? d.past : d.now;
      var h = '<div class="fyt"><button type="button" data-ft="now" class="' + (FLY.tab === 'now' ? 'on' : '') + '">最新情報(' + d.now.length + ')</button><button type="button" data-ft="past" class="' + (FLY.tab === 'past' ? 'on' : '') + '">過去投稿(' + d.past.length + ')</button></div>' +
        '<div class="tbd"><div class="tpl">浜田山町会 掲示板</div><div class="tin">' + (list.length ? list.map(function (f) { return card(f, FLY.tab === 'past'); }).join('') : '<div class="empty">' + (FLY.tab === 'past' ? '過去の投稿はありません。' : 'いまのところ、新しいチラシはありません。') + '</div>') + '</div></div>';
      sub('イベントチラシ', h);
      Array.prototype.forEach.call(document.querySelectorAll('.fyt button'), function (b) { b.onclick = function () { FLY.tab = b.dataset.ft; draw(); }; });
      Array.prototype.forEach.call(document.querySelectorAll('.fyc img'), function (im) {
        im.onclick = function () { var z = document.createElement('div'); z.className = 'fzm'; z.innerHTML = '<img src="' + im.src + '" alt="">'; z.onclick = function () { z.remove(); }; document.body.appendChild(z); };
      });
    };
    draw();
  }).catch(function (e) { sub('イベントチラシ', errCard(e)); });
}

/* ---------- 杉並(防災) ---------- */
function suginamiView() {
  sub('杉並(防災)', '<div class="skel"></div><div class="skel"></div>');
  var links = '<div class="card"><h2>くわしい情報</h2><div class="links">' +
    '<a href="https://www.jma.go.jp/bosai/warning/#area_type=class20s&area_code=1311500" target="_blank" rel="noopener">気象庁 防災情報(杉並区)</a>' +
    '<a href="https://www.city.suginami.tokyo.jp/" target="_blank" rel="noopener">杉並区公式ホームページ</a>' +
    '<a href="https://www.bousai.metro.tokyo.lg.jp/" target="_blank" rel="noopener">東京都防災ホームページ</a></div></div>';
  api('suginami').then(function (w) {
    var top = w.items.length ? w.items[0].level : 'ok';
    var head = w.items.length
      ? '<div class="banner ' + top + '">' + svg('alert').replace('<svg', '<svg width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"') + '<div><b>杉並区に警報・注意報が出ています</b><ul class="wlist">' +
        w.items.map(function (i) { return '<li><span>' + esc(i.name) + '</span><span>' + esc(i.status) + '</span></li>'; }).join('') + '</ul></div></div>'
      : '<div class="banner ok">' + svg('check').replace('<svg', '<svg width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"') + '<div><b>いま、杉並区に出ている警報・注意報はありません</b></div></div>';
    sub('杉並(防災)', head + '<p class="muted" style="margin:-4px 4px 14px">' + (w.checkedAt ? '最後に確認: ' + esc(fmtDt(w.checkedAt)) + '(約10分ごとに気象庁へ確認)<br>' : '') + '気象庁の直近の発表: ' + esc(fmtDt(w.reportDatetime)) + '<br><span style="font-size:12px">※警報・注意報が出たり解除されたりしたときだけ新しくなるため、平穏が続くと日付は古いままです。</span></p>' + links);
  }).catch(function (e) { sub('杉並(防災)', '<div class="banner advisory"><div><b>警報・注意報を取得できませんでした</b><br>' + esc(e.message) + '<br>下の気象庁のページで最新の情報をご確認ください。</div></div>' + links); });
}

/* ---------- 天気 ---------- */
var WI = {
  sun: '<circle cx="32" cy="32" r="11" fill="#f5a623"/><g stroke="#f5a623" stroke-width="4" stroke-linecap="round"><path d="M32 8v6M32 50v6M8 32h6M50 32h6M15 15l4 4M45 45l4 4M15 49l4-4M45 19l4-4"/></g>',
  cloud: '<path d="M20 48h26a10 10 0 000-20 14 14 0 00-27-3A9 9 0 0020 48z" fill="#9aa8bd"/>',
  rain: '<path d="M20 40h26a10 10 0 000-20 14 14 0 00-27-3A9 9 0 0020 40z" fill="#8797ae"/><g stroke="#2f7fd1" stroke-width="4" stroke-linecap="round"><path d="M22 46l-3 8M33 46l-3 8M44 46l-3 8"/></g>',
  snow: '<path d="M20 40h26a10 10 0 000-20 14 14 0 00-27-3A9 9 0 0020 40z" fill="#a8b6cb"/><g fill="#5b8fd1"><circle cx="22" cy="50" r="2.6"/><circle cx="33" cy="54" r="2.6"/><circle cx="44" cy="50" r="2.6"/></g>'
};
function wi(k, cls) { return '<svg class="' + (cls || 'wi') + '" viewBox="0 0 64 64" aria-hidden="true">' + (WI[k] || WI.cloud) + '</svg>'; }
var DOW = ['日', '月', '火', '水', '木', '金', '土'];
function fmtDate(s) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || ''); if (!m) return esc(s); var d = new Date(+m[1], +m[2] - 1, +m[3]); return (+m[2]) + '/' + (+m[3]) + '(' + DOW[d.getDay()] + ')'; }
function fmtDt(s) { var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(s || ''); return m ? (+m[2]) + '月' + (+m[3]) + '日 ' + m[4] + ':' + m[5] : (s || ''); }
function weatherView() {
  sub('天気', '<div class="skel" style="height:160px"></div><div class="skel"></div>');
  var foot = '<div class="card"><h2>くわしい天気</h2><div class="links"><a href="https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=130000" target="_blank" rel="noopener">気象庁 天気予報(東京都)</a><a href="https://weathernews.jp/onebox/35.683/139.633/" target="_blank" rel="noopener">ウェザーニュース(浜田山)</a></div></div>';
  api('weather').then(function (w) {
    var d0 = w.days[0], today = d0.date;
    var temps = w.temps.filter(function (t) { return t.temp != null && t.time.slice(0, 10) === today; });
    var lo = null, hi = null; temps.forEach(function (t) { if (+t.time.slice(11, 13) < 6) lo = t.temp; else hi = t.temp; });
    var popsToday = w.pops.filter(function (p) { return p.time.slice(0, 10) === today; });
    var h = '<div class="card"><h2>今日 ' + fmtDate(today) + ' 杉並区付近</h2><div class="today">' + wi(d0.icon) + '<div class="tx">' + esc(d0.weather) + '</div></div>' +
      ((lo != null || hi != null) ? '<div class="tm">' + (lo != null ? '<span class="lo">最低 ' + lo + '℃</span>' : '') + (hi != null ? '<span class="hi">最高 ' + hi + '℃</span>' : '') + '</div>' : '') +
      (d0.wind ? '<p class="muted" style="margin:8px 0 0">風: ' + esc(d0.wind) + '</p>' : '') +
      (popsToday.length ? '<div class="pops">' + popsToday.map(function (p) { var hh = +p.time.slice(11, 13); return '<div>' + hh + '〜' + (hh + 6) + '時<b>' + (p.pop == null ? '-' : p.pop + '%') + '</b></div>'; }).join('') + '</div><p class="muted" style="margin:6px 0 0">数字は降水確率です</p>' : '') + '</div>';
    if (w.days.length > 1) h += '<div class="card"><h2>あす・あさって</h2>' + w.days.slice(1, 3).map(function (d) { return '<div class="wk" style="grid-template-columns:5.6em 34px 1fr">' + '<b>' + fmtDate(d.date) + '</b>' + wi(d.icon, '') + '<span>' + esc(d.weather) + '</span></div>'; }).join('') + '</div>';
    if (w.weekly && w.weekly.length) h += '<div class="card"><h2>週間予報</h2>' + w.weekly.map(function (d) {
      return '<div class="wk"><b>' + fmtDate(d.date) + '</b>' + wi(d.icon, '') + '<span class="muted">' + (d.pop == null ? '' : '降水 ' + d.pop + '%') + '</span><span class="tt">' + (d.min == null ? '-' : d.min) + ' / ' + (d.max == null ? '-' : d.max) + '℃</span></div>';
    }).join('') + '</div>';
    sub('天気', h + '<p class="muted" style="margin:0 4px 14px">出典: ' + esc(w.office) + '(' + esc(fmtDt(w.reportDatetime)) + ' 発表・東京地方)</p>' + foot);
  }).catch(function (e) { sub('天気', '<div class="banner advisory"><div><b>天気を取得できませんでした</b><br>' + esc(e.message) + '</div></div>' + foot); });
}

/* ---------- 役員専用 ---------- */
function mapUrl(q) { return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(q) + '&travelmode=walking'; }
function mapBtn(q) { return '<button class="sbtn" data-map="' + esc(q) + '">' + svg('pin').replace('<svg', '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"') + '現在地から行く</button>'; }
function bindMaps(root) { Array.prototype.forEach.call((root || document).querySelectorAll('[data-map]'), function (b) { b.onclick = function () { openExternal(mapUrl(b.dataset.map)); }; }); }
function offErr(title, e, back) { sub(title, '<div class="banner advisory"><div><b>表示できませんでした</b><br>' + esc(e.message) + '</div></div>', back); }
function officerView() {
  var tpH = tpGet_('hide', []);
  var tiles = tpOrdered_(S.me.menu.filter(function (m) { return (m.section === 'officer' || m.section === 'admin') && LABEL[m.key]; })).filter(function (m) { return tpH.indexOf(m.key) < 0 || m.key === 'a_admin'; });
  sub('役員専用', '<div class="grid" style="grid-template-columns:repeat(2,1fr)">' + tiles.map(function (m) {
    return '<button class="tile officer' + (m.ready ? '' : ' soon') + kcGlow(m) + '"' + tpStyle_(m.key) + ' data-k="' + m.key + '">' + (m.ready ? '' : '<span class="tag">' + esc(m.note || '準備中') + '</span>') + (function (nn) { return nn ? '<b class="bdg' + bdgCls(m.key) + '">' + nn + '</b>' : ''; })(m.key === 'mail' ? mailUnseen_() : tbOf(m.key)) + svg(m.key) + '<span>' + esc(LABEL[m.key]) + '</span></button>';
  }).join('') + '</div><p class="muted" style="margin:14px 4px">このメニューは、役員の方だけに表示されます。</p>');
  Array.prototype.forEach.call(document.querySelectorAll('.tile'), function (b) { b.onclick = function () { openTile(b.dataset.k); }; });
}

function pct(o) { return '<div class="bar" aria-hidden="true"><i style="width:' + o.rate + '%"></i></div>'; }
var SUMD = '', SUMY = 0;
/** ゲージ(円)。p=0〜100 */
function ringG(p, size) {
  var R = 42, C = 2 * Math.PI * R, v = Math.max(0, Math.min(100, p)), col = v >= 90 ? '#1b7a43' : v >= 60 ? '#b87400' : '#c0322b';
  return '<svg viewBox="0 0 110 110" width="' + (size || 110) + '" height="' + (size || 110) + '" role="img" aria-label="' + p + '%"><circle cx="55" cy="55" r="' + R + '" fill="none" stroke="#e3e8ef" stroke-width="13"/><circle cx="55" cy="55" r="' + R + '" fill="none" stroke="' + col + '" stroke-width="13" stroke-linecap="round" stroke-dasharray="' + (C * v / 100).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 55 55)"/><text x="55" y="62" text-anchor="middle" font-size="22" font-weight="700" fill="#1f2933">' + p + '%</text></svg>';
}
/** 地区別(対象・納入・未納・率)。上に全体の円ゲージ、下に地区ごとの棒ゲージ */
function distGauge(title, note, g) {
  var t = g.total, h = '<div class="card"><h2>' + title + '</h2>' + (note ? '<p class="muted" style="margin:0 0 8px">' + note + '</p>' : '');
  if (!g.districts.length) return h + '<p class="muted">対象の方がいません。</p></div>';
  h += '<div style="display:flex;gap:12px;align-items:center;margin:4px 0 10px">' + ringG(t.rate) + '<div style="line-height:1.7">対象 <b>' + t.target + '</b><br>納入 <b>' + t.paid + '</b><br>未納 <b style="color:#c0322b">' + t.unpaid + '</b></div></div>';
  g.districts.forEach(function (r) {
    h += '<div style="padding:8px 0;border-top:1px solid var(--line)"><div style="display:flex;justify-content:space-between;align-items:baseline"><b>' + esc(r.name) + '</b><b style="font-size:18px">' + r.rate + '%</b></div>' + pct(r) +
      '<div class="muted" style="margin-top:3px">対象 ' + r.target + ' ／ 納入 ' + r.paid + ' ／ 未納 ' + r.unpaid + '</div></div>';
  });
  return h + '</div>';
}
/** イベント1つ分: お菓子用意数・申込数・受取数、流入経路別ゲージ */
function evCard(title, e) {
  var tile = function (l, v) { return '<div style="background:#f3f5f8;border-radius:10px;padding:8px 6px;text-align:center"><div class="muted" style="font-size:12.5px">' + l + '</div><div style="font-size:24px;font-weight:700">' + v + '</div></div>'; };
  var h = '<div class="card"><h2>' + title + '</h2><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">' + tile('お菓子用意数', e.prepared == null ? '-' : e.prepared) + tile('申込数', e.units) + tile('受取数', e.received) + '</div>';
  if (e.prepared) h += '<div style="display:flex;gap:12px;align-items:center;margin-top:10px">' + ringG(Math.round(e.received / e.prepared * 100), 84) + '<div class="muted">受取数 ÷ お菓子用意数<br>(用意 ' + e.prepared + ' 個のうち ' + e.received + ' 個)</div></div>';
  h += '<div style="font-weight:700;margin:12px 0 4px">流入経路別(申込数)</div>';
  e.channels.forEach(function (c) {
    var p = e.units ? Math.round(c.units / e.units * 100) : 0;
    h += '<div style="padding:6px 0"><div style="display:flex;justify-content:space-between"><span>' + esc(c.name) + '</span><span><b>' + c.units + '</b> 個 <span class="muted">(' + p + '%)</span></span></div>' + pct({ rate: p }) + '</div>';
  });
  return h + (e.checkedIn ? '<p class="muted" style="margin:6px 0 0">QRチェックイン来場 ' + e.checkedIn + '人</p>' : '') + '</div>';
}
function sumView() {
  sub('集計結果', '<div class="skel" style="height:300px"></div>', 'officer');
  api('o_summary', { district: SUMD, year: SUMY }).then(function (d) {
    var t = d.total, pp = d.people, h = '';
    h += '<div class="chips" id="sumy" role="group" aria-label="年度" style="margin:0 0 8px">' + pp.years.map(function (y) { return '<button type="button" data-y="' + y + '" aria-pressed="' + (y === d.year) + '">' + y + '年度</button>'; }).join('') + '</div>';
    h += '<div class="chips" id="sumd" role="group" aria-label="丁目" style="margin:0 0 10px">' + [''].concat(d.districts.map(function (x) { return x.name; })).map(function (n) { return '<button type="button" data-d="' + esc(n) + '" aria-pressed="' + (SUMD === n) + '">' + (n || '全体') + '</button>'; }).join('') + '</div>';
    h += '<div class="card"><h2>' + d.year + '年度 町会費' + (SUMD ? '(' + esc(SUMD) + ')' : '') + '</h2><div style="display:flex;gap:12px;align-items:center">' + ringG(t.rate, 120) + '<div style="line-height:1.7">納入 <b>' + t.paid + '</b> / 対象 <b>' + t.target + '</b> 世帯<br>未納 <b style="color:#c0322b">' + t.unpaid + '</b><br><span class="muted">対象外 ' + t.exempt + '・お休み ' + t.na + '</span></div></div></div>';
    h += distGauge('地区別 現金回収(訪問回収を含む)', '町会費 納入チェックの対象の方', d.cash);
    h += distGauge('地区別 別途回収(振込・訪問)', '管理システム「対象外」タブの回収状況から', d.extra);
    h += '<div class="card"><h2>納め方別' + (SUMD ? '(' + esc(SUMD) + ')' : '') + '</h2><table class="stable"><tr><th></th><th>納入対象数</th><th>済み</th><th>未納</th><th>率</th></tr>' + d.methods.map(function (r) {
      return '<tr><td>' + esc(r.name) + '</td><td>' + r.target + '</td><td>' + r.paid + '</td><td>' + r.unpaid + '</td><td><b>' + r.rate + '%</b></td></tr>';
    }).join('') + '</table></div>';
    d.events.forEach(function (e) { h += evCard((e.name === '祭礼' ? '祭礼菓子配布' : e.name) + '(' + d.year + '年度)', e); });
    h += '<div class="card"><h2>会員人数・回覧元・商品券(いま現在)' + (SUMD ? '(' + esc(SUMD) + ')' : '') + '</h2><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px">' +
      [['在籍世帯数', pp.households, '世帯'], ['回覧元数', pp.heads, '人'], ['商品券(回覧元の●)', pp.gifts, '件']].map(function (x) {
        return '<div style="background:#f3f5f8;border-radius:10px;padding:10px"><div class="muted">' + x[0] + '</div><div class="big" style="font-size:28px">' + x[1] + '<small style="font-size:14px"> ' + x[2] + '</small></div></div>';
      }).join('') + '</div>' + (pp.giftTexts.length ? '<p class="muted" style="margin:10px 0 0">商品券の内訳: ' + pp.giftTexts.map(function (g) { return esc(g.text) + ' ' + g.n + '件'; }).join(' / ') + '</p>' : '') + '</div>' +
      '<div class="card"><h2>丁目別(会員・回覧元・商品券)</h2><table class="stable"><tr><th></th><th>会員</th><th>回覧元</th><th>商品券</th></tr>' + pp.districts.map(function (r) {
        return '<tr><td>' + esc(r.name) + '</td><td>' + r.members + '</td><td>' + r.heads + '</td><td>' + r.gifts + '</td></tr>';
      }).join('') + '</table></div>';
    sub('集計結果', h, 'officer');
    Array.prototype.forEach.call(document.querySelectorAll('#sumy button'), function (b) { b.onclick = function () { SUMY = Number(b.dataset.y); sumView(); }; });
    Array.prototype.forEach.call(document.querySelectorAll('#sumd button'), function (b) { b.onclick = function () { SUMD = b.dataset.d; sumView(); }; });
  }).catch(function (e) { offErr('集計結果', e, 'officer'); });
}

/* ===== 会員名簿(見るだけ・検索) ===== */
var R = { data: null, q: '', dist: '', grps: [], all: false, unpaid: false, gift: '', kind: '', method: '', n: 40, pre: null, from: 'officer' };
function rNorm(t) {
  return String(t || '').normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 96); }).replace(/[ー\-‐−]/g, '').replace(/\s+/g, '');
}
function rosterView() {
  var from = R.pre ? 'o_circ' : 'officer'; R.from = from;
  sub('会員名簿', '<div class="skel" style="height:300px"></div>', from);
  api('o_roster').then(function (d) {
    R.data = d; R.q = ''; R.dist = ''; R.grps = []; R.all = false; R.unpaid = false; R.gift = ''; R.kind = ''; R.method = ''; R.n = 40;
    if (R.pre) { R.dist = R.pre.dist; R.grps = [R.pre.grp]; R.pre = null; }
    d.members.forEach(function (m) { m._k = [m.name, m.kana, m.address, m.no, m.district + m.group + '班'].map(rNorm).join('|'); });
    var ds = []; d.members.forEach(function (m) { if (m.district && ds.indexOf(m.district) < 0) ds.push(m.district); });
    sub('会員名簿', '<div class="card"><p class="muted" style="margin:0 0 8px">見るだけの名簿です。お名前・ふりがな・住所・会員番号の一部で探せます(空白で区切ると、すべてを含む方)。</p>' +
      '<input id="rq" autocomplete="off" placeholder="例: 田中 / たなか / 浜田山1" aria-label="検索" style="width:100%;font-size:20px;padding:12px;box-sizing:border-box;border:2px solid var(--line);border-radius:10px">' +
      '<button type="button" id="rfold" class="rfold" aria-expanded="true"></button><div id="rflt">' +
      '<div class="chips" id="rdist" style="margin-top:10px"><button data-d="" aria-pressed="' + (!R.dist) + '">すべて</button>' + ds.map(function (x) { return '<button data-d="' + esc(x) + '" aria-pressed="' + (R.dist === x) + '">' + esc(x) + '</button>'; }).join('') + '</div>' +
      '<div class="chips" id="rgrp" style="margin-top:6px"></div>' +
      '<div style="display:grid;gap:8px;margin-top:10px">' + rSel('gift', '商品券', ['', 'あり', 'なし'].map(function (x) { return [x, x ? '商品券 ' + x : '商品券: すべて']; })) +
      rSel('kind', '住居種別', [['', '住居種別: すべて']].concat(rOpts(d.members, 'kind').map(function (x) { return [x, x]; }))) +
      rSel('method', '町会費納入方法', [['', '町会費納入方法: すべて']].concat(rOpts(d.members, 'method').map(function (x) { return [x, x]; }))) + '</div>' +
      '<div class="chips" id="ropt" style="margin-top:6px"><button data-o="unpaid" aria-pressed="false">未納の方だけ</button><button data-o="all" aria-pressed="false">退会・休会も表示</button></div></div></div>' +
      '<div id="rcnt" class="muted" style="margin:4px 4px 8px"></div><div id="rlist"></div>', R.from);
    $('#rq').oninput = function () { R.q = this.value; R.n = 40; drawRoster(); };
    Array.prototype.forEach.call(document.querySelectorAll('#rdist button'), function (b) {
      b.onclick = function () { R.dist = b.dataset.d; R.grps = []; R.n = 40; Array.prototype.forEach.call(document.querySelectorAll('#rdist button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); drawRoster(); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('#ropt button'), function (b) {
      b.onclick = function () { var k = b.dataset.o; R[k] = !R[k]; b.setAttribute('aria-pressed', R[k] ? 'true' : 'false'); R.n = 40; drawRoster(); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('select[data-rs]'), function (e) { e.onchange = function () { R[e.dataset.rs] = e.value; R.n = 40; drawRoster(); }; });
    $('#rfold').onclick = function () { R.fold = !R.fold; rFoldDraw(); };
    R.fold = false; drawRoster();
  }).catch(function (e) { offErr('会員名簿', e, R.from); });
}
function rSel(k, label, opts) {
  return '<select data-rs="' + k + '" aria-label="' + esc(label) + '" style="width:100%;font-size:17px;padding:10px;border:2px solid var(--line);border-radius:10px;background:#fff">' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>'; }).join('') + '</select>';
}
/** 絞り込みの部分をたたむ。たたんでいる間は、いま選んでいる条件を1行で見せる */
function rFoldDraw() {
  var b = $('#rfold'); if (!b) return;
  var t = [R.dist, R.grps.length ? R.grps.map(function (g) { var m = R.data.members.filter(function (x) { return x.district === R.dist && x.group === g && x.head; })[0]; return m ? m.head : g + '班'; }).join('・') : '', R.unpaid ? '未納のみ' : '', R.gift ? '商品券' + R.gift : '', R.kind, R.method, R.all ? '退会・休会も' : ''].filter(Boolean).join(' / ');
  $('#rflt').hidden = !!R.fold; b.setAttribute('aria-expanded', String(!R.fold));
  b.innerHTML = '<span>' + (R.fold ? '絞り込み: ' + esc(t || 'なし') : '絞り込みを閉じる') + '</span><span aria-hidden="true">' + (R.fold ? '▾' : '▴') + '</span>';
}
function rOpts(list, k) { var a = []; list.forEach(function (m) { if (m[k] && a.indexOf(m[k]) < 0) a.push(m[k]); }); return a; }
function drawRoster() {
  var d = R.data, terms = String(R.q).normalize('NFKC').toLowerCase().split(/\s+/).filter(Boolean).map(rNorm);
  var gs = [], gh = {};
  if (R.dist) d.members.forEach(function (m) { if (m.district === R.dist && m.group && gs.indexOf(m.group) < 0) { gs.push(m.group); } if (m.district === R.dist && m.group && m.head && !gh[m.group]) gh[m.group] = m.head; });
  $('#rgrp').innerHTML = gs.length ? '<button data-g="" aria-pressed="' + (!R.grps.length) + '">全部の班</button>' + gs.map(function (x) { return '<button data-g="' + esc(x) + '" aria-pressed="' + (R.grps.indexOf(x) >= 0) + '" title="' + esc(x) + '班">' + esc(gh[x] || x + '班') + '</button>'; }).join('') : '';
  Array.prototype.forEach.call(document.querySelectorAll('#rgrp button'), function (b) { b.onclick = function () { var g = b.dataset.g; if (!g) R.grps = []; else { var i = R.grps.indexOf(g); if (i >= 0) R.grps.splice(i, 1); else R.grps.push(g); } R.n = 40; drawRoster(); }; });
  var hit = d.members.filter(function (m) {
    if (!R.all && (m.status === '退会' || m.status === '休会')) return false;
    if (R.dist && m.district !== R.dist) return false;
    if (R.grps.length && R.grps.indexOf(m.group) < 0) return false;
    if (R.unpaid && m.fee !== 'unpaid') return false;
    if (R.gift && (R.gift === 'あり') !== !!m.gift) return false;
    if (R.kind && m.kind !== R.kind) return false;
    if (R.method && m.method !== R.method) return false;
    for (var i = 0; i < terms.length; i++) if (m._k.indexOf(terms[i]) < 0) return false;
    return true;
  });
  rFoldDraw(); $('#rcnt').textContent = hit.length + '件' + (hit.length > R.n ? '(先頭の ' + R.n + '件を表示)' : '');
  var feeT = { paid: ['納入済', 'ok'], unpaid: ['未納', 'warn'], exempt: ['対象外・別途回収', ''], na: ['', ''] };
  $('#rlist').innerHTML = hit.slice(0, R.n).map(function (m, i) {
    var f = feeT[m.fee] || ['', ''];
    return '<div class="card"><div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline"><div class="nm" style="font-size:19px;font-weight:700">' + esc(m.name) + '</div><span class="muted" style="white-space:nowrap">' + esc(m.no) + '</span></div>' +
      (m.kana ? '<div class="muted">' + esc(m.kana) + '</div>' : '') +
      '<div class="ad" style="margin-top:4px">' + esc([m.district, m.group && m.group + '班'].filter(Boolean).join(' ')) + ' ・ ' + esc(m.address) + '</div>' + addrNote(m) +
      '<div style="margin-top:6px">' + (m.status ? '<span class="tg">' + esc(m.status) + '</span> ' : '') + (m.circ ? '<span class="tg imp">回覧元</span> ' : '') + (f[0] ? '<span class="tg">' + esc(R.data.year + '年度 ' + f[0]) + '</span> ' : '') + (m.count ? '<span class="tg">' + m.count + '人</span>' : '') + '</div>' +
      (m.head && !m.circ ? '<div class="ad">回覧元: ' + esc(m.head) + '</div>' : '') +
      (m.kind ? '<div class="ad">住居種別: ' + esc(m.kind) + '</div>' : '') +
      (m.method ? '<div class="ad">町会費: ' + esc(m.method) + '</div>' : '') +
      (m.gift || m.giftText ? '<div class="ad">商品券: ' + esc(m.giftText || 'あり') + '</div>' : '') +
      (m.memo ? '<div class="ad" style="white-space:pre-wrap">連絡事項: ' + esc(m.memo) + '</div>' : '') +
      '<div class="acts" style="margin-top:8px">' + mapBtn(m.map) + docBtn(m) + '</div></div>';
  }).join('') + (hit.length > R.n ? '<button class="sbtn fill" id="rmore" style="width:100%;margin:6px 0 14px">もっと見る</button>' : '') + (hit.length ? '' : '<div class="card"><p>該当する方がいません。言葉を短くすると見つかることがあります。</p></div>');
  bindMaps($('#rlist')); bindDocs($('#rlist'));
  var mb = $('#rmore'); if (mb) mb.onclick = function () { R.n += 40; var y = window.scrollY; drawRoster(); window.scrollTo(0, y); };
}

var U = { data: null, dist: '', grp: '', show: 'unpaid', pre: null, from: 'officer' };
function unpaidView() {
  U.from = U.pre ? 'o_circ' : 'officer';
  sub('未納者', '<div class="skel" style="height:300px"></div>', U.from);
  api('o_unpaid').then(function (d) {
    U.data = d; U.dist = ''; U.grp = ''; U.show = 'unpaid';
    if (U.pre) { U.dist = U.pre.dist; U.grp = U.pre.grp; U.pre = null; }
    var ds = []; d.groups.forEach(function (g) { if (ds.indexOf(g.district) < 0) ds.push(g.district); });
    var left = 0, all = 0; d.groups.forEach(function (g) { all += g.members.length; left += g.members.length - g.paid; });
    sub('未納者', '<div class="card"><h2>' + d.year + '年度 現金回収</h2><div class="big" id="ucnt"></div><p class="muted" style="margin:4px 0 0">現金回収の方のうち、未納の方です(対象外の方は含みません)</p></div>' +
      '<div class="seg" id="useg"><button data-s="unpaid" aria-pressed="true">未納のみ</button><button data-s="all" aria-pressed="false">納入済みも表示</button></div>' +
      '<div class="chips" id="uchips"><button data-d="" aria-pressed="' + (!U.dist) + '">すべて</button>' + ds.map(function (x) { return '<button data-d="' + esc(x) + '" aria-pressed="' + (U.dist === x) + '">' + esc(x) + '</button>'; }).join('') + '</div><div id="ugrp"></div><div id="ulist"></div>', U.from);
    Array.prototype.forEach.call(document.querySelectorAll('#useg button'), function (b) { b.onclick = function () { U.show = b.dataset.s; Array.prototype.forEach.call(document.querySelectorAll('#useg button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); drawUnpaid(); }; });
    Array.prototype.forEach.call(document.querySelectorAll('#uchips button'), function (b) { b.onclick = function () { U.dist = b.dataset.d; U.grp = ''; Array.prototype.forEach.call(document.querySelectorAll('#uchips button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); drawUnpaid(); }; });
    drawUnpaid();
  }).catch(function (e) { offErr('未納者', e, U.from); });
}
function drawUnpaid() {
  var d = U.data, left = 0, all = 0;
  d.groups.forEach(function (g) { all += g.members.length; left += g.members.length - g.paid; });
  $('#ucnt').innerHTML = '未納 ' + left + '<small style="font-size:18px"> / ' + all + '世帯</small>';
  var html = '';
  d.groups.forEach(function (g, gi) {
    if (U.dist && g.district !== U.dist) return;
    if (U.grp && g.group !== U.grp) return;
    var rows = g.members.map(function (m, mi) { return [m, mi]; }).filter(function (x) { return U.show === 'all' || !x[0].paid; });
    if (!rows.length) return;
    html += '<div class="card"><div class="gh"><span class="hd">' + esc(g.district) + ' ' + esc(g.group) + '班</span><span class="muted">済 ' + g.paid + '/' + g.members.length + '</span></div>' +
      (g.head ? '<p class="muted" style="margin:0 0 4px">回覧元: ' + esc(g.head) + '</p>' : '') +
      rows.map(function (x, i) {
        var m = x[0];
        return '<div class="mrow' + (i === 0 ? ' first' : '') + (m.paid ? ' done' : '') + '"><div><div class="nm">' + (m.paid ? '✓ ' : '') + esc(m.name) + '</div><div class="ad">' + esc(m.address) + '</div>' + addrNote(m) + '</div><div class="acts">' + mapBtn(m.map) +
          '<button class="sbtn ' + (m.paid ? '' : 'ok') + '" data-g="' + gi + '" data-m="' + x[1] + '">' + (m.paid ? '済 → 未納に戻す' : '納入済にする') + '</button>' +
          '<button class="sbtn" data-st="退会" data-g="' + gi + '" data-m="' + x[1] + '">退会にする</button><button class="sbtn" data-st="休会" data-g="' + gi + '" data-m="' + x[1] + '">休会にする</button>' +
          '<button class="sbtn" data-mail="1" data-g="' + gi + '" data-m="' + x[1] + '">役員にチャット</button>' + docBtn(m) + '</div></div>';
      }).join('') + '</div>';
  });
  $('#ugrp').innerHTML = U.grp ? '<div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span><b>' + esc(U.grp) + '班</b> だけ表示中</span><button class="sbtn" id="ugrpx">すべての班に戻す</button></div>' : '';
  if (U.grp) $('#ugrpx').onclick = function () { U.grp = ''; drawUnpaid(); };
  $('#ulist').innerHTML = html || '<div class="card"><p>' + (U.show === 'all' ? '該当する方はいません。' : 'この条件の未納の方は、いません。') + '</p></div>';
  bindMaps($('#ulist')); bindDocs($('#ulist'));
  Array.prototype.forEach.call(document.querySelectorAll('#ulist [data-st]'), function (b) {
    b.onclick = function () { changeStatus(U.data.groups[+b.dataset.g], U.data.groups[+b.dataset.g].members[+b.dataset.m], b.dataset.st, b); };
  });
  Array.prototype.forEach.call(document.querySelectorAll('#ulist [data-mail]'), function (b) {
    b.onclick = function () { var g = U.data.groups[+b.dataset.g], m = g.members[+b.dataset.m]; MT.type = '役員'; MT.prefill = { subject: '【未納の確認】' + m.name + ' 様', body: m.name + ' 様(' + g.district + ' ' + g.group + '班・' + m.address + ')の件です。\n' }; go('mailnew'); };
  });
  Array.prototype.forEach.call(document.querySelectorAll('#ulist [data-g]:not([data-st]):not([data-mail])'), function (b) {
    b.onclick = function () {
      var m = U.data.groups[+b.dataset.g].members[+b.dataset.m], to = !m.paid;
      var go1 = function () {
      b.disabled = true;
      api('o_setfee', { memberNo: m.no, paid: to }).then(function () {
        m.paid = to; var g = U.data.groups[+b.dataset.g]; g.paid += to ? 1 : -1;
        var y = window.scrollY; drawUnpaid(); window.scrollTo(0, y); toast(to ? '納入済みにしました' : '未納に戻しました');
      }).catch(function (e) { b.disabled = false; toast(e.message); });
      };
      if (to) go1(); else cf(m.name + ' さんを「未納」に戻しますか?', go1);
    };
  });
}

function addrNote(m) { return m.addrNote ? '<div class="ad" style="color:#a15c00;font-size:13px;margin-top:2px">⚠ ' + esc(m.addrNote) + '</div>' : ''; }
function docBtn(m) { return '<button class="sbtn blue" data-doc="' + esc(m.no) + '" data-n="' + (m.docs || 0) + '" data-nm="' + esc(m.name) + '"' + (m.docs ? '' : ' style="opacity:.55"') + '>格納書類' + (m.docs ? '(' + m.docs + ')' : '') + '</button>'; }
function bindDocs(root) {
  Array.prototype.forEach.call((root || document).querySelectorAll('[data-doc]'), function (b) {
    b.onclick = function () { if (b.dataset.n === '0') return toast('この方の格納書類は、見つかりませんでした'); DOCS.from = (location.hash || '#home').replace('#', ''); DOCS.name = b.dataset.nm; go('o_docs/' + encodeURIComponent(b.dataset.doc)); };
  });
}
var DOCS = { from: 'o_unpaid', name: '' };
function docsView(no, all) {
  var back = /^o_(unpaid|circ|roster)$/.test(DOCS.from) ? DOCS.from : 'o_unpaid';
  sub('格納書類', '<div class="skel" style="height:240px"></div>', back);
  api('o_docs', { memberNo: no, all: !!all }).then(function (d) {
    var title = d.all ? 'すべての年' : d.year + '年';
    var more = d.all ? '<button class="btn ghost" id="dyr">今年(' + esc(d.year) + '年)だけにする</button>' : (d.otherYears ? '<button class="btn ghost" id="dyr">過去の年度も見る(' + d.otherYears + '件)</button>' : '');
    var MAXF = 6, shown = d.files.slice(0, MAXF), rest = d.files.slice(MAXF);
    sub('格納書類', '<p class="muted" style="margin:0 4px 12px">' + esc(DOCS.name ? DOCS.name + ' さん' : '') + '(会員番号 ' + esc(d.memberNo) + (d.group ? ' ・ ' + esc(d.group) + '班' : '') + ') ・ ' + esc(title) + '</p>' +
      (shown.length ? shown.map(function (f, i) {
        return '<div class="card" id="dc' + i + '"><div class="sj" style="font-weight:700">' + esc(f.year) + '年 ' + esc(f.seq) + '枚目</div><div class="muted" style="margin:2px 0 8px">回覧元 ' + esc(f.head) + ' ・ ' + esc(f.dist) + '</div><div class="dimg"><div class="skel" style="height:260px"></div></div></div>';
      }).join('') : '<div class="card"><p class="muted" style="margin:0">' + esc(title) + 'の格納書類は見つかりませんでした。</p></div>') +
      rest.map(function (f) { return '<button class="ml" data-f="' + esc(f.id) + '"><div class="sj">' + esc(f.year) + '年 ' + esc(f.seq) + '枚目</div><div class="mt">回覧元 ' + esc(f.head) + ' ・ ' + esc(f.dist) + '</div></button>'; }).join('') +
      (more ? '<div style="height:8px"></div>' + more : '') + '<p class="small" style="margin:8px 4px">個人情報です。役員の方だけが見られます。画像は、2本指で拡大できます。</p>', back);
    Array.prototype.forEach.call(document.querySelectorAll('[data-f]'), function (b) { b.onclick = function () { docFileView(b.dataset.f, no, b.querySelector('.sj').textContent); }; });
    if ($('#dyr')) $('#dyr').onclick = function () { docsView(no, !d.all); };
    shown.forEach(function (f, i) {   // 1枚ずつ順に読み込んで、その場に表示
      api('o_doc_file', { id: f.id }).then(function (r) {
        var box = document.querySelector('#dc' + i + ' .dimg'); if (!box) return;
        box.innerHTML = r.data ? '<img alt="書類" src="data:' + esc(r.mime) + ';base64,' + r.data + '" style="width:100%;height:auto;border-radius:10px;border:1px solid var(--line);background:#fff">' : '<p class="muted" style="margin:0">ここでは表示できませんでした。' + (r.why ? '<br><span class="small">(' + esc(r.why) + ')</span>' + (/権限/.test(r.why) ? '<br><span class="small">管理者へ: LINE APIでsetupApiを実行して許可し、「新バージョン」でデプロイしてください。</span>' : '') : '') + '</p>';
        box.insertAdjacentHTML('beforeend', '<button class="sbtn" style="margin-top:8px" data-o="' + i + '">Googleドライブで開く</button>');
        box.querySelector('[data-o]').onclick = function () { openExternal(r.url); };
      }).catch(function (e) { var box = document.querySelector('#dc' + i + ' .dimg'); if (box) box.innerHTML = '<p class="muted" style="margin:0">読み込めませんでした。' + esc(e.message) + '</p>'; });
    });
  }).catch(function (e) { offErr('格納書類', e, 'o_unpaid'); });
}
function docFileView(id, no, label) {
  sub(label || '書類', '<div class="skel" style="height:360px"></div>', 'o_docs/' + encodeURIComponent(no));
  api('o_doc_file', { id: id }).then(function (f) {
    var img = f.data ? '<img alt="' + esc(label || '書類') + '" src="data:' + esc(f.mime) + ';base64,' + f.data + '" style="width:100%;height:auto;border-radius:10px;border:1px solid var(--line);background:#fff">' : '<div class="card"><p class="muted" style="margin:0">この書類は、ここでは表示できません。下のボタンから、Googleドライブで開いてください。</p>' + (f.why ? '<p class="small" style="margin:6px 0 0">(' + esc(f.why) + ')</p>' : '') + '</div>';
    sub(label || '書類', img + '<div style="height:12px"></div><button class="btn ghost" id="dopen">Googleドライブで開く</button><p class="small" style="margin:8px 4px">画像は、2本指で拡大できます。</p>', 'o_docs/' + encodeURIComponent(no));
    $('#dopen').onclick = function () { openExternal(f.url); };
  }).catch(function (e) { offErr('書類', e, 'o_docs/' + encodeURIComponent(no)); });
}
function askChoice(title, options, note) {
  return new Promise(function (ok) {
    var el = document.createElement('div'); el.className = 'mdl'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.innerHTML = '<div class="box"><h3>' + esc(title) + '</h3>' + (note ? '<p class="muted" style="margin:0 0 10px">' + esc(note) + '</p>' : '') + options.map(function (o, i) { return '<button class="sbtn" data-i="' + i + '">' + esc(o) + '</button>'; }).join('') + '<button class="sbtn" data-i="-1" style="border-color:var(--line);color:var(--sub)">やめる</button></div>';
    document.body.appendChild(el);
    function done(v) { document.body.removeChild(el); ok(v); }
    el.onclick = function (e) { if (e.target === el) done(null); };
    Array.prototype.forEach.call(el.querySelectorAll('button'), function (b) { b.onclick = function () { var i = +b.dataset.i; done(i < 0 ? null : options[i]); }; });
  });
}
function askText(title, ph) {
  return new Promise(function (ok) {
    var el = document.createElement('div'); el.className = 'mdl'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.innerHTML = '<div class="box"><h3>' + esc(title) + '</h3><input class="inp" id="atx" maxlength="100" placeholder="' + esc(ph || '') + '" aria-label="' + esc(ph || title) + '" style="margin-bottom:10px"><button class="sbtn fill" data-i="1">送る</button><button class="sbtn" data-i="0">やめる</button></div>';
    document.body.appendChild(el);
    function done(v) { document.body.removeChild(el); ok(v); }
    el.onclick = function (e) { if (e.target === el) done(null); };
    Array.prototype.forEach.call(el.querySelectorAll('button'), function (b) { b.onclick = function () { done(b.dataset.i === '1' ? $('#atx', el).value : null); }; });
  });
}
function changeStatus(g, m, status, btn) {
  var LEAVE = ['未納', '理由なし', '高齢・体調不良', '逝去', '一時転居', '転居・閉店', 'その他'];
  var p = status === '退会' ? askChoice(m.name + ' 様を「退会」にします', LEAVE, '退会の理由を選んでください。回覧元の方は、先に管理画面で交代が必要です。') : askChoice(m.name + ' 様を「休会」にします', ['休会にする'], 'お休みの扱いになり、未納者の一覧から外れます。戻すときは管理画面で行います。');
  p.then(function (c) {
    if (!c) return;
    btn.disabled = true;
    api('o_setstatus', { memberNo: m.no, status: status, reason: status === '退会' ? c : '' }).then(function () {
      g.members = g.members.filter(function (x) { return x !== m; }); if (m.paid) g.paid--;
      var y = window.scrollY; drawUnpaid(); window.scrollTo(0, y); toast(m.name + ' 様を「' + status + '」にしました');
    }).catch(function (e) { btn.disabled = false; toast(e.message); });
  });
}
var C = { data: null, dist: [], month: 'cur', near: null, find: null };
function circView() {
  sub('回覧元', '<div class="skel" style="height:300px"></div>', 'officer');
  api('o_circ').then(function (d) {
    C.data = d; C.dist = []; C.month = 'cur'; C.near = null; C.find = null;
    var ds = []; d.circs.forEach(function (c) { if (ds.indexOf(c.district) < 0) ds.push(c.district); });
    var n = d.circs.filter(function (c) { return c.gift; }).length, mo = d.months || {};
    sub('回覧元', '<div class="card"><h2>商品券</h2><div class="big">' + n + '<small style="font-size:18px"> / ' + d.circs.length + '人</small></div><p class="muted" style="margin:4px 0 0"><span class="dot2 on" style="width:14px;height:14px;vertical-align:-2px"></span> が商品券あり、<span class="dot2 off" style="width:14px;height:14px;vertical-align:-2px"></span> がなしです</p></div>' +
      '<div class="chips" id="cmon" role="group" aria-label="月"><button data-m="cur" aria-pressed="true">今月' + (mo.cur ? '(' + mo.cur + '月)' : '') + '</button><button data-m="prev" aria-pressed="false">先月' + (mo.prev ? '(' + mo.prev + '月末)' : '') + '</button></div>' +
      '<div class="chips" id="cchips" role="group" aria-label="丁目(続けて押すと、複数選べます)"><button data-d="" aria-pressed="true">すべて</button>' + ds.map(function (x) { return '<button data-d="' + esc(x) + '" aria-pressed="false">' + esc(x) + '</button>'; }).join('') + '</div>' +
      '<p class="muted" style="margin:-4px 2px 10px;font-size:12.5px">丁目は、続けて押すと複数選べます。もう一度押すと外れます。</p>' +
      '<div style="display:flex;gap:8px;margin-bottom:8px"><input id="cq" autocomplete="off" placeholder="🔍 会員名から検索(例: 田中)" aria-label="会員名から検索" style="flex:1;min-width:0;font-size:17px;padding:10px;box-sizing:border-box;border:2px solid var(--line);border-radius:10px"><button class="sbtn fill" id="cqgo" type="button">検索</button></div>' +
      '<div style="margin-bottom:12px"><button class="sbtn" id="cnear" type="button">📍現在地から検索</button> <button class="sbtn" id="cclr" type="button" style="display:none">しぼり込みをやめる</button></div>' +
      '<div class="muted" id="cinfo" style="margin:0 2px 8px" role="status"></div><div class="card" id="clist"></div>', 'officer');
    Array.prototype.forEach.call(document.querySelectorAll('#cmon button'), function (b) { b.onclick = function () { C.month = b.dataset.m; C.near = null; Array.prototype.forEach.call(document.querySelectorAll('#cmon button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); drawCirc(); }; });
    Array.prototype.forEach.call(document.querySelectorAll('#cchips button'), function (b) { b.onclick = function () {
      var v = b.dataset.d;
      if (!v) C.dist = []; else { var i = C.dist.indexOf(v); if (i >= 0) C.dist.splice(i, 1); else C.dist.push(v); }
      Array.prototype.forEach.call(document.querySelectorAll('#cchips button'), function (x) { x.setAttribute('aria-pressed', (x.dataset.d ? C.dist.indexOf(x.dataset.d) >= 0 : !C.dist.length) ? 'true' : 'false'); });
      drawCirc();
    }; });
    function doFind() {
      var q = ($('#cq').value || '').trim(); if (!q) { C.find = null; drawCirc(); return; }
      var gb = $('#cqgo'); gb.disabled = true;
      api('o_circ_find', { q: q }).then(function (r) { gb.disabled = false; C.find = { q: q, hits: r.hits || [] }; drawCirc(); }).catch(function (e) { gb.disabled = false; toast(e.message); });
    }
    $('#cqgo').onclick = doFind; $('#cq').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); doFind(); } };
    $('#cclr').onclick = function () { C.find = null; C.near = null; $('#cq').value = ''; drawCirc(); };
    $('#cnear').onclick = function () {
      if (!navigator.geolocation) return toast('この端末では、現在地を取得できません');
      var nb = $('#cnear'); nb.disabled = true; nb.textContent = '📍現在地を調べています…';
      var done = function () { nb.disabled = false; nb.textContent = '📍現在地から検索'; };
      navigator.geolocation.getCurrentPosition(function (p) {
        api('o_circ_near', { lat: p.coords.latitude, lng: p.coords.longitude, month: C.month }).then(function (r) { done(); C.near = r; drawCirc(); }).catch(function (e) { done(); toast(e.message); });
      }, function () { done(); toast('現在地を取得できませんでした。端末の位置情報を許可してください'); }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 });
    };
    drawCirc();
  }).catch(function (e) { offErr('回覧元', e, 'officer'); });
}
var MI = {
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.3"/><path d="M17 14c2.5 0 4.5 2 4.5 4.5"/>',
  yen: '<circle cx="12" cy="12" r="9"/><path d="M8.5 7l3.5 5 3.5-5M12 12v5M9 13h6M9 15.5h6"/>'
};
function miChip(ico, text, cls, attrs) {
  var svgs = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + MI[ico] + '</svg>';
  return (attrs ? '<button type="button" class="mi ' + (cls || '') + '" ' + attrs + '>' : '<span class="mi ' + (cls || '') + '">') + svgs + esc(text) + (attrs ? '</button>' : '</span>');
}
function fmtDist(m) { return m < 1000 ? '約' + Math.round(m / 10) * 10 + 'm' : '約' + (Math.round(m / 100) / 10) + 'km'; }
function drawCirc() {
  var prev = C.month === 'prev', info = [];
  var rows = C.data.circs.filter(function (c) { return !C.dist.length || C.dist.indexOf(c.district) >= 0; });
  if (C.find) {
    var gs = {}; C.find.hits.forEach(function (h) { (gs[h.district + '\u0001' + h.group] = gs[h.district + '\u0001' + h.group] || []).push(h); });
    rows = rows.filter(function (c) { return gs[c.district + '\u0001' + c.group]; });
    rows.forEach(function (c) { c.__hit = gs[c.district + '\u0001' + c.group].map(function (h) { return h.name + ' 様'; }).slice(0, 4).join('・'); });
    info.push('「' + C.find.q + '」に合う会員さん ' + C.find.hits.length + '人 → ' + rows.length + '班');
  }
  if (C.near) {
    rows = rows.filter(function (c) { return C.near.dist[c.district + '\u0001' + c.group] != null; }); rows.forEach(function (c) { c.__d = C.near.dist[c.district + '\u0001' + c.group]; });
    rows.sort(function (a, b) { return a.__d - b.__d; }); rows = rows.slice(0, 8);
    info.push('現在地から近い順に ' + rows.length + '人' + (C.near.pending ? '(場所をまだ調べ終えていない回覧元が' + C.near.pending + '人います。少し待って、もう一度押してください)' : ''));
  }
  info.unshift(prev ? '先月末の時点の回覧元です(そのあとに交代した班は、交代の日付を付けています)' : '今月の回覧元です');
  $('#cinfo').textContent = info.join(' / '); $('#cclr').style.display = (C.find || C.near) ? '' : 'none';
  $('#clist').innerHTML = rows.length ? rows.map(function (c, i) {
    var who = prev ? c.past : { name: c.name, address: c.address, map: c.map, no: c.no };
    var note = prev ? c.past.note : (c.prevHead ? '前回の回覧元: ' + c.prevHead + (c.swapDate ? '(' + c.swapDate.replace(/-/g, '/') + ' 交代)' : '') : '');
    return '<div class="mrow' + (i === 0 ? ' first' : '') + '"><div><div class="nm"><span class="dot2 ' + (c.gift ? 'on' : 'off') + '" role="img" aria-label="' + (c.gift ? '商品券あり' : '商品券なし') + '"></span>' + esc(who.name) + (who.address ? '<span class="cad">' + esc(who.address) + '</span>' : (prev && c.past.missing ? '<span class="cad none">(名簿に住所が見つかりません)</span>' : '')) + '</div>' +
      '<div class="mis">' + miChip('pin', c.district || '(丁目なし)') + miChip('flag', (c.group || '-') + '班') + miChip('people', (c.count || 0) + '人') +
      (c.__d != null ? miChip('pin', fmtDist(c.__d), 'ok') : '') +
      (c.unpaid ? miChip('yen', '未納 ' + c.unpaid + '人', 'warn', 'data-up="' + i + '" aria-label="' + esc((c.group || '') + '班の未納者 ' + c.unpaid + '人を見る') + '"') : miChip('yen', '未納 0', 'ok')) + '</div>' +
      (note ? '<div class="ad" style="color:#b45309;font-weight:700">' + (prev ? '▶ ' : '') + esc(note) + '</div>' : '') +
      (c.__hit ? '<div class="ad">該当: ' + esc(c.__hit) + '</div>' : '') +
      (c.memo ? '<div class="ad" style="white-space:pre-wrap">備考: ' + esc(c.memo) + '</div>' : '') + (c.lineMemo ? '<div class="ad" style="white-space:pre-wrap">LINE備考: ' + esc(c.lineMemo) + '</div>' : '') +
      '</div><div class="acts">' + (who.map ? mapBtn(who.map) : '') + (prev ? '' : docBtn(c) + '<button class="sbtn" data-chg="' + i + '" style="border-color:#b45309;color:#b45309">回覧元変更</button>') + '<button class="sbtn" data-mem="' + i + '">班員を見る</button></div></div>';
  }).join('') : '<p>該当する方はいません。</p>';
  bindMaps($('#clist')); if (!prev) bindDocs($('#clist'));
  Array.prototype.forEach.call(document.querySelectorAll('#clist [data-chg]'), function (b) { b.onclick = function () { var c = rows[+b.dataset.chg]; CH.district = c.district; CH.group = c.group; go('o_chg'); }; });
  Array.prototype.forEach.call(document.querySelectorAll('#clist [data-mem]'), function (b) { b.onclick = function () { var c = rows[+b.dataset.mem]; R.pre = { dist: c.district, grp: c.group }; go('o_roster'); }; });
  Array.prototype.forEach.call(document.querySelectorAll('#clist [data-up]'), function (b) { b.onclick = function () { var c = rows[+b.dataset.up]; U.pre = { dist: c.district, grp: c.group }; go('o_unpaid'); }; });
}

/* ===== 回覧元変更通知(班員から新しい回覧元を選ぶ → スプレッドシートを書き換える) ===== */
var CH = { district: '', group: '', pick: null, busy: false };
function chgView() {
  if (!CH.group) return go('o_circ');
  sub('回覧元の変更', '<div class="skel" style="height:260px"></div>', 'o_circ');
  api('o_circ_members', { district: CH.district, group: CH.group }).then(function (d) {
    CH.pick = null;
    sub('回覧元の変更', '<div class="card"><h2>' + esc(d.district + ' ' + d.group + '班') + '</h2><p class="muted" style="margin:0 0 6px">今の回覧元: <b>' + esc(d.heads.join('・') || '(なし)') + '</b><br>新しく回覧元になる方を、えらんでください。</p><div id="chlist">' +
      d.members.map(function (m, i) { return '<button class="chpick" data-i="' + i + '"' + (m.circ ? ' disabled' : '') + ' aria-pressed="false"><b>' + esc(m.name) + '</b>' + (m.circ ? ' <span class="tg">今の回覧元</span>' : '') + '<span class="muted" style="display:block">' + esc(m.address || '(住所なし)') + '</span></button>'; }).join('') +
      (d.members.length ? '' : '<p>この班の会員が見つかりません。</p>') + '</div></div><div id="chform"></div>', 'o_circ');
    Array.prototype.forEach.call(document.querySelectorAll('#chlist .chpick'), function (b) {
      b.onclick = function () {
        var m = d.members[+b.dataset.i]; CH.pick = m;
        Array.prototype.forEach.call(document.querySelectorAll('#chlist .chpick'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $('#chform').innerHTML = '<div class="card"><h2>新しい回覧元: ' + esc(m.name) + ' 様</h2>' +
          '<label class="muted" for="chaddr">住所(登録ずみ。まちがいがあれば直してください)</label><input id="chaddr" value="' + esc(m.address) + '" autocomplete="off" style="width:100%;font-size:18px;padding:10px;box-sizing:border-box;border:2px solid var(--line);border-radius:10px;margin:4px 0 12px">' +
          '<label class="muted" for="chnote">連絡事項(なくてもOK)</label><textarea id="chnote" rows="3" maxlength="300" placeholder="例: 12月から交代します。電話は…" style="width:100%;font-size:17px;padding:10px;box-sizing:border-box;border:2px solid var(--line);border-radius:10px;margin:4px 0 12px;font-family:inherit"></textarea>' +
          '<button class="btn" id="chgo">この内容で変更する</button><p class="small" style="margin:8px 2px 0">押すと、スプレッドシートの回覧元・会員状況・交代日・前任者が書き換わります。</p></div>';
        $('#chgo').onclick = function () {
          if (CH.busy) return;
          var addr = $('#chaddr').value.trim(), note = $('#chnote').value.trim();
          askChoice(d.group + '班の回覧元を変更します', ['変更する'], (d.heads.join('・') || '(なし)') + ' → ' + m.name + ' 様').then(function (v) {
            if (!v || CH.busy) return;
            CH.busy = true; $('#chgo').disabled = true;
            api('o_circ_change', { memberNo: m.no, address: addr, note: note }).then(function (r) {
              CH.busy = false; CH.group = ''; toast(r.group + '班の回覧元を ' + r.name + ' 様に変更しました'); go('o_circ');
            }).catch(function (e) { CH.busy = false; var g = $('#chgo'); if (g) g.disabled = false; toast(e.message); });
          });
        };
        $('#chform').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
    });
  }).catch(function (e) { offErr('回覧元の変更', e, 'o_circ'); });
}

var SC = { mode: 'matsuri' };
var MODE_LABEL = { matsuri: '祭礼', engeikai: '演芸会', disaster: '災害' };
var MODE_HINT = { matsuri: '会員証・フォームのQRを読むと、お菓子の申込を確認して「受付待ち」に入れます(大きな画面の「QR受付画面」で、順番に受け取りを進めます)。', engeikai: '会員証のQRで、来場を記録し、お土産の申込があれば「受付待ち」に入れます(同じ方は来場を1回だけ数えます)。紙の申込の方も、この会員証で引換できます(「紙申込があります(引換券渡し済み)」と出ます)。', disaster: '会員証のQRで、会員・世帯・登録されているご家族を確認します。' };
function scanView() {
  var can = false; try { can = !!(window.liff && liff.isApiAvailable && liff.isApiAvailable('scanCodeV2')); } catch (e) { can = false; }
  sub('QR スキャン', '<div class="seg" id="smode">' + Object.keys(MODE_LABEL).map(function (k) { return '<button data-m="' + k + '" aria-pressed="' + (SC.mode === k) + '">' + MODE_LABEL[k] + '</button>'; }).join('') + '</div>' +
    '<p class="muted" id="shint" style="margin:0 4px 12px"></p>' +
    (can ? '<button class="btn" id="sgo">' + svg('o_checkin').replace('<svg', '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"') + 'QRを読み取る(LINE)</button><div style="height:8px"></div>' : '') +
    '<button class="btn ' + (can ? 'ghost' : '') + '" id="sgo2">📷 カメラで読み取る(この画面)</button><div id="shost" style="margin-top:8px"></div><p class="small" style="margin:6px 4px 0">QRスキャナーをお持ちなら、下の入力欄に読み取るだけでも受付できます。</p>' +
    '<div class="card" style="margin-top:14px"><h2>会員コードを入力</h2><div class="inrow"><input id="scode" maxlength="60" autocomplete="off" autocapitalize="characters" placeholder="例: K7M2Q9XT" aria-label="会員コード"><button class="sbtn fill" id="sok">確認</button></div></div><div id="sres"></div>' +
    '', 'o_scan');
  function hint() { $('#shint').textContent = MODE_HINT[SC.mode]; }
  hint();
  Array.prototype.forEach.call(document.querySelectorAll('#smode button'), function (b) { b.onclick = function () { SC.mode = b.dataset.m; Array.prototype.forEach.call(document.querySelectorAll('#smode button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); hint(); $('#sres').innerHTML = ''; }; });
  $('#sok').onclick = function () { var v = $('#scode').value; if (!v.trim()) return toast('会員コードを入力してください'); doScan(v); };
  $('#sgo2').onclick = function () { camScan({ host: $('#shost'), keep: true, onCode: function (c) { doScan(c); } }); };
  if (can) $('#sgo').onclick = function () {
    liff.scanCodeV2().then(function (r) { if (r && r.value) doScan(r.value); }).catch(function (e) { toast('読み取りできませんでした: ' + (e && e.message || e)); });
  };
}
function autoQueue(r) {   // 祭礼・演芸会は、読んだらそのまま受付待ちに入れる(続けて何人読んでも、順番に並ぶ)
  if (!r || r.mode === 'disaster' || !r.apps) return;
  if (r.mode === 'matsuri' && r.fee && r.fee.unpaid) return toast('町会費が 未納です。受付待ちには入れていません');
  var todo = r.apps.filter(function (a) { return !a.received && a.channel !== '自動申込(未納)'; });
  if (!todo.length) return toast(r.apps.length ? 'すでに受取済みです' : '申込が見つかりません');
  var chain = Promise.resolve();
  todo.forEach(function (a) { chain = chain.then(function () { return api('o_queue_add', { id: a.id }); }); });
  chain.then(function () { toast((r.person.memberName || r.person.name) + ' 様を受付待ちに入れました'); }).catch(function (e) { toast(e.message); });
}
function doScan(code) {
  $('#sres').innerHTML = '<div class="card"><div class="skel" style="height:120px"></div></div>';
  api('o_scan', { mode: SC.mode, code: code }).then(function (r) { $('#scode').value = ''; drawScan(r); window.scrollTo(0, $('#sres').offsetTop - 70); autoQueue(r); })
    .catch(function (e) { $('#sres').innerHTML = '<div class="card scanres warn"><b>確認できませんでした</b><p>' + esc(e.message) + '</p></div>'; });
}
function appRowsHtml(apps, first) {
  return apps.map(function (a, i) {
    var paper = a.channel === '紙申込書';
    return '<div class="mrow' + (i === 0 && first ? ' first' : '') + '" style="margin-top:8px"><div><div class="nm">' + (a.event ? '<span class="tg">' + esc(a.event) + '</span> ' : '') + a.units + '個 ／ ' + esc(a.guardian || a.people.join('、')) + (paper ? ' <span class="tg">紙の申込(引換券)</span>' : ' <span class="tg">' + esc(a.channel) + '</span>') + '</div>' +
      (a.kids && a.kids.length && a.guardian ? '<div class="ad">' + esc(a.kids.map(function (k) { return k.name + (k.grade ? '(' + k.grade + ')' : ''); }).join('、')) + '</div>' : '') +
      (a.note ? '<div class="ad">連絡事項: ' + esc(a.note) + '</div>' : '') +
      (a.received ? '<div class="ad" style="color:var(--bad);font-weight:700">受取済み ' + esc(a.receivedAt) + (a.byOther ? '(' + esc(a.via) + 'の申込で受取済み)' : '') + '</div>' : '') + '</div><div class="acts"><button class="sbtn ' + (a.received ? '' : 'ok') + '" data-id="' + esc(a.id) + '" data-r="' + (a.received ? 0 : 1) + '">' + (a.received ? '受取を取り消す' : '渡した(受取済みにする)') + '</button>' + (a.received ? '' : '<button class="sbtn" data-q="' + esc(a.id) + '">受付待ちへ</button>') + '</div></div>';
  }).join('');
}
function bindRecv(box, apps, how, redraw) {
  Array.prototype.forEach.call(box.querySelectorAll('[data-q]'), function (b) {
    b.onclick = function () { b.disabled = true; api('o_queue_add', { id: b.dataset.q }).then(function (x) { toast(x.note || '受付待ちに入れました(QR受付画面に出ます)'); }).catch(function (e) { b.disabled = false; toast(e.message); }); };
  });
  Array.prototype.forEach.call(box.querySelectorAll('[data-id]'), function (b) {
    b.onclick = function () {
      b.disabled = true;
      api('o_receive', { id: b.dataset.id, received: b.dataset.r === '1', how: how }).then(function (x) {
        apps.forEach(function (a) { if (a.id === x.id) { a.received = x.received; a.receivedAt = x.receivedAt; } });
        redraw(); toast(x.received ? '受取済みにしました' : '取り消しました');
      }).catch(function (e) { b.disabled = false; toast(e.message); });
    };
  });
}
function findDraw(d) {
  var box = $('#fres'), all = [];
  box.innerHTML = d.results.length ? d.results.map(function (g) {
    all = all.concat(g.apps);
    return '<div class="card scanres ' + (g.apps.length ? 'good' : 'warn') + '"><div class="nm" style="font-size:18px;font-weight:700">' + esc(g.memberName) + ' 様</div><div class="muted">' + esc([g.district, g.group && g.group + '班', g.memberNo].filter(Boolean).join(' ・ ')) + '</div>' +
      (g.apps.length ? appRowsHtml(g.apps, false) : '<p style="margin:8px 0 0"><b>' + esc(d.event) + 'の申込は見つかりません。</b></p>') + '</div>';
  }).join('') : '<div class="card scanres warn"><b>該当する方がいません</b><p class="muted">お名前の一部、会員番号で探せます。お子様のお名前でも探せます。</p></div>';
  bindRecv(box, all, '検索', function () { findDraw(d); });
}
/* ---------- QR(ボタン1つから、受付・スキャン・検索を選ぶ) ---------- */
function qrHubView() {
  var btn = function (k, t, d) { return '<button class="btn" data-k="' + k + '" style="text-align:left;margin-bottom:12px"><div style="font-size:19px">' + t + '</div><div style="font-size:13px;font-weight:400;opacity:.85;margin-top:2px">' + d + '</div></button>'; };
  sub('QR', btn('o_desk', '① 受付', '大きな画面。受付待ちの方を、順番に「受け取りました」で進めます') + btn('o_scanrun', '② スキャン', '会員証・フォームのQRを読む(祭礼・演芸会・防災)。祭礼・演芸会は、読んだ順に受付待ちへ') + btn('o_search', '③ 検索', '会員氏名・住所・メールアドレス・申込者名などの一部で探して、受付待ちへ'), 'officer');
  Array.prototype.forEach.call(document.querySelectorAll('[data-k]'), function (b) { b.onclick = function () { go(b.dataset.k); }; });
}
function searchView() {
  sub('QR 検索', '<div class="card"><p class="muted" style="margin:0 0 8px">会員氏名・住所・メールアドレス・申込者名・お子様名・会員番号などの一部で探せます(空白で区切ると、すべてを含む方を探します)。祭礼・演芸会の今年度の申込が対象です。</p><div class="inrow"><input id="fq" autocomplete="off" placeholder="例: 田中 浜田山1" aria-label="検索"><button class="sbtn fill" id="fok">探す</button></div></div><div id="fres"></div>', 'o_scan');
  function go1() {
    var q = $('#fq').value.trim(); if (!q) return toast('探したい言葉を入れてください');
    $('#fres').innerHTML = '<div class="card"><div class="skel" style="height:80px"></div></div>';
    api('o_find', { event: '', q: q }).then(function (d) {
      var all = [];
      $('#fres').innerHTML = d.results.length ? d.results.map(function (g) {
        all = all.concat(g.apps);
        return '<div class="card scanres ' + (g.apps.length ? 'good' : 'warn') + '"><div class="nm" style="font-size:18px;font-weight:700">' + esc(g.memberName) + ' 様</div><div class="muted">' + esc([g.district, g.group && g.group + '班', g.memberNo, g.address].filter(Boolean).join(' ・ ')) + '</div>' +
          (g.apps.length ? appRowsHtml(g.apps, false) : '<p style="margin:8px 0 0"><b>今年度の申込は見つかりません。</b></p>') + '</div>';
      }).join('') : '<div class="card scanres warn"><b>該当する方がいません</b><p class="muted">言葉を短くすると見つかることがあります。</p></div>';
      bindRecv($('#fres'), all, '検索', go1);
    }).catch(function (e) { $('#fres').innerHTML = '<div class="card scanres warn"><b>探せませんでした</b><p>' + esc(e.message) + '</p></div>'; });
  }
  $('#fok').onclick = go1; $('#fq').onkeydown = function (e) { if (e.key === 'Enter') go1(); };
}
function doFind() {
  var q = $('#fq').value.trim(); if (!q) return toast('お名前か会員番号を入れてください');
  var ev = SC.mode === 'engeikai' ? '演芸会' : '祭礼';
  $('#fres').innerHTML = '<div class="card"><div class="skel" style="height:80px"></div></div>';
  api('o_find', { event: ev, q: q }).then(findDraw).catch(function (e) { $('#fres').innerHTML = '<div class="card scanres warn"><b>探せませんでした</b><p>' + esc(e.message) + '</p></div>'; });
}
function unpaidBanner(r) {
  return r && r.fee && r.fee.unpaid ? '<div class="card" style="border:3px solid #c0392b;background:#fdecea;text-align:center;padding:16px"><div style="font-size:clamp(28px,6vw,44px);font-weight:900;color:#c0392b">未納です</div><div style="margin-top:6px;font-weight:700">' + esc(r.fee.year) + '年度の町会費が 未納 です。<br>納入を ご案内ください(お菓子の お渡しは 確認してから)。</div></div>' : '';
}
/** 演芸会: 紙申込があるときの案内(LINEの会員証でも、紙の申込として引換できます。受取は1回だけ) */
function paperBox(r) {
  var h = '', pi = r.paperIssued;
  if (pi) h += '<div class="card scanres warn" style="margin:10px 0 0;border:3px solid #b87400"><div style="font-size:22px;font-weight:900;color:#b87400">📄 紙申込があります(引換券 渡し済み)</div>' +
    '<p style="margin:8px 0 0">' + esc(pi.units) + '個の紙のお申込みです。' + (pi.received ? '<b style="color:var(--bad)">すでに受取済みです(' + esc(pi.receivedAt) + ')。二重にお渡ししないでください。</b>' : '<b>紙の引換券をお持ちか、確認してください。</b>') + '</p>' +
    (pi.received ? '' : '<p style="margin:6px 0 0">この会員証でも、紙の申込として引換できます(受取は1回だけ。下の申込の「受取」を押すと、紙の引換券では もう受け取れません)。<br><span class="muted">お持ちでないときは、「ご氏名」と「ご住所」の記載をお願いし、あとで紙の申込書と照合します。</span></p>') + '</div>';
  if (r.groupPaper && r.groupPaper.length) h += '<div class="card scanres warn" style="margin:10px 0 0"><div style="font-weight:800;color:#b87400">📄 この班に、お名前不明の紙申込があります(' + r.groupPaper.length + '件)</div><p class="muted" style="margin:4px 0">この会員が申込した方なら、「この紙申込で引換」を押してください。違う場合は押さないでください。</p>' +
    r.groupPaper.map(function (g) { return '<div class="mrow first" style="border:0;padding:4px 0"><span>' + esc(g.units) + '個 ・ ' + esc(fmtMd(g.at)) + '</span> <button type="button" class="mini" data-gpid="' + esc(g.id) + '">この紙申込で引換</button></div>'; }).join('') + '</div>';
  return h;
}
function gpBind(box) {
  Array.prototype.forEach.call(box.querySelectorAll('[data-gpid]'), function (b) {
    b.onclick = function () { b.disabled = true; api('o_queue_add', { id: b.dataset.gpid }).then(function (x) { toast('この紙申込を、受付待ちに入れました'); }).catch(function (e) { b.disabled = false; toast(e.message); }); };
  });
}
function drawScan(r) {
  var p = r.person, h = '';
  var who = '<div class="nm" style="font-size:19px;font-weight:700">' + esc(p.memberName || p.name) + ' 様</div><div class="muted">' + esc([p.district, p.group && p.group + '班', p.memberNo, p.role].filter(Boolean).join(' ・ ')) + (p.memberName && p.name !== p.memberName ? '(' + esc(p.name) + ')' : '') + '</div>';
  if (r.mode === 'matsuri') {
    h = unpaidBanner(r) + '<div class="card scanres ' + (r.apps.length ? 'good' : 'warn') + '"><h2>祭礼 ' + r.year + ' の申込' + (r.via ? ' <span class="tg">' + esc(r.via) + '</span>' : '') + '</h2>' + who + (r.apps.length ? appRowsHtml(r.apps, true) : '<p style="margin-top:8px"><b>この会員の祭礼の申込は、見つかりません。</b><br><span class="muted">当日分は、受付の方が管理画面で入力します。</span></p>') + '</div>';
  } else if (r.mode === 'engeikai') {
    h = '<div class="card scanres ' + (r.already ? 'warn' : 'good') + '"><h2>演芸会 ' + r.year + '</h2>' + who + '<p style="margin:10px 0 0"><b>' + (r.already ? 'すでに来場を記録済みです(' + esc(r.already) + ')' : '✓ 来場を記録しました') + '</b></p><p class="muted" style="margin:4px 0 0">来場者 合計 ' + r.checkedIn + ' 人</p>' +
      paperBox(r) +
      (r.apps && r.apps.length ? '<h2 style="margin-top:12px">お土産の申込</h2>' + appRowsHtml(r.apps, true) : '<p class="muted" style="margin:6px 0 0">事前の申込は、見つかりません。</p>') + '' + '</div>';
  } else {
    var hh = r.household, sp = r.supply || {}, sq = r.supplyQty || {};
    h = (r.canAdmin ? disSeg('r') : '') + '<div class="card scanres good"><h2>災害 確認</h2><dl class="kv"><dt>LINE会員氏名</dt><dd><b>' + esc(p.lineName || p.name) + '</b></dd><dt>会員本人氏名</dt><dd><b>' + esc(p.memberName || '(名簿にありません)') + '</b></dd>' +
      '<dt>区分</dt><dd>' + esc([p.district, p.group && p.group + '班', p.memberNo, p.role].filter(Boolean).join(' ・ ')) + '</dd>' +
      '<dt>安否</dt><dd><b>' + (r.already ? '記録済み' : '✓ 記録しました') + '</b> <span class="muted">' + esc(fmtMd(r.already || r.recordedAt || '')) + '</span></dd>' +
      '<dt>支援物資</dt><dd><div class="supb"><span class="supck' + (sp.done ? ' on' : '') + '"><span class="bx">' + (sp.done ? '☑' : '☐') + '</span> <b>' + (sp.done ? '渡した' : '渡してない') + '</b></span>' + (sp.done ? '<span class="muted">累計 <b>' + (sp.qty || 0) + '</b> ' + (sp.at ? '・最後 ' + esc(fmtMd(sp.at)) : '') + '</span>' : '') + '</div>' +
      '<div class="supb" style="margin-top:8px"><select id="supn" class="inp" style="width:auto;min-height:42px;padding:4px 10px" aria-label="渡した数">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<option value="' + n + '">' + n + '</option>'; }).join('') + '</select><button type="button" class="btn" id="supgo" style="min-height:42px;padding:8px 16px;width:auto">☑ 渡した(数に追加)</button>' + (sp.canUndo ? '<button type="button" class="mini" id="supundo">直前を取り消す</button>' : '') + '</div>' +
      (sq.memo ? '<div class="muted" style="margin-top:4px">' + esc(sq.memo) + '</div>' : '') + '</dd></dl>' +
      '<p class="muted" style="margin:8px 0 0">確認済み 合計 ' + r.checkedIn + ' 人 ・ 物資を渡した 合計 ' + (r.suppliesGiven || 0) + ' 人</p></div>' +
      '<div class="card"><h2>防災登録(世帯)</h2>' + (r.households && r.households.length ? r.households.map(function (x) {
        return '<div class="bov"><div class="h">' + esc(x.label) + ' ・ ' + x.count + '人</div>' + (x.members ? '<div class="m">' + esc(x.members) + '</div>' : '') + (x.care ? '<div class="m" style="color:#b3261e">配慮: ' + esc(x.care) + '</div>' : '') + (x.tel ? '<div class="m">連絡先: ' + esc(x.tel) + '</div>' : '') + (x.note ? '<div class="m">' + esc(x.note) + '</div>' : '') + '</div>';
      }).join('') : '<p class="muted" style="margin:0">防災登録はありません。<br>(会員が、会員証の「編集」から登録できます。任意です)</p>') + '</div>' +
      (hh ? '<div class="card"><h2>お住まい</h2><div class="nm">' + esc(hh.name) + ' 様</div><div class="ad">' + esc(hh.district) + ' ' + esc(hh.group) + '班 ・ ' + esc(hh.address) + '</div>' + (hh.head ? '<div class="ad">回覧元: ' + esc(hh.head) + '</div>' : '') + '<div class="muted" style="margin-top:4px">名簿の会員数: ' + hh.count + '人(世帯数ではありません)</div><div class="acts" style="margin-top:8px">' + mapBtn(hh.map) + '</div></div>' : '') +
      '<div class="card"><h2>LINE登録のご家族</h2>' + (r.family && r.family.length ? r.family.map(function (f) { return '<div class="mrow first" style="border:0;padding:4px 0"><span class="nm">' + esc(f.name) + '</span> <span class="muted">' + esc(f.relation) + '</span></div>'; }).join('') : '<p class="muted">登録はありません。</p>') + '</div>';
  }
  $('#sres').innerHTML = h; bindMaps($('#sres')); gpBind($('#sres'));
  disSegBind(r);
  var sg = $('#supgo'), su = $('#supundo');
  function supSend(body) {
    return api('o_supply', Object.assign({ key: r.supply.key, isNo: r.supply.isNo, name: (r.person.memberName || r.person.name) }, body)).then(function (x) {
      r.supply.done = x.done; r.supply.qty = x.qty; r.supply.at = x.at; r.supply.canUndo = x.canUndo; r.supplyQty = Object.assign({}, r.supplyQty, { qty: x.qty }); r.suppliesGiven = x.suppliesGiven;
      drawScan(r); toast(body.undo ? '取り消しました' : (body.add + ' 個を追加しました(累計 ' + x.qty + ')'));
    }).catch(function (e) { toast(e.message); drawScan(r); });
  }
  if (sg) sg.onclick = function () { sg.disabled = true; supSend({ add: Number($('#supn').value) }); };
  if (su) su.onclick = function () { cf('直前の「渡した」の記録を取り消します。よろしいですか?', function () { supSend({ undo: true }); }); };
  bindRecv($('#sres'), r.apps || [], 'QR', function () { drawScan(r); });
}

/** 災害のQR読み取り結果: 受付画面 / 管理者画面(管理者だけ。PC管理システムの防災登録と同じデータ) */
function disSeg(v) { return '<div class="seg" id="dseg" style="margin-bottom:10px"><button type="button" data-v="r" aria-pressed="' + (v === 'r') + '">受付画面</button><button type="button" data-v="a" aria-pressed="' + (v === 'a') + '">管理者画面</button></div>'; }
function disSegBind(r) { var d = $('#dseg'); if (!d) return; Array.prototype.forEach.call(d.querySelectorAll('button'), function (b) { b.onclick = function () { if (b.dataset.v === 'a') adminBoDraw(r); else drawScan(r); }; }); }
function adminBoDraw(r, data, edit) {
  var no = r.person.memberNo;
  if (!data) { $('#sres').innerHTML = disSeg('a') + '<div class="card"><div class="skel" style="height:200px"></div></div>'; disSegBind(r); return api('a_bo_get', { no: no }).then(function (d) { adminBoDraw(r, d, null); }).catch(function (e) { $('#sres').innerHTML = disSeg('a') + '<div class="card scanres warn"><b>開けませんでした</b><p>' + esc(e.message) + '</p></div>'; disSegBind(r); }); }
  var x = edit && edit !== 'new' ? data.households.filter(function (h) { return h.id === edit; })[0] : null, f = x || { label: '', count: '', members: '', care: '', tel: '', note: '' };
  var sup = data.supply || {};
  var h = disSeg('a') + '<div class="card"><h2>支援物資(' + data.year + '年)</h2><div class="nm" style="font-weight:700">' + esc(data.memberName) + ' 様 <span class="muted">' + esc(no) + '</span></div>' +
    '<div class="field"><label class="l" for="aq">配布数量(累計・手で直せます)</label><input class="inp" id="aq" inputmode="numeric" maxlength="6" value="' + esc(sup.qty) + '" placeholder="例: 3"></div>' +
    '<div class="field"><label class="l" for="am">品目・メモ<span class="opt2">(任意)</span></label><input class="inp" id="am" maxlength="200" value="' + esc(sup.memo) + '" placeholder="例: 水2L×6・毛布"></div>' +
    '<button class="btn" id="aqsv">配布数量を保存</button>' + (sup.at ? '<p class="small" style="margin:6px 0 0">最終更新: ' + esc(fmtMd(sup.at)) + (sup.by ? ' ' + esc(sup.by) : '') + '</p>' : '') + '</div>' +
    '<div class="card"><h2>防災登録(世帯)</h2>' + (data.households.length ? data.households.map(function (g) {
      return '<div class="bov"><div class="h">' + esc(g.label) + ' ・ ' + g.count + '人</div>' + (g.members ? '<div class="m">' + esc(g.members) + '</div>' : '') + (g.care ? '<div class="m" style="color:#b3261e">配慮: ' + esc(g.care) + '</div>' : '') +
        '<div style="margin-top:6px;display:flex;gap:8px"><button type="button" class="sbtn" data-ed="' + esc(g.id) + '" style="min-height:36px;padding:4px 14px">編集</button><button type="button" class="sbtn" data-rm="' + esc(g.id) + '" style="min-height:36px;padding:4px 14px;color:var(--bad)">削除</button></div></div>';
    }).join('') : '<p class="muted" style="margin:0">登録はありません。</p>') + '</div>' +
    '<div class="card"><h2>' + (x ? '世帯を直す' : '世帯を追加') + '</h2>' +
    '<div class="field"><label class="l" for="bls">世帯の呼び名</label>' + hhLabelHtml(f.label, data.households.filter(function (g) { return !x || g.id !== x.id; }).map(function (g) { return g.label; })) + '</div>' +
    '<div class="field"><label class="l" for="bc">世帯の人数</label><input class="inp" id="bc" inputmode="numeric" maxlength="2" value="' + esc(f.count) + '"></div>' +
    '<div class="field"><label class="l" for="bm">世帯のメンバー</label><textarea class="inp" id="bm" maxlength="300">' + esc(f.members) + '</textarea></div>' +
    '<div class="field"><label class="l" for="bk2">配慮が必要な方</label><textarea class="inp" id="bk2" maxlength="200">' + esc(f.care) + '</textarea></div>' +
    '<div class="field"><label class="l" for="bt">連絡先</label><input class="inp" id="bt" maxlength="30" inputmode="tel" value="' + esc(f.tel) + '"></div>' +
    '<div class="field"><label class="l" for="bn">メモ</label><textarea class="inp" id="bn" maxlength="300">' + esc(f.note) + '</textarea></div>' +
    '<button class="btn" id="absv">' + (x ? '保存する' : '追加する') + '</button>' + (x ? '<div style="height:8px"></div><button class="btn ghost" id="abcn">やめる</button>' : '') + '</div>' +
    '<p class="small" style="margin:0 4px 12px">この内容は、PC管理システムの「防災登録・支援物資」と同じデータです(ここで保存すると、PC側にも反映されます)。</p>';
  $('#sres').innerHTML = h; disSegBind(r); hhLabelBind();
  var again = function () { return api('a_bo_get', { no: no }).then(function (d) { r.supplyQty = d.supply; adminBoDraw(r, d, null); }); };
  $('#aqsv').onclick = function () { var b = $('#aqsv'); b.disabled = true; api('a_supply_save', { no: no, qty: $('#aq').value, memo: $('#am').value }).then(function () { toast('保存しました'); return again(); }).catch(function (e) { b.disabled = false; toast(e.message); }); };
  $('#absv').onclick = function () { var b = $('#absv'); b.disabled = true; api('a_bo_save', { no: no, id: x ? x.id : '', label: $('#bl').value, count: $('#bc').value, members: $('#bm').value, care: $('#bk2').value, tel: $('#bt').value, note: $('#bn').value }).then(function () { toast('保存しました'); return again(); }).catch(function (e) { b.disabled = false; toast(e.message); }); };
  if ($('#abcn')) $('#abcn').onclick = function () { adminBoDraw(r, data, null); };
  Array.prototype.forEach.call($('#sres').querySelectorAll('[data-ed]'), function (b) { b.onclick = function () { adminBoDraw(r, data, b.dataset.ed); window.scrollTo(0, document.body.scrollHeight); }; });
  Array.prototype.forEach.call($('#sres').querySelectorAll('[data-rm]'), function (b) { b.onclick = function () { cf('この世帯の登録を削除します。よろしいですか?', function () { api('a_bo_delete', { no: no, id: b.dataset.rm }).then(function () { toast('削除しました'); return again(); }).catch(function (e) { toast(e.message); }); }); }; });
}

/* ---------- カメラ読み取り(この画面のカメラ。LINEの読み取りが使えないとき・連続で読むとき) ---------- */
var CAM = null;
function camStop() { if (CAM) { CAM.stop(); CAM = null; } }
function camScan(o) {   // o: { onCode(code), host(要素。無ければ全画面), keep(true=読んだあとも続ける) }
  camStop();
  var host = o.host, ov = null;
  if (!host) { ov = document.createElement('div'); ov.style.cssText = 'position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px'; document.body.appendChild(ov); host = ov; }
  host.innerHTML = '<video playsinline muted style="width:100%;max-width:520px;border-radius:14px;background:#000"></video><p class="cam-m" style="margin:10px 0;' + (ov ? 'color:#fff' : '') + '">QRを枠の中に映してください</p><div class="inrow"><button class="sbtn cam-x" type="button">' + (ov ? '閉じる' : 'カメラを止める') + '</button><label class="sbtn" style="cursor:pointer">写真から読む<input type="file" class="cam-f" accept="image/*" capture="environment" style="display:none"></label></div><canvas style="display:none"></canvas>';
  var video = $('video', host), cv = $('canvas', host), ctx = cv.getContext('2d', { willReadFrequently: true }), msg = $('.cam-m', host);
  var stream = null, raf = 0, alive = true, busy = false, last = '', lastAt = 0, det = null;
  function say(t) { msg.textContent = t; }
  function stop() { alive = false; cancelAnimationFrame(raf); if (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; } if (ov) ov.remove(); else host.innerHTML = ''; }
  CAM = { stop: stop };
  function got(code) {
    var now = Date.now(); if (code === last && now - lastAt < 3000) return; last = code; lastAt = now;
    if (navigator.vibrate) navigator.vibrate(80);
    if (!o.keep) { camStop(); }
    o.onCode(code);
  }
  function decodeCanvas() {
    if (!window.jsQR) { say('QRを読む部品を読み込めませんでした。通信状態を確認してください。'); return ''; }
    var f = window.jsQR(ctx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height, { inversionAttempts: 'attemptBoth' });
    return f ? f.data : '';
  }
  function tick() {
    if (!alive) return;
    raf = requestAnimationFrame(tick);
    if (busy || video.readyState < 2 || !video.videoWidth) return;
    busy = true;
    var finish = function () { setTimeout(function () { busy = false; }, 250); };
    var fromCanvas = function () {
      var sc = Math.min(1, 720 / Math.max(video.videoWidth, video.videoHeight)); cv.width = Math.round(video.videoWidth * sc); cv.height = Math.round(video.videoHeight * sc);
      ctx.drawImage(video, 0, 0, cv.width, cv.height); var c = decodeCanvas(); if (c) got(c); finish();
    };
    if (det) det.detect(video).then(function (r) { if (r.length && r[0].rawValue) { got(r[0].rawValue); finish(); } else fromCanvas(); }).catch(function () { det = null; fromCanvas(); });
    else fromCanvas();
  }
  $('.cam-x', host).onclick = camStop;
  $('.cam-f', host).onchange = function (e) {
    var f = e.target.files && e.target.files[0]; if (!f) return;
    createImageBitmap(f).then(function (bm) {
      var sc = Math.min(1, 1600 / Math.max(bm.width, bm.height)); cv.width = Math.round(bm.width * sc); cv.height = Math.round(bm.height * sc); ctx.drawImage(bm, 0, 0, cv.width, cv.height);
      var c = decodeCanvas(); if (c) got(c); else say('写真からQRを読めませんでした。QRを大きく写して、もう一度お試しください。');
    }).catch(function () { say('写真を開けませんでした。'); });
  };
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { say('この画面ではカメラを使えません。「写真から読む」か、QRスキャナー(入力欄)をお使いください。'); return; }
  navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } } }).then(function (st) {
    if (!alive) { st.getTracks().forEach(function (t) { t.stop(); }); return; }
    stream = st; video.srcObject = st; return video.play();
  }).then(function () {
    if (!alive) return;
    if ('BarcodeDetector' in window) { try { det = new window.BarcodeDetector({ formats: ['qr_code'] }); } catch (e) { det = null; } }
    say('カメラ起動中。QRを枠の中に映してください。'); raf = requestAnimationFrame(tick);
  }).catch(function (e) {
    say('カメラを起動できません(' + (e && e.name || 'エラー') + ')。スマホ/ブラウザの設定でカメラを「許可」にするか、「写真から読む」をお使いください。');
  });
}
document.addEventListener('visibilitychange', function () { if (document.hidden) camStop(); });

/* ---------- QR受付画面(大きな画面): 受付待ちの方を1人ずつ「受け取りました」で進める ---------- */
var DK = { mode: 'matsuri', timer: 0, items: [], total: 0, done: 0, busy: false };
function deskView() {
  DK.items = []; DK.total = 0; DK.done = 0;
  sub('QR受付画面', '<div class="card" style="padding:12px"><div class="seg" id="dmode"><button data-m="matsuri" aria-pressed="true">祭礼</button><button data-m="engeikai" aria-pressed="false">演芸会</button></div>' +
    '<div class="inrow" style="margin-top:10px"><input id="dcode" autocomplete="off" placeholder="QRスキャナーで読む / お名前・会員番号で探す" aria-label="QRまたはお名前"><button class="sbtn fill" id="dok">受付待ちへ</button><button class="sbtn" id="dcam">📷 カメラ</button></div>' +
    '<div id="dcamhost" style="margin-top:8px"></div><div id="dmsg" class="small" style="margin-top:8px;min-height:20px"></div><div id="dres"></div></div>' +
    '<div id="dnow"></div><div id="dnext"></div>', 'o_scan');
  document.body.classList.add('deskmode');
  Array.prototype.forEach.call(document.querySelectorAll('#dmode button'), function (b) { b.onclick = function () { DK.mode = b.dataset.m; Array.prototype.forEach.call(document.querySelectorAll('#dmode button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); }; });
  function msg(t, bad) { var m = $('#dmsg'); if (m) { m.textContent = t; m.style.color = bad ? 'var(--bad)' : ''; m.style.fontWeight = bad ? '700' : ''; } }
  function queueApps(apps, who) {
    var todo = apps.filter(function (a) { return !a.received; });
    if (!apps.length) return msg(who + ': 申込が見つかりません', true);
    if (!todo.length) return msg(who + ': すでに受取済みです(' + (apps[0].receivedAt || '') + (apps[0].byOther ? ' ・ ' + apps[0].via + 'の申込で' : '') + ')', true);
    var chain = Promise.resolve();
    todo.forEach(function (a) { chain = chain.then(function () { return api('o_queue_add', { id: a.id }); }); });
    chain.then(function () { msg(who + ' を受付待ちに入れました'); load(); }).catch(function (e) { msg(e.message, true); });
  }
  function submit(v) {
    v = String(v || '').trim(); if (!v) return;
    $('#dres').innerHTML = '';
    var isCode = /^(HMT_FESTIVAL:|HMD1:)/i.test(v) || /^[A-Za-z2-9]{8}$/.test(v);
    if (isCode) {
      msg('確認中…');
      api('o_scan', { mode: DK.mode, code: v }).then(function (r) {
        $('#dcode').value = ''; var who = (r.person.memberName || r.person.name) + ' 様', apps = (r.apps || []).filter(function (a) { return a.channel !== '自動申込(未納)'; });
        $('#dres').innerHTML = unpaidBanner(r) + (r.mode === 'engeikai' ? paperBox(r) : ''); gpBind($('#dres'));
        if (r.fee && r.fee.unpaid) return msg(who + ': 町会費が 未納です。(受付待ちには入れていません。確認してから 手で入れてください)', true);
        queueApps(apps, who);
      })
        .catch(function (e) { msg(e.message, true); });
    } else {
      msg('探しています…');
      api('o_find', { event: DK.mode === 'engeikai' ? '演芸会' : '祭礼', q: v }).then(function (d) {
        $('#dcode').value = '';
        if (!d.results.length) return msg('該当する方がいません', true);
        var one = d.results.length === 1 && d.results[0].apps.length === 1;
        if (one) return queueApps(d.results[0].apps, d.results[0].memberName + ' 様');
        msg('');
        var all = []; d.results.forEach(function (g) { all = all.concat(g.apps); });
        $('#dres').innerHTML = d.results.map(function (g) { return '<div style="margin-top:8px"><b>' + esc(g.memberName) + ' 様</b> <span class="muted">' + esc([g.district, g.group && g.group + '班'].filter(Boolean).join(' ')) + '</span>' + (g.apps.length ? appRowsHtml(g.apps, false) : '<div class="muted">申込なし</div>') + '</div>'; }).join('');
        bindRecv($('#dres'), all, '検索', function () { $('#dres').innerHTML = ''; load(); });
      }).catch(function (e) { msg(e.message, true); });
    }
  }
  $('#dok').onclick = function () { submit($('#dcode').value); };
  $('#dcode').onkeydown = function (e) { if (e.key === 'Enter') submit($('#dcode').value); };
  $('#dcam').onclick = function () { camScan({ host: $('#dcamhost'), keep: true, onCode: function (c) { submit(c); } }); };
  function draw() {
    var it = DK.items[0], now = $('#dnow'); if (!now) return;
    if (!it) now.innerHTML = '<div class="card" style="text-align:center;padding:48px 16px"><div style="font-size:clamp(28px,5vw,48px);font-weight:800;color:var(--muted,#667)">お待ちの方はいません</div><div class="small" style="margin-top:10px">本日 受取 ' + DK.done + '件</div></div>';
    else now.innerHTML = '<div class="card" style="text-align:center;padding:28px 16px;border:3px solid var(--accent,#2b6cb0)"><div><span class="tg">' + esc(it.event) + '</span> <span class="tg">' + (it.channel === '紙申込書' ? '紙の申込(引換券)' : esc(it.channel)) + '</span></div>' +
      '<div style="font-size:clamp(18px,3vw,28px);margin-top:14px" class="muted">申込者名</div><div style="font-size:clamp(40px,8vw,84px);font-weight:900;line-height:1.15;word-break:break-all">' + esc(it.name) + ' 様</div>' +
      '<div style="font-size:clamp(18px,3vw,28px);margin-top:14px" class="muted">数量</div><div style="font-size:clamp(72px,16vw,180px);font-weight:900;line-height:1;color:#1a7f4b">' + it.units + '<span style="font-size:.35em">個</span></div>' +
      (it.people.length ? '<div class="muted" style="font-size:clamp(14px,2.4vw,22px);margin-top:10px">' + esc(it.people.join('、')) + '</div>' : '') + (it.note ? '<div class="small" style="margin-top:6px">連絡事項: ' + esc(it.note) + '</div>' : '') +
      '<button class="btn" id="ddone" style="margin-top:22px;font-size:clamp(22px,4vw,40px);padding:clamp(16px,3vw,32px)">受け取りました</button>' +
      '<div class="inrow" style="justify-content:center;margin-top:12px"><button class="sbtn" id="dlater">後にする</button><button class="sbtn" id="dcancel" style="color:var(--bad);border-color:var(--bad)">取り消す</button></div></div>';
    var nx = $('#dnext'); if (nx) nx.innerHTML = '<div class="card"><b>お待ちの方 ' + DK.total + '人</b> <span class="muted">/ 本日の受取 ' + DK.done + '件</span>' + DK.items.slice(1, 8).map(function (x, i) { return '<div class="mrow' + (i === 0 ? ' first' : '') + '"><div class="nm" style="font-size:18px">' + esc(x.name) + ' 様 <span class="muted">' + x.units + '個 ・ ' + esc(x.event) + '</span></div></div>'; }).join('') + '</div>';
    var act = function (op) {
      return function () {
        if (DK.busy) return; DK.busy = true; var cur = DK.items[0];
        ['#ddone', '#dlater', '#dcancel'].forEach(function (k) { var b = $(k); if (b) b.disabled = true; });
        api('o_queue_done', { qid: cur.qid, op: op }).then(function () { toast(op === 'done' ? '受け取りました ✓' : op === 'later' ? '後回しにしました' : '取り消しました'); }).catch(function (e) { toast(e.message); })
          .then(function () { DK.busy = false; load(); });
      };
    };
    if ($('#ddone')) { $('#ddone').onclick = act('done'); $('#dlater').onclick = act('later'); $('#dcancel').onclick = function () { cf('この方を受付待ちから外します。よろしいですか?', function () { act('cancel')(); }); }; }
  }
  function load() {
    if (!$('#dnow')) { clearInterval(DK.timer); camStop(); return; }
    api('o_queue_list').then(function (d) { if (DK.busy) return; DK.items = d.items; DK.total = d.total; DK.done = d.done; draw(); }).catch(function () {});
  }
  clearInterval(DK.timer); DK.timer = setInterval(function () { if (!document.hidden) load(); }, 3000);
  load();
}

/* ---------- チャット ---------- */
function fmtMd(t) { t = String(t || ''); return t.length >= 16 ? (+t.slice(5, 7)) + '/' + (+t.slice(8, 10)) + ' ' + t.slice(11, 16) : t; }
function setBadge(n) { if (!S.me) return; S.me.badges = Object.assign({}, S.me.badges, { mail: n, evn: Math.min(+(S.me.badges && S.me.badges.evn) || 0, n) }); try { glMark_('mail'); tbSeen_('mail', n); } catch (e) { /* 無視 */ } var h = (location.hash || '').replace('#', '').split('/')[0]; renderNav(h); }
var MB = { filter: 'all' };
/** チャット一覧のカテゴリ: [キー, 名前, 役員だけ?] */
var MCATS_ = [['all', '全部', 0], ['unread', '未読', 0], ['apply', '申請済', 0], ['mama', 'ママ転送済', 1], ['need', '返信要', 0], ['closed', 'クローズ', 1], ['hold', '保留', 1], ['replied', '返信済', 1], ['help', '助け合い', 0], ['sup', 'サポーター募集', 0]];
/** チャット一覧の見かた: 上の[全体][受信][送信] と、下の3段(カテゴリ / ステータス別 / 募集別) */
var MGROUPS_ = [['カテゴリ', ['all', 'unread', 'apply', 'mama']], ['ステータス別', ['need', 'closed', 'hold', 'replied']], ['募集別', ['help', 'sup']]];
function mailDirOk_(m) { var D = MB.dir || 'all'; return D === 'all' || (D === 'out' ? !!m.mine : !m.mine); }
/** 申請への自動返信(件名が【受付】で始まる、町会からのお知らせ)は「申請返信」にまとめる */
function mailIsApply_(m) { return mailCat(m.subject) === '受付' && !m.watch && m.kind !== '助け合い'; }
function mailPass_(m, F) {
  if (F === 'all') return true;
  if (F === 'unread') return !!m.unread;
  if (F === 'apply') return mailIsApply_(m);
  if (F === 'need') return m.need === '要' && !m.watch && m.kind !== '助け合い';
  if (F === 'mama') return !!m.mama;
  if (F === 'closed') return m.status === 'クローズ' || m.status === '対応済み' || m.status === 'キャンセル';
  if (F === 'hold') return m.status === '保留';
  if (F === 'replied') return m.status === '対応中' || m.status === '進行中';
  if (F === 'help') return m.kind === '助け合い';
  if (F === 'sup') return mailCat(m.subject) === 'サポーター連絡';
  return true;
}
var STS_ = ['未対応', '対応中', 'クローズ'];
function stl(x) { return x === '対応中' || x === '進行中' ? '返信済' : x === '未対応' ? '要対応' : x; }   // 画面の表示だけ「返信済」(中身は「対応中」のまま)
var STM_ = ['対応中', '保留', 'クローズ'];                 // 自分で変えるのは この2つ(未読→開くと自動で「未対応」)
var WSTM_ = ['進行中', 'クローズ', 'キャンセル'];  // 見守り(役員だけのステータス)
/** 対応状況のアイコン(未読 ● / 未対応 ○ / 対応中・進行中 ◐ / クローズ ✓ / キャンセル ✕)。役員以上だけに表示 */
var TRASH_ = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a1.5 1.5 0 0 0 1.5 1.4h7a1.5 1.5 0 0 0 1.5-1.4L18 7M9 7V4.5h6V7"/></svg>';
/* ---------- チャット一覧: 左にスライド=対応ステータス(役員以上) / 右にスライド=ピン留め ---------- */
var PIN_ = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/></svg>';
function pinsGet() { try { var a = JSON.parse(localStorage.getItem('hmd_chat_pins') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return PINS_MEM || []; } }
function pinsSet(a) { try { localStorage.setItem('hmd_chat_pins', JSON.stringify(a.slice(-100))); } catch (e) { /* 保存できなくても使える(この画面の間だけ) */ PINS_MEM = a; } }
var PINS_MEM = null, HIDE_MEM = null;
function hidGet() { return []; try { var a = JSON.parse(localStorage.getItem('hmd_chat_hide') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return HIDE_MEM || []; } }
function hidSet(a) { try { localStorage.setItem('hmd_chat_hide', JSON.stringify(a.slice(-200))); } catch (e) { HIDE_MEM = a; } }
function mailView() {
  if (!MEM.mail_list) sub('チャット', '<div class="skel" style="height:260px"></div>');
  swrList('mail_list', function (d) {
    setBadge(d.unread);
    var staff = d.canBroadcast;
    var head = '';
    function draw() {
      var pins = pinsGet();
      var hid = []; cbarCnt(d);
      var F = MB.filter; if (!MCATS_.some(function (c) { return c[0] === F; })) F = 'all';
      function pass(m) { return mailPass_(m, F) && mailDirOk_(m); }
      /* 1対1のやりとりは、相手ごとに1つのアイコンにまとめる(いちばん新しいものが代表。以前の分は、開くと上にさかのぼって見られる) */
      function grp(a) {
        var seen = {}, out = [];
        a.forEach(function (m) {
          if (!m.peerKey || m.watch || m.kind === '助け合い') { out.push(m); return; }
          var g = seen[m.peerKey];
          if (!g) { g = seen[m.peerKey] = Object.assign({}, m, { grp: [m] }); out.push(g); }
          else { g.grp.push(m); g.un = (g.un || 0) + (m.un || 0); g.unread = g.unread || m.unread; g.blue = g.blue || m.blue; g.mama = g.mama || m.mama; }
        });
        return out;
      }
      function isPin(m) { return (m.grp || [m]).some(function (x) { return pins.indexOf(x.id) >= 0; }); }
      function order(a) { a = grp(a); return a.filter(isPin).concat(a.filter(function (m) { return !isPin(m); })); }
      var secs = [
        { t: '送受信', rows: order(d.mails.filter(function (m) { return !m.watch && m.kind !== '助け合い' && mailCat(m.subject) !== 'サポーター連絡' && !mailIsApply_(m) && pass(m); })), em: 'チャットはまだありません。' },
        { t: '申請返信', rows: order(d.mails.filter(function (m) { return mailIsApply_(m) && pass(m); })), em: '申請への返信は、まだありません。', hide0: true },
        { t: 'サポーター連絡', rows: order(d.mails.filter(function (m) { return !m.watch && m.kind !== '助け合い' && mailCat(m.subject) === 'サポーター連絡' && pass(m); })), em: 'サポーターの連絡は、まだありません。', hide0: true },
        { t: '助け合い', rows: order(d.mails.filter(function (m) { return !m.watch && m.kind === '助け合い' && pass(m); })), em: 'つながっている助け合いは、まだありません。', hide0: true }
      ];
      if (staff) secs.push({ t: '見守り対応', rows: order(d.mails.filter(function (m) { return m.watch && pass(m); })), em: '見守り対応は、ありません。', hide0: true });
      var GRP_ = /全員|全体|丁目|役員|グループ|\d+人|会員/;
      function rowHtml(m) {
        var cat = mailCat(m.subject), sn = Array.from(mailSubj(m.subject).replace(/\s+/g, ' ').trim()), sj = sn.slice(0, 20).join('') + (sn.length > 20 ? '…' : ''), pinned = isPin(m);
        var hiddenNow = hid.indexOf(m.id) >= 0, stOpts = m.watch ? WSTM_ : STM_, grp = m.kind === '助け合い' || (m.mine && GRP_.test(m.to || ''));
        var peer = !m.watch && m.kind !== '助け合い' && m.peerName, nm = m.watch ? (sj || '(見守り)') : m.kind === '助け合い' ? '助け合い(参加 ' + m.members + '人)' : peer ? m.peerName : m.mine ? m.to : m.sender, done = m.status === 'クローズ' || m.status === '対応済み' || m.status === 'キャンセル';
        var sub = m.watch ? '' : (cat ? '<span class="at c">' + esc(cat) + '</span>' : '') + (m.important ? '<span class="at imp">重要</span>' : '') + esc(sj || '(写真)');
        if (m.watch && m.sender) sub = esc(m.sender);
        var lockOn = done, tg = '';
        if (m.status) tg += '<span class="mtg ' + (done ? 'cl' : 'rp') + '">' + esc(done ? (m.status === 'キャンセル' ? 'キャンセル' : 'クローズ') : stl(m.status)) + '</span>';
        if (m.mama) tg += '<span class="mtg ma">ママ済</span>';
        if (!m.watch && m.kind !== '助け合い' && m.need) tg += '<span class="mtg ' + (m.need === '要' ? 'nd' : 'nn') + '">' + (m.need === '要' ? '返信要' : '返信不要') + '</span>';
        return '<div class="mt" data-id="' + esc(m.id) + '">' +
          '<button type="button" class="mti' + (m.unread ? ' un' : '') + '" data-open="' + esc(m.id) + '" title="' + esc(sj) + '" aria-label="' + esc((nm || '(不明)') + 'のチャットを開く' + (m.unread ? '(未読)' : '')) + '">' + mailIcon_(nm, m.peerKey || m.id) + '</button>' +
          mBadge_(m) + (isPin(m) ? '<span class="mpin" aria-hidden="true">📌</span>' : '') +
          (m.peerKey && !m.watch ? '<button type="button" class="mdm" data-clr="' + esc(m.id) + '" aria-label="このチャットを非表示か削除">×</button>' : m.canDelete ? '<button type="button" class="mdm" data-del="' + esc(m.id) + '" aria-label="このチャットを削除">×</button>' : '') +
          '<div class="mtgs">' + tg + '</div>' +
          '</div>';
      }
      var any = false, out = secs.map(function (sc) {
        if ((sc.hide0 || F !== 'all') && !sc.rows.length) return '';
        any = any || sc.rows.length > 0;
        return '<div class="mls" id="ms-' + esc(sc.t) + '">' + esc(sc.t) + (sc.rows.length ? ' <span>' + sc.rows.length + '</span>' : '') + '</div>' + (sc.rows.length ? '<div class="mgrid">' + sc.rows.map(rowHtml).join('') + '</div>' : '<div class="card"><p class="muted" style="margin:0">' + (staff && F !== 'all' ? 'この条件のチャットはありません。' : sc.em) + '</p></div>');
      }).join('');
      if (!out) out = '<div class="card"><p class="muted" style="margin:0">この分類のチャットはありません。</p></div>';
      $('#mlist').innerHTML = out;
      Array.prototype.forEach.call(document.querySelectorAll('#mlist [data-open]'), function (b) {
        var tm = null, long = false, x = d.mails.filter(function (y) { return y.id === b.dataset.open; })[0];
        function clr() { if (tm) { clearTimeout(tm); tm = null; } }
        if (staff && x && x.status) {   // 長押し: 内容・ロック・転送(ママ/個人)
          b.addEventListener('pointerdown', function () { long = false; clr(); tm = setTimeout(function () { tm = null; long = true; mailMoreSheet(d, x.id, draw); }, 550); });
          ['pointerup', 'pointerleave', 'pointercancel', 'pointermove'].forEach(function (ev) { b.addEventListener(ev, function (e) { if (ev === 'pointermove' && Math.abs(e.movementX) + Math.abs(e.movementY) < 4) return; clr(); }); });
          b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
        }
        b.onclick = function () { if (long) { long = false; return; } go('mail/' + b.dataset.open); };
      });
      Array.prototype.forEach.call(document.querySelectorAll('#mlist [data-lock]'), function (b) { b.onclick = function () {
        var x = d.mails.filter(function (y) { return y.id === b.dataset.lock; })[0]; if (!x) return;
        var on = b.getAttribute('aria-checked') !== 'true', to = on ? 'クローズ' : (x.watch ? '進行中' : '対応中');
        b.disabled = true;
        api(x.watch ? 'mail_wstatus' : 'mail_status', { id: x.id, status: to }).then(function (r) { x.status = r.status; MEM.mail_list = d; toast(on ? 'ロックしました(クローズ)' : 'ロックを外しました'); draw(); }).catch(function (e) { b.disabled = false; toast(e.message); });
      }; });
      Array.prototype.forEach.call(document.querySelectorAll('#mlist [data-clr]'), function (b) { b.onclick = function () {
        var m = d.mails.filter(function (x) { return x.id === b.dataset.clr; })[0]; if (!m) return;
        var nm = m.peerName || '相手', ov = document.createElement('div'); ov.className = 'msheet';
        ov.innerHTML = '<div><b>' + esc(nm) + 'さんとのチャット</b><p class="small" style="margin:6px 0 8px">どうしますか?</p>' +
          '<button type="button" class="o" id="pc-hide">🙈 非表示にする<br><small>一覧から消します。新しい連絡がくると、また出ます(前のやりとりも見られます)</small></button>' +
          '<button type="button" class="o" id="pc-del">🗑 削除する<br><small>前のやりとりは見られなくなり、ここから新しく始まります(あなたの画面だけ)</small></button>' +
          '<button type="button" class="o" id="pc-x" style="justify-content:center;color:var(--sub)">やめる</button></div>';
        document.body.appendChild(ov);
        var close = function () { if (ov.parentNode) ov.parentNode.removeChild(ov); };
        ov.onclick = function (e) { if (e.target === ov) close(); }; ov.querySelector('#pc-x').onclick = close;
        function run(mode) {
          close();
          api('mail_peer_clear', { key: m.peerKey, mode: mode }).then(function () {
            d.mails = d.mails.filter(function (x) { return x.peerKey !== m.peerKey; }); MEM.mail_list = d; toast(mode === 'delete' ? '削除しました' : '非表示にしました'); draw();
          }).catch(function (e) { toast(e.message); });
        }
        ov.querySelector('#pc-hide').onclick = function () { run('hide'); };
        ov.querySelector('#pc-del').onclick = function () { cf(nm + 'さんとの、前のやりとりを削除します(あなたの画面だけ)。よろしいですか?', function () { run('delete'); }); };
      }; });
      Array.prototype.forEach.call(document.querySelectorAll('#mlist [data-del]'), function (b) { b.onclick = function () {
        var m = d.mails.filter(function (x) { return x.id === b.dataset.del; })[0]; if (!m) return;
        cf(m.mine ? 'このチャットを削除します(受け取った方からも消えます)。よろしいですか?' : 'このチャットを削除します。よろしいですか?', function () {
          b.disabled = true; api('mail_delete', { id: m.id }).then(function () { d.mails = d.mails.filter(function (x) { return x.id !== m.id; }); MEM.mail_list = d; toast('削除しました'); draw(); }).catch(function (e) { b.disabled = false; toast(e.message); });
        });
      }; });
    }
    function cbarCnt(dd) {
      /* 数字のバッジは「未読」だけ。ほかの分類は、名前のあとに「（3）」と件数を書く */
      Array.prototype.forEach.call(document.querySelectorAll('#cbar [data-f]'), function (b) {
        var f = b.dataset.f, e = b.querySelector('.cn'), lb = b.querySelector('.cl'), ls = dd.mails.filter(function (m) { return !m.watch && mailPass_(m, f) && mailDirOk_(m); }), n = ls.length;
        if (lb) { if (!lb.dataset.lb) lb.dataset.lb = lb.textContent; lb.textContent = lb.dataset.lb + (f !== 'all' && f !== 'unread' && n ? '（' + n + '）' : ''); }
        if (e) { var nu = f === 'unread' ? ls.filter(function (m) { return m.unread; }).length : 0; e.textContent = nu || ''; e.className = 'cn' + (nu ? ' rd' : ''); e.hidden = !nu; }
      });
    }
    function render(dd) {
      d = dd; var keep = $('#aiq') ? $('#aiq').value : '';
      var pane = MB.pane === 'ai' ? 'ai' : 'inbox';
      if (MB.filter === 'helpchat') MB.filter = 'help'; if (MB.filter === 'watch' || !MCATS_.some(function (k) { return k[0] === MB.filter && (staff || !k[2]); })) MB.filter = 'all';
      var fb = function (f, ic, lb, aria) { return '<button type="button" data-f="' + f + '" aria-pressed="' + (MB.filter === f ? 'true' : 'false') + '" title="' + (aria || lb) + '" aria-label="' + (aria || lb) + '">' + (ic ? '<span class="ci">' + ic + '</span>' : '') + '<span class="cl">' + lb + '</span><span class="cn" hidden></span></button>'; };
      var top = '<div class="ctop"><button type="button" class="ctb new" id="mnew"><span class="ci">📩</span>新規作成</button><button type="button" class="ctb" data-p="ai" aria-pressed="' + (pane === 'ai') + '"><span class="ci">💬</span>操作質問</button></div>';
      var dirs = [['all', '全体'], ['in', '受信'], ['out', '送信']], dt = '<div class="cdir" role="group" aria-label="全体・受信・送信">' + dirs.map(function (x) { return '<button type="button" data-dir="' + x[0] + '" aria-pressed="' + ((MB.dir || 'all') === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>';
      var chips = pane === 'inbox' ? dt + '<nav class="cchips" id="cbar" aria-label="分類">' + MGROUPS_.map(function (g) {
        var ks = MCATS_.filter(function (k) { return g[1].indexOf(k[0]) >= 0 && (staff || !k[2]); }); if (!ks.length) return '';
        return '<div class="cgl">▼' + g[0] + '</div><div class="cgr">' + ks.map(function (k) { return fb(k[0], '', k[1], k[0] === 'apply' ? '申請返信' : ''); }).join('') + '</div>';
      }).join('') + '</nav>' : '<nav id="cbar" hidden></nav>';
      var hb2 = '';
      var main = pane === 'ai' ? '<div class="ctop"><button type="button" class="ctb" data-p="inbox">一覧にもどる</button></div>' + aiPaneHtml() : head + '<div id="mlist"></div><p class="small" style="margin:8px 4px">掲載は' + d.days + '日間です。過ぎたチャットは自動で消えます。LINEへの通知は届かないので、このアプリを開いたときに赤い印でお知らせします。</p>';
      sub('チャット', '<div class="chm' + (pane === 'ai' ? ' aim' : '') + '">' + (pane === 'ai' ? '' : top + chips) + '<div class="cmain" id="cmain">' + main + '</div></div>');
      Array.prototype.forEach.call(document.querySelectorAll('.chm [data-p], .chm [data-f], .chm [data-dir], #mnew'), function (b) { b.onclick = function () {
        if (b.dataset.dir) { MB.dir = b.dataset.dir; MB.pane = 'inbox'; render(d); return; }
        if (b.id === 'mnew') { MT.type = '全員'; MT.cat = ''; MT.imp = ''; go('mailnew'); return; }
        if (b.dataset.p) { MB.pane = b.dataset.p; if (b.dataset.p === 'inbox') MB.filter = 'all'; } if (b.dataset.f) { MB.pane = 'inbox'; MB.filter = b.dataset.f; }
        render(d);
      }; });
      if (pane === 'ai') { document.body.classList.add('bchat'); aiBind(keep); return; }
      draw();
    }
    render(d);
  }, function (e) { offErr('チャット', e, 'home'); });
}
/** 役員: 一覧の「⋯」から、対応状況の変更・だれかへの依頼 */
var MIC_G = [['#e3b8c0', '#b25ba0'], ['#a9c8ea', '#5b7fc0'], ['#f0c9a0', '#d0668a'], ['#a8d9c4', '#4f9a9a'], ['#d3c0ea', '#7a5bb5']];
/** チャット一覧のアイコン: 封筒の絵の中に、差出人(または受信者)の名前。ロック・済・未読のバッジつき */
function mailIcon_(nm, id) {
  var h = 0, t = String(id); for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; var g = MIC_G[h % MIC_G.length];
  return '<span class="lav mic" aria-hidden="true" style="--g1:' + g[0] + ';--g2:' + g[1] + '"><svg viewBox="0 0 40 28"><rect x="2.5" y="2.5" width="35" height="23" rx="2" fill="#fff" stroke="#7a726b" stroke-width="3"/><path d="M3 4l17 13L37 4" fill="none" stroke="#7a726b" stroke-width="3" stroke-linejoin="round"/></svg><b class="mnm">' + esc(nm || '(不明)') + '</b></span>';
}
/** 一覧の丸いバッジ: 未読=赤+件数 / 見たが返信していない(返信要)=青 / 見た=グレー(書き込みの件数) */
function mBadge_(m) {
  if (m.watch) return '';
  if (m.unread) { var u = m.un || 1; return '<span class="mun2" aria-label="未読' + u + '件">' + (u > 99 ? '99+' : u) + '</span>'; }
  var t = m.tot || 0; if (!t) return '';
  return '<span class="mun2 ' + (m.blue ? 'bl' : 'gy') + '" aria-label="' + (m.blue ? '返信がまだです ' : '読みました ') + t + '件">' + (t > 99 ? '99+' : t) + '</span>';
}
function mailMoreSheet(d, id, redraw) {
  var x = d.mails.filter(function (m) { return m.id === id; })[0]; if (!x) return;
  var ov = document.createElement('div'); ov.className = 'msheet';
  function sw(k, lb, on) { return '<button type="button" class="lsw" role="switch" data-sw="' + k + '" aria-checked="' + on + '"><span>' + lb + '</span><i></i></button>'; }
  var st = x.status, pinned = d.mails.some(function (y) { return (y.id === id || (y.peerKey && y.peerKey === x.peerKey)) && pinsGet().indexOf(y.id) >= 0; });
  ov.innerHTML = '<div><b>' + esc(x.watch ? '見守り' : (x.mine ? x.to : x.sender) || '') + '</b>' +
    '<p style="margin:4px 0 2px;font-size:14px;word-break:break-all;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden" id="mspv">' + esc(mailSubj(x.subject).replace(/\s+/g, ' ').trim() || '(写真)') + '</p>' +
    '<p class="small" style="margin:0 0 6px" id="msinf">' + esc(fmtMd(x.date)) + ' ・ 読み込み中…</p>' +
    sw('open', '開く', false) + (x.watch ? '' : sw('rp', '返信済', st === '対応中' || st === '進行中')) + sw('pin', 'ピン留め', pinned) + (x.watch || x.kind === '助け合い' || !x.need ? '' : sw('nd', '返信不要にする', x.need === '不要')) +
    (x.watch ? '' : '<button type="button" class="o" id="msasg">📨 転送(ママLINE または 会員LINEで、だれかへ)</button><div id="msol"></div>') +
    '<button type="button" class="o" id="msx" style="justify-content:center;color:var(--sub)">とじる</button></div>';
  document.body.appendChild(ov);
  var close = function () { if (ov.parentNode) ov.parentNode.removeChild(ov); };
  ov.onclick = function (e) { if (e.target === ov) close(); }; ov.querySelector('#msx').onclick = close;
  api('mail_peek', { id: id }).then(function (p) {
    if (p.last) { var pv = ov.querySelector('#mspv'); if (pv) pv.textContent = bodyText(p.last).replace(/\s+/g, ' ').trim() || '(写真)'; }
    var parts = [esc(fmtMd(x.date)), '既読 ' + p.readCount + '件'];
    if (p.unread && p.unread.length) parts.push('未読者 ' + esc(p.unread.join('/')));
    if (p.mama) parts.push('ママ転送済 ' + esc(String(p.mama.to || '').replace(/さん/g, '').replace(/、/g, '/')));
    var inf = ov.querySelector('#msinf'); if (inf) inf.innerHTML = parts.join(' ・ ');
  }).catch(function () { var inf = ov.querySelector('#msinf'); if (inf) inf.textContent = fmtMd(x.date); });
  function setSt(to, cb) {
    api(x.watch ? 'mail_wstatus' : 'mail_status', { id: id, status: to }).then(function (r) { x.status = r.status; MEM.mail_list = d; redraw(); cb(r.status); }).catch(function (e) { toast(e.message); cb(null); });
  }
  function refresh() { var s2 = x.status; Array.prototype.forEach.call(ov.querySelectorAll('[data-sw]'), function (b) { var k = b.dataset.sw; if (k === 'rp') b.setAttribute('aria-checked', String(s2 === '対応中' || s2 === '進行中')); if (k === 'cl') b.setAttribute('aria-checked', String(s2 === 'クローズ' || s2 === '対応済み' || s2 === 'キャンセル')); b.disabled = false; }); }
  Array.prototype.forEach.call(ov.querySelectorAll('[data-sw]'), function (b) { b.onclick = function () {
    var k = b.dataset.sw, on = b.getAttribute('aria-checked') !== 'true';
    if (k === 'open') { close(); go('mail/' + id); return; }
    if (k === 'nd') { b.disabled = true; api('mail_need', { id: id, need: on ? '不要' : '要' }).then(function (r) { x.need = r.need; MEM.mail_list = d; b.setAttribute('aria-checked', String(r.need === '不要')); b.disabled = false; redraw(); toast(r.need === '不要' ? '返信不要にしました' : '返信要にしました'); }).catch(function (e) { b.disabled = false; toast(e.message); }); return; }
    if (k === 'pin') { var gi = d.mails.filter(function (y) { return y.peerKey && y.peerKey === x.peerKey; }).map(function (y) { return y.id; }).concat([id]); var a = pinsGet().filter(function (y) { return gi.indexOf(y) < 0; }); if (on) a.push(id); pinsSet(a); b.setAttribute('aria-checked', String(on)); redraw(); toast(on ? 'ピン留めしました' : 'ピン留めを外しました'); return; }
    b.disabled = true;
    setSt(k === 'rp' ? (on ? '対応中' : '未対応') : (on ? 'クローズ' : '対応中'), function (r) { if (r) toast(on ? (k === 'cl' ? 'ロックしました(クローズ)' : '返信済にしました') : (k === 'cl' ? 'ロックを外しました' : '未対応に戻しました')); refresh(); });
  }; });
  var ag = ov.querySelector('#msasg'); if (ag) ag.onclick = function () {
    var box = ov.querySelector('#msol'); box.innerHTML = '<p class="small">読み込み中…</p>';
    api('mail_officers').then(function (r) {
      box.innerHTML = '<p class="small" style="margin:8px 2px 0">どこに知らせますか?</p><div class="cchips" id="msvia" style="padding:4px 0"><button type="button" data-via="mama" aria-pressed="true">ママLINE</button><button type="button" data-via="member" aria-pressed="false">会員LINE</button></div><p class="small" style="margin:2px 2px 0">だれに頼みますか?</p>' + r.officers.map(function (o) { return '<button type="button" class="o" data-ref="' + esc(o.ref) + '">' + av(o.icon, 'sm') + esc(o.name) + 'さんに依頼</button>'; }).join('');
      var via = 'mama';
      Array.prototype.forEach.call(box.querySelectorAll('[data-via]'), function (v) { v.onclick = function () { via = v.dataset.via; Array.prototype.forEach.call(box.querySelectorAll('[data-via]'), function (x) { x.setAttribute('aria-pressed', x === v ? 'true' : 'false'); }); }; });
      Array.prototype.forEach.call(box.querySelectorAll('[data-ref]'), function (b) { b.onclick = function () {
        var nm = b.textContent.replace('に依頼', '');
        cf(nm + 'に、返信をお願いします。' + (via === 'member' ? '会員LINE' : 'ママLINE') + 'からお知らせが届きます。よろしいですか?', function () {
          b.disabled = true; api('mail_assign', { id: id, ref: b.dataset.ref, via: via }).then(function (r2) { toast(r2.pushed ? r2.name + 'さんに、' + ((r2.via || via) === 'member' ? '会員LINEから' : 'ママから') + 'お知らせしました' : (r2.why || '依頼を記録しました')); close(); }).catch(function (e) { b.disabled = false; toast(e.message); });
        });
      }; });
    }).catch(function (e) { box.innerHTML = '<p class="small" style="color:var(--bad)">' + esc(e.message) + '</p>'; });
  };
}

/* ---------- 「次はここをタップ」ガイド(吹き出しで、押す場所を順番に教える) ---------- */
function GSTART_(g, name) {
  return [{ sel: '.tile[data-k="tips"]', say: 'この「GAME」を押します' }, { sel: '#gcards', say: 'つぎに「カードゲーム」を押します' },
    { sel: '.hmg[data-g="' + g + '"]', say: 'この「' + name + '」を押します' },
    { sel: '#sMode', say: '「一人モード」「1台で遊ぶ」「オンライン」を、ここで選びます。はじめての方は「一人モード」(ロボットと遊びます)がおすすめです', next: 1 },
    { sel: '#go', say: '選んだら、この「スタート」を押します' }];
}
function GTOP_(sel, name) { return [{ sel: '.tile[data-k="tips"]', say: 'この「GAME」を押します' }, { sel: sel, say: 'この「' + name + '」を押すと、はじまります' }]; }
var TOURS_ = {
  game: { t: 'GAMEを開く場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="tips"]', say: 'この「GAME」を押します' },
    { sel: '#gcards', say: 'つぎに「カード」を押します(ババ抜きなど)' },
    { sel: '.hmg[data-g="mem"]', say: '遊びたいゲームを押します。ここでは「神経衰弱」' },
    { sel: '#sMode', say: '「ひとり」「1台で遊ぶ」などを、ここで えらびます', next: 1 },
    { sel: '#go', say: '最後に「スタート」を押すと、はじまります' } ] },
  gplay: { t: 'ゲームで遊ぶ手順を、教えてもらう', home: 1, nocount: 1, steps: [
    { sel: '.tile[data-k="tips"]', say: 'この「GAME」を押します' },
    { sel: '#glist', any: 1, say: '「ゲーム一覧」から、好きなゲームを押してみましょう(上のスライドや、検索欄からも選べます)', pick: function (t) { var b = t.closest ? t.closest('button') : null, id = b ? b.id : '', sub = GSUB_[id]; TR.g = sub ? { id: id, key: sub, card: sub, name: CNAME_[sub] || 'このゲーム' } : { id: id, key: id, card: '', name: GNAME_[id] || (b ? (b.textContent || '').trim() : '') || 'このゲーム' }; } },
    { skipif: function () { return TR.g.id !== 'gcards'; }, sel: '.pcmode', any: 1, say: '好きなカードゲームを押してみましょう', pick: function (t) { var b = t.closest ? t.closest('button') : null, k = b ? b.getAttribute('data-g') : ''; TR.g.card = k; TR.g.key = k; TR.g.name = CNAME_[k] || 'このゲーム'; } },
    { expand: function () { return gBuild_(TR.g); } } ] },
  o_gift: { t: '商品券の対象者を見る場所を、教えてもらう', home: 1, steps: [{ sel: '.tile[data-k="o_circ"]', say: 'この「回覧元」を押します。商品券の対象の方(●のついた方)が、画面に出ます' }] },
  m_o_report: { t: '事業報告・計画の入力を、教えてもらう', home: 1, three: 1, compact: 1, fin: { say: '案内は以上になります。\nこのまま入力作業をはじめてください', btn: 'ガイドを終了して入力作業する', other: '別のガイドをする' }, steps: [
    { sel: '.tile[data-k="o_report"]', say: 'この「事業報告・計画」ボタンを押します' },
    { sel: function () { return document.querySelector('.rpflow') || document.querySelector('.rpseg'); }, next: 1, dock: 'top', say: function () { var y = RP.data ? RP.data.year : 0; return (y ? reiwaY(y - 2019) : '令和○年度') + ' 事業報告 ここから始めます。\n「① 事業報告 → ② 事業計画 → ③ 提出」の順に進みます。「イマココ」が、いま居る場所です'; } },
    { skipif: function () { return !document.querySelector('.rpc2 .xb'); }, sel: '.rpc2 .xb', next: 1, noact: '.rpc2 .xb', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '右端の「×」を押すと、そのカードが消えます。\n(今回だけ対象外にする・削除する、が選べます)' },
    { skipif: function () { return !document.querySelector('.rpc2 .fadd-t'); }, sel: '.rpc2 .fadd-t', next: 1, noact: '.rpc2 .fadd-t', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '「入力欄を足す」を押すと、日付・回数・人数・備考などの入力項目が増えます' },
    { sel: '.rpc2 .cxrow', next: 1, noact: '.rpc2 .cxrow', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: 'チェックボックスがあれば、チェックを入れます。\n「実施済」か「やらない」のどちらかにチェックしてください。\n空欄があれば、そこに数字を入力します' },
    { skipif: function () { return !document.querySelector('.rpc2 .rpbt .pe'); }, sel: '.rpc2 .rpbt .pe', next: 1, noact: '.rpc2 .rpbt .pe', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '途中で一旦保存することもできます。\nこの「一旦保存して終了」を押すと、続きはいつでも再開できます' },
    { skipif: function () { return !document.querySelector('#rpgoplan'); }, sel: '#rpgoplan', next: 1, noact: '#rpgoplan', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: 'すべて終わったら、こちらをタップします。\n事業計画書の作成にうつります' },
    { skipif: function () { return !document.querySelector('#rpsave'); }, sel: '#rpsave', next: 1, noact: '#rpsave', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '一旦保存して終わるときは、その下の白い「一時保存」ボタンを押してください' } ] },
  m_o_unpaid: { t: '未納者の確認と記録を、教えてもらう', home: 1, three: 1, compact: 1, fin: { say: '案内は以上になります', btn: 'ガイドを終わる', other: '別のガイドをする' }, steps: [
    { sel: '.tile[data-k="o_unpaid"]', say: 'この「未納者」を押します' },
    { sel: '#ucnt', next: 1, dock: 'top', say: '現金回収の方のうち、まだ納入されていない世帯の数です' },
    { sel: '#useg', next: 1, dock: 'top', say: '「未納のみ」と「納入済みも表示」を切りかえられます' },
    { sel: '#uchips', next: 1, dock: 'top', say: '丁目を選ぶと、その丁目だけが表示されます' },
    { skipif: function () { return !document.querySelector('#ulist [data-map]'); }, sel: tourFollow_('#ulist [data-map]'), next: 1, noact: '#ulist .sbtn', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '「現在地から行く」を押すと、その方のお宅までの地図が開きます' },
    { skipif: function () { return !document.querySelector('#ulist .sbtn.ok'); }, sel: tourFollow_('#ulist .sbtn.ok'), next: 1, noact: '#ulist .sbtn', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '納入されたら、この「納入済にする」を押します。\nその方は未納の一覧から消えます(まちがえたら「納入済みも表示」から、未納に戻せます)' },
    { skipif: function () { return !document.querySelector('#ulist [data-st="退会"]'); }, sel: tourFollow_('#ulist [data-st="退会"]'), next: 1, noact: '#ulist .sbtn', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '退会されたら、この「退会にする」を押します。理由を選ぶ画面が出ます' },
    { skipif: function () { return !document.querySelector('#ulist [data-st="休会"]'); }, sel: tourFollow_('#ulist [data-st="休会"]'), next: 1, noact: '#ulist .sbtn', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '休会されたら、この「休会にする」を押します' },
    { skipif: function () { return !document.querySelector('#ulist [data-mail]'); }, sel: tourFollow_('#ulist [data-mail]'), next: 1, noact: '#ulist .sbtn', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '確認したいことがあれば、「役員にチャット」を押します。その方の名前が入った文章で、役員に連絡できます' },
    { skipif: function () { return !document.querySelector('#ulist [data-doc]'); }, sel: tourFollow_('#ulist [data-doc]'), next: 1, noact: '#ulist .sbtn', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '「格納書類」を押すと、その方の書類が見られます。(数字は書類の数です)' } ] },
  m_o_sokai: { t: '', home: 1, steps: [{ sel: '.tile[data-k="o_sokai"]', say: 'この「総会」を押します。総会の資料を見たり、当日の出席者数を入れたりできます' }] },
  chat: { t: 'チャットで役員に連絡する場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="mail"]', say: 'この「チャット」を押します' },
    { skipif: function () { return !!document.querySelector('#mnew'); }, sel: '.ctb[data-p="inbox"]', say: 'いまは「操作質問」の画面です。この「一覧にもどる」を押します' },
    { sel: '#mnew', say: '新しく書くときは、この「新規作成」を押します' } ] },
  chatai: { t: '使い方を質問する場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="mail"]', say: 'この「チャット」を押します' },
    { sel: '.ctb[data-p="ai"]', say: 'この「操作質問」を押すと、使い方を聞けます' } ] },
  event: { t: 'イベントの申し込み場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="event"]', say: 'この「イベント」を押します' },
    { sel: '[data-ap]', say: '申し込みたいイベントの、この「申し込む」を押します' } ] },
  g_baba: { t: 'ババ抜きのはじめ方を、教えてもらう', home: 1, steps: GSTART_('baba', 'ババ抜き').concat([
    { sel: '.pcdraw', say: 'まずは、相手のカードを選びましょう。裏向きのカードを 1まい 押して、引きます', wait: '相手の番です。あなたの番まで、少し待ちましょう' },
    { sel: '.pcw', say: '引いたカードは、この下のあなたの手札に入ります。同じ数字が2まいそろうと、自動で捨てられます。ジョーカーを最後まで持った人の負けですよ🤭 あとは、画面の案内どおりに続けましょう', next: 1, wait: '少し待ちましょう' } ]) },
  g_sev: { t: '7並べのはじめ方を、教えてもらう', home: 1, steps: GSTART_('sev', '7並べ').concat([
    { sel: '.pcw .pc[data-p]', say: 'あなたの番です。赤く光っているカードを押すと、上の表に出せます', wait: '相手の番です。あなたの番まで、少し待ちましょう' },
    { sel: '.pcb', say: '出したカードは、この表の、同じマークの列に入ります。7のとなり(6か8)から、つなげていきます。出せるカードがないときは「パスする」を押します', next: 1, wait: '少し待ちましょう' } ]) },
  g_pk: { t: 'ポーカーのはじめ方を、教えてもらう', home: 1, steps: GSTART_('pk', 'ポーカー').concat([
    { sel: '.pcw .pc[data-x]', say: 'いらないカードがあれば、そのカードを押して選びます。(選ばなくてもよいです)', next: 1, wait: '少し待ちましょう' },
    { sel: '#cpk', say: 'この「こうかんする」を押すと、選んだカードが新しいカードに入れかわります。何も選ばないときは「このまま きめる」です', wait: '少し待ちましょう' } ]) },
  g_mem: { t: '神経衰弱のはじめ方を、教えてもらう', home: 1, steps: GSTART_('mem', '神経衰弱').concat([
    { sel: '.pcg [data-f]', say: 'あなたの番です。裏向きのカードを、1まい押します', wait: '相手の番です。あなたの番まで、少し待ちましょう' },
    { sel: '.pcg [data-f]', say: 'もう1まい押します。同じ数字ならそろって、もらえます(マークは関係ありません)', wait: '少し待ちましょう' } ]) },
  g_kar: { t: 'カルタのはじめ方を、教えてもらう', home: 1, steps: GSTART_('kar', 'カルタ').concat([
    { sel: '.kmat', say: '問題が読まれます。答えの札を、この中から探して押します。早く押した人が、その札をもらえます', next: 1, wait: '少し待ちましょう' } ]) },
  g_sol: { t: 'ソリティアのはじめ方を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="tips"]', say: 'この「GAME」を押します' }, { sel: '#gcards', say: 'つぎに「カードゲーム」を押します' },
    { sel: '.hmg[data-g="sol"]', say: 'この「ソリティア」を押します' },
    { sel: '#sst', say: 'この山札を押すと、カードが1まいめくれます' },
    { sel: '.pcsol + .pcsol', say: 'めくったカードや、この下の列のカードは、「1つ大きい数字で、ちがう色」のカードの上に置けます。動かしたいカードを押して、置きたい場所を押します。Aは右上の空き場所に置きます', next: 1 } ] },
  g_ox: { t: '○×ゲームの場所を、教えてもらう', home: 1, steps: GTOP_('#gox', '○×ゲーム') },
  g_atama: { t: 'あたまおしりの場所を、教えてもらう', home: 1, steps: GTOP_('#gatama2', 'あたまおしり') },
  g_cube: { t: 'ルービックキューブの場所を、教えてもらう', home: 1, steps: GTOP_('#gcube', 'ルービックキューブ') },
  g_hun: { t: '100万円ゲームの場所を、教えてもらう', home: 1, steps: GTOP_('#ghun', '100万円を死守しろ!') },
  g_trip: { t: '日本一周スゴロクの場所を、教えてもらう', home: 1, steps: GTOP_('#gtrip', '日本一周スゴロク') },
  g_draw: { t: 'おえかきゲームの場所を、教えてもらう', home: 1, steps: GTOP_('#gdraw', 'おえかきを完成させろ') },
  g_mys: { t: '歴史推理の場所を、教えてもらう', home: 1, steps: GTOP_('#gmys', '歴史推理') },
  g_which: { t: 'どっちが正解?の場所を、教えてもらう', home: 1, steps: GTOP_('#gwhich', 'どっちが正解?') },
  g_oth: { t: 'オセロの場所を、教えてもらう', home: 1, steps: GTOP_('#goth', 'オセロ') },
  g_shg: { t: '将棋の場所を、教えてもらう', home: 1, steps: GTOP_('#gshg', '将棋') },
  g_ito: { t: 'itoの場所を、教えてもらう', home: 1, steps: GTOP_('#gito', 'ito') },
  g_jin: { t: '人狼(会話つき)の場所を、教えてもらう', home: 1, steps: GTOP_('#gjin', '人狼(会話つき)') },
  g_puyo: { t: 'ぽよぽよの場所を、教えてもらう', home: 1, steps: GTOP_('#gpuyo', 'ぽよぽよ') },
  g_blk: { t: 'ブロック組み立ての場所を、教えてもらう', home: 1, steps: GTOP_('#gblk', 'ブロック組み立て') },
  g_mj: { t: '麻雀の場所を、教えてもらう', home: 1, steps: GTOP_('#gmj', '麻雀') },
  gfind: { t: 'ゲームを探す方法を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="tips"]', say: 'この「GAME」を押します' },
    { sel: '#gq', say: '「ゲーム名で検索」の欄です。ゲームの名前(例: しょうぎ、ぷよ)を入れると、合うゲームが下に出ます。出たボタンを押すと、はじまります', next: 1 },
    { sel: '#gtr', say: 'このゲーム機のような画面は、横にスライド(または左右の◀▶を押す)で、ゲームをめくれます。「あそぶ」を押すと、はじまります', next: 1 },
    { skipif: function () { return !document.querySelector('#gcont'); }, sel: '#gcont', say: '「履歴」です。いちばん左の「前回」を押すと、前回あそんだゲームが、すぐ はじまります。となりは、その前にあそんだゲームです', next: 1 },
    { sel: '#gtags', say: '「ゲーム一覧」の上のボタンで、ゲームの種類(カード・ボード・パズル など)を選べます。選ぶと、下の一覧がその種類だけになります', next: 1 },
    { sel: '#glist', say: '一覧から、遊びたいゲームを押すと、はじまります', any: 1 } ] },
  gname: { t: 'ゲームの名前を変える方法を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="tips"]', say: 'この「GAME」を押します' },
    { sel: '#gnedit', say: '「あなたのゲーム名は 〇〇 です」の横の、この「変更」を押します。ランキングに出る名前です' },
    { sel: '#gnin', say: '新しい名前を入れます(12文字まで)。空のままにすると「会員1」のように番号になります', next: 1 },
    { sel: '#gnok', say: '入れたら、この「この名前にする」を押します' } ] },
  gmake: { t: '「作ってみよう」の遊び方を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="tips"]', say: 'この「GAME」を押します' },
    { sel: '#gmake', say: '「ゲーム一覧」の中の、この「作ってみよう」を押します(スライムや料理を作るゲームです)' },
    { sel: '.mk-rc', say: '作りたいものを押します。まずは「レベル1」から。全部作ると、つぎのレベルが開きます', any: 1 },
    { sel: '#mkgo', say: '「つくりはじめる」を押します。レベル4からは「スタート!」で、制限時間(壁の時計)が動きます' },
    { sel: '#mkshelf', say: 'たなの材料から、必要なものだけを押して入れます。まちがえると教えてくれます。わからないときは「ヒント」を押します', next: 1 },
    { sel: '#mkpour, #mkstage', say: 'レベル2からは、はかって入れます(「入れる」→ちょうどよいところで「ストップ」)。まぜる・もむなどは、絵をタップします', next: 1, wait: '材料を入れ終わると、ここに進みます' } ] },
  tweetlook: { t: 'つぶやきを見る方法を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="board"]', say: 'この「つぶやき」を押すと、みんなの投稿が雲で見られます' },
    { skipif: function () { return !document.querySelector('.bsb'); }, sel: '.bsb', next: 1, noact: '.bsb', noactMsg: '説明中は押せません。「次へ」を押してください', say: '雲の下の、点線の丸いボタンが「スタンプ」です。押すと、白い丸のスタンプが並びます。選ぶと、雲に ❤️1 のように数が出ます(もう一度押すと取り消し)' },
    { skipif: function () { return !document.querySelector('.bln'); }, sel: '.bln', next: 1, noact: '.bln', noactMsg: '説明中は押せません。「次へ」を押してください', say: '雲を長押し(約0.5秒)すると、うすいピンクの小さな雲で「返信」(自分の雲は「削除」も)が出ます' },
    { skipif: function () { return !document.querySelector('.bln'); }, sel: '.bln', say: '雲を、ふつうにタップしてみましょう(全文と返信が読めます)' },
    { skipif: function () { return !document.querySelector('#glass'); }, sel: '#glass .gtx', next: 1, say: 'くもったガラスの画面になって、この投稿と返信が、ぜんぶ出てきます。\n開いた直後は、🐤のゲージが動いて「読み込み中」です。少し待ってください' },
    { skipif: function () { return !document.querySelector('#glass'); }, sel: '#glass .gtm', next: 1, wait: '読み込み中です。少し待ちましょう', say: '文字の下の「時計」は、この投稿が消えるまでの残り時間です。白い部分が残り、黒い部分が過ぎた時間。投稿から24時間で消えます' },
    { skipif: function () { return !document.querySelector('#glass'); }, sel: '#gst', say: 'この投稿に「スタンプ」を押してみましょう。ここを押してください' },
    { skipif: function () { return !document.querySelector('#glass'); }, sel: '#gsm', next: 1, say: '好きなスタンプを選んでみましょう。押されたスタンプは、雲にも出ます' },
    { skipif: function () { return !document.querySelector('#glass'); }, sel: '#grp', next: 1, noact: '#grp', noactMsg: '説明中は押せません。「次へ」を押してください', say: '「返信」を押すと、返事が書けます。返信には写真も付けられます' },
    { skipif: function () { return !document.querySelector('#glass'); }, sel: '#gcl', say: '見終わったら「閉じる」を押すと、雲の一覧にもどります' },
    { sel: '#bsq', next: 1, say: 'この🔍の欄に、探したい言葉(例: 映画)を入れると、合う雲だけが出てきます。\n「自分」「わたし」と入れると自分の投稿、「3丁目」と入れるとその丁目の方の投稿が出ます' } ] },
  tweetnew: { t: 'つぶやきを書く方法を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="board"]', say: 'この「つぶやき」を押します' },
    { sel: '#bin', say: '投稿の仕方: この欄に、書きたいことを書きます(名前は出ません)。絵文字は、ふだんのキーボードのものが使えます', next: 1 },
    { sel: '#battbtn', say: '写真をつけたいときは、この「＋」を押して、「写真をつける」から選びます', next: 1 },
    { sel: '.bcomp .bsend', say: '書けたら、この送るボタンを押します。雲になって出ます' },
    { skipif: function () { return !document.querySelector('.bln[data-me="1"]'); }, sel: '.bln[data-me="1"]', say: '自分の投稿の見方: 自分の投稿の雲です(上の🔍に「自分」と入れても出せます)。タップして開いてみましょう' },
    { skipif: function () { return !document.querySelector('#glass'); }, sel: '#glass .gtx', next: 1, say: '開くと、投稿と返信がぜんぶ読めます。\n開いた直後は、🐤のゲージが動く「読み込み中」です。少し待ってください' },
    { skipif: function () { return !document.querySelector('#glass'); }, sel: '#glass .gtm', next: 1, wait: '読み込み中です。少し待ちましょう', say: '時計の意味: 投稿が消えるまでの残り時間です。白い部分が残り、黒い部分が過ぎた時間。投稿から24時間で消える、時限式です' },
    { skipif: function () { return !document.querySelector('#gdl'); }, sel: '#gdl', next: 1, noact: '#gdl', noactMsg: '説明中は押せません。「次へ」を押してください', say: '削除の仕方: 自分の投稿には「削除」が出ます。押すと確認が出て、「はい」で消えます' },
    { skipif: function () { return !document.querySelector('#glass'); }, sel: '#gcl', say: '「閉じる」を押すと、雲の一覧にもどります' } ] },
  tweetbox: { t: '投稿BOX(口コミ・ご意見)の出し方を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="dashboard"]', say: 'この「掲示板・口コミ」を押します' },
    { sel: '.pbent', say: 'この青い吹き出し「口コミ投稿をお願いします」を押します(「投稿BOXを開く」ボタンです)。イベントの口コミや、町会へのご意見を、お手紙で出せます' },
    { sel: '.pbk', say: '最初に「イベントの口コミ」か「町会へのご意見」を選びます', next: 1 },
    { sel: '#pbevs', say: '「イベントの口コミ」のときは、どのイベントか(祭礼・演芸会・コンサート・ヒーローショー・ピラティス)を1つ選びます。ピラティスのときは、さらに「どの回に参加したか」も選びます', next: 1 },
    { sel: '#pbtx', say: 'お手紙に、書きたいことを書きます。お名前は出ません(「町会員(○丁目)より」とだけ伝わります)。役員だけが読みます', next: 1 },
    { sel: '#pbstar', say: '★は、つけても つけなくても大丈夫です(任意)。★5は、役員の励みになります', next: 1 },
    { sel: '.pbsm', say: '役員もボランティアでの活動です。厳しすぎる口調や誹謗中傷は、おやめください。匿名のため、役員からの返信はできません', next: 1 },
    { sel: '#pbgo', say: '書けたら、この「ポストに入れる」を押します' } ] },
  bosai: { t: '防災情報を見る場所を、教えてもらう', home: 1, steps: [{ sel: '.tile[data-k="suginami"]', say: 'この「杉並(防災)」を押すと、杉並区の防災情報が見られます' }] },
  blog: { t: '町会ブログを見る場所を、教えてもらう', home: 1, steps: [{ sel: '.tile[data-k="blog"]', say: 'この「町会ブログ」を押すと、ブログが開きます' }] },
  m_o_roster: { t: '', home: 1, three: 1, steps: [{ sel: '.tile[data-k="o_roster"]', say: 'この「会員名簿」を押します。名前・住所・丁目・班などから、会員さんを探せます' }] },
  m_o_kuchi: { t: '', home: 1, three: 1, steps: [{ sel: '.tile[data-k="o_kuchi"]', say: 'この「各種口コミ」を押します。イベントごと・年ごとの人数と口コミ、町会へのご意見が読めます(投稿者の名前は出ません)' }] },
  m_a_num: { t: '', home: 1, three: 1, steps: [{ sel: '.tile[data-k="a_num"]', say: 'この「数値管理」を押します。会員数やイベントの人数が自動で出ます。足りない数字は、手で追加・直せます' }] },
  m_a_paper: { t: '', home: 1, three: 1, steps: [{ sel: '.tile[data-k="a_paper"]', say: 'この「演芸会紙申込登録」を押します。紙の申込書を写真に撮ると、印刷された回覧元の名前から班がわかり、申込した方を選んで登録できます' }] },
  m_o_sched: { t: '', home: 1, three: 1, steps: [{ sel: '.tile[data-k="o_sched"]', say: 'この「役員の予定」を押します。役員の予定が見られます' }] },
  o_circ: { t: '回覧元を見る', home: 1, three: 1, compact: 1, fin: { say: '案内は以上になります', btn: 'ガイドを終わる', other: '別のガイドをする' }, steps: [
    { sel: '.tile[data-k="o_circ"]', say: 'この「回覧元」を押します' },
    { sel: '#cmon button[data-m="cur"]', next: 1, say: 'ここが今の回覧元です。\n「先月」を選ぶと、前回の回覧元が見られます' },
    { sel: '#cchips', next: 1, say: '丁目を選択してください' },
    { sel: '#cq', next: 1, say: 'この検索窓から、会員検索ができます' },
    { sel: '#cnear', next: 1, say: '「現在地から検索」を押すと、いま居る場所から いちばん近い回覧元さんを検索できます' },
    { sel: '#clist .mrow', next: 1, say: '表示されている情報です。\n・赤丸は、商品券の対象という意味です\n・緑のタグは、その班に未納者がいると赤になります\n・「格納書類」は、その班の格納書類です' } ] },
  o_circchg: { t: '回覧元を変更する', home: 1, three: 1, compact: 1, fin: { say: '案内は以上になります', btn: 'ガイドを終わる', other: '別のガイドをする' }, steps: [
    { sel: '.tile[data-k="o_circ"]', say: '回覧元を変更したいときは、まず、このホームの「回覧元」ボタンを押します' },
    { sel: '#cchips', need: 'button', say: '【1】丁目をえらびます\n\nここに「1丁目」「2丁目」…と並んでいます。\n変更したい班がある丁目のボタンを、1つ押してください' },
    { sel: '#cq', next: 1, say: '【2】会員のお名前を入れます\n\nこの白い枠に、回覧元を変更したい班の方のお名前を入れてください。\n(苗字だけでもOKです。入れ終わったら「次へ」)\n\n※お名前がわからないときは、入れずに「次へ」を押して、下へスクロールして探します' },
    { sel: '#clist', next: 1, dock: 'top', say: '【3】この範囲に、探した方が出てきます\n\n1人ぶんが1枚のカードになっています。\nカードには、お名前・住所・今の回覧元などが書いてあります。\n(見つかったら「次へ」)' },
    { sel: tourFollow_('#clist [data-chg]'), free: '#clist [data-chg]', dock: 'top', say: '【4】該当の方のカードを見つけてください\n\nそのカードの中に、オレンジ色の「回覧元変更」ボタンがあります。\n見つけましたか?\n見つけたら、そのボタンを押してください\n\n(見つからないときは、画面を下へスクロール。丁目がちがうときは、上へ戻って丁目を選びなおします)' },
    { sel: tourFollow_('#chlist .chpick:not([disabled])'), free: '#chlist .chpick:not([disabled])', dock: 'top', say: '【5】新しい回覧元をえらびます\n\nその班の班員が、ずらっと出てきました。\n「今の回覧元」と書いてある方は、押せません。\n\n次に回覧元になる方を、1人タップしてください' },
    { sel: '#chaddr', next: 1, dock: 'top', say: '【6】住所をたしかめます\n\n新しい回覧元の方の、登録ずみの住所が出ています。\n・合っている → そのまま「次へ」\n・ちがう / 空白 → この枠をタップして、正しい住所に直します。直したら「次へ」' },
    { sel: '#chnote', next: 1, dock: 'top', say: '【7】連絡事項を書きます(なくてもOK)\n\n役員の間で伝えたいことがあれば、ここに書きます。\n例:「12月から交代します」「電話は〇〇に変わります」\n\n何もなければ、空のまま「次へ」' },
    { sel: '#chgo', next: 1, noact: '#chgo', dock: 'top', say: '【8】最後に、登録して終わりです\n\n内容に問題なければ、この「この内容で変更する」ボタンを押します。\n押すと「変更しますか?」と確認が出るので、もう一度「変更する」を押すと、申請(登録)が終わります。' } ] },
  headchg: { t: '回覧元を変更する場所を、教えてもらう', home: 1, steps: [{ sel: '.tile[data-k="headchg"]', say: 'この「回覧元変更」を押します' }] },
  evreg: { t: 'イベント申込者の登録場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="event"]', say: 'この「イベント」を押します' },
    { sel: '[data-pn="祭礼"]', say: 'お子さんを祭礼に申し込むときは、この「祭礼対象者登録」を押して、先に登録します' } ] },
  carddel: { t: 'LINE会員登録の解除を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="card"]', say: 'この「会員証」を押します' },
    { sel: '#cdel', say: 'この「削除」を押すと、LINE会員の登録を解除できます。\n\nLINE会員の削除であり、町会の退会ではありません。再登録も可能です。\n\n(ホームの「設定」の いちばん上のスイッチからもできます)' } ] },
  cardedit: { t: '会員証の内容を直す場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="card"]', say: 'この「会員証」を押します' },
    { sel: '#cedit', say: '「編集」を押すと、登録の内容を直せます' } ] },
  evfest: { t: '祭礼の申し込み場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="event"]', say: 'この「イベント」を押します' },
    { sel: '[data-ap="祭礼"]', say: '「祭礼」の欄の、この「申し込む」を押します(はじめての方は、すぐ上の「祭礼対象者登録」で、お子さんを先に登録します)' } ] },
  evfestx: { t: '祭礼を取り消す場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="event"]', say: 'この「イベント」を押します' },
    { sel: function () { return tourEvBtn('祭礼', 'cx'); }, say: '「祭礼」の欄の、この「取り消す」を押します。受け取りがすんだものは、取り消せません' } ] },
  evengei: { t: '演芸会の申し込み場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="event"]', say: 'この「イベント」を押します' },
    { sel: '[data-ap="演芸会"]', say: '「演芸会」の欄の、この「申し込む」を押します(受付が始まる前は出ません。70歳以上の方が対象です)' } ] },
  evgeix: { t: '演芸会を取り消す場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="event"]', say: 'この「イベント」を押します' },
    { sel: function () { return tourEvBtn('演芸会', 'cx'); }, say: '「演芸会」の欄の、この「取り消す」を押します' } ] },
  evstat: { t: 'イベントの申し込み状況を見る場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="event"]', say: 'この「イベント」を押します。申し込んだ内容と受け取りの状況が、この画面に出ます', next: 1 } ] },
  suplook: { t: 'サポーター募集を見る場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="supporter"]', say: 'この「サポーター募集」を押します。募集の一覧が出ます' } ] },
  supdo: { t: 'サポーターに申し込む場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="supporter"]', say: 'この「サポーター募集」を押します' },
    { sel: '.swc', say: 'やってみたい募集を、1つ押します' },
    { sel: '[data-sop="yes"]', say: '「やります」を押すと、申し込めます' } ] },
  helplook: { t: '助け合いを見る場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="help"]', say: 'この「助け合い」を押します(災害モードのときに使えます)' } ] },
  helprec: { t: '助け合いで募集する場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="help"]', say: 'この「助け合い」を押します(災害モードのときに使えます)' },
    { sel: '[data-hgo="recruit"]', say: '人手がほしいときは、この「みんなに募集する」を押します' } ] },
  tset: { t: '設定(ボタンの並べ替え・非表示・色・★)を、教えてもらう', home: 1, steps: [
    { sel: '#tsetbtn', say: 'ホームの「設定」を押します' },
    { sel: '[data-ms=pause]', next: 1, noact: '[data-ms=pause]', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: 'いちばん上は会員証です。「停止」はご自分の会員証の一時停止(あとで「再開する」で もどせます)、「削除」はLINE会員の登録解除です(町会の退会ではありません)' },
    { sel: '#msedit', next: 1, noact: '#msedit', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '「編集」で、会員登録の内容・防災登録・祭礼菓子・演芸会の登録を直せます' },
    { sel: '[data-q]', next: 1, noact: '[data-q]', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '「☆」を押すと★になり、そのボタンがホームの上に大きく並びます(4つまで)' },
    { sel: '[data-up]', next: 1, noact: '[data-up]', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '「▲」「▼」で、ボタンの並び順を変えられます' },
    { sel: '[data-sty]', next: 1, noact: '[data-sty]', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '「🎨」で、ボタンの色・わくの色・押したときに開く画面(ショートカット)を変えられます' },
    { sel: '[data-v]', next: 1, noact: '[data-v]', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '右のスイッチを OFF にすると、いらないボタンをホームから消せます。もう一度 ON にすれば もどります。この端末だけの設定です' },
  ] },
  chatlong: { t: 'チャットの一覧の見かた・長押しを、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="mail"]', say: 'この「チャット」を押します' },
    { skipif: function () { return !document.querySelector('.ctb[data-p="inbox"]'); }, sel: '.ctb[data-p="inbox"]', say: 'この「一覧にもどる」を押します' },
    { sel: '.mt', next: 1, noact: '.mt', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '封筒のアイコンに、差出人(または宛先)の名前が入っています。左上の赤い数字は未読の数で、未読は光ります' },
    { sel: '#cbar', next: 1, noact: '#cbar', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: '上の「全体・受信・送信」で、もらったものと自分が送ったものを分けられます。その下の3段(カテゴリ・ステータス別・募集別)も押すと、さらに絞り込めます' },
    { sel: '.mt', next: 1, noact: '.mt', noactMsg: '説明中は押せません。「次へ」を押してください', dock: 'top', say: 'アイコンを長押しすると、中身・既読の数・(役員の画面では)ママLINE転送済のほか、「開く・返信済・クローズ(ロック)・ピン留め」のスイッチが出ます' },
  ] },
  tweetfind: { t: 'つぶやきを言葉で探す方法を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="board"]', say: 'この「つぶやき」を押します' },
    { sel: '#bsq', say: 'この🔍の欄に、探したい言葉(例: 映画)を入れます。合う雲が、下からもくもくと出てきます。\n「自分」「わたし」「僕」などで自分の投稿、「3丁目」でその丁目の方の投稿が出ます', next: 1 } ] },
  scut: { t: 'ショートカット(上のボタン)を、登録・削除してみる', home: 1, nocount: 0, fin: { say: 'このガイドを終了します。\n好きなショートカットを設定してみてください', btn: 'ガイドを終了する', other: '別のガイドをする' }, steps: [
    { sel: function () { var k = ['weather', 'dashboard', 'card', 'suginami', 'blog', 'board'], i, e; for (i = 0; i < k.length; i++) { e = document.querySelector('.tile[data-k="' + k[i] + '"]'); if (tourVisible(e)) return e; } return document.querySelector('.tile[data-k]'); }, say: 'ショートカットは、ホーム以外の画面の上に出ます。\nまず、この赤く光っているボタンを押して、画面を開いてください' },
    { skipif: function () { return !!document.querySelector('#hnav .pl.add'); }, sel: '#hnav .pe', say: '3つの場所が、すでに使われています。\nまず「✏️」を押してください(入れかえモードになります)', pick: function () { S.navEdit = false; } },
    { sel: function () { return document.querySelector('#hnav .pl.add') || [].slice.call(document.querySelectorAll('#hnav .pl')).pop(); }, say: 'ショートカットを登録してみましょう。\nまずはこの「＋」ボタンを押してください', pick: function (t) { var b = t.closest ? t.closest('.pl') : null; TR.sci = b ? b.getAttribute('data-i') : '1'; } },
    { sel: '.npk .npg.cat', need: '.np', say: 'このカテゴリから、好きなものを選んでください' },
    { sel: function () { return document.querySelector('#hnav .pl[data-i="' + (TR.sci || '1') + '"]') || document.querySelector('#hnav'); }, next: 1, noact: '#hnav .pl', noactMsg: '説明中は押せません。「次へ」を押してください', say: '完了です!\nこのとおり、上にボタンが置かれました' },
    { sel: '#hnav .pe', say: '削除もやってみましょう。\nまず「✏️」を押してください', pick: function () { S.navEdit = false; } },
    { sel: function () { return document.querySelector('#hnav .pl[data-i="' + (TR.sci || '1') + '"]') || document.querySelector('#hnav .pl'); }, say: '削除したいボタン(いま置いたボタン)を押してください' },
    { sel: '.npk .np.del', say: '「このボタンを削除」を押してください', pick: function () { S.navEdit = false; } } ] },
  gdoff: { t: 'ガイドの終わらせ方を、教えてもらう', home: 1, steps: [
    { sel: '#gdbtn', say: 'この「ガイド ON」のボタンを押すと、ガイドが終わります。もう一度押すと、また始められます' } ] },
  card: { t: '会員証を開く場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="card"]', say: 'この「会員証」を押すと、QRコードが出ます' } ] },
  board: { t: '町会のお知らせを見る場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="dashboard"]', say: 'この「掲示板・口コミ」を押すと、町会のお知らせが見られます。イベントのあと1週間は、このボタンが点滅します。口コミも、ここから出せます' } ] },
  flyer: { t: 'イベントチラシを見る場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="flyer"]', say: 'この「イベントチラシ」を押すと、町会のイベントのチラシが見られます。新しいチラシがあるときは、ボタンがうすい赤になります。「最新情報」と「過去投稿」は上のボタンで切り替えます' } ] },
  help: { t: '助け合いを開く場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="help"]', say: 'この「助け合い」を押します(災害のときに使います)' } ] },
  weather: { t: '天気を見る場所を、教えてもらう', home: 1, steps: [
    { sel: '.tile[data-k="weather"]', say: 'この「天気」を押すと、浜田山の天気が見られます' } ] }
};
var GNAME_ = { gox: '○×ゲーム', gatama2: 'あたまおしり', gcards: 'カードゲーム', gcube: 'ルービックキューブ', ghun: '100万円ゲーム', gtrip: '日本一周スゴロク', gmys: '歴史推理', gdraw: 'おえかきを完成させろ', gwhich: 'どっちが正解?', goth: 'オセロ', gshg: '将棋', gito: 'ito', gjin: '人狼(会話つき)', gpuyo: 'ぽよぽよ', gblk: 'ブロック組み立て', gmj: '麻雀' };
function gOxCell_() { return document.querySelector('.oxc[aria-label="あき"]'); }
function gv_(sel) { var e = document.querySelector(sel); return e ? e.value : ''; }
function gLive_(sel, head, map, tail) { return function () { return head + '\n\n' + (map[gv_(sel)] || '') + (tail ? '\n\n' + tail : ''); }; }
var GMODE_ = { solo: '【一人モード】いま選んでいます。ロボットと対戦します。お一人で楽しめます。', pass: '【1台で遊ぶ】1台のスマホを、家族やお友だちと貸し借りして、交代で遊びます。人数と名前を入れます。', net: '【オンライン】はなれた人と、べつのスマホで遊びます。「へや」を作って、4けたの番号をお友だちに伝えます。' };
function gCardPre_(rules, extra) {
  var p = [{ sel: '.hph', next: 1, say: rules },
    { sel: '#sMode', next: 1, say: gLive_('#sMode', '遊び方は3種類から選べます。ここを押して、好きなモードに変えてみましょう。変えると、説明も変わります。', GMODE_, 'お一人で遊ぶなら「一人モード」のままでOKです') },
    { skipif: function () { return !document.querySelector('#sBots'); }, sel: '#sBots', next: 1, say: '一緒に遊ぶロボットの数を選びます。数が多いほど にぎやかで、長く遊べます。はじめては このままでOKです' },
    { skipif: function () { return !document.querySelector('#sPn'); }, sel: '#sPn', next: 1, say: '遊ぶ人数を選びます。人数にあわせて、下にプレイヤーの名前を入れる欄が出ます(空欄でもOK)' }];
  return p.concat(extra || []);
}
var GCFG_ = {
  baba: { pre: gCardPre_('ババ抜きのルール\nはじめに、同じ数字のカードが2まいそろったら、自動で捨てられます。順番に、となりの人のカードを1まい引いていき、手札が早くなくなった人が勝ち。最後までジョーカーを持っていた人の負けです'), go: '#go' },
  sev: { pre: gCardPre_('7並べのルール\n真ん中の「7」から、同じマークで 1つ小さい数字・1つ大きい数字を、順番につないで出します。出せるカードがないときは「パス」。手札を早くなくした人の勝ちです'), go: '#go' },
  pk: { pre: gCardPre_('ポーカーのルール\n5まいの手札から、いらないカードを交換して、強い「役」をめざします。いちばん強い役の人が勝ちです', [{ sel: '#sEx', next: 1, say: '手札を交換できる回数を選びます。多いほど、強い役を作りやすくなります。はじめては「1回」でOKです' }]), go: '#go' },
  mem: { pre: gCardPre_('神経衰弱のルール\n裏向きのカードを2まいめくって、同じ数字ならもらえます。ちがったら 裏にもどします。どこに何があったか おぼえて、たくさん集めた人の勝ちです', [{ sel: '#sSz', next: 1, say: 'カードの数を選びます。多いほど むずかしく、時間もかかります' }, { skipif: function () { return !document.querySelector('#sLv'); }, sel: '#sLv', next: 1, say: 'ロボットの記憶の よさを選びます。「高い」ほど、ロボットが強くなります' }]), go: '#go' },
  kar: { pre: gCardPre_('カルタのルール\n問題が読まれます。答えの札を、場にならんだ札の中から、いちばん早く見つけて押した人が、その札をもらえます。たくさん集めた人の勝ちです', [{ sel: '#sGn', next: 1, say: 'カルタの「ジャンル」を選びます。ことわざ・歴史など、好きなものを選べます' }]), go: '#go' },
  sol: {},
  gox: { pre: [
    { sel: '.hph', next: 1, say: '○×ゲーム(○×ならべ)のルール\nマスに、交代で ○ と × を置いていきます。たて・よこ・ななめに、決められた数をそろえた人の勝ちです' },
    { sel: '#oxMode', next: 1, say: gLive_('#oxMode', '遊び方は3種類から選べます。ここを押して、好きなモードに変えてみましょう。変えると、説明も変わります。', { cpu: '【一人モード】いま選んでいます。ロボットと対戦します。お一人で楽しめます。', pvp: '【1台で遊ぶ】スマホを貸し借りして、2人で交代で遊びます。', net: '【オンライン】はなれた人と、べつのスマホで対戦します。「へや」を作って、4けたの番号を伝えます。' }, 'お一人で遊ぶなら「一人モード」のままでOKです。遊び方を選んだら、つぎはレベルを選びます') },
    { sel: '#oxLv', next: 1, say: gLive_('#oxLv', 'レベルを選びます。数字が大きいほど、マスがふえて むずかしくなります。', { 0: 'レベル1:3×3のマスで、3つそろえたら勝ち。1手5秒。はじめての方におすすめです', 1: 'レベル2:5×5のマスで、4つそろえたら勝ち。1手7秒', 2: 'レベル3:7×7のマスで、5つそろえたら勝ち。1手9秒。ロボットも強いです' }, '決まったら「つぎへ」') }], go: '#oxgo', goSay: '最後に、この「スタート」を押すと、ゲームが始まります(オンラインのときは「へやへ」です)' },
  gatama2: { pre: [
    { sel: '.hph, h2', next: 1, say: 'あたまおしり とは\n「さいしょの字」と「さいごの字」が決まったおだいに、まんなかを つなげて、ながい ことばを つくる ゲームです。ことばが つながるほど、どうぶつが そだちます' },
    { skipif: function () { return !document.querySelector('.apick'); }, sel: '.apick', any: 1, say: '育てたい どうぶつを 1つ えらびましょう。ポイントがたまると、どうぶつが 大きく そだちます' },
    { sel: '#adsel', next: 1, say: gLive_('#adsel', 'つぎに、むずかしさを選択してください。', { 0: '【やさしい】1問90秒。じっくり考えられます。はじめてはこれがおすすめ', 1: '【ふつう】1問60秒。ことばも ちょっと むずかしくなります', 2: '【むずかしい】1問45秒。むずかしい ことばが 出ます' }, '知っていることばが多いほど、ポイントがふえます') }], go: '#aplay', goSay: '決まったら「スタート」を押すと、開始です' },
  gcube: { pre: [
    { sel: '#cbMd', next: 1, say: gLive_('#cbMd', 'モードを選びます。ここを押して、変えてみましょう。', { train: '【特訓】ひとりで じっくり。「攻略補助」も使えます。はじめてはこれがおすすめ', battle: '【対戦】ロボットと、完成の早さくらべをします', cup: '【大会】みんなで同じ並びに挑戦。いちばん早い記録が ランキングに のります' }) },
    { sel: '#cbLv', next: 1, say: gLive_('#cbLv', 'つぎに、キューブの大きさ(むずかしさ)を選びます。', { 1: 'レベル1:2×2×2。いちばん小さいキューブ。はじめてはこれがおすすめ', 2: 'レベル2:3×3×3。ふつうの ルービックキューブ', 3: 'レベル3:4×4×4。内側の段も まわります', 4: 'レベル4:5×5×5。大きいキューブ', 5: 'レベル5:6×6×6。いちばん大きいキューブ' }) }], go: '#cbgo', goSay: '決まったら、この「スタート」を押します(大会のときは「大会へ」です)' },
  ghun: { pre: [
    { sel: '.qc', next: 1, say: 'これが「100万円を死守しろ!」のトップ画面です。あなたは100万円を持っています' },
    { sel: '.qc + .qc', next: 1, say: 'ルール\nクイズや ちょっとした ゲームに「まちがえる」と、泥棒に10万円ずつ盗まれます。さいごに残ったお金を、がんばって守りましょう。\n問題は、考える問題・目や耳をつかう問題・記憶の問題など、いろいろです' }], go: '#hdstart', goSay: '準備ができたら「スタート」を押します' },
  gtrip: { pre: [
    { sel: '.hph', next: 1, say: '日本一周すごろくとは\nサイコロをふって、日本地図のコースを すすみ、47都道府県を めぐって ゴールをめざす すごろくです。止まった県で、クイズや できごとが おきます' },
    { sel: '#trmd', next: 1, say: gLive_('#trmd', 'あそびかたを選びます。ここを押して、変えてみましょう。', { battle: '【一人モード】いま選んでいます。ロボットと旅をします。お一人で楽しめます', net: '【オンライン】はなれた人と、べつのスマホで一緒に旅をします' }, 'お一人なら、このままでOKです') }], go: '#trgo', goSay: '決まったら「スタート」を押します' },
  gdraw: { pre: [
    { sel: '#drsolo', next: 1, say: '【一人モード】ロボットたちと、お題に そって 1人一筆ずつ かいて 絵を つなぎます' },
    { sel: '#drvs', next: 1, say: '【みんなでモード】あなたの チームと ロボットの チームで、絵を かいて 3回戦。人数が たりないところは ロボットが 入ります' },
    { sel: '#drnet', next: 1, say: '【オンラインモード】べつのスマホの お友だちと、チームで あそびます(5人VS5人など)。足りない人は ロボットが 入ります' },
    { sel: '#drfree', next: 1, say: '【ひとりでかくモード】お題なしで 自由に かきます。色・太さ・ブラシ(ペン・マーカー・クレヨン・えんぴつ・消しゴム)を えらべます' },
    { sel: '#drgal', next: 1, say: '【ギャラリー】かいた絵が、あなた専用に かざられます。気に入った絵は「投稿する」で、みんなに見てもらえます' },
    { sel: '#drcon', next: 1, say: '【みんなのコンクール】みんなの投稿や、毎月のお題の「年間お題大賞」、毎年12月の「一筆書きコンクール年間大賞」が 見られます。気に入った絵には スタンプを おせます' }], go: '#drsolo', goSay: 'まずは「一人モード」を押して、あそんでみましょう' },
  gmys: { pre: [
    { sel: '#mgo', next: 1, say: '歴史推理とは\n幕末や戦国の事件を、5人の容疑者の「証言」から推理して、犯人を当てるゲームです。つじつまの合わない証言が ヒントになります' }], go: '#mgo', goSay: '準備ができたら「事件をはじめる」を押します' }
};
var GTUT_ = {
  gox: [{ sel: '#oxst', next: 1, say: 'ここに、いまの状況が出ます。あなたの番か、相手の番かが わかります', wait: '少し待ちましょう' },
    { sel: gOxCell_, say: 'あなたの番です。あいているマスを 1つ押すと、○が置かれます', wait: '少し待ちましょう' },
    { sel: '#oxtm', next: 1, say: 'この線が、1手の持ち時間です。時間がすぎると、自動で置かれます。相手の番のときは、少し待ちましょう', wait: '少し待ちましょう' },
    { sel: '#oxst', next: 1, say: '決められた数を たて・よこ・ななめに そろえた人の勝ちです。勝負がついたら「もう一回」か「もどる」を選びます', wait: '少し待ちましょう' }],
  gatama2: [{ sel: '.aq', next: 1, say: 'おだいが 出ます。最初の文字と最後の文字が書いてあります', wait: '少し待ちましょう' },
    { sel: '#atb', next: 1, say: 'この線が のこりの時間です。なくなる前に こたえましょう' },
    { sel: '#ain', next: 1, say: 'この枠に、ひらがなで 入力してください。「さいしょの字」と「さいごの字」の間に入ることばを つくります', wait: '少し待ちましょう' },
    { sel: '#agive', next: 1, say: 'わからないときは、ここを押すと こたえが見られます' },
    { sel: '#aok', say: '入力したら「けってい」を押してください。ことばを知っていると ポイントが2倍です' },
    { sel: '#anext', say: 'つぎのおだいを押すと、次の問題になります。どうぶつが そだつのを たのしみに、つづけましょう', wait: '少し待ちましょう' }],
  gcube: [{ sel: '#cbt', next: 1, say: 'ここは、かかった時間です。完成するまでの タイムが 記録されます', wait: '少し待ちましょう' },
    { sel: '#cbcv', next: 1, say: 'まわりの余白(うすいベージュのところ)を 指でなぞると、キューブ全体を まわして、いろいろな面を見られます', wait: '少し待ちましょう' },
    { sel: '#cbcv', next: 1, say: 'キューブの「色のところ」をなぞると、その段が動きます。動かしたい方向に、なぞりましょう' },
    { sel: '.cblk', next: 1, say: 'ここの「Lock」で、いまの向きを ロックできます。ロックすると、余白をなぞっても キューブの向きが かわりません' },
    { sel: '#cbfix', next: 1, say: '3×3×3以上のときは、ここから「下の面の色」を決めて、色で固定することもできます' },
    { sel: '#cbref', next: 1, say: 'わからないときは「展開図・みほん」を押すと、キューブをひらいた図が見られます。見ながら考えられます' },
    { sel: '#cbhelp', next: 1, say: '「攻略補助」(特訓のとき)を押すと、つぎに動かす場所を 教えてくれます。だれでも 完成できます!' },
    { sel: '#cbundo', next: 1, say: 'まちがえたら、「ひとつ もどす」で、もどせます' },
    { sel: '.cbs', next: 1, say: 'なぞるのが むずかしいときは、この「ボタンで まわす」でも 動かせます(押して ひらいてください)' }],
  ghun: [{ sel: '#hdnone', wait: 'じゅんびしています。少し待ちましょう' }],   // 1問目の案内が出るまで、ガイドを終わらせない
  gdraw: [{ sel: '#dro', next: 1, say: 'ロボットの人数を選びます(3〜8人)。多いほど、にぎやかな絵になります', wait: '少し待ちましょう' },
    { sel: '#drgo', say: '決まったら「はじめる」を押します' },
    { sel: '#drsp', say: 'ルーレットが出ます。「スタート」を押すと、まわって、お題と かく順番が 決まります', wait: '少し待ちましょう' },
    { sel: function () { return document.querySelector('#drsv') || document.querySelector('.drch'); }, next: 1, wait: 'ロボットの番です。少し待ちましょう', say: function () { return document.querySelector('#drsv') ? 'あなたの番になりました。この中に、お題に そって、指で「一筆」(指を はなすまで)かきます。ひとりで ぜんぶ かいてしまうと、つぎの人が こまるので、よく考えてね' : 'あなたは、さいごの人です。お題は 見えません。ここまでの絵を見て、お題が何かを、下から選びます'; } },
    { skipif: function () { return !document.querySelector('#drre'); }, sel: '#drre', next: 1, say: 'まちがえたら「かきなおし」で、かきなおせます' },
    { skipif: function () { return !document.querySelector('#drok'); }, sel: '#drok', say: 'かけたら「これで OK」を押します。つぎの人が、つづきを かきます。最後の人は、お題が何かを 答えます。かいた絵は、あなた専用のギャラリーに かざられます。ここで チュートリアルは おわりです' },
    { skipif: function () { return !document.querySelector('.drch'); }, sel: '.drch', say: 'お題だと思うものを 1つ 押します。答えが出たら、チュートリアルは おわりです。かいた絵は、あなた専用のギャラリーに かざられます' }],
  gtrip: [{ skipif: function () { return !document.querySelector('#tgo'); }, sel: '#tgo', say: '最初の出来事が出ました。「旅に出発!」を押します' },
    { sel: '#troll', say: '「サイコロを ふる」を押します。出た目の数だけ 進みます', wait: '少し待ちましょう' },
    { sel: '.tbd', next: 1, say: 'これが日本地図のコースです。止まったマスで、クイズや出来事が起きます。日本一周を めざしましょう', wait: '少し待ちましょう' },
    { sel: '#pnext', say: '止まった県の 紹介や、クイズが出ます。読んだり 答えたりしたら「つぎへ」を押して、また サイコロを ふります', wait: '少し待ちましょう' }],
  gmys: [{ sel: '#mst', say: '事件の説明を読んだら、「証言を聞く」を押します', wait: '事件を読み込んでいます。少し待ちましょう' },
    { sel: '#hs', next: 1, say: '容疑者の証言カードです。横にスワイプして、5人の証言を聞きます。つじつまの合わないことを言う人が、あやしいです', wait: '少し待ちましょう' },
    { skipif: function () { return !document.querySelector('#mnext'); }, sel: '#mnext', next: 1, say: '証言が たりないと思ったら「次のラウンドへ」を押すと、もっと証言が聞けます(最大3ラウンド)' },
    { sel: '#mvote', next: 1, say: '犯人がわかったら「犯人に投票する」を押します。早く当てるほど 高得点です。まちがえても大丈夫。事件の真相が見られます' }]
};
function gBuild_(g) {
  var C = GCFG_[g.key] || {}, pre = C.pre || [], after = [];
  pre.forEach(function (st) { var c = {}; Object.keys(st).forEach(function (k) { c[k] = st[k]; }); after.push(c); });
  if (C.go && g.key !== 'sol') after.push({ sel: C.go, say: C.goSay || '「スタート」を押しましょう' });
  return [{ after: after, ask: function () { return { say: g.name + 'ですね!\n\nチュートリアル(説明)は必要ですか?', btns: [['はい(チュートリアルに進む)', 'yes'], ['いいえ(ガイドを終わる)', 'no']] }; } }];
}
var GSUB_ = { gbaba: 'baba', gsev: 'sev', gpk: 'pk', gmem: 'mem', gkar: 'kar', gsol: 'sol' };
var CNAME_ = { baba: 'ババ抜き', sev: '7並べ', pk: 'ポーカー', mem: '神経衰弱', kar: 'カルタ', sol: 'ソリティア' };
/* 各ゲームの設定画面に「チュートリアル(説明)」ボタンを出す(ガイドを使っていなくても押せる) */
function gSetupKey_() {
  var q = function (x) { return document.querySelector(x); };
  if (q('#oxMode')) return 'gox';
  if (q('#sMode')) { var h = q('#qz .hph'), t = h ? h.textContent.trim() : '', k = ''; Object.keys(CNAME_).forEach(function (c) { if (CNAME_[c] === t) k = c; }); return k && k !== 'sol' ? k : ''; }
  if ((q('#adsel') && q('#aplay')) || q('.apick')) return 'gatama2';
  if (q('#cbMd') && q('#cbgo')) return 'gcube';
  if (q('#hdstart')) return 'ghun';
  if (q('#trmd') && q('#trgo')) return 'gtrip';
  if (q('#drsolo') && q('#drvs')) return 'gdraw';
  if (q('#mgo')) return 'gmys';
  return '';
}
function gTutStart_(key) {
  if (TR.on) return;
  var nm = GNAME_[key] || CNAME_[key] || '', cfgKey = key;
  var T = TOURS_.gcur = { t: '', nocount: 1, steps: [], fin: GFIN_[key] || null };
  TR = { on: false, g: { id: key, key: key, card: '', name: nm } };
  var st = gBuild_(TR.g)[0].after.concat(GTUT_[key] || []);
  T.steps = st; T.steps0 = null;
  tourStart('gcur');
  if (GHOOK_[key]) GHOOK_[key]();   // tourStart が前のフックを消すので、そのあとで設定する
  TR.g = { id: key, key: key, card: '', name: nm };
}
function gTutInject_() {
  if (TR.on) return;
  var key = gSetupKey_(), ex = document.querySelector('#gtutb');
  if (!key) { if (ex) ex.parentNode.removeChild(ex); return; }
  if (ex) return;
  var b = document.createElement('button'); b.type = 'button'; b.id = 'gtutb'; b.className = key === 'gmys' ? 'btn ghost' : 'qb'; b.textContent = 'チュートリアル(説明)'; b.style.marginTop = '10px';
  b.onclick = function () { gTutStart_(key); };
  var scope = document.querySelector('#qz') || document.body, anchor = null;
  if (key === 'gmys') anchor = document.querySelector('#mgo');
  else { var bs = scope.querySelectorAll('button'); Array.prototype.forEach.call(bs, function (x) { if (/もどる/.test(x.textContent)) anchor = x; }); }
  if (anchor) anchor.insertAdjacentElement('afterend', b); else scope.appendChild(b);
}
var gTutT_ = 0;
try { new MutationObserver(function () { if (gTutT_) return; gTutT_ = setTimeout(function () { gTutT_ = 0; try { gTutInject_(); } catch (e) { /* 無視 */ } }, 200); }).observe(document.body, { childList: true, subtree: true }); } catch (e) { /* 無視 */ }
var TUT_ = GTUT_;
['baba', 'sev', 'pk', 'mem', 'kar'].forEach(function (k) { GTUT_[k] = TOURS_['g_' + k].steps.slice(5); }); GTUT_.sol = TOURS_.g_sol.steps.slice(3);
GTUT_.baba = [{ sel: '.pcw', next: 1, say: 'いちばん下が、あなたの手札です。同じ数字が2まいそろうと、自動で捨てられます', wait: '少し待ちましょう' }].concat(GTUT_.baba);
GTUT_.sev = [{ sel: '.pcb', next: 1, say: 'これが、カードを出していく表です。真ん中の「7」から、同じマークで 1つずつ数字を つなげていきます', wait: '少し待ちましょう' }].concat(GTUT_.sev);
GTUT_.pk = [{ sel: '.pcw', next: 1, say: 'これが、あなたの5まいの手札です。同じ数字・同じマーク・数字の連続などで「役」ができます。強い役ほど 勝ちです', wait: '少し待ちましょう' }].concat(GTUT_.pk);
GTUT_.mem = [{ sel: '.pcg', next: 1, say: 'カードが、裏向きに ならんでいます。どこに どの数字があるか、おぼえながら めくりましょう', wait: '少し待ちましょう' }].concat(GTUT_.mem);
GTUT_.kar = [
  { sel: '.kyomi', next: 1, say: 'これが、読まれている札です。声でも読み上げます(「よみあげ」でもう一度聞けます)', wait: '少し待ちましょう' },
  { sel: '.kmat', say: 'その答えの札を、この中から探して、タップしましょう。取った人の名前が、札につきます。多く取った人の勝ちです。試しにやってみましょう', wait: '少し待ちましょう' }];
var GFIN_ = { kar: { say: 'どうでしたか?\nこれでチュートリアルは終了です。', btn: '次の問題を開始(このガイドは終了)' } };
TOURS_.g_kar.steps = TOURS_.g_kar.steps.slice(0, 5).concat(GTUT_.kar); TOURS_.g_kar.fin = GFIN_.kar;
TOURS_.m_o_circ = TOURS_.o_circ;
TOURS_.game = TOURS_.gplay;
function tourEvBtn(name, kind) {
  var e = document.querySelector('[data-ed^="' + name + '|"]'); if (!e) return null;
  var row = e.parentNode; return row ? row.querySelector('[data-' + kind + ']') : null;
}
var TR = { on: false, name: '', i: 0, t: 0, wait: 0, fin: false, ws: false, hole: null, box: null, el: null };
function tourStart(name) {
  var T = TOURS_[name]; if (!T) return; tourStop(true);
  window.HMT_TUT = 1;   // ガイドのあいだは、カルタのロボットが札を取らない(説明を読んでいる間に終わらないように)
  if (T.steps0) T.steps = T.steps0; else T.steps0 = T.steps;
  GD_.pick = null;   // ガイドから戻ったときは、メニュー選びの最初から出す
  TR = { on: true, name: name, i: 0, t: 0, wait: 0, fin: false, ws: false, hole: null, box: null, el: null };
  var h = document.createElement('div'); h.className = 'tourhole tourui'; h.style.display = 'none'; document.body.appendChild(h);
  var b = document.createElement('div'); b.className = 'tourb tourui'; b.setAttribute('role', 'dialog'); document.body.appendChild(b);
  TR.hole = h; TR.box = b;
  document.addEventListener('click', tourClick, true); window.addEventListener('scroll', tourPos, true); window.addEventListener('resize', tourPos);
  TR.t = setInterval(tourTick, 150);
  if (T.home && (location.hash || '#') !== '#' && location.hash !== '#home') go('home');
}
function tourStop(quiet, msg) {
  window.HMT_TUT = 0; try { var nd = document.getElementById('navdemo'); if (nd) nd.remove(); } catch (e) { /* 無視 */ } try { clearTimeout(TR.at); } catch (e) { /* 無視 */ }
  try { if (window.HmtHundred) window.HmtHundred.hold = null; } catch (e) { /* 無視 */ }
  if (TR.t) clearInterval(TR.t);
  document.removeEventListener('click', tourClick, true); window.removeEventListener('scroll', tourPos, true); window.removeEventListener('resize', tourPos);
  Array.prototype.forEach.call(document.querySelectorAll('.tourui'), function (x) { x.parentNode && x.parentNode.removeChild(x); });
  var was = TR.on; TR = { on: false, name: '', i: 0, t: 0, wait: 0, hole: null, box: null, el: null };
  if (was && !quiet && msg) toast(msg);
}
function tourStep() { return TR.on ? TOURS_[TR.name].steps[TR.i] : null; }
/** 画面に見えている候補のうち、いちばん中央に近いものを選ぶ(スクロールすると、光る場所がついてくる) */
function tourFollow_(q) {
  return function () {
    var l = Array.prototype.slice.call(document.querySelectorAll(q)), vh = window.innerHeight, best = null, bd = 1e9, top = (TR.box && TR.box.offsetHeight ? TR.box.offsetHeight : 120) + 10;
    l.forEach(function (e) { var r = e.getBoundingClientRect(); if (r.width > 0 && r.top >= top && r.bottom <= vh - 80) { var d = Math.abs((r.top + r.bottom) / 2 - (top + vh - 80) / 2); if (d < bd) { bd = d; best = e; } } });
    return best || l[0] || null;
  };
}
function tourVisible(e) { if (!e) return false; var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
function tourTick() {
  if (TR.fin) { var hb = document.querySelector('#bnav [data-h="home"]'); if (tourVisible(hb)) { var hr = hb.getBoundingClientRect(); if (hr.left < 0 || hr.right > window.innerWidth) { try { hb.parentNode.scrollLeft = 0; } catch (e) { /* 無視 */ } } TR.el = hb; tourPos(); } else { TR.hole.style.display = 'none'; TR.box.style.top = '30%'; TR.box.style.left = '12px'; } return; }
  if (TR.hold) return;
  var st = tourStep(); if (!st) return;
  var e = typeof st.sel === 'function' ? st.sel() : document.querySelector(st.sel);
  if (!tourVisible(e)) { TR.el = null; TR.wait += 150; TR.hole.style.display = 'none'; if (TR.wait > 1000 && !TR.ws) tourWaitUI(st.wait || '画面の読み込み中。少し待ちましょう'); return; }
  TR.wait = 0; TR.ws = false;
  TR.wait = 0;
  if (TR.el !== e) {
    TR.el = e; var r0 = e.getBoundingClientRect();
    if (st.dock) {   // 説明の枠を画面の上に置く。光る場所は、枠の下に見えるようにする
      tourRender(st); var bh = TR.box.offsetHeight;
      if (r0.top < bh + 16 || r0.bottom > window.innerHeight - 80) { e.style.scrollMarginTop = (bh + 24) + 'px'; try { e.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (x) { e.scrollIntoView(); } }
    } else {
      if (r0.top < 70 || r0.bottom > window.innerHeight - 90) { try { e.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (x) { e.scrollIntoView(); } }
      tourRender(st);
    }
  } else if (typeof st.say === 'function' && st.say() !== TR.sayc) tourRender(st);   // 選びなおしたとき、説明も かわる
  tourPos();
}
/** 「自分で操作するところ」の判定: 'tap'=赤く光ったところを押す / 'in'=赤い枠に入力・選択 / ''=説明だけ(黄色) */
function tourAct_(st) {
  if (TR.fin) return 'tap';
  var T = TOURS_[TR.name]; if (!st || !T || T.auto || st.ask || st.expand) return '';
  var el = TR.el, tg = el && el.tagName;
  var sy0 = typeof st.say === 'function' ? st.say() : st.say;
  if (tg === 'SELECT' || st.pick || (el && el.querySelector && el.querySelector('select,input[type=radio],input[type=checkbox]')) || (st.next && /選択して|選択しま|えらんで|選んで|選びま/.test(sy0 || ''))) return 'sel';
  if (tg === 'INPUT' || tg === 'TEXTAREA' || st.input) return 'in';
  if (st.noact) return 'no';
  return st.next ? '' : 'tap';
}
function tourActHtml_(st, sy) {
  if (/赤/.test(sy || '')) return '';
  var a = tourAct_(st);
  return a === 'tap' ? '<div class="tact">👆 赤く光っているところを、タップしてください</div>' : a === 'no' ? '<div class="tact">👆 赤く光っているボタンを、本番では押します<br>(練習では押せません)</div>' : a === 'in' ? '<div class="tact">✏️ 赤く光っている枠に、入力してください' + (st.next ? '<br>(入れたら「次へ」)' : '') + '</div>' : a === 'sel' ? '<div class="tact">👆 赤く光っているところから、えらんでください' + (st.next ? '<br>(えらんだら「次へ」)' : '') + '</div>' : (st.next && !a && !TR.fin ? '<div class="tnx">👉 ここは触らなくてOK。<br>下の「' + (TOURS_[TR.name].three ? '次へ' : 'つぎへ') + '」だけ押してください</div>' : '');
}
function tourRender(st) {
  var n = TOURS_[TR.name].steps.length, sy = typeof st.say === 'function' ? st.say() : st.say; TR.sayc = sy; TR.box.classList.toggle('sm', !!TOURS_[TR.name].compact); TR.box.classList.toggle('act', !!tourAct_(st));
  TR.box.innerHTML = (TOURS_[TR.name].nocount ? '' : '<div class="tn">' + (TR.i + 1) + ' / ' + n + '</div>') + esc(sy).replace(/\n/g, '<br>') + tourActHtml_(st, sy) + '<div class="tb">' + (st.next && tourCanPrev_() ? '<button type="button" class="q" data-tb="1">前へ</button>' : '') + (st.next ? '<button type="button" data-tn="1">' + (TOURS_[TR.name].three ? '次へ' : 'つぎへ') + '</button>' : '') + '<button type="button" class="q" data-tq="1">' + (TOURS_[TR.name].three ? 'ガイドを終わる' : 'やめる') + '</button>' + (TOURS_[TR.name].three ? '<button type="button" data-to="1">別のガイドをする</button>' : '') + '</div>';
  var TT = TOURS_[TR.name];
  if (TT.auto) {   // 自動で進む説明: 「ストップ」で止まる/「つづける」で再開/「倍速」で速さを変える
    clearTimeout(TR.at); if (!TR.spd) TR.spd = 1;
    var tgs = (st.tags || []).map(function (t) { return '#' + esc(t); }).join('　');
    TR.box.innerHTML = '<div class="tn">' + (TR.i + 1) + ' / ' + n + '</div>' + (st.title ? '<div style="font-size:18px;font-weight:800;margin-bottom:2px">' + esc(st.title) + '</div>' : '') + '<div style="font-weight:600">' + esc(sy).replace(/\n/g, '<br>') + '</div>' +
      (st.more ? '<div class="tb"><button type="button" data-tm="1" style="background:#1b6fe0">詳しいガイドを見たい</button></div>' : '') +
      (tgs ? '<div style="font-size:12.5px;font-weight:600;margin-top:6px;color:#444"><b>検索タグ</b><br>' + tgs + '</div>' : '') +
      '<div class="tb"><button type="button" data-tp="1">' + (TR.pause ? 'つづける' : 'ストップ') + '</button>' + (tourCanPrev_() ? '<button type="button" class="q" data-tb="1">前へ</button>' : '') + '<button type="button" data-tn="1">次へ</button><button type="button" data-ts="1" style="background:#6b7280">' + TR.spd + '倍速</button><button type="button" class="q" data-tq="1">説明を終わる</button></div>';
    var tp = TR.box.querySelector('[data-tp]'); tp.onclick = function (ev) { ev.stopPropagation(); TR.pause = !TR.pause; clearTimeout(TR.at); tp.textContent = TR.pause ? 'つづける' : 'ストップ'; if (!TR.pause) TR.at = setTimeout(tourNext, 1500 / TR.spd); };
    var ts = TR.box.querySelector('[data-ts]'); ts.onclick = function (ev) { ev.stopPropagation(); TR.spd = ALLSPD_[(ALLSPD_.indexOf(TR.spd) + 1) % ALLSPD_.length]; ts.textContent = TR.spd + '倍速'; if (!TR.pause) { clearTimeout(TR.at); TR.at = setTimeout(tourNext, (st.ms || 6000) / TR.spd); } };
    var tm = TR.box.querySelector('[data-tm]'); if (tm) tm.onclick = function (ev) { ev.stopPropagation(); gdAllMore_(st.more); };
    if (!TR.pause) TR.at = setTimeout(tourNext, (st.ms || 6000) / TR.spd);
  }
  var nb = TR.box.querySelector('[data-tn]'); if (nb) nb.onclick = function (ev) { ev.stopPropagation(); tourNext(); };
  var pb = TR.box.querySelector('[data-tb]'); if (pb) pb.onclick = function (ev) { ev.stopPropagation(); tourPrev(); };
  TR.box.querySelector('[data-tq]').onclick = function (ev) { ev.stopPropagation(); tourStop(false, 'ガイドをやめました'); };
  var ob = TR.box.querySelector('[data-to]'); if (ob) ob.onclick = function (ev) { ev.stopPropagation(); tourOther_(); };
}
function tourPos() {
  if (!TR.on || !TR.el || !TR.hole) return;
  if (!tourVisible(TR.el)) return;
  var r = TR.el.getBoundingClientRect(), p = 6, h = TR.hole, b = TR.box;
  h.style.display = 'block'; h.style.left = (r.left - p) + 'px'; h.style.top = (r.top - p) + 'px'; h.style.width = (r.width + p * 2) + 'px'; h.style.height = (r.height + p * 2) + 'px';
  var stp = tourStep(), gap = 10, act = tourAct_(stp); h.classList.toggle('act', !!act); b.classList.toggle('act', !!act);
  b.style.maxHeight = ''; b.style.overflow = '';
  var bh = b.offsetHeight, bw = b.offsetWidth, vh = window.innerHeight, above = r.top - p - 8, below = vh - (r.bottom + p) - 8, top;
  // 光っている場所と、説明の枠が、かさならないように置く(上→下→せまいほうの順にさがす)
  if (stp && stp.dock === 'top' && bh + gap <= above) top = 8;
  else if (bh + gap <= below) top = r.bottom + p + gap;
  else if (bh + gap <= above) top = Math.max(8, r.top - p - gap - bh);
  else { var mh = vh - 110; if (bh > mh) { b.style.maxHeight = mh + 'px'; b.style.overflow = 'auto'; bh = mh; } top = (r.top + r.height / 2 > vh / 2) ? 8 : Math.max(8, vh - 90 - bh); }   // どこにも入らない大きな場所のときは、説明を切らずに、画面の上か下にまるごと出す(スクロールしないと読めない枠は、不具合に見えるため)
  b.style.top = top + 'px'; b.style.left = (stp && stp.dock === 'top' && top === 8) ? Math.max(12, (window.innerWidth - bw) / 2) + 'px' : Math.max(12, Math.min(window.innerWidth - bw - 12, r.left + r.width / 2 - bw / 2)) + 'px';
}
/** 前の説明にもどれるのは、ひとつ前が「説明だけの場面(次へ)」のとき(ボタンを押して画面が変わった場面には、もどれない) */
function tourCanPrev_() {
  var T = TOURS_[TR.name]; if (!T || !TR.on || TR.i <= 0) return false;
  var j = TR.i - 1; while (j > 0 && T.steps[j].skipif && T.steps[j].skipif()) j--;
  var pr = T.steps[j]; return !!(pr && pr.next && !pr.ask && !pr.expand && !(pr.skipif && pr.skipif()));
}
function tourPrev() {
  if (!TR.on || !TOURS_[TR.name] || TR.hold || !tourCanPrev_()) return;
  var T = TOURS_[TR.name]; clearTimeout(TR.at); var j = TR.i - 1; while (j > 0 && T.steps[j].skipif && T.steps[j].skipif()) j--;
  TR.i = j; TR.el = null; TR.wait = 0; TR.hole.style.display = 'none';
  tourWaitUI(T.steps[TR.i].wait || '画面の読み込み中。少し待ちましょう');
}
function tourNext() {
  if (!TR.on || !TOURS_[TR.name] || TR.hold) return;
  var T = TOURS_[TR.name]; clearTimeout(TR.at); TR.i++; TR.el = null; TR.wait = 0; TR.hole.style.display = 'none';
  for (var g = 0; g < 20 && TR.i < T.steps.length; g++) {
    var st0 = T.steps[TR.i];
    if (st0.expand) { T.steps = T.steps.slice(0, TR.i).concat(st0.expand(), T.steps.slice(TR.i + 1)); continue; }
    if (st0.skipif && st0.skipif()) { TR.i++; continue; }
    break;
  }
  if (TR.i >= T.steps.length) return tourEnd();
  if (T.steps[TR.i].ask) return tourAsk(T.steps[TR.i]);
  tourWaitUI(TOURS_[TR.name].steps[TR.i].wait || '画面の読み込み中。少し待ちましょう');
}
function tourClick(ev) {
  if (TR.hold) return;
  if (TR.fin) { if (TR.el && !(ev.target.closest && ev.target.closest('.tourui')) && TR.el.contains(ev.target)) setTimeout(function () { tourStop(true); }, 200); return; }
  var st = tourStep(); if (!st || !TR.el) return;
  if (ev.target.closest && ev.target.closest('.tourui')) return;
  if (st.free && ev.target.closest && ev.target.closest(st.free)) { setTimeout(tourNext, 250); return; }   // 光っている場所以外でも、同じ種類のボタンなら進む
  if (st.noact && ev.target.closest && ev.target.closest(st.noact)) { ev.preventDefault(); ev.stopPropagation(); toast(st.noactMsg || 'ガイドの練習なので、ここは押せません。「次へ」を押してください'); return; }
  if (st.need && TR.el.contains(ev.target) && !(ev.target.closest && ev.target.closest(st.need))) return;   // 枠の中でも、指定の場所以外を押したときは、進まない
  if (TR.el.contains(ev.target) || ev.target === TR.el) { if (st.pick) st.pick(ev.target); if (!st.next) setTimeout(tourNext, 250); return; }
  if (st.next) return;   // 「つぎへ」の場面は、ほかも自由に触れる
  ev.preventDefault(); ev.stopPropagation();
  TR.box.classList.remove('shake'); void TR.box.offsetWidth; TR.box.classList.add('shake');
}
function tourCustom(say, btns) {
  TR.hold = true; TR.ws = true; TR.el = null; TR.hole.style.display = 'none'; TR.box.style.display = 'block'; TR.box.style.top = '26%'; TR.box.style.left = '12px';
  TR.box.innerHTML = esc(say).replace(/\n/g, '<br>') + '<div class="tb">' + btns.map(function (b, i) { return '<button type="button" data-tc="' + i + '"' + (b[2] ? ' class="q"' : '') + '>' + esc(b[0]) + '</button>'; }).join('') + '</div>';
  Array.prototype.forEach.call(TR.box.querySelectorAll('[data-tc]'), function (bt) { bt.onclick = function (ev) { ev.stopPropagation(); btns[+bt.getAttribute('data-tc')][1](); }; });
}
function tourHdHold(stage, ctl) {   // 100万円ゲーム: 1問目の前と、1問目が終わったあとで、ゲームを止めて案内する
  if (!TR.on) return false;
  if (stage === 'first') {
    tourCustom('これから問題が出ます。\n\n・上の「💴」は、いまの持ち金です。まちがえると10万円ずつ減ります\n・その下の線は、のこりのお金です\n・「第○問」で、何問目かが わかります\n・音の問題は、音量を上げてね(聞こえないときは「音が聞こえない」を押すと ノーカウントです)\n\nさあ、問題を解いてみましょう', [
      ['解く', function () { TR.box.style.display = 'none'; setTimeout(ctl.go, 1000); }],
      ['ゲーム目次に戻る', function () { tourStop(true); ctl.hub(); }, 1],
      ['ガイド終了', function () { tourStop(true); ctl.go(); }, 1]]);
    return true;
  }
  if (stage === 'after1') {
    TR.hold = true; TR.box.style.display = 'none'; TR.hole.style.display = 'none';   // 正解・不正解の画面を 1秒 見せてから、案内にもどる
    setTimeout(function () { if (!TR.on) return; tourCustom('解けましたか?\n\n聴覚問題は、音量を上げることをおすすめします。聞こえない場合は、「音が 聞こえない」のスキップボタンがあります。\n\n私は、初回の残金は10万円でした🙃\nでは、頑張ってください!', [
      ['ゲームを続ける', function () { tourStop(true); ctl.next(); }],
      ['ガイド終了', function () { tourStop(true); }, 1]]); }, 1000);
    return true;
  }
  return false;
}
var GHOOK_ = { ghun: function () { try { window.HmtHundred.hold = tourHdHold; } catch (e) { /* 無視 */ } } };
function tourAsk(st) {
  var a = st.ask(); TR.hold = true; TR.ws = true; TR.el = null; TR.hole.style.display = 'none'; TR.box.style.top = '30%'; TR.box.style.left = '12px';
  TR.box.innerHTML = esc(a.say).replace(/\n/g, '<br>') + '<div class="tb">' + a.btns.map(function (b) { return '<button type="button" data-ta="' + b[1] + '"' + (b[1] === 'no' ? ' class="q"' : '') + '>' + esc(b[0]) + '</button>'; }).join('') + '</div>';
  Array.prototype.forEach.call(TR.box.querySelectorAll('[data-ta]'), function (bt) {
    bt.onclick = function (ev) {
      ev.stopPropagation(); var T = TOURS_[TR.name], v = bt.getAttribute('data-ta'); TR.hold = false; TR.ws = false;
      if (v === 'yes') { if (GHOOK_[TR.g.key]) GHOOK_[TR.g.key](); var tut = (st.after || []).concat(GTUT_[TR.g.key] || []); T.steps = T.steps.slice(0, TR.i).concat(tut); TR.el = null; TR.wait = 0; if (!tut.length) return tourEnd(); TR.i--; tourNext(); return; }
      tourEnd('no');
    };
  });
}
function tourEnd(mode) {
  try { var nd = document.getElementById('navdemo'); if (nd) nd.remove(); } catch (e) { /* 無視 */ }
  TR.fin = true; TR.ws = false; TR.hold = false; TR.el = null;
  if (mode === 'no') {
    TR.box.innerHTML = 'ガイドを終わります。<br><br>戻るときは、赤く光っている「ホーム」からお戻りください!<br><br>またガイドでお待ちしてます。<div class="tb"><button type="button" class="q" data-tx="1">ガイドを終わる</button></div>';
    TR.box.querySelector('[data-tx]').onclick = function (ev) { ev.stopPropagation(); tourStop(true); };
    return;
  }
  var CF = (TOURS_[TR.name] || {}).fin || (TR.g && GFIN_[TR.g.key]) || null;   // 「どうでしたか?」のような、ガイドごとの終わりの文
  TR.box.innerHTML = (CF ? esc(CF.say).replace(/\n/g, '<br>') + '<br><br><span style="font-size:17px;font-weight:700">戻るときには、赤く光っている「ホーム」を押してください</span>' : 'このガイドは完了です!<br>できました😊<br><br>あとは画面の指示に従ってください<br><span style="font-size:14px">(まだ画面が読み込めていないときは、少しお待ちください)</span><br><br><span style="font-size:17px;font-weight:700">戻るときには、赤く光っている「ホーム」を押してください</span>') + '<div class="tb"><button type="button" class="q" data-tx="1">' + (CF ? esc(CF.btn) : 'ガイドを終わる') + '</button><button type="button" data-to="1">' + (CF && CF.other ? esc(CF.other) : '他も見てみる') + '</button></div>';
  TR.box.querySelector('[data-tx]').onclick = function (ev) { ev.stopPropagation(); tourStop(true); };
  TR.box.querySelector('[data-to]').onclick = function (ev) { ev.stopPropagation(); tourOther_(); };
}
function tourOther_() {   // 「別のガイドをする」「他も見てみる」: ガイドを終えて、ホームのガイド選びにもどる
  tourStop(true); GD_.on = true; GD_.pick = null; try { localStorage.setItem('hmtGuide', '1'); } catch (e) { /* なくても動く */ }
  if ((location.hash || '#') === '#' || location.hash === '#home') homeView(); else go('home');
}
function tourWaitUI(txt) {
  TR.hole.style.display = 'none'; TR.box.style.top = '30%'; TR.box.style.left = '12px'; TR.ws = true;
  TR.box.innerHTML = esc(txt) + '<div class="tb"><button type="button" class="q" data-tq="1">やめる</button></div>';
  TR.box.querySelector('[data-tq]').onclick = function (ev) { ev.stopPropagation(); tourStop(false, 'ガイドをやめました'); };
}
/* ---------- AIに聞く(使い方案内) ---------- */
var AI = { msgs: [], faq: null, busy: false, last: '' };
var AIF_ = [
  { i: '🔰', t: 'はじめての方', q: ['登録したけど何からやったらいいかわからない', 'ガイドのON・OFFのやり方'] },
  { i: '🪪', t: '会員証', q: ['会員証を見たい', '会員証が出てこない', '会員証を家族に見せたい'] },
  { i: '📌', t: '掲示板・口コミ', q: ['掲示板を見たい', '口コミ・ご意見を出したい', '掲示板に書き込みたい', '写真を載せたい'] },
  { i: '💬', t: 'チャット', q: ['役員にメッセージを送りたい', 'チャットの一覧の見かた', 'チャットの受信と送信を分けて見たい', '申請の返事(受け付けました)はどこで見られますか', 'チャットで写真を送りたい', '送ったチャットを消したい', '返信が来たか知りたい'] },
  { i: '☁️', t: 'つぶやき', q: ['つぶやきとは', 'つぶやきの雲にスタンプを押したい', 'つぶやきの雲を長押しすると何ができますか', 'つぶやきを言葉で探したい'] },
  { i: '📅', t: 'イベント', q: ['町会の予定を見たい', 'イベントに申し込みたい', '申し込みを取り消したい'] },
  { i: '🤝', t: '助け合い', q: ['助けてほしいときは', '助けに行きたいときは', '助け合いの流れを知りたい'] },
  { i: '🙋', t: 'サポーター', q: ['サポーター募集を見たい', 'お手伝いに申し込みたい', '申し込みを質問したい'] },
  { i: '🌤', t: '天気・杉並', q: ['天気を見たい', '杉並区のお知らせを見たい'] },
  { i: '🃏', t: 'GAME(トランプ・盤)', q: ['GAMEの遊び方', 'ゲームを探したい(名前・履歴・種類)', 'ゲームの名前を変えたい', 'ババ抜きのやり方', '7並べのやり方', 'ポーカーのやり方', '神経衰弱のやり方', 'カルタのやり方', 'ソリティアのやり方', '○×ゲームのやり方', 'オセロ・将棋のやり方', '麻雀のやり方'] },
  { i: '🎮', t: 'GAME(ことば・パズル)', q: ['あたまおしりのやり方', 'ito(イト)のやり方', 'ぽよぽよ・ブロックのやり方', '人狼のやり方', 'どっちが正解?のやり方', 'おえかきを完成させろのやり方', 'ルービックキューブのやり方', 'スゴロクのやり方', '100万円ゲームのやり方', '歴史推理のやり方'] },
  { i: '🍳', t: '作ってみよう', q: ['作ってみようのやり方'] },
  { i: '🍙', t: 'イベント(祭礼・演芸会)', q: ['祭礼の申し込みのやり方', '自動申込とは何ですか', '演芸会について', '当日の受け取りかた'] },
  { i: '📖', t: 'メニューの説明', q: ['ホームのボタンの意味', 'サポーター募集とは', 'つぶやきとは', '説明書はどこですか'] }
];
var GOL_ = { card: '会員証', dashboard: '掲示板・口コミ', flyer: 'イベントチラシ', mail: 'チャット', event: 'イベント', help: '助け合い', suginami: '杉並', weather: '天気', tips: 'GAME', supporter: 'サポーター募集', board: 'つぶやき', manual: '説明書' };
function aiPaneHtml() {
  return '<div id="aiL"></div><div class="bcomp aibar"><div class="aiin"><input class="inp" id="aiq" maxlength="200" placeholder="聞きたいことを書いてね" aria-label="聞きたいこと" autocomplete="off"><button type="button" class="bsend" id="aisend" aria-label="送る">↑</button></div></div>';
}
function aiDraw() {
  var el = $('#aiL'); if (!el) return;
  var h = mBubble({ mine: false, icon: '🤖', name: 'AIの案内', date: '', body: 'こんにちは。このアプリの使い方で、わからないことを聞いてください。\n「会員証を見たい」「写真を送りたい」のように、書くだけで大丈夫です。' });
  if (!AI.msgs.length) {   // 黒板: 機能を選ぶ → 質問のボタンを押すだけで聞ける
    var F = AI.feat != null ? AIF_[AI.feat] : null;
    h += '<div class="aibd">' + (F ? '<div class="aibt">' + F.i + ' ' + esc(F.t) + 'のこと。聞きたいものを押してね</div>' + F.q.map(function (q, i) { return '<button type="button" class="afq" data-afq="' + i + '">' + esc(q) + '</button>'; }).join('') + '<button type="button" class="afb" data-afb="1">機能をえらびなおす</button>'
      : '<div class="aibt">どの機能のことですか?(押してね)</div><div class="afg">' + AIF_.map(function (f, i) { return '<button type="button" class="aft" data-aft="' + i + '"><span>' + f.i + '</span>' + esc(f.t) + '</button>'; }).join('') + '</div>') + '</div>';
  }
  AI.msgs.forEach(function (m, i) {
    if (m.r === 'u') { h += mBubble({ mine: true, date: '', body: m.t }); return; }
    var rec = /\[\[rec\]\]/.test(m.t || ''), imgs = [], tours = [], tx = String(m.t || '').replace(/\[\[rec\]\]/g, '').replace(/\[\[img:([a-z0-9_]+)\]\]/g, function (a, n) { imgs.push(n); return ''; }).replace(/\[\[tour:([a-z0-9_]+)\]\]/g, function (a, n) { if (TOURS_[n] && tours.indexOf(n) < 0) tours.push(n); return ''; }).replace(/\n{3,}/g, '\n\n').trim();
    h += mBubble({ mine: false, icon: '🤖', name: 'AIの案内', date: '', body: tx });
    if (!m.wait && rec) h += '<div class="aiimgs" style="margin-left:44px">' + recHtml('data-atour') + '</div>';
    if (!m.wait && imgs.length) h += '<div class="aiimgs">' + imgs.map(function (n) { return '<figure><img src="guide/' + n + '.jpg?v=4" alt="画面の見本" loading="lazy" onerror="this.parentNode.style.display=\'none\'"><figcaption>画面の見本です。赤い丸の数字が、押すところです</figcaption></figure>'; }).join('') + '</div>';
    if (!m.wait && i === AI.msgs.length - 1) h += '<div class="aiact"><button type="button" data-afr="1">他の質問をえらぶ</button></div>';
    if (!m.wait) h += '<div class="aiact">' + tours.map(function (n) { return '<button type="button" class="go tr" data-atour="' + n + '">' + esc(TOURS_[n].t) + '</button>'; }).join('') + (m.go && GOL_[m.go] ? '<button type="button" class="go" data-ago="' + m.go + '">「' + GOL_[m.go] + '」を開く</button>' : '') + '<button type="button" class="ask" data-aask="' + i + '">それでもわからないときは、役員に聞く</button></div>';
  });
  el.innerHTML = h;
  Array.prototype.forEach.call(el.querySelectorAll('[data-aft]'), function (b) { b.onclick = function () { AI.feat = +b.dataset.aft; aiDraw(); }; });
  Array.prototype.forEach.call(el.querySelectorAll('[data-afq]'), function (b) { b.onclick = function () { aiSend(AIF_[AI.feat].q[+b.dataset.afq]); }; });
  Array.prototype.forEach.call(el.querySelectorAll('[data-afb]'), function (b) { b.onclick = function () { AI.feat = null; aiDraw(); }; });
  Array.prototype.forEach.call(el.querySelectorAll('[data-afr]'), function (b) { b.onclick = function () { AI.msgs = []; AI.feat = null; aiDraw(); window.scrollTo(0, 0); }; });
  Array.prototype.forEach.call(el.querySelectorAll('[data-fq]'), function (b) { b.onclick = function () { aiSend(AI.faq[+b.dataset.fq]); }; });
  Array.prototype.forEach.call(el.querySelectorAll('[data-atour]'), function (b) { b.onclick = function () { tourStart(b.dataset.atour); }; });
  Array.prototype.forEach.call(el.querySelectorAll('[data-ago]'), function (b) { b.onclick = function () { var k = b.dataset.ago; go(HASH[k] || k); }; });
  Array.prototype.forEach.call(el.querySelectorAll('[data-aask]'), function (b) { b.onclick = function () { var i = +b.dataset.aask, q = ''; for (var j = i - 1; j >= 0; j--) if (AI.msgs[j].r === 'u') { q = AI.msgs[j].t; break; } MT.type = '役員'; MT.cat = ''; MT.imp = ''; MT.prefill = q ? { subject: q, body: '' } : null; go('mailnew'); }; });
}
function aiSend(q) {
  q = String(q || '').trim(); if (!q || AI.busy) return;
  AI.busy = true; var hist = AI.msgs.filter(function (m) { return !m.wait; }).slice(-6).map(function (m) { return { r: m.r, t: m.t }; });
  AI.msgs.push({ r: 'u', t: q }); var w = { r: 'a', t: '考えています…', wait: true }; AI.msgs.push(w); if ($('#aiq')) $('#aiq').value = ''; aiDraw(); window.scrollTo(0, document.body.scrollHeight);
  api('ai_ask', { q: q, hist: hist }).then(function (r) { w.wait = false; w.t = r.answer; w.go = r.go; w.esc = r.escalate; })
    .catch(function (e) { w.wait = false; w.t = (e && e.message) || 'うまくつながりませんでした。しばらくしてから、もう一度お試しください。'; w.esc = true; })
    .then(function () { AI.busy = false; aiDraw(); window.scrollTo(0, document.body.scrollHeight); });
}
function aiBind(keep) {
  aiDraw(); var q = $('#aiq'); if (q) { q.value = keep || ''; q.onkeydown = function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); aiSend(q.value); } }; }
  $('#aisend').onclick = function () { aiSend($('#aiq').value); };
  if (!AI.faq) api('ai_ask', { q: '' }).then(function (r) { AI.faq = r.faq || []; if ($('#aiL')) aiDraw(); }).catch(function () { AI.faq = []; });
}
function mailDetailView(id) {
  sub('チャット', '<div class="skel" style="height:300px"></div>', 'mail');
  api('mail_get', { id: id }).then(function (m) { setBadge(m.badge); drawMail(m); }).catch(function (e) { offErr('チャット', e, 'mail'); });
}
function mailCat(subject) { var m = /^【([^】]{1,12})】/.exec(subject || ''); return m ? m[1] : ''; }
function mailSubj(subject) { return String(subject || '').replace(/^【[^】]{1,12}】/, ''); }
/** 日時の横の 既読 / 未読(rd: 読んだ人数。null は表示しない)。名前は出さない */
function rdMark(n) { return n == null ? '' : n > 0 ? '<span class="rdm">既読' + (n > 1 ? ' ' + n : '') + '</span>' : '<span class="rdm un">未読</span>'; }
function mBubble(o) {   // o: {mine, name, date, body, rk, rid}
  return '<div class="brow' + (o.mine ? ' me' : '') + '">' + (o.mine ? '' : av(o.icon, '', o.ph)) + '<div class="bcol">' + (o.name ? '<div class="bname">' + esc(o.name) + '</div>' : '') + '<div class="bb"><div class="bt">' + bodyHtml(o.body) + '</div>' +
    (o.rk ? '<div class="rxbox" data-rk="' + o.rk + '" data-rid="' + esc(o.rid) + '"></div>' : '') + '</div><div class="bmeta"><span>' + esc(fmtMd(o.date)) + '</span>' + rdMark(o.rd) + (o.del ? '<button type="button" class="rdel" data-rdel="' + esc(o.rid) + '">取り消す</button>' : '') + '</div></div></div>';
}
/** 同じ相手との、前のやりとり(LINEのように、上へさかのぼって見られる) */
function mailHistLoad_(m) {
  var box = $('#mhist'); if (!box) return;
  function go2(d) {
    var cur = d.mails.filter(function (x) { return x.id === m.id; })[0]; if (!cur || !cur.peerKey) return;
    var old = d.mails.filter(function (x) { return x.peerKey === cur.peerKey && x.id !== m.id && String(x.date) < String(cur.date); }).sort(function (a, b) { return String(a.date) < String(b.date) ? -1 : 1; });
    if (!old.length) return;
    var shown = Math.min(old.length, 3);
    function load() {
      var part = old.slice(Math.max(0, old.length - shown));
      box.innerHTML = '<p class="small" style="text-align:center;margin:4px 0"><i>読み込み中…</i></p>';
      Promise.all(part.map(function (x) { return api('mail_get', { id: x.id }).catch(function () { return null; }); })).then(function (arr) {
        var html = old.length > shown ? '<p style="text-align:center;margin:4px 0"><button type="button" class="sbtn xs" id="mhmore">さらに前のやりとりを見る(あと' + (old.length - shown) + '件)</button></p>' : '';
        arr.forEach(function (x) {
          if (!x) return;
          html += '<div class="bsep">' + esc(fmtMd(x.date)) + ' のやりとり' + (x.status && x.status !== '未対応' && x.canStatus ? '(' + esc(stl(x.status)) + ')' : '') + '</div>' + mBubble({ mine: x.mine, icon: x.icon, ph: x.ph, name: x.mine ? '' : x.sender, date: x.date, body: x.body }) +
            (x.replies || []).map(function (r) { return r.sys ? '<div class="bsep sysn">' + esc(r.body) + '</div>' : mBubble({ mine: r.mine, icon: r.icon, ph: r.ph, name: r.mine ? '' : r.name, date: r.at, body: r.body }); }).join('');
        });
        box.innerHTML = html + '<div class="bsep">▼ ここから新しいやりとり(' + esc(fmtMd(m.date)) + ')</div>';
        var mb = $('#mhmore'); if (mb) mb.onclick = function () { shown = Math.min(old.length, shown + 5); load(); };
      });
    }
    load();
  }
  if (MEM.mail_list && MEM.mail_list.mails) go2(MEM.mail_list); else api('mail_list').then(function (d) { MEM.mail_list = d; go2(d); }).catch(function () {});
}
function drawMail(m) {
  var hc = m.kind === '助け合い', cat = hc ? '' : mailCat(m.subject);
  var h = (cat || m.important || m.kind === '問い合わせ' ? '<div class="tgs" style="margin:0 4px 8px">' + (cat ? '<span class="at c">' + esc(cat) + '</span>' : '') + (m.important ? '<span class="at imp">重要</span>' : '') + (m.kind === '問い合わせ' ? '<span class="at">問い合わせ</span>' : '') + '</div>' : '');
  if (m.watch) {   // 見守り(役員以上): 上に案内・双方の既読・小さな解除ボタン
    h += '<div class="wbn">👀 <b>助け合いマッチングメッセージ</b><br>災害をみんなで助け合いましょう' +
      '<div class="wr">' +
      (m.canStop ? '<button type="button" id="mstop">強制終了</button>' : '') + '</div></div>';
  }
  if (hc && !m.watch) h += '<div class="hhead"><span class="hd">助け合いチャット</span><span>参加 ' + m.members + '人 ・ ' + esc(String(m.expires || '').slice(5).replace('-', '/')) + 'まで(3日間)</span></div>';
  if (hc && !m.watch && !m.canDetail && !m.stopped) h += '<div style="margin:0 0 10px;text-align:right"><button type="button" class="sbtn xs" id="hd-quit">やっぱり対応できません</button></div>';
  if (hc && m.canDetail) h += '<details class="hdet" id="hdet"><summary>場所・呼び名を送る(依頼する方)</summary><div class="hdf"><label class="small" for="hd-place">対象の場所</label><div class="inrow"><input class="inp" id="hd-place" maxlength="100" placeholder="例: 3丁目のパン屋の前" style="flex:1;min-width:0"><button type="button" class="sbtn" id="hd-loc" style="min-height:44px">📍 現在地</button></div><div class="small" id="hd-lt" style="margin:2px 0 0">現在地を使うか、場所を文字で入れてください</div><label class="small" for="hd-nick" style="display:block;margin-top:8px">呼び名(苗字でもニックネームでもOK)</label><input class="inp" id="hd-nick" maxlength="30" placeholder="例: 田中" style="width:100%;box-sizing:border-box"><label class="small" for="hd-note" style="display:block;margin-top:8px">具体的な内容(任意)</label><textarea class="inp" id="hd-note" maxlength="300" rows="2" placeholder="例: 米10kgを2階まで" style="width:100%;box-sizing:border-box"></textarea><p class="small" style="margin:6px 0 8px">電話番号は書かないでください。</p><button type="button" class="btn" id="hd-send">チャットに送る</button></div></details>';
  if (m.status) {   // 対応状況(役員以上だけ。見守りは、見守りの役員だけ)。アイコンをタップで変える。自分で変えるのは 対応中・クローズ(見守りは 進行中・クローズ・キャンセル)
    h += '<div class="stbar' + (m.status === 'クローズ' || m.status === '対応済み' || m.status === 'キャンセル' ? ' done' : '') + '"><span>' + (m.watch ? '見守り' : '対応') + '</span>' + (m.watch ? WSTM_ : STM_).map(function (x) { return '<button type="button" data-st="' + x + '" aria-pressed="' + (m.status === x) + '"' + (m.canStatus ? '' : ' disabled') + '>' + stl(x) + '</button>'; }).join('') +
      '<span class="stwho">' + (!m.watch && m.status !== '未対応' && m.handler ? esc(m.handler) + 'さん ' + esc(fmtMd(m.handledAt)) : '') + '</span></div>';
  }
  if (m.canStatus && !m.watch && m.status) {   // 役員: クローズする / 〇〇さんに返信依頼する
    h += '<div class="dact"><button type="button" class="cl" id="mclose"' + (m.status === 'クローズ' ? ' disabled' : '') + '>' + (m.status === 'クローズ' ? 'クローズ済み' : 'クローズする') + '</button><button type="button" class="asg" id="mhold">' + (m.status === '保留' ? '保留を解除' : '保留にする') + '</button><button type="button" class="asg" id="masg">返信者を指名</button>' + (m.mine && m.canDelete ? '<button type="button" class="cdl" id="mrootdel">🗑 チャットを削除</button>' : '') + '</div><div id="asgp" class="asgp" hidden></div>' +
      (m.assigned && m.assigned.length ? '<p class="small" style="margin:-4px 6px 8px">返信依頼: ' + m.assigned.map(function (x) { return esc(x.name) + 'さん(' + esc(x.by) + 'さんが依頼 ' + esc(fmtMd(x.at)) + ')'; }).join('、') + '</p>' : '');
  }
  if (m.mama && !m.watch) h += '<p class="small mamal">ママLINE: ' + esc(fmtMd(m.mama.at)) + ' に送信済 → ' + esc(m.mama.to || '') + (m.mama.n ? ' (' + m.mama.n + ')' : '') + '</p>';
  h += (hc || m.watch ? '' : '<div id="mhist"></div>') + '<div id="blist">' + (hc ? '<div class="hnote">' + bodyHtml(m.body) + '</div>' : mBubble({ mine: m.mine, icon: m.icon, ph: m.ph, name: m.mine ? '' : m.sender, date: m.date, body: m.body, rd: m.rd }).replace('</div></div><div class="bmeta">', '</div><div id="rx"></div></div><div class="bmeta">')) +
    (m.replies.length && !hc ? '<div class="bsep">返信 ' + m.replies.length + '</div>' : '') +
    m.replies.map(function (r) { return r.sys ? '<div class="bsep sysn">' + esc(r.body) + '</div>' : mBubble({ mine: r.mine, icon: r.icon, ph: r.ph, name: r.mine ? '' : r.name, date: r.at, body: r.body, rd: r.rd, rk: 'mail_reply', rid: r.id, del: r.canDelete }); }).join('') + '</div>' +
    (m.readers ? '<p class="small" style="margin:8px 4px 0">既読 ' + m.readers.length + '人' + (m.repliers && m.repliers.length ? ' ・ 返信あり:' + m.repliers.map(function (n) { return ' ' + esc(n); }).join('') : '') + '</p>' : '') ;
  if (m.mine && m.canDelete && !(m.canStatus && !m.watch && m.status)) h += '<p style="margin:6px 6px 0;text-align:right"><button type="button" class="rdel" id="mrootdel">チャットを削除</button></p>';
  if (m.stopped) h += '<p class="small" style="text-align:center;margin:10px 0;color:var(--bad)">この助け合いマッチングは終了しました。これ以上、書き込めません。</p>';
  var QRS = ['よろしくお願いします', 'ありがとうございます', '承知しました', 'OKです！'];
  if (m.canReply !== false) h += bdComposer('返信を書く', { max: 2000, pre: '<div class="qrs" id="qrs" hidden>' + QRS.map(function (t) { return '<button type="button" class="qrq" data-q="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div>' });
  sub('チャット', hc ? '<div class="hc">' + h + '</div>' : h, 'mail'); document.body.classList.add('bchat');
  var hq = $('#hd-quit'); if (hq) hq.onclick = function () {
    cf('この助け合いから外れます(チャットからも抜けます)。よろしいですか?', function () {
      api('help_list').then(function (d) { var it = d.items.filter(function (i) { return i.chatId === m.id && i.raised; })[0]; if (!it) throw new Error('この助け合いが見つかりません。画面を更新してください'); return api('help_unraise', { id: it.id }); })
        .then(function () { toast('やめました'); MEM.help_list = null; go('help'); }).catch(function (e) { toast(e.message); });
    });
  };
  var hd = $('#hdet'); if (hd) {   // 場所・呼び名をチャットに送る(依頼する方)
    var HL = { lat: null, lng: null };
    $('#hd-loc').onclick = function () {
      var lb = this; if (!navigator.geolocation) return toast('この端末では、現在地を取得できません。場所を文字で入れてください');
      lb.disabled = true; toast('現在地を取得しています…');
      navigator.geolocation.getCurrentPosition(function (p) { lb.disabled = false; HL.lat = p.coords.latitude; HL.lng = p.coords.longitude; $('#hd-lt').textContent = '✅ 現在地を入れました'; }, function () { lb.disabled = false; toast('現在地を取得できませんでした。場所を文字で入れてください'); }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 });
    };
    $('#hd-send').onclick = function () {
      var b = this, place = $('#hd-place').value.trim(), nick = $('#hd-nick').value.trim();
      if (!nick) return toast('呼び名を入力してください'); if (!place && HL.lat === null) return toast('対象の場所を、現在地か文字で入れてください');
      var req = { id: m.helpId, place: place, nick: nick, note: $('#hd-note').value }; if (HL.lat !== null) { req.lat = HL.lat; req.lng = HL.lng; }
      b.disabled = true; api('help_detail', req).then(function () { toast('チャットに送りました'); mailDetailView(m.id); }).catch(function (e) { b.disabled = false; toast(e.message); });
    };
  }
  if (m.react) reactBind('mail', m.id, m.react);
  reactBindAll('mail_reply', m.replies, m.react, '.rxbox[data-rk=mail_reply]');
  Array.prototype.forEach.call(document.querySelectorAll('.stbar [data-st]'), function (st) { st.onclick = function () { if (st.dataset.st === m.status) return; Array.prototype.forEach.call(document.querySelectorAll('.stbar [data-st]'), function (x) { x.disabled = true; }); api(m.watch ? 'mail_wstatus' : 'mail_status', { id: m.id, status: st.dataset.st }).then(function (x) { m.status = x.status; m.handler = x.handler; m.handledAt = x.handledAt; delete MEM.mail_list; var y = window.scrollY; drawMail(m); window.scrollTo(0, y); toast(stl(x.status) + 'にしました'); }).catch(function (e) { Array.prototype.forEach.call(document.querySelectorAll('.stbar [data-st]'), function (x) { x.disabled = false; }); toast(e.message); }); }; });
  if (m.canReply !== false) bdComposerBind(function (t, ph) { return chickWrap_('返信を おくっています…', api('mail_reply', { id: m.id, body: t, photos: ph })).then(function () { toast('返信しました'); mailDetailView(m.id); }); });
  var qs = $('#qrs'), qi = $('#bin');
  if (qs && qi) {
    var qrShow = function () { qs.hidden = !(document.activeElement === qi && !qi.value); };
    qi.addEventListener('focus', qrShow); qi.addEventListener('input', qrShow); qi.addEventListener('blur', function () { setTimeout(qrShow, 0); });
    qs.addEventListener('pointerdown', function (ev) { ev.preventDefault(); });   // 押してもキーボードを閉じない
    Array.prototype.forEach.call(qs.querySelectorAll('.qrq'), function (q) { q.onclick = function () { Array.prototype.forEach.call(qs.querySelectorAll('.qrq'), function (x) { x.disabled = true; }); api('mail_reply', { id: m.id, body: q.dataset.q, photos: [] }).then(function () { toast('送りました'); mailDetailView(m.id); }).catch(function (e) { Array.prototype.forEach.call(qs.querySelectorAll('.qrq'), function (x) { x.disabled = false; }); toast(e.message); }); }; });
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-rdel]'), function (b) { b.onclick = function () {
    cf('この返信の送信を取り消します(相手の画面からも消えます)。よろしいですか?', function () { b.disabled = true; api('mail_reply_delete', { id: m.id, rid: b.dataset.rdel }).then(function () { toast('取り消しました'); mailDetailView(m.id); }).catch(function (e) { b.disabled = false; toast(e.message); }); });
  }; });
  if (!hc && !m.watch) mailHistLoad_(m);
  var rd = $('#mrootdel'); if (rd) rd.onclick = function () { cf('このチャットを削除します(受け取った方からも消えます)。よろしいですか?', function () { rd.disabled = true; api('mail_delete', { id: m.id }).then(function () { delete MEM.mail_list; toast('取り消しました'); go('mail'); }).catch(function (e) { rd.disabled = false; toast(e.message); }); }); };
  var mc = $('#mclose'); if (mc) mc.onclick = function () { mc.disabled = true; api('mail_status', { id: m.id, status: 'クローズ' }).then(function (x) { m.status = x.status; m.handler = x.handler; m.handledAt = x.handledAt; delete MEM.mail_list; var y = window.scrollY; drawMail(m); window.scrollTo(0, y); toast('クローズにしました'); }).catch(function (e) { mc.disabled = false; toast(e.message); }); };
  var mh = $('#mhold'); if (mh) mh.onclick = function () { mh.disabled = true; var to = m.status === '保留' ? '対応中' : '保留'; api('mail_status', { id: m.id, status: to }).then(function (x) { m.status = x.status; m.handler = x.handler; m.handledAt = x.handledAt; delete MEM.mail_list; var y = window.scrollY; drawMail(m); window.scrollTo(0, y); toast(to === '保留' ? '保留にしました' : '保留を解除しました'); }).catch(function (e) { mh.disabled = false; toast(e.message); }); };
  var ma = $('#masg'); if (ma) ma.onclick = function () {
    var box = $('#asgp'); if (!box.hidden) { box.hidden = true; return; } box.hidden = false; box.innerHTML = '<p class="small" style="margin:2px 4px">読み込み中…</p>';
    api('mail_officers').then(function (r) {
      box.innerHTML = '<p class="small" style="margin:2px 4px 6px">どこに知らせますか?</p><div class="cchips" style="padding:2px 0 6px"><button type="button" data-via="mama" aria-pressed="true">ママLINE</button><button type="button" data-via="member" aria-pressed="false">会員LINE</button></div><p class="small" style="margin:2px 4px 6px">だれに頼みますか?</p>' + r.officers.map(function (o) { return '<button type="button" data-ref="' + esc(o.ref) + '">' + av(o.icon, 'sm') + esc(o.name) + 'さん</button>'; }).join('');
      var via = 'mama';
      Array.prototype.forEach.call(box.querySelectorAll('[data-via]'), function (v) { v.onclick = function () { via = v.dataset.via; Array.prototype.forEach.call(box.querySelectorAll('[data-via]'), function (x) { x.setAttribute('aria-pressed', x === v ? 'true' : 'false'); }); }; });
      Array.prototype.forEach.call(box.querySelectorAll('[data-ref]'), function (b) { b.onclick = function () {
        var nm = b.textContent;
        cf(nm + 'に、返信をお願いします。' + (via === 'member' ? '会員LINE' : 'ママLINE') + 'からお知らせが届きます。よろしいですか?', function () {
          b.disabled = true; api('mail_assign', { id: m.id, ref: b.dataset.ref, via: via }).then(function (x) { toast(x.pushed ? x.name + 'さんに、' + ((x.via || via) === 'member' ? '会員LINEから' : 'ママから') + 'お知らせしました' : (x.why || '依頼を記録しました')); mailDetailView(m.id); }).catch(function (e) { b.disabled = false; toast(e.message); });
        });
      }; });
    }).catch(function (e) { box.innerHTML = '<p class="small" style="color:var(--bad)">' + esc(e.message) + '</p>'; });
  };
  var sp = $('#mstop'); if (sp) sp.onclick = function () { cf('この助け合いのマッチングを強制終了します。参加者全員に「AIが不適合と判断したため終了されました」と表示され、以後は書き込めなくなります。よろしいですか?', function () { sp.disabled = true; api('mail_stop', { id: m.id }).then(function () { toast('終了しました'); mailDetailView(m.id); }).catch(function (e) { sp.disabled = false; toast(e.message); }); }); };
}
/* ===== 反応(いいね・了解 など) ===== */
function reactHtml(r, open) {
  var plus = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="12" r="8.5"/><path d="M8 14c.8 1.2 1.8 1.8 3 1.8s2.2-.6 3-1.8M8.5 9.8h.01M13.5 9.8h.01M19 3v5M16.5 5.5h5"/></svg>';
  var pills = r.items.filter(function (it) { return r.counts[it.k]; }).map(function (it) {
    return '<button type="button" class="rxp' + (r.mine === it.k ? ' on' : '') + '" data-rx="' + it.k + '" aria-pressed="' + (r.mine === it.k) + '" aria-label="' + esc(it.t) + ' ' + r.counts[it.k] + '"><span class="e">' + it.e + '</span>' + r.counts[it.k] + '</button>';
  }).join('');
  var tray = open ? '<div class="rxt" role="group" aria-label="反応をえらぶ">' + r.items.map(function (it) {
    return '<button type="button"' + (r.mine === it.k ? ' class="on"' : '') + ' data-rx="' + it.k + '" aria-label="' + esc(it.t) + '"><span class="e">' + it.e + '</span><span class="t">' + esc(it.t) + '</span></button>';
  }).join('') + '</div>' : '';
  return '<div class="rxrow">' + pills + '<button type="button" class="rxadd" aria-expanded="' + !!open + '" aria-label="反応をつける">' + plus + '</button></div>' + tray;
}
function reactBind(kind, id, r, box) {
  box = box || $('#rx'); if (!box) return;
  var busy = false, open = false;
  function draw() {
    box.innerHTML = reactHtml(r, open);
    box.querySelector('.rxadd').onclick = function () { open = !open; draw(); };
    Array.prototype.forEach.call(box.querySelectorAll('[data-rx]'), function (b) {
      b.onclick = function () {
        if (busy) return; busy = true; b.disabled = true;
        api('react', { kind: kind, id: id, key: b.dataset.rx }).then(function (x) { r.counts = x.counts; r.mine = x.mine; busy = false; open = false; draw(); })
          .catch(function (e) { busy = false; b.disabled = false; toast(e.message); });
      };
    });
  }
  draw();
}

/** 返信・コメントごとの反応(種類の一覧は、親の反応と同じものを使う) */
function reactBindAll(kind, list, parent, sel) {
  if (!parent) return;
  Array.prototype.forEach.call(document.querySelectorAll(sel), function (box) {
    var it = list.filter(function (x) { return x.id === box.dataset.rid; })[0];
    if (it && it.react) { it.react.items = parent.items; reactBind(kind, it.id, it.react, box); }
  });
}
var MT = { type: '全員', cat: '', imp: '', picks: {}, refs: {}, val: '', ready: false, label: '' };
/** 1. 宛先を選ぶ → 2. LINEのような画面で書く */
function mailNewView() {
  var staff = isOfficer();
  if (MT.prefill) { MT.type = '役員'; MT.label = '役員'; MT.ready = true; return mailWriteView(); }
  if (!staff) { MT.type = '役員'; MT.label = '役員全体'; MT.picks = {}; MT.refs = {}; MT.val = ''; MT.ready = true; return mailWriteView(); }   // 一般会員の宛先は「役員全体」だけ
  MT.ready = false; MT.picks = {}; MT.refs = {}; MT.val = '';
  sub(staff ? '宛先を選ぶ' : '役員に送る', '<div class="skel" style="height:300px"></div>', 'mail');
  (staff ? api('mail_targets') : api('mail_officers')).then(function (tg) { drawMailTo(tg, staff); }).catch(function (e) { offErr('宛先を選ぶ', e, 'mail'); });
}
function drawMailTo(tg, staff) {
  var types = staff ? [['全員', '全員'], ['役員', '役員のみ'], ['班', '班'], ['個人', '個人'], ['イベント', '申込者']] : [['役員', '役員全員'], ['個人', '役員を選ぶ']];
  if (!staff && MT.type !== '個人') MT.type = '役員';
  var h = '<div class="card"><div class="field"><span class="l" style="display:block;font-weight:700;margin-bottom:6px">宛先</span><div class="chips" id="mtype" style="margin-bottom:6px">' +
    types.map(function (t) { return '<button data-t="' + t[0] + '" aria-pressed="' + (MT.type === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div><div id="msub"></div></div>' +
    '<button class="btn" id="mnext">次へ(メッセージを書く)</button></div>';
  sub(staff ? '宛先を選ぶ' : '役員に送る', h, 'mail');
  function drawSub() {
    var t = MT.type, el = $('#msub'); if (!el) return;
    if (t === '班') el.innerHTML = '<select class="inp" id="mval" aria-label="班">' + tg.groups.map(function (g) { var gg = typeof g === 'string' ? { group: g, head: '' } : g; return '<option value="' + esc(gg.group) + '">' + esc(gg.head ? gg.head + ' さんの班' : gg.group + '班') + '</option>'; }).join('') + '</select><p class="hint" style="margin-top:6px">その班(回覧元さんの班)の、LINE登録済みの会員に届きます。</p>';
    else if (t === 'イベント') el.innerHTML = '<select class="inp" id="mval" aria-label="イベント">' + tg.events.map(function (e) { return '<option value="' + esc(e.name) + '">' + esc(e.name) + '(' + (e.unit ? '手を挙げた方 ' + e.members + e.unit : tg.year + '年・申込 ' + e.members + '会員') + ')</option>'; }).join('') + '</select><p class="hint" style="margin-top:6px">申込(手上げ)のある会員(LINE登録済み)に届きます。祭礼・演芸会は今年の分です。</p>';
    else if (t === '個人' && staff) {
      el.innerHTML = '<input class="inp" id="mq" placeholder="名前で絞り込み" aria-label="名前で絞り込み" style="margin-bottom:8px"><div class="plist" id="plist"></div><p class="hint" id="pcnt" style="margin-top:6px"></p>';
      var draw = function () {
        var q = $('#mq').value.trim();
        $('#plist').innerHTML = tg.people.filter(function (p) { return !q || String(p.name).indexOf(q) >= 0; }).map(function (p) { return '<label><input type="checkbox" data-id="' + esc(p.id) + '"' + (MT.picks[p.id] ? ' checked' : '') + '><span>' + esc(p.name) + '</span></label>'; }).join('') || '<p class="muted">該当する方がいません。</p>';
        Array.prototype.forEach.call(document.querySelectorAll('#plist input'), function (c) { c.onchange = function () { if (c.checked) MT.picks[c.dataset.id] = 1; else delete MT.picks[c.dataset.id]; $('#pcnt').textContent = Object.keys(MT.picks).length + '人を選択中'; }; });
        $('#pcnt').textContent = Object.keys(MT.picks).length + '人を選択中';
      };
      $('#mq').oninput = draw; draw();
    } else if (t === '個人') {
      el.innerHTML = '<div class="plist" id="plist">' + tg.officers.map(function (o) { return '<label><input type="checkbox" data-ref="' + esc(o.ref) + '"' + (MT.refs[o.ref] ? ' checked' : '') + '><span class="av sm">' + esc(o.icon || '👥') + '</span><span>' + esc(o.name) + '</span></label>'; }).join('') + '</div><p class="hint" id="pcnt" style="margin-top:6px"></p>';
      var cnt = function () { $('#pcnt').textContent = (Object.keys(MT.refs).length ? Object.keys(MT.refs).length + '人を選択中(最大5人)。' : '') + '管理者にも、念のためコピーが届きます(あなたの画面には出ません)。'; };
      Array.prototype.forEach.call(document.querySelectorAll('#plist input'), function (c) { c.onchange = function () { if (c.checked) MT.refs[c.dataset.ref] = 1; else delete MT.refs[c.dataset.ref]; cnt(); }; });
      cnt();
    } else el.innerHTML = '<p class="hint">' + (t === '全員' ? 'LINE登録済みの全会員に届きます。' : '役員・管理者の全員に届きます。') + '</p>';
  }
  drawSub();
  Array.prototype.forEach.call(document.querySelectorAll('#mtype button'), function (b) { b.onclick = function () { MT.type = b.dataset.t; Array.prototype.forEach.call(document.querySelectorAll('#mtype button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); drawSub(); }; });
  $('#mnext').onclick = function () {
    var t = MT.type, v = $('#mval') ? $('#mval').value : '';
    if (t === '個人' && staff && !Object.keys(MT.picks).length) return toast('宛先の方を選んでください');
    if (t === '個人' && !staff && !Object.keys(MT.refs).length) return toast('宛先の役員を選んでください');
    if (t === '個人' && !staff && Object.keys(MT.refs).length > 5) return toast('選べるのは5人までです');
    MT.val = v;
    MT.label = t === '全員' ? '全員' : t === '役員' ? (staff ? '役員のみ' : '役員全員') : t === '班' ? (function () { var o = $('#mval') && $('#mval').selectedOptions[0]; return o ? o.textContent.replace(' さんの班', '') + (/班$/.test(o.textContent) ? '' : '班') : v + '班'; })() : t === 'イベント' ? v + 'の申込者' :
      staff ? Object.keys(MT.picks).length + '人' : tg.officers.filter(function (o) { return MT.refs[o.ref]; }).map(function (o) { return o.name + 'さん'; }).join('・');
    MT.ready = true; mailWriteView();
  };
}
function mailWriteView() {
  var staff = isOfficer();
  if (!MT.ready) return go('mailnew');
  var h = '<div class="card" style="padding:6px 10px;margin:0 0 4px;display:flex;justify-content:space-between;gap:8px;align-items:center"><div style="min-width:0"><span class="muted" style="font-size:11px">宛先 </span><b id="mto" style="font-size:15px">' + esc(MT.label) + '</b></div>' + (staff ? '<button class="sbtn" id="mchg" style="min-height:28px;padding:0 10px;font-size:12.5px;border-radius:9px">変更</button>' : '') + '</div>' +
    '<div class="bnote" style="margin:0 4px 4px;font-size:11.5px;line-height:1.45">下の欄に書いて送ります。「＋」で写真・重要・タグをつけられます。30日で自動で消えます。</div><div id="blist"></div>' +
    bdComposer('メッセージを書く', { groups: mailGroups(), max: 3000, note: 'タグは、相手にわかりやすいように件名の頭に【 】で付きます。', pre: '<label class="ndrow"><input type="checkbox" id="ndchk"' + (MT.nd === false ? '' : ' checked') + '> 返信がほしい(返信要)<span class="small" style="font-weight:500"> 不要なら外して送信</span></label>' });
  sub('新しいチャット', h, 'mail'); document.body.classList.add('bchat'); BD.open = false;
  if (MT.prefill) { $('#bin').value = MT.prefill.subject + '\n' + MT.prefill.body; MT.prefill = null; }
  if ($('#mchg')) $('#mchg').onclick = function () { MT.ready = false; mailNewViewKeep(); };
  bdComposerBind(function (body, ph) {
    var req = { body: body.trim(), photos: ph, cat: MT.cat || '', important: !!MT.imp, needReply: !$('#ndchk') || $('#ndchk').checked };
    if (staff) {
      req.targetType = MT.type;
      if (MT.type === '班' || MT.type === 'イベント') req.targetValue = MT.val;
      if (MT.type === '個人') req.targetIds = Object.keys(MT.picks);
    } else if (MT.type === '個人') { req.targetType = '個人'; req.targetRefs = Object.keys(MT.refs); }
    var sendIt = function () { return chickWrap_('チャットを おくっています…', api('mail_send', req)).then(function () { toast('送信しました'); MT.cat = ''; MT.imp = ''; MT.ready = false; MB.pane = 'inbox'; go('mail'); }); };
    if (staff && MT.type === '全員') return new Promise(function (res, rej) { cf('全員に送ります。よろしいですか?', function () { sendIt().then(res, rej); }); setTimeout(function () { var d = document.getElementById('dlgn'); if (d) { var o = d.onclick; d.onclick = function () { o(); rej(new Error('送信をやめました')); }; } }, 0); });
    return sendIt();
  });
}
function mailNewViewKeep() { var p = MT.prefill; MT.prefill = null; mailNewView(); MT.prefill = p; }

/* ---------- 推理 ---------- */
var MY = { story: null, round: 1, tab: 'monthly', streak: 0, losses: 0, nm: '' };
/* ---------- 歴史推理: 陣地取りマップ(昔の地図風)。連続正解で陣地が増え、炎が上がる ---------- */
var MYM_ISL = [
  [[140.0, 41.5], [140.1, 42.5], [140.4, 43.2], [141.4, 43.3], [141.7, 45.4], [142.2, 45.4], [143.8, 44.2], [145.3, 43.5], [145.8, 43.3], [144.0, 42.9], [143.2, 42.0], [141.6, 42.5], [141.0, 41.7]],
  [[140.9, 41.4], [141.5, 40.5], [141.9, 39.5], [141.9, 38.3], [141.0, 37.0], [140.9, 36.0], [140.9, 35.7], [139.9, 35.1], [139.8, 35.0], [139.3, 35.2], [138.8, 34.65], [138.2, 34.6], [137.0, 34.6], [136.9, 34.3], [136.3, 33.6], [135.8, 33.45], [135.2, 33.6], [135.0, 34.2], [135.3, 34.7], [134.0, 34.7], [132.6, 34.2], [131.0, 33.95], [130.9, 34.4], [131.7, 34.7], [132.9, 35.4], [133.5, 35.5], [134.6, 35.65], [135.3, 35.7], [136.1, 36.0], [136.7, 37.4], [137.0, 37.5], [137.5, 36.9], [138.5, 37.4], [139.3, 38.2], [140.0, 39.6], [140.0, 40.6], [140.4, 41.2]],
  [[132.0, 33.4], [132.5, 34.0], [133.5, 34.3], [134.5, 34.3], [134.7, 34.0], [134.2, 33.8], [133.6, 33.3], [133.0, 32.9]],
  [[130.0, 33.6], [130.9, 33.95], [131.8, 33.7], [131.9, 32.8], [131.4, 31.4], [130.6, 31.0], [130.2, 31.4], [130.1, 32.5], [129.7, 32.8], [129.6, 33.3]]];
// 陣地(とる順)。昔の日本(五畿七道+蝦夷地・琉球)。box=[西,南,東,北](経度・緯度)。沖縄は左下の枠
var MYM_REG = [['畿内', [134.4, 33.9, 136.35, 35.4]], ['東海道', [136.3, 34.2, 141.3, 36.0]], ['東山道', [136.0, 36.0, 141.0, 37.6]], ['北陸道', [135.9, 35.4, 139.4, 38.3]], ['山陰山陽', [130.7, 33.8, 134.45, 35.95]], ['南海道', [131.9, 32.8, 134.9, 34.4]], ['西海道', [129.4, 30.5, 132.1, 34.0]], ['陸奥出羽', [138.95, 37.45, 142.3, 41.7]], ['蝦夷地', [139.5, 41.3, 146, 46]], ['琉球', null]];
function mymProj(lon, lat) { return [(lon - 129.2) / 17.2 * 330 + 10, (45.8 - lat) / 15.2 * 380 + 14]; }
function mymPoly(poly) { return poly.map(function (q) { var p = mymProj(q[0], q[1]); return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
function mymBox(b) { var a = mymProj(b[0], b[3]), c = mymProj(b[2], b[1]); return '<rect x="' + a[0].toFixed(1) + '" y="' + a[1].toFixed(1) + '" width="' + (c[0] - a[0]).toFixed(1) + '" height="' + (c[1] - a[1]).toFixed(1) + '"'; }
function mymFlame(x, y, sc, d) { return '<g transform="translate(' + x + ',' + y + ') scale(' + sc + ')"><g class="mflame" style="animation-delay:' + d + 's"><path d="M0 -26C8 -16 12 -8 9 0C7 6 2 8 0 8C-6 8 -10 3 -9 -4C-8 -10 -3 -12 -4 -20C-2 -22 -1 -24 0 -26Z" fill="#e8452c"/><path d="M0 -15C5 -9 7 -4 5 1C3 5 -3 5 -4 0C-4 -5 -1 -8 0 -15Z" fill="#ffb02e"/><path d="M0 -6C2 -3 3 0 1 2C-1 3 -2 1 -1 -2Z" fill="#fff3b0"/></g></g>'; }
/* ---------- 日本を全部とったら、次は中国の陣地取り(昔の中国の地図)。武将が立っていて、陣地をとると武将が消えて炎が上がる ---------- */
var MYM_CN_LAND = [
  [[135, 48.5], [131, 47.7], [130.5, 42.5], [128, 42], [124.3, 40], [121.5, 39], [122, 37.5], [119, 37.2], [120.5, 36], [119.2, 34.5], [121.8, 31.8], [122, 30], [120, 26.5], [117, 23.5], [113.5, 22], [110.5, 21.2], [108, 21.5], [106.5, 22.8], [104, 22.8], [102, 22.4], [101, 21.2], [99, 22], [98.2, 24], [97.5, 28], [95, 29], [92, 27.8], [88.5, 27.8], [85, 28.3], [81, 30], [79, 32.5], [78, 35], [75.5, 37], [74, 39.5], [77, 41], [80.5, 42.5], [80, 45], [83, 47.2], [87, 49], [90.5, 47.8], [91.5, 45.2], [96.3, 42.8], [101.5, 42.2], [106, 41.5], [111, 43.5], [114, 44.5], [117, 46.5], [119.5, 47], [119.8, 49.8], [122, 53.3], [126, 53.2], [127.5, 50], [131, 48.5]],
  [[108.6, 19.9], [110.2, 20.1], [111, 19.6], [110.2, 18.3], [109, 18.2]]];
// [陣地名, [西,南,東,北], 武将, 旗の字, 旗の色, 立つ場所[経度,緯度]]
var MYM_CN = [
  ['中原', [110.5, 32.5, 115.5, 36.5], '曹操', '魏', '#2f5fb0', [114.0, 34.3]],
  ['関中', [105.5, 33, 110.5, 37], '董卓', '董', '#7a3b8c', [108.0, 34.6]],
  ['河北', [113, 36.5, 119, 39.5], '袁紹', '袁', '#b8862b', [116.5, 37.8]],
  ['徐州', [115.5, 31.5, 121.5, 36.5], '項羽', '楚', '#c0392b', [119.3, 33.2]],
  ['江東', [114, 26.5, 122.5, 31.5], '孫権', '呉', '#1f8a5b', [118.8, 29.2]],
  ['荊州', [108, 25.5, 114, 32.5], '関羽', '関', '#2a7f62', [112.4, 30.2]],
  ['巴蜀', [100.5, 26.5, 108, 32.5], '劉備', '蜀', '#3a9a3a', [104.5, 30.4]],
  ['西涼', [96, 34, 105.5, 40], '馬超', '馬', '#4b5d6b', [100.0, 37.4]],
  ['幽州', [112, 39.5, 122, 43], '張飛', '張', '#b3261e', [117.0, 41.4]],
  ['南蛮', [100, 21, 112, 26.5], '孟獲', '蛮', '#6b6b1f', [106.0, 23.8]]];
function mymCnProj(lon, lat) { return [(lon - 74) / 58 * 336 + 12, (53.5 - lat) / 34.5 * 335 + 54]; }
function mymCnPoly(poly) { return poly.map(function (q) { var p = mymCnProj(q[0], q[1]); return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
/* 武将のイラスト(旗・かぶと・よろい・ほこ)。x,y は足もと */
function mymWarlord(x, y, col, ch, sc) {
  return '<g transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') scale(' + sc + ')">' +
    '<ellipse cx="0" cy="1" rx="11" ry="3" fill="#000" opacity=".18"/>' +
    '<line x1="12" y1="2" x2="12" y2="-42" stroke="#5b3b1e" stroke-width="1.6"/><path d="M12 -42l14 3l-3 5l3 5l-14 -2z" fill="' + col + '" stroke="#3b2a14" stroke-width=".8"/><text x="18.5" y="-32" font-size="7" font-weight="800" text-anchor="middle" fill="#fff" font-family="serif">' + ch + '</text>' +
    '<path d="M-7 0L-6 -14L6 -14L7 0Z" fill="' + col + '" stroke="#3b2a14" stroke-width="1"/><rect x="-6" y="-14" width="12" height="3" fill="#3b2a14"/>' +
    '<path d="M-6 -13L-12 -8" stroke="#3b2a14" stroke-width="2.4" stroke-linecap="round"/><path d="M6 -13L11 -17" stroke="#3b2a14" stroke-width="2.4" stroke-linecap="round"/>' +
    '<circle cx="0" cy="-21" r="6" fill="#f2cfa0" stroke="#3b2a14" stroke-width="1"/><path d="M-7 -22Q0 -33 7 -22L5 -23Q0 -28 -5 -23Z" fill="' + col + '" stroke="#3b2a14" stroke-width="1"/><path d="M0 -33L0 -37" stroke="#b5533c" stroke-width="2"/>' +
    '<circle cx="-2" cy="-21" r=".8" fill="#3b2a14"/><circle cx="2" cy="-21" r=".8" fill="#3b2a14"/></g>';
}
function mymCnSvg(n, nick, newIdx) {
  var cp = mymCaps(10 + (n || 0)), nm = (nick || 'あなた'), o = []; n = Math.max(0, Math.min(10, n || 0));
  o.push('<defs><filter id="mpap"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="t"/><feColorMatrix in="t" values="0 0 0 0 .55 0 0 0 0 .4 0 0 0 0 .2 0 0 0 .16 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>' +
    '<clipPath id="mland">' + MYM_CN_LAND.map(function (p) { return '<polygon points="' + mymCnPoly(p) + '"/>'; }).join('') + '</clipPath></defs>');
  o.push('<rect width="360" height="440" rx="8" fill="#ead9aa"/><rect width="360" height="440" rx="8" fill="#000" filter="url(#mpap)"/><rect x="5" y="5" width="350" height="430" rx="6" fill="none" stroke="#8a6a35" stroke-width="2.5"/><rect x="10" y="10" width="340" height="420" rx="4" fill="none" stroke="#8a6a35" stroke-width=".8"/>');
  for (var w = 0; w < 5; w++) o.push('<path d="M' + (250 + w * 18) + ' ' + (300 + (w % 2) * 14) + 'q9 -6 18 0t18 0" stroke="#9a7c46" fill="none" stroke-width=".9" opacity=".55"/>');
  MYM_CN_LAND.forEach(function (p) { o.push('<polygon points="' + mymCnPoly(p) + '" fill="#f4e9c4" stroke="#6b4a1e" stroke-width="2" stroke-linejoin="round"/>'); });
  // 大きな川(黄河・長江)
  o.push('<g clip-path="url(#mland)" fill="none" stroke="#7fa6c9" stroke-width="2" opacity=".8" stroke-linecap="round"><path d="M' + [[96, 35], [101, 36.2], [104, 38.5], [108, 40.8], [111, 39], [110.5, 35.5], [114.5, 35], [118, 37.6]].map(function (q) { var c = mymCnProj(q[0], q[1]); return c[0].toFixed(1) + ',' + c[1].toFixed(1); }).join(' L') + '"/><path d="M' + [[98, 31.5], [103, 29.5], [108, 30.8], [111.5, 30.2], [114, 30.5], [117, 31.6], [121.6, 31.4]].map(function (q) { var c = mymCnProj(q[0], q[1]); return c[0].toFixed(1) + ',' + c[1].toFixed(1); }).join(' L') + '"/></g>');
  o.push('<g clip-path="url(#mland)">');
  MYM_CN.forEach(function (r, i) {
    var a = mymCnProj(r[1][0], r[1][3]), c = mymCnProj(r[1][2], r[1][1]);
    o.push('<rect x="' + a[0].toFixed(1) + '" y="' + a[1].toFixed(1) + '" width="' + (c[0] - a[0]).toFixed(1) + '" height="' + (c[1] - a[1]).toFixed(1) + '" fill="' + (cp.list.indexOf(i) >= 0 ? '#d9534a' : 'none') + '" fill-opacity="' + (cp.list.indexOf(i) >= 0 ? .42 : 0) + '" stroke="#6b4a1e" stroke-width="1.2" stroke-dasharray="4 3"/>');
  });
  o.push('</g>');
  // 陣地の名前・武将・炎
  MYM_CN.forEach(function (r, i) {
    var c = mymCnProj(r[5][0], r[5][1]), on = cp.list.indexOf(i) >= 0;
    o.push('<text x="' + c[0].toFixed(1) + '" y="' + (c[1] + (on ? 14 : 11)).toFixed(1) + '" font-size="' + (on ? 10 : 9) + '" text-anchor="middle" font-weight="700" fill="#5b3b1e" style="paint-order:stroke;stroke:#f4e9c4;stroke-width:3px">' + (on ? r[0] : r[2]) + '</text>');
    if (on) o.push(mymFlame(c[0], c[1], i === newIdx ? 1.2 : 0.8, (i % 5) * 0.17) + (i === newIdx ? mymFlame(c[0] + 14, c[1] + 6, 0.8, .3) : ''));
    else if (MYM_HAVE[MYM_CN_CARD[i][0]] || MYM_IMG[MYM_CN_CARD[i][1]]) o.push('<image href="' + esc(MYM_IMG[MYM_CN_CARD[i][1]] || ('mystery-img/bushou/' + MYM_CN_CARD[i][0] + '.png')) + '" x="' + (c[0] - 17).toFixed(1) + '" y="' + (c[1] - 32).toFixed(1) + '" width="34" height="33"/>'); else o.push(mymWarlord(c[0] - 4, c[1], r[4], r[3], 0.72));
  });
  o.push('<g><rect x="14" y="16" width="190" height="46" rx="6" fill="#f6ecd2" stroke="#6b4a1e" stroke-width="2"/><text x="109" y="38" font-size="' + (nm.length > 6 ? 13 : 17) + '" font-weight="800" text-anchor="middle" fill="#8e1f14" font-family="serif">' + esc(nm) + '陣地(中国)</text><text x="109" y="55" font-size="11" text-anchor="middle" fill="#5b3b1e">' + n + ' / 10 か所' + (n >= 10 ? ' 中華統一!' : '') + '</text></g>');
  o.push('<g transform="translate(318 392)" fill="none" stroke="#6b4a1e" stroke-width="1.5"><circle r="20"/><path d="M0 -26V26M-26 0H26" /><path d="M0 -20L5 0L0 20L-5 0Z" fill="#b5533c"/><text y="-30" font-size="11" text-anchor="middle" fill="#6b4a1e" stroke="none">北</text></g>');
  return '<svg viewBox="0 0 360 440" role="img" aria-label="' + esc(nm) + '陣地 中国 ' + n + 'か所" style="width:100%;height:auto;display:block;border-radius:10px">' + o.join('') + '</svg>';
}
/* ---------- 陣地取り: 「どの国を落としますか?」と、その国の歴史カード ---------- */
// 武将の絵は mystery-img/bushou/<id>.png を置くと、地図とカードに出ます(無いときは、かんたんな絵が出ます)
var MYM_HAVE = {}, MYM_IMG = {};
function mymLoadImg() { return api('mys_bushou').then(function (r) { MYM_IMG = (r && r.images) || {}; }).catch(function () { /* 古いAPIでも、標準の絵で続ける */ }); }
var MYM_CN_CARD = [
  ['cao', '曹操', '洛陽のまわり、中国の中心です。曹操は戦に強く、詩も上手な英雄で、魏の国のもとをつくりました。'],
  ['dong', '董卓', '長安のある地方です。董卓は強い兵をひきいて都を支配しましたが、のちに部下にたおされました。'],
  ['yuan', '袁紹', '黄河の北の地方です。名門の袁紹は大軍をもっていましたが、官渡の戦いで曹操にやぶれました。'],
  ['xiang', '項羽', '「力は山をぬき、気は世をおおう」といわれた楚の王です。劉邦と天下をあらそい、四面楚歌でやぶれました。'],
  ['sun', '孫権', '長江の下流の地方です。孫権は若くして呉の王となり、赤壁の戦いで曹操の大軍をしりぞけました。'],
  ['guan', '関羽', '長江の中ほどの地方です。関羽は劉備の義兄弟で、りっぱなひげの武将。のちに「関帝」として神様になりました。'],
  ['liu', '劉備', '山にかこまれた四川の地方です。劉備は諸葛亮たちと力をあわせて蜀の国をたてた、やさしい人がらの英雄です。'],
  ['ma', '馬超', '西の草原と砂漠の地方です。馬超は馬を乗りこなす名将で、「錦馬超」とよばれました。'],
  ['zhang', '張飛', '劉備・関羽と「桃園の誓い」をかわした、北の地方です。張飛はひげのりっぱな豪傑で、長坂橋ではひとりで曹操の軍をにらみつけたといいます。'],
  ['meng', '孟獲', '南の山とジャングルの地方です。孟獲は諸葛亮に七回つかまり、七回ゆるされて、ついに心から従ったといいます。']];
var MYM_JP_CARD = [
  ['畿内', '織田信長', 'nobunaga.jpg', '京都・大阪・奈良がある、むかしの日本の中心です。信長は京都にのぼって、天下統一に大きく近づきました。'],
  ['東海道', '徳川家康', 'ieyasu.jpg', '海ぞいの道の国々です。家康は江戸に幕府をひらき、260年つづく平和な時代をつくりました。'],
  ['東山道', '真田幸村', 'yukimura.jpg', '信濃(長野)などの山の国々です。幸村は大坂の陣で家康の本陣にせまり、「日本一の兵」とたたえられました。'],
  ['北陸道', '上杉謙信', 'kenshin.jpg', '日本海がわの国々です。「越後の龍」謙信は、武田信玄と川中島で何度もたたかいました。'],
  ['山陰山陽', '高杉晋作', 'takasugi.jpg', '長州(山口)のある地方です。晋作は奇兵隊をつくり、身分に関係なく仲間を集めて幕府とたたかいました。'],
  ['南海道', '坂本龍馬', 'ryoma.jpg', '四国などの地方です。土佐の龍馬は、薩摩と長州を結びつけて、新しい日本への道をひらきました。'],
  ['西海道', '西郷隆盛', 'saigo.jpg', '九州の地方です。薩摩の西郷は、話し合いで江戸城をあけ渡させ、江戸を戦火から守りました。'],
  ['陸奥出羽', '伊達政宗', 'masamune.jpg', '東北地方です。「独眼竜」政宗は、仙台のまちをつくり、ヨーロッパへ使節も送りました。'],
  ['蝦夷地', '土方歳三', 'hijikata.jpg', 'いまの北海道です。歳三は新選組の「鬼の副長」。最後は箱館で、新政府軍とたたかいました。'],
  ['琉球', '尚巴志', '', 'いまの沖縄です。尚巴志は三つの国をまとめて琉球王国をつくり、海をわたる貿易で栄えました。']];
function mymProbe() { MYM_CN_CARD.forEach(function (c) { if (MYM_HAVE[c[0]] !== undefined) return; MYM_HAVE[c[0]] = false; var im = new Image(); im.onload = function () { MYM_HAVE[c[0]] = true; }; im.src = 'mystery-img/bushou/' + c[0] + '.png'; }); }
/* 落とした国の記録(この端末)。連続正解の数と合わなくなったら、順番どおりに補う */
function mymStore() { try { return JSON.parse(localStorage.getItem('mymCap') || '{}') || {}; } catch (e) { return {}; } }
function mymSave(o) { try { localStorage.setItem('mymCap', JSON.stringify(o)); } catch (e) { /* 保存できなくても続ける */ } }
function mymFix(list, n) { var out = []; (list || []).forEach(function (x) { if (typeof x === 'number' && x >= 0 && x < 10 && out.indexOf(x) < 0) out.push(x); }); out = out.slice(0, n); for (var i = 0; out.length < n && i < 10; i++) if (out.indexOf(i) < 0) out.push(i); return out; }
function mymCaps(streak) {
  var st = mymStage(streak), o = mymStore();
  if (!streak) { o = {}; mymSave(o); return { cn: false, n: 0, list: [] }; }
  o.jp = mymFix(o.jp, st.cn ? 10 : st.n);
  if (st.cn) o.cn = mymFix(o.cn, st.n); else delete o.cn;
  mymSave(o); return { cn: st.cn, n: st.n, list: st.cn ? o.cn : o.jp };
}
function mymTake(streakNew, idx) {   // 新しい連続正解数の分の1つを、idx にする
  var st = mymStage(streakNew), o = mymStore(), k = st.cn ? 'cn' : 'jp';
  o[k] = mymFix(o[k], st.n - 1); if (o[k].indexOf(idx) < 0) o[k].push(idx);
  if (st.cn) o.jp = mymFix(o.jp, 10); mymSave(o);
}
function mymRemain(streakNew) { var st = mymStage(streakNew), o = mymStore(), k = st.cn ? 'cn' : 'jp', got = mymFix(o[k], st.n - 1), r = []; for (var i = 0; i < 10; i++) if (got.indexOf(i) < 0) r.push(i); return r; }
function mymCardOf(cn, i) { return cn ? { id: MYM_CN_CARD[i][0], name: MYM_CN_CARD[i][1], text: MYM_CN_CARD[i][2], reg: MYM_CN[i][0], src: MYM_IMG[MYM_CN_CARD[i][1]] || ('mystery-img/bushou/' + MYM_CN_CARD[i][0] + '.png'), col: MYM_CN[i][4], ch: MYM_CN[i][3] } : { id: '', name: MYM_JP_CARD[i][1], text: MYM_JP_CARD[i][3], reg: MYM_JP_CARD[i][0], src: MYM_JP_CARD[i][2] ? 'mystery-img/' + MYM_JP_CARD[i][2] : '', col: '#8e1f14', ch: String(MYM_JP_CARD[i][1]).charAt(0) }; }
function mymFig(c, h) {   // 武将の絵(画像がなければ、かんたんな絵)
  var fb = '<svg viewBox="-24 -46 58 52" style="height:' + h + 'px;width:auto;display:none;margin:0 auto">' + mymWarlord(0, 0, c.col, c.ch, 1) + '</svg>';
  if (!c.src) return fb.replace('display:none', 'display:block');
  return '<img src="' + esc(c.src) + '" alt="' + esc(c.name) + '" style="height:' + h + 'px;width:auto;max-width:100%;object-fit:contain;display:block;margin:0 auto" onerror="this.style.display=\'none\';this.nextSibling.style.display=\'block\'">' + fb;
}
function mymPickHtml(sNew) {
  var st = mymStage(sNew), rem = mymRemain(sNew);
  return '<div class="card"><h2>🔥 どの国を落としますか?</h2><p style="margin:0 0 10px;line-height:1.7"><b>' + (st.cn ? '中国' : '日本') + '</b>の、まだ落としていない国です。国をおすと、その国のカードが出ます。</p><div class="mpk">' + rem.map(function (i) {
    var c = mymCardOf(st.cn, i); return '<button class="mpkb" data-i="' + i + '"><div style="height:84px;display:flex;align-items:center;justify-content:center">' + mymFig(c, 80) + '</div><b>' + esc(c.reg) + '</b><small>' + esc(c.name) + '</small></button>';
  }).join('') + '</div></div>';
}
function mymPreviewHtml(sNew, i) {
  var st = mymStage(sNew), c = mymCardOf(st.cn, i);
  return '<div class="card"><h2>' + esc(c.reg) + '</h2><div class="mhc"><div class="mhcf"><div class="mshake">' + mymFig(c, 200) + '</div></div><div class="mhct"><div class="mhcn">' + esc(c.name) + '</div><div class="mhcr">' + esc(c.reg) + ' ・ ' + (st.cn ? '中国' : '日本') + '</div><p>' + esc(c.text) + '</p></div></div>' +
    '<button class="btn" id="mtake" data-i="' + i + '">🔥 ここを落とす</button><div style="height:10px"></div><button class="btn ghost" id="mback">ほかの国をえらぶ</button></div>';
}
function mymBindPick(sNew) {
  var box = $('#mpkbox'); if (!box) return;
  Array.prototype.forEach.call(box.querySelectorAll('.mpkb'), function (b) {
    b.onclick = function () {
      var i = Number(b.dataset.i); box.innerHTML = mymPreviewHtml(sNew, i); try { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { /* 無視 */ }
      $('#mback').onclick = function () { box.innerHTML = mymPickHtml(sNew); mymBindPick(sNew); };
      $('#mtake').onclick = function () { mymTake(sNew, i); box.innerHTML = mymTakenHtml(sNew, i); };
    };
  });
}
function mymTakenHtml(sNew, i) {
  var st = mymStage(sNew), c = mymCardOf(st.cn, i);
  return '<div class="card"><h2>🔥 ' + esc(c.reg) + 'を、落としました!</h2><div class="mhc"><div class="mhcf mfire"><div class="mshake">' + mymFig(c, 200) + '</div><svg class="mflms" viewBox="0 0 120 60" aria-hidden="true">' + mymFlame(24, 58, 1.7, 0) + mymFlame(60, 60, 2.2, .2) + mymFlame(96, 58, 1.7, .4) + '</svg></div><div class="mhct"><div class="mhcn">' + esc(c.name) + '</div><div class="mhcr">' + esc(c.reg) + ' ・ ' + (st.cn ? '中国' : '日本') + '</div><p>' + esc(c.text) + '</p></div></div>' + mymMapSvg(sNew, MY.nm, i) +
    (sNew === 10 ? '<p style="margin:10px 0 0;font-weight:700;color:var(--ok)">天下統一! 次は中国です。</p>' : sNew === 20 ? '<p style="margin:10px 0 0;font-weight:700;color:var(--ok)">中華統一!</p>' : '') + '</div>';
}
function mymStage(s) { s = Math.max(0, s || 0); return s <= 10 ? { cn: false, n: s } : { cn: true, n: Math.min(10, s - 10) }; }
function mymNewIdx(s) { return s <= 10 ? s - 1 : (s - 10 <= 10 ? s - 11 : -1); }
function mymMapSvg(streak, nick, newIdx) {
  var st = mymStage(streak); if (st.cn) return mymCnSvg(st.n, nick, newIdx);
  var cp = mymCaps(streak), n = Math.max(0, Math.min(10, st.n)), nm = (nick || 'あなた'), o = [];
  o.push('<defs><filter id="mpap"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="t"/><feColorMatrix in="t" values="0 0 0 0 .55 0 0 0 0 .4 0 0 0 0 .2 0 0 0 .16 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>' +
    '<clipPath id="mland">' + MYM_ISL.map(function (p) { return '<polygon points="' + mymPoly(p) + '"/>'; }).join('') + '</clipPath></defs>');
  o.push('<rect width="360" height="440" rx="8" fill="#ead9aa"/><rect width="360" height="440" rx="8" fill="#000" filter="url(#mpap)"/><rect x="5" y="5" width="350" height="430" rx="6" fill="none" stroke="#8a6a35" stroke-width="2.5"/><rect x="10" y="10" width="340" height="420" rx="4" fill="none" stroke="#8a6a35" stroke-width=".8"/>');
  for (var w = 0; w < 6; w++) o.push('<path d="M' + (225 + w * 18) + ' ' + (300 + (w % 2) * 14) + 'q9 -6 18 0t18 0" stroke="#9a7c46" fill="none" stroke-width=".9" opacity=".55"/>');
  MYM_ISL.forEach(function (p) { o.push('<polygon points="' + mymPoly(p) + '" fill="#f4e9c4" stroke="#6b4a1e" stroke-width="2" stroke-linejoin="round"/>'); });
  o.push('<g clip-path="url(#mland)">');
  MYM_REG.forEach(function (r, i) { if (r[1]) o.push(mymBox(r[1]) + ' fill="' + (cp.list.indexOf(i) >= 0 ? '#d9534a' : 'none') + '" fill-opacity="' + (cp.list.indexOf(i) >= 0 ? .42 : 0) + '" stroke="#6b4a1e" stroke-width="1.2" stroke-dasharray="4 3"/>'); });
  o.push('</g>');
  // 沖縄の枠
  o.push('<rect x="20" y="360" width="110" height="60" rx="8" fill="' + (cp.list.indexOf(9) >= 0 ? '#e9a79f' : '#f4e9c4') + '" stroke="#6b4a1e" stroke-width="1.6" stroke-dasharray="5 3"/><ellipse cx="75" cy="392" rx="30" ry="6" fill="#f4e9c4" stroke="#6b4a1e" stroke-width="1.5" transform="rotate(-18 75 392)"/><text x="75" y="372" font-size="10" text-anchor="middle" fill="#6b4a1e">琉球</text>');
  // 国名・炎・旗
  MYM_REG.forEach(function (r, i) {
    var c = r[1] ? mymProj((r[1][0] + r[1][2]) / 2, (r[1][1] + r[1][3]) / 2) : [75, 392];
    if (r[0] === '畿内') c = mymProj(135.5, 34.7); if (r[0] === '南海道') c = mymProj(133.3, 33.7); if (r[0] === '西海道') c = mymProj(130.8, 32.7); if (r[0] === '東海道') c = mymProj(138.6, 35.2); if (r[0] === '東山道') c = mymProj(139.0, 36.7); if (r[0] === '北陸道') c = mymProj(137.0, 37.0); if (r[0] === '山陰山陽') c = mymProj(132.5, 35.1); if (r[0] === '陸奥出羽') c = mymProj(140.5, 39.4); if (r[0] === '蝦夷地') c = mymProj(142.2, 43.3);
    var on = cp.list.indexOf(i) >= 0;
    if (r[1]) o.push('<text x="' + c[0] + '" y="' + (c[1] + 14) + '" font-size="10" text-anchor="middle" font-weight="700" fill="#5b3b1e" style="paint-order:stroke;stroke:#f4e9c4;stroke-width:3px">' + r[0] + '</text>');
    if (on) o.push(mymFlame(c[0], c[1] + 4, i === newIdx ? 1.35 : 0.85, (i % 5) * 0.17) + (i === newIdx ? mymFlame(c[0] + 14, c[1] + 6, 0.8, .3) : ''));
  });
  // 見出し(○○陣地)
  o.push('<g><rect x="165" y="18" width="180" height="46" rx="6" fill="#f6ecd2" stroke="#6b4a1e" stroke-width="2"/><text x="255" y="40" font-size="' + (nm.length > 6 ? 13 : 17) + '" font-weight="800" text-anchor="middle" fill="#8e1f14" font-family="serif">' + esc(nm) + '陣地</text><text x="255" y="57" font-size="11" text-anchor="middle" fill="#5b3b1e">' + n + ' / 10 か所' + (n >= 10 ? ' 天下統一!' : '') + '</text></g>');
  // 方位
  o.push('<g transform="translate(318 380)" fill="none" stroke="#6b4a1e" stroke-width="1.5"><circle r="20"/><path d="M0 -26V26M-26 0H26" /><path d="M0 -20L5 0L0 20L-5 0Z" fill="#b5533c"/><text y="-30" font-size="11" text-anchor="middle" fill="#6b4a1e" stroke="none">北</text></g>');
  return '<svg viewBox="0 0 360 440" role="img" aria-label="' + esc(nm) + '陣地 ' + n + 'か所" style="width:100%;height:auto;display:block;border-radius:10px">' + o.join('') + '</svg>';
}
function mysteryView() {
  mymProbe(); mymLoadImg();
  sub('歴史推理', '<div class="skel" style="height:240px"></div>');
  api('mystery_rank').then(function (r) {
    var me = r.total.me, nm = r.nick || r.lineName; MY.streak = r.streak || 0; MY.losses = r.losses || 0; MY.nm = nm;
    var nickCard = r.needNick || MY.editNick ? '<div class="card"><h2>ランキングの名前</h2><p style="margin:0 0 10px;line-height:1.7">ランキングに出る名前を決めてください(個人情報保護のため、ニックネームがおすすめです)。入れなければ、LINEの会員名「' + esc(r.lineName) + '」で参加します。</p>' +
      '<input id="mnick" maxlength="12" autocomplete="off" placeholder="ニックネーム(12文字まで)" value="' + esc(r.nick || '') + '" aria-label="ニックネーム" style="width:100%;font-size:18px;padding:12px;box-sizing:border-box;border:2px solid var(--line);border-radius:10px"><div style="height:10px"></div>' +
      '<button class="btn" id="mnickok">この名前にする</button><div style="height:8px"></div><button class="btn ghost" id="mnickno">入れずに、LINEの会員名で参加する</button></div>' : '';
    sub('歴史推理', nickCard + '<div class="card"><h2>事件を解こう</h2><p style="margin:0 0 12px;line-height:1.7">幕末の志士(Aチーム)と戦国武将(Bチーム)の事件が、かわるがわる起こります。証言を聞いて、犯人を当てる推理ゲームです。証言は3ラウンド。<b>早く当てるほど高得点</b>(1回目の投票で犯人を見つけたら3点・2回目で2点・最後の3回目で1点)。</p>' +
      '<button class="btn" id="mgo">🔍 事件をはじめる</button><p class="muted" style="margin:10px 0 0">ランキングの名前: <b>' + esc(nm) + '</b> <a href="#" id="mnickchg" style="color:var(--brand,#06c755)">変える</a></p>' + (me ? '<p class="muted" style="margin:12px 0 0">あなたの記録: 累計 ' + me.points + '点(' + me.plays + '件中 ' + me.wins + '件正解・' + me.rank + '位)</p>' : '') + '</div>' +
      '<div class="card"><h2>🔥 陣地取り</h2><p style="margin:0 0 10px;line-height:1.7"><b>1問正解すると、陣地を1つ落とせます</b>(落とす国は、推理のあとに自分でえらびます)。日本を10か所とったら、次は中国(武将がいます)です。<b>3回まけると、落とした国はすべて没収</b>されます。</p>' + mymMapSvg(MY.streak, MY.nm) + '<p class="muted" style="margin:8px 0 0">落とした国 <b>' + MY.streak + '</b> ・ まけ <b>' + MY.losses + '</b> / 3(あと ' + (3 - MY.losses) + '回で没収) ・ 最高 <b>' + (r.bestStreak || 0) + '</b></p></div>' +
      '<div class="card"><h2>ランキング</h2><div class="seg" id="mtab"><button data-t="monthly" aria-pressed="true">今月</button><button data-t="total" aria-pressed="false">累計</button></div><div id="mrk"></div></div>', 'home');
    $('#mgo').onclick = startMystery;
    function saveNick(v) { api('mystery_nick', { nick: v }).then(function () { MY.editNick = false; toast(v ? 'ニックネームを決めました' : 'LINEの会員名で参加します'); mysteryView(); }).catch(function (e) { toast(e.message); }); }
    if ($('#mnickok')) { $('#mnickok').onclick = function () { saveNick($('#mnick').value.trim()); }; $('#mnickno').onclick = function () { saveNick(''); }; }
    $('#mnickchg').onclick = function (ev) { ev.preventDefault(); MY.editNick = true; mysteryView(); };
    function draw() {
      var d = r[MY.tab];
      $('#mrk').innerHTML = d.top.length ? '<table class="stable rk"><tr><th>順位</th><th>名前</th><th>得点</th><th>正解</th></tr>' + d.top.map(function (x) { return '<tr class="' + (x.me ? 'me' : '') + '"><td>' + x.rank + '位</td><td>' + esc(x.name) + (x.me ? '(あなた)' : '') + '</td><td>' + x.points + '</td><td>' + x.wins + '/' + x.plays + '</td></tr>'; }).join('') + '</table>' : '<p class="muted">まだ記録がありません。最初の挑戦者になりましょう!</p>';
      if (d.me && !d.top.some(function (x) { return x.me; })) $('#mrk').innerHTML += '<p class="muted">あなたは ' + d.me.rank + '位(' + d.me.points + '点)</p>';
      Array.prototype.forEach.call(document.querySelectorAll('#mtab button'), function (b) { b.setAttribute('aria-pressed', b.dataset.t === MY.tab ? 'true' : 'false'); });
    }
    Array.prototype.forEach.call(document.querySelectorAll('#mtab button'), function (b) { b.onclick = function () { MY.tab = b.dataset.t; draw(); }; });
    draw();
  }).catch(function (e) { offErr('歴史推理', e, 'home'); });
}
function startMystery() {
  mymLoadImg();
  sub('歴史推理', '<div class="skel" style="height:300px"></div>', 'mystery');
  api('mystery_start').then(function (st) {
    if (st.empty) return sub('歴史推理', '<div class="card"><p>' + esc(st.message) + '</p></div>', 'mystery');
    MY.story = st; MY.round = 1; mysIntro();
  }).catch(function (e) { offErr('歴史推理', e, 'mystery'); });
}
function mysIntro() {
  var st = MY.story;
  sub('事件', '<div class="card"><div style="font-size:12px;font-weight:700;color:var(--gold);letter-spacing:.1em">' + (st.rare ? 'Aチーム編・幕末' : 'Bチーム編・戦国') + '</div><div style="font-size:21px;font-weight:700;margin:4px 0 10px">' + esc(st.title) + '</div><p style="line-height:1.8;margin:0">' + linkify(st.intro) + '</p>' +
    '<p class="muted" style="margin:12px 0 0">容疑者: ' + st.cast.map(esc).join('・') + '</p><div class="mycast" style="margin-top:12px">' + st.cast.map(function (p) { return '<div class="pc" style="cursor:default"><img src="' + esc(myImg(st, p)) + '" alt="' + esc(p) + '" referrerpolicy="no-referrer"><span>' + esc(p) + '</span></div>'; }).join('') + '</div><div class="small" style="margin-top:12px;line-height:1.7">🎭 この中に<b>犯人が1人</b>。<b>共犯</b>がいることもあり、犯人をかばって みんなを惑わします。ほかの人は<b>一般</b>です。表情や動きは雰囲気づくりで、犯人かどうかとは関係ありません。</div></div><button class="btn" id="mst">証言を聞く</button><p class="small" style="margin:10px 4px">残り ' + st.remaining + ' 件(全 ' + st.total + ' 件)</p>', 'mystery');
  $('#mst').onclick = mysRound;
}
var MY_EXP = [['think', '🤔', 'うーん…'], ['sweat', '💦', 'そ、それは…'], ['smirk', '😏', 'ふふ…'], ['angry', '💢', '無礼な!'], ['calm', '😌', '…………'], ['sweat', '😅', 'ばれたか…?']];
function myHash(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
var MY_IMGID = {"坂本龍馬": "ryoma", "西郷隆盛": "saigo", "高杉晋作": "takasugi", "土方歳三": "hijikata", "勝海舟": "kaishu", "伊達政宗": "masamune", "織田信長": "nobunaga", "徳川家康": "ieyasu", "真田幸村": "yukimura", "上杉謙信": "kenshin"};
function myImg(st, p) { return (st && st.images && st.images[p]) || ('mystery-img/' + (MY_IMGID[p] || 'ieyasu') + '.jpg'); }
function myExp(p, round, ans) { return MY_EXP[myHash(p + round + ans) % MY_EXP.length]; }   // ふんいき用。犯人かどうかとは関係ありません
function mysRound() {
  var st = MY.story, r = st.rounds[MY.round - 1];
  var cards = r.talks.map(function (t, i) {
    var ex = myExp(t.person, MY.round, t.answer);
    return '<div class="wc"><div class="wf ' + ex[0] + '"><img src="' + esc(myImg(st, t.person)) + '" alt="' + esc(t.person) + '" referrerpolicy="no-referrer"></div><div class="in"><div class="muted">第' + MY.round + 'ラウンド ・ ' + (i + 1) + '/5</div><div class="pn">🗣️ ' + esc(t.person) + '</div><div class="q">Q. ' + esc(t.question) + '</div><div class="a">「' + esc(t.answer) + '」</div></div></div>';
  }).join('');
  sub('第' + MY.round + 'ラウンド', '<p style="margin:0 2px 12px;line-height:1.7"><b>' + esc(r.lead || '証言を集めよう。') + '</b></p><div class="hscroll" id="hs">' + cards + '</div><div class="dots" id="dts">' + r.talks.map(function (_, i) { return '<i' + (i === 0 ? ' class="on"' : '') + '></i>'; }).join('') + '</div><p class="small" style="text-align:center;margin:0 0 14px">← 横にスワイプして、5人の証言を聞きましょう →</p>' +
    '<button class="btn" id="mvote">🗳️ 犯人に投票する</button>' + (MY.round < 3 ? '<div style="height:10px"></div><button class="btn ghost" id="mnext">次のラウンドへ →</button>' : '<p class="small" style="margin:10px 4px;text-align:center;color:var(--red);font-weight:700">最終ラウンドです。犯人だと思う人に投票してください。</p>'), 'mystery');
  var hs = $('#hs');
  hs.onscroll = function () { var i = Math.round(hs.scrollLeft / (hs.scrollWidth / 5)); Array.prototype.forEach.call(document.querySelectorAll('#dts i'), function (d, k) { d.className = k === i ? 'on' : ''; }); };
  $('#mvote').onclick = mysVote;
  var nx = $('#mnext'); if (nx) nx.onclick = function () { MY.round++; mysRound(); };
}
function mysVote() {
  var st = MY.story;
  sub('投票', '<div class="card"><h2>犯人はだれ?</h2><p class="muted" style="margin:0 0 10px">第' + MY.round + 'ラウンドで投票します(投票するとすぐ結果が出ます)。</p>' + '<div class="mycast">' + st.cast.map(function (p) { return '<button class="pc" data-p="' + esc(p) + '"><img src="' + esc(myImg(st, p)) + '" alt=""><span>' + esc(p) + '</span></button>'; }).join('') + '</div></div><button class="btn ghost" id="mbk">← 証言にもどる</button>', 'mystery');
  $('#mbk').onclick = mysRound;
  Array.prototype.forEach.call(document.querySelectorAll('[data-p]'), function (b) {
    b.onclick = function () {
      cf(b.dataset.p + ' に投票しますか?', function () {
      Array.prototype.forEach.call(document.querySelectorAll('[data-p]'), function (x) { x.disabled = true; });
      api('mystery_vote', { key: st.key, vote: b.dataset.p, round: MY.round }).then(mysResult).catch(function (e) { toast(e.message); mysVote(); });
      });
    };
  });
}
function mysResult(r) {
  var st = MY.story, cast = st.cast || [];
  var roles = cast.map(function (p) { var k = p === r.culprit ? 'c' : p === r.accomplice ? 'a' : 'n'; return '<div class="pc" style="cursor:default"><div class="wf ' + (k === 'c' ? 'sweat' : k === 'a' ? 'smirk' : 'calm') + '"><img src="' + esc(myImg(st, p)) + '" alt=""></div><span>' + esc(p) + '<br><i class="myrole ' + k + '" style="font-style:normal;margin:0">' + (k === 'c' ? '犯人' : k === 'a' ? '共犯' : '一般') + '</i></span></div>'; }).join('');
  var h = '<div class="card" style="text-align:center"><div style="font-size:26px;font-weight:700;color:' + (r.win ? 'var(--ok)' : 'var(--bad)') + '">' + (r.win ? '🎉 推理成功!' : '🕵️ 犯人側の勝利') + '</div>' +
    '<p style="margin:8px 0 0">あなたの投票: ' + esc(r.vote) + '</p>' + (r.scored ? '<p style="margin:4px 0 0;font-weight:700">+' + r.points + '点</p>' : '') + '</div>' +
    '<div class="card"><div class="mycast">' + roles + '</div><div style="font-size:19px;font-weight:700;margin-top:12px">犯人: ' + esc(r.culprit) + '</div>' + (r.accomplice ? '<div style="font-weight:700;color:var(--gold);margin-top:2px">共犯者: ' + esc(r.accomplice) + '</div>' : '<div class="muted" style="margin-top:2px">共犯者: いませんでした</div>') +
    '<div class="a" style="margin-top:12px;padding:12px;border-radius:10px;background:#f5f7fa;line-height:1.8"><div class="muted" style="font-weight:700">真相</div>' + esc(r.truth) + '</div>' +
    (r.history && r.history.note ? '<div style="margin-top:12px;padding:12px;border-radius:10px;background:#fff8e8;border:1px solid #d9b44a;line-height:1.7"><b>' + (r.history.based ? '📜 史実をもとにした話' : '📜 補足') + '</b><br>' + esc(r.history.note) + '</div>' : '') + '</div>' +
    (r.scored ? (r.win && (MY.streak || 0) + 1 <= 20 ? '<div id="mpkbox">' + mymPickHtml((MY.streak || 0) + 1) + '</div>' : r.win ? '<div class="card"><h2>🔥 陣地取り</h2><p style="margin:0 0 10px;font-weight:700;color:var(--ok)">正解! すでに中華統一ずみです!</p>' + mymMapSvg(MY.streak || 0, MY.nm, -1) + '</div>' : '<div class="card"><h2>🔥 陣地取り</h2>' + (r.forfeit ? '<p style="margin:0 0 10px;font-weight:700;color:var(--bad)">😱 3回まけました。落とした ' + r.forfeit + ' か所を、すべて没収されました…</p>' : '<p style="margin:0 0 10px;font-weight:700;color:var(--bad)">まけました…(まけ ' + (r.losses || 0) + ' / 3)。あと ' + (3 - (r.losses || 0)) + '回まけると、落とした国を没収されます。</p>') + mymMapSvg(r.forfeit ? 0 : (MY.streak || 0), MY.nm, -1) + '</div>') : '') +
    '<button class="btn" id="mnx">次の事件へ</button><div style="height:10px"></div><button class="btn ghost" id="mrk">ランキングを見る</button>';
  var sPrev = MY.streak || 0;
  if (r.scored) { MY.streak = typeof r.streak === 'number' ? r.streak : (r.win ? Math.min(20, sPrev + 1) : sPrev); MY.losses = r.losses || 0; }
  if (r.scored && r.forfeit) mymCaps(0);
  sub('結果', h, 'mystery');
  mymBindPick(sPrev + 1);
  $('#mnx').onclick = startMystery; $('#mrk').onclick = function () { go('mystery'); };
}

/* ---------- 推理の画像(管理者) ---------- */
function imgAdminView() {
  sub('画像アップ', '<div class="skel" style="height:300px"></div>', 'officer');
  api('a_img_list').then(function (d) {
    var h = '<p class="muted" style="margin:0 4px 12px">登録した画像は、ゲーム中にランダムで表示されます。何も登録していないときは、標準の画像を使います。画像をタップすると、有効/無効を切り替えます。</p>';
    var hl = d.hundred || [];
    h += '<div class="card"><h2>🎮 100万円ゲーム: トップ画像</h2><div class="thumbs">' + hl.map(function (x) { return '<button data-id="' + esc(x.id) + '" aria-label="画像 タップで無効にする"><img src="' + esc(x.url) + '" alt="" referrerpolicy="no-referrer"></button>'; }).join('') + '</div><p class="muted" style="margin:6px 0 8px">' + hl.length + '枚(いちばん新しい1枚が表示されます。タップで無効にできます)</p><label class="sbtn" style="cursor:pointer">＋ 画像を追加<input type="file" accept="image/*" hidden data-p="100万円ゲーム" data-u="トップ"></label></div>';
    var dl = d.draw || [];
    h += '<div class="card"><h2>🎨 おえかきゲーム: トップ画像</h2><div class="thumbs">' + dl.map(function (x) { return '<button data-id="' + esc(x.id) + '" aria-label="画像 タップで無効にする"><img src="' + esc(x.url) + '" alt="" referrerpolicy="no-referrer"></button>'; }).join('') + '</div><p class="muted" style="margin:6px 0 8px">' + dl.length + '枚(いちばん新しい1枚が表示されます。タップで無効にできます)</p><label class="sbtn" style="cursor:pointer">＋ 画像を追加<input type="file" accept="image/*" hidden data-p="おえかきゲーム" data-u="トップ"></label></div>';
    var bs = d.busho || [];
    var hb = '<div class="card"><h2>🗺️ すごろく 国取り(中国): 武将の画像</h2><p class="muted" style="margin:0 0 6px">中国の陣地に立つ武将の画像です。登録がなければ標準の絵を使います。</p>' + bs.map(function (b) { return '<div style="margin-top:8px"><b>' + esc(b.name) + '</b> <span class="muted">' + b.list.length + '枚</span><div class="thumbs">' + b.list.map(function (x) { return '<button data-id="' + esc(x.id) + '" aria-label="画像 タップで無効にする"><img src="' + esc(x.url) + '" alt="" referrerpolicy="no-referrer"></button>'; }).join('') + '</div><label class="sbtn" style="cursor:pointer">＋ 画像を追加<input type="file" accept="image/*" hidden data-p="' + esc(b.name) + '" data-u="陣地"></label></div>'; }).join('') + '</div>';
    h += hb;
    d.people.forEach(function (p) {
      function sec(label, key, purpose) {
        var list = p[key];
        return '<div style="margin-top:8px"><b>' + label + '</b> <span class="muted">' + list.length + '枚' + (!list.length && p.defaults[key] ? '(標準の画像)' : '') + '</span><div class="thumbs">' + list.map(function (x) { return '<button data-id="' + esc(x.id) + '" aria-label="画像 タップで無効にする"><img src="' + esc(x.url) + '" alt="" referrerpolicy="no-referrer"></button>'; }).join('') +
          '</div><label class="sbtn" style="cursor:pointer">＋ 画像を追加<input type="file" accept="image/*" hidden data-p="' + esc(p.name) + '" data-u="' + purpose + '"></label></div>';
      }
      h += '<div class="card"><h2>' + esc(p.name) + (p.rare ? ' <span class="tg">レア編</span>' : '') + '</h2>' + sec('証言のときの画像', 'witness', '証言') + sec('犯人のときの画像', 'culprit', '犯人') + '</div>';
    });
    sub('画像アップ', h, 'officer');
    Array.prototype.forEach.call(document.querySelectorAll('.thumbs button'), function (b) { b.onclick = function () { cf('この画像を無効にします(ゲームで表示されなくなります)。よろしいですか?', function () { api('a_img_toggle', { id: b.dataset.id, enabled: false }).then(function () { toast('無効にしました'); imgAdminView(); }).catch(function (e) { toast(e.message); }); }); }; });
    Array.prototype.forEach.call(document.querySelectorAll('input[type=file]'), function (inp) {
      inp.onchange = function () {
        var f = inp.files && inp.files[0]; if (!f) return;
        toast('画像を縮小して送っています…');
        shrinkImage(f, 1200).then(function (data) { return api('a_img_add', { person: inp.dataset.p, purpose: inp.dataset.u, data: data }); })
          .then(function () { toast('追加しました'); imgAdminView(); }).catch(function (e) { toast(e.message || '追加できませんでした'); });
      };
    });
  }).catch(function (e) { offErr('画像アップ', e, 'officer'); });
}
function shrinkImage(file, max) {
  return new Promise(function (ok, ng) {
    var url = URL.createObjectURL(file), img = new Image();
    img.onload = function () {
      var k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = function () { URL.revokeObjectURL(url); ng(new Error('画像を読み込めませんでした。')); };
    img.src = url;
  });
}


/* ---------- 役員の予定 ---------- */
var SANS = ['参加', '不参加', '対象外'];
function schedWhen(e) { return (e.days === 0 ? '今日' : e.days === 1 ? '明日' : 'あと' + e.days + '日'); }
function schedCard(e, withWho) {
  var t = (e.start ? e.start + (e.end ? '〜' + e.end : '') : '時間未定');
  var h = '<div class="sch" data-eid="' + esc(e.id) + '"><div class="hd"><span class="dt">' + (+e.date.slice(5, 7)) + '月' + (+e.date.slice(8)) + '日(' + esc(e.dow) + ')</span><span>' + esc(t) + '</span>' + (e.lv ? '<span class="lvc ' + e.lv + '">' + schedWhen(e) + '</span>' : '') + '</div>' +
    '<div class="tt">' + esc(e.title) + '</div>' + (e.place ? '<div class="pl">' + esc(e.place) + '</div>' : '') + notesHtml(e) +
    '<div class="ans">' + SANS.map(function (a, i) { return '<button type="button" class="a' + i + (e.mine === a ? ' on' : '') + '" data-a="' + a + '" aria-pressed="' + (e.mine === a) + '">' + a + '</button>'; }).join('') + '</div>' +
    '<div class="cn">参加 ' + e.counts['参加'] + '・不参加 ' + e.counts['不参加'] + '・対象外 ' + e.counts['対象外'] + '・未回答 ' + e.counts['未回答'] + '</div>';
  h += '<details' + (withWho ? '' : '') + '><summary>だれが参加?</summary>' + ['参加', '不参加', '対象外', '未回答'].map(function (k) { return '<div class="nm"><b>' + k + '</b> ' + (e.names[k].length ? esc(e.names[k].join('、')) : '<span class="muted">なし</span>') + '</div>'; }).join('') + '</details>' + (isAdmin() ? '<button type="button" class="sbtn nadd" style="margin-top:8px">追記・ファイルを付ける</button>' : '') + '</div>';
  return h;
}
function notesHtml(e) {
  return (e.notes || []).map(function (n) {
    return '<div class="note" data-nid="' + esc(n.id) + '">' + (isAdmin() ? '<button type="button" class="nx">削除</button>' : '') + (n.head ? '<b>' + esc(n.head) + '</b>' : '') + (n.body ? '<div class="nb">' + linkify(n.body) + '</div>' : '') +
      (n.files || []).map(function (f) { return f.img ? '<a href="' + esc(f.view) + '" data-ext="1"><img src="' + esc(f.thumb) + '" alt="' + esc(f.name) + '" referrerpolicy="no-referrer"></a>' : '<a class="fl" href="' + esc(f.view) + '" data-ext="1">' + esc(f.name) + '</a>'; }).join('') +
      '<div class="by">' + esc(n.at) + ' ' + esc(n.by) + '</div></div>';
  }).join('');
}
function schedPut(box, ev) {
  if (!box.parentNode) box = document.querySelector('.sch[data-eid="' + ev.id + '"]');   // 画面が先に作り直されていたときは、いまの同じ予定を探す
  if (!box) return;
  var open = box.querySelector('details').open, tmp = document.createElement('div'); tmp.innerHTML = schedCard(ev, true); var nb = tmp.firstChild;
  if (open) nb.querySelector('details').open = true;
  var par = box.parentNode; par.replaceChild(nb, box); schedBind(par);
}
function readFileData(f) {
  if (/^image\//.test(f.type)) return shrinkImage(f, 1600);
  return new Promise(function (ok, ng) { if (f.size > 3000000) return ng(new Error('「' + f.name + '」は大きすぎます(3MBまで)')); var r = new FileReader(); r.onload = function () { ok(r.result); }; r.onerror = function () { ng(new Error('ファイルを読み込めませんでした')); }; r.readAsDataURL(f); });
}
function schedBind(root) {
  Array.prototype.forEach.call(root.querySelectorAll('.sch a[data-ext]'), function (a) { a.onclick = function (ev) { ev.preventDefault(); openExternal(a.href); }; });
  Array.prototype.forEach.call(root.querySelectorAll('.sch .nx'), function (b) {
    b.onclick = function () { cf('この追記を削除します。よろしいですか?', function () { var box = b.closest('.sch'); api('a_sched_note_delete', { noteId: b.closest('.note').dataset.nid }).then(function (r) { schedPut(box, r.event); toast('削除しました'); }).catch(function (e) { toast(e.message); }); }); };
  });
  Array.prototype.forEach.call(root.querySelectorAll('.sch .nadd'), function (b) {
    b.onclick = function () {
      var box = b.closest('.sch'); if (box.querySelector('.nform')) return;
      var f = document.createElement('div'); f.className = 'nform';
      f.innerHTML = '<input type="text" class="nh" maxlength="40" placeholder="見出し(例:集合時間変更)"><textarea class="nbd" rows="3" maxlength="1000" placeholder="本文(例:18時からになりました)"></textarea><label class="sbtn" style="cursor:pointer;margin-right:8px">写真・ファイルを選ぶ<input type="file" class="nf" multiple accept="image/*,.pdf,.docx,.xlsx" hidden></label><label class="sbtn" style="cursor:pointer;margin-right:8px">写真から文字にする<input type="file" class="nocr" accept="image/*" hidden></label><span class="small nfl"></span><div style="margin-top:8px;display:flex;gap:8px"><button type="button" class="sbtn nok">追記する</button><button type="button" class="sbtn nno">やめる</button></div>';
      b.parentNode.insertBefore(f, b); b.style.display = 'none';
      var inp = f.querySelector('.nf'); inp.onchange = function () { f.querySelector('.nfl').textContent = inp.files.length ? inp.files.length + '件選択中' : ''; };
      var oc = f.querySelector('.nocr'); oc.onchange = function () {
        var pic = oc.files && oc.files[0]; if (!pic) return; toast('写真を読み取っています…(30秒ほどかかります)');
        shrinkImage(pic, 1600).then(function (d) { return api('a_sched_ocr', { data: d, mode: 'note' }); })
          .then(function (r) { var t = f.querySelector('.nbd'); t.value = (t.value ? t.value + '\n' : '') + r.text; toast('文字にしました。まちがいを直してから追記してください'); })
          .catch(function (e) { toast(e.message || '読み取れませんでした'); }).then(function () { oc.value = ''; });
      };
      f.querySelector('.nno').onclick = function () { f.parentNode.removeChild(f); b.style.display = ''; };
      f.querySelector('.nok').onclick = function () {
        var ok = f.querySelector('.nok'); ok.disabled = true; var files = Array.prototype.slice.call(inp.files, 0, 5); if (files.length) toast('ファイルを送っています…');
        files.reduce(function (pr, file) { return pr.then(function (acc) { return readFileData(file).then(function (d) { return api('a_sched_file', { name: file.name, data: d }); }).then(function (x) { acc.push(x); return acc; }); }); }, Promise.resolve([]))
          .then(function (fs) { return api('a_sched_note_add', { id: box.dataset.eid, head: f.querySelector('.nh').value, body: f.querySelector('.nbd').value, files: fs }); })
          .then(function (r) { schedPut(box, r.event); toast('追記しました'); }).catch(function (e) { ok.disabled = false; toast(e.message); });
      };
    };
  });
  Array.prototype.forEach.call(root.querySelectorAll('.sch .ans button'), function (b) {
    b.onclick = function () {
      var box = b.closest('.sch'), id = box.dataset.eid, was = b.classList.contains('on');
      if (box.dataset.busy) return; box.dataset.busy = '1';
      api('o_sched_answer', { id: id, answer: was ? '' : b.dataset.a }).then(function (r) {
        schedPut(box, r.event); refreshBadges(); toast(was ? '回答を取り消しました' : '「' + b.dataset.a + '」で回答しました');
      }).catch(function (e) { delete box.dataset.busy; toast(e.message); });
    };
  });
}
function schedView() {
  sub('役員の予定', '<div class="skel" style="height:220px"></div>', 'officer');
  api('o_sched_list').then(function (d) {
    var h = '<p class="muted" style="margin:0 4px 8px">役員・管理者だけに表示されます。3日以内の予定は、色つきのバッジでお知らせします(緑=3日前・黄=2日前・赤=前日と当日)。</p>';
    h += d.events.length ? d.events.map(function (e) { return schedCard(e, true); }).join('') : '<div class="card"><p class="muted" style="margin:0">これからの予定は、まだ登録されていません。</p></div>';
    if (d.admin) h += '<button class="sbtn" id="sgo" style="margin-top:8px">予定を登録・削除する</button>';
    sub('役員の予定', h, 'officer'); schedBind(document);
    if (d.admin) $('#sgo').onclick = function () { go('a_sched'); };
  }).catch(function (e) { sub('役員の予定', errCard(e), 'officer'); });
}
var SF = { id: '', date: '', start: '', end: '', title: '', place: '', tags: [], memo: '', ym: '', officers: [] };
function sfToday() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function sfReset(ev) {
  SF.id = ev ? ev.id : ''; SF.date = ev ? ev.date : ''; SF.start = ev ? ev.start || '' : ''; SF.end = ev ? ev.end || '' : ''; SF.title = ev ? ev.title || '' : ''; SF.place = ev ? ev.place || '' : ''; SF.tags = ev ? (ev.tags || []).slice() : []; SF.memo = ev ? ev.memo || '' : '';
  SF.ym = (SF.date || sfToday()).slice(0, 7);
}
function sfCalHtml() {
  var p = SF.ym.split('-'), y = +p[0], m = +p[1], first = new Date(y, m - 1, 1).getDay(), n = new Date(y, m, 0).getDate(), t = sfToday(), h = '<div class="sfch"><button type="button" class="sbtn" id="sfpv" aria-label="前の月">＜</button><b>' + y + '年' + m + '月</b><button type="button" class="sbtn" id="sfnx" aria-label="次の月">＞</button></div><div class="sfg">';
  ['日', '月', '火', '水', '木', '金', '土'].forEach(function (w, i) { h += '<span class="sfw' + (i === 0 ? ' su' : i === 6 ? ' sa' : '') + '">' + w + '</span>'; });
  for (var k = 0; k < first; k++) h += '<span></span>';
  for (var d = 1; d <= n; d++) { var ds = y + '-' + ('0' + m).slice(-2) + '-' + ('0' + d).slice(-2); h += '<button type="button" class="sfd' + (ds === SF.date ? ' on' : '') + (ds === t ? ' td' : '') + '" data-d="' + ds + '" aria-pressed="' + (ds === SF.date) + '">' + d + '</button>'; }
  return h + '</div><p class="small" style="margin:6px 2px 0">選んだ日: <b id="sfsel">' + (SF.date ? (+SF.date.slice(5, 7)) + '月' + (+SF.date.slice(8)) + '日(' + esc(dowJs(SF.date)) + ')' : 'まだ選んでいません') + '</b></p>';
}
function sfRead() {
  if (!$('#sft')) return;
  SF.start = $('#sfs').value; SF.end = $('#sfe').value; SF.title = $('#sft').value; SF.place = $('#sfp').value; SF.memo = $('#sfm').value;
}
function sfFormHtml() {
  return '<div class="card" id="sfc"><h2>' + (SF.id ? '予定を直す' : '予定を入れる') + '</h2><p class="muted" style="margin:0 0 10px">質問に答えてください。わからないところは、空のままでもかまいません。(日付と内容だけは必要です)</p>' +
    '<div class="sfq">① いつですか?</div><div id="sfcal">' + sfCalHtml() + '</div>' +
    '<div class="sfrow"><label>開始<input type="time" id="sfs" value="' + esc(SF.start) + '"></label><label>終了<input type="time" id="sfe" value="' + esc(SF.end) + '"></label></div>' +
    '<div class="sfq">② 内容を教えてください</div><input type="text" id="sft" maxlength="60" value="' + esc(SF.title) + '" placeholder="例: 役員会 第一回" style="width:100%">' +
    '<div class="sfq">③ 開催場所(待ち合わせ)はどこですか?</div><input type="text" id="sfp" maxlength="60" value="' + esc(SF.place) + '" placeholder="例: 第1・第2集会室" style="width:100%">' +
    '<div class="sfq">④ 該当する人を選んでください(またはテキスト入力)</div>' +
    '<p class="small" style="margin:0 0 6px">選んだ人には、開催の3週間前から、ホームで「出席できますか?」とたずねます。</p>' +
    '<div class="chips" id="sfo">' + (SF.officers.length ? SF.officers.map(function (o) { return '<button type="button" class="sfo" data-id="' + esc(o.id) + '" aria-pressed="' + (SF.tags.indexOf(o.id) >= 0) + '">' + esc(o.name) + (o.job ? '<small> ' + esc(o.job) + '</small>' : '') + '</button>'; }).join('') : '<span class="small">選べる役員がいません</span>') + '</div>' +
    '<div style="display:flex;gap:8px;margin:6px 0"><button type="button" class="sbtn" id="sfall">全員を選ぶ</button><button type="button" class="sbtn" id="sfnone">選びなおす</button></div>' +
    '<input type="text" id="sfm" maxlength="200" value="' + esc(SF.memo) + '" placeholder="文字で入れる(例: 会長・副会長・防犯部)" style="width:100%">' +
    '<div class="sfq">⑤ 写真・PDFから入れる(スクショもOK)</div><label class="sbtn" style="cursor:pointer;margin:0;display:inline-block">写真・PDFをえらぶ<input type="file" id="sfile" accept="image/*,application/pdf" hidden></label>' +
    '<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn" id="sfsave" style="flex:1">' + (SF.id ? '直して保存する' : '登録する') + '</button>' + (SF.id ? '<button class="sbtn" id="sfcancel">やめる</button>' : '') + '</div></div>' +
    '<details class="card" style="margin-top:0"><summary style="cursor:pointer;font-weight:700">まとめて貼り付けて入れる(エクセルなど)</summary><p class="muted" style="margin:8px 0">1行に1つの予定を書きます。<br>例:2027年4月26日(月) 17:00〜21:00 役員会 第一回 第1・第2集会室</p><textarea id="sx" rows="6" style="width:100%" placeholder="ここに貼り付け"></textarea><div style="margin-top:8px"><button class="sbtn" id="sparse">確認する</button></div><div id="spv"></div></details>';
}
function schedAdminView(keep) {
  var items = [];
  sub('予定の登録', '<div class="skel" style="height:260px"></div>', 'officer');
  Promise.all([api('o_sched_list'), api('a_sched_get', {})]).then(function (rs) {
    var d = rs[0]; SF.officers = rs[1].officers || [];
    if (!keep) sfReset(null);
    var h = sfFormHtml() +
      '<div class="card"><h2>登録ずみの予定(これから)</h2>' + (d.events.length ? d.events.map(function (e) {
        return '<div class="pvrow"><div style="flex:1"><b>' + (+e.date.slice(5, 7)) + '/' + (+e.date.slice(8)) + '(' + esc(e.dow) + ')</b> ' + esc(e.start || '') + (e.end ? '〜' + esc(e.end) : '') + '<br>' + esc(e.title) + (e.place ? ' <span class="muted">' + esc(e.place) + '</span>' : '') + '</div><div style="display:flex;gap:6px;flex-shrink:0"><button class="sbtn sfed" data-id="' + esc(e.id) + '">編集</button><button class="x" data-id="' + esc(e.id) + '">削除</button></div></div>';
      }).join('') : '<p class="muted" style="margin:0">なし</p>') + '</div>';
    sub('予定の登録', h, 'officer');
    function bindCal() {
      $('#sfcal').innerHTML = sfCalHtml();
      function mv(dm) { var p = SF.ym.split('-'), dt = new Date(+p[0], +p[1] - 1 + dm, 1); SF.ym = dt.getFullYear() + '-' + ('0' + (dt.getMonth() + 1)).slice(-2); bindCal(); }
      $('#sfpv').onclick = function () { mv(-1); }; $('#sfnx').onclick = function () { mv(1); };
      Array.prototype.forEach.call(document.querySelectorAll('.sfd'), function (b) { b.onclick = function () { SF.date = b.dataset.d; bindCal(); }; });
    }
    bindCal();
    Array.prototype.forEach.call(document.querySelectorAll('.sfo'), function (b) { b.onclick = function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); var i = SF.tags.indexOf(b.dataset.id); if (on && i < 0) SF.tags.push(b.dataset.id); if (!on && i >= 0) SF.tags.splice(i, 1); }; });
    $('#sfall').onclick = function () { SF.tags = SF.officers.map(function (o) { return o.id; }); Array.prototype.forEach.call(document.querySelectorAll('.sfo'), function (b) { b.setAttribute('aria-pressed', 'true'); }); };
    $('#sfnone').onclick = function () { SF.tags = []; Array.prototype.forEach.call(document.querySelectorAll('.sfo'), function (b) { b.setAttribute('aria-pressed', 'false'); }); };
    $('#sfsave').onclick = function () {
      sfRead(); if (!SF.date) return toast('「いつですか?」の日付を選んでください'); if (!SF.title.trim()) return toast('「内容」を入れてください');
      var b = $('#sfsave'); b.disabled = true;
      var body = { date: SF.date, start: SF.start, end: SF.end, title: SF.title.trim(), place: SF.place.trim(), memo: SF.memo.trim(), tags: SF.tags };
      var pr = SF.id ? api('a_sched_update', Object.assign({ id: SF.id }, body)).then(function () { toast('直しました'); }) : api('a_sched_save', { items: [body] }).then(function (r) { toast(r.added ? '登録しました' : '同じ予定がすでにあります(新しくは作っていません)'); });
      pr.then(function () { schedAdminView(); }).catch(function (e) { b.disabled = false; toast(e.message); });
    };
    if ($('#sfcancel')) $('#sfcancel').onclick = function () { schedAdminView(); };
    function drawPv(bad) {
      $('#spv').innerHTML = (items.length ? '<h2 style="margin:14px 0 4px">この内容で登録します(' + items.length + '件)</h2>' + items.map(function (x, i) {
        return '<div class="pvrow"><div style="flex:1"><b>' + (+x.date.slice(5, 7)) + '/' + (+x.date.slice(8)) + '(' + esc(dowJs(x.date)) + ')</b> ' + esc(x.start || '時間未定') + (x.end ? '〜' + esc(x.end) : '') + '<br>' + esc(x.title) + (x.place ? ' <span class="muted">' + esc(x.place) + '</span>' : '') + (x.memo ? '<br><span class="small" style="color:var(--navy)">備考あり(' + x.memo.length + '文字)</span>' : '') + '</div><button class="x" data-i="' + i + '">除く</button></div>';
      }).join('') + '<button class="btn" id="ssave" style="margin-top:10px">登録する</button>' : '') +
        (bad && bad.length ? '<p class="small" style="color:var(--bad)">読み取れなかった行:<br>' + bad.map(esc).join('<br>') + '</p>' : '') + (!items.length && !(bad && bad.length) ? '<p class="muted">予定が見つかりませんでした。</p>' : '');
      Array.prototype.forEach.call($('#spv').querySelectorAll('.x'), function (b) { b.onclick = function () { items.splice(+b.dataset.i, 1); drawPv(bad); }; });
      if ($('#ssave')) $('#ssave').onclick = function () {
        var b = $('#ssave'); b.disabled = true;
        api('a_sched_save', { items: items }).then(function (r) { toast(r.added + '件を登録しました' + (r.skipped ? '(同じ予定' + r.skipped + '件は新しく作らず)' : '') + (r.noted ? ' 備考' + r.noted + '件を追記' : '')); schedAdminView(); }).catch(function (e) { b.disabled = false; toast(e.message); });
      };
    }
    $('#sparse').onclick = function () {
      api('a_sched_parse', { text: $('#sx').value }).then(function (r) { items = r.items; drawPv(r.bad); }).catch(function (e) { toast(e.message); });
    };
    $('#sfile').onchange = function () {
      var f = this.files && this.files[0]; if (!f) return; var inp = this;
      toast('読み取っています…(30秒ほどかかります)');
      var rd = /^image\//.test(f.type) ? shrinkImage(f, 1600) : (f.type === 'application/pdf' ? (f.size > 2800000 ? Promise.reject(new Error('PDFが大きすぎます(2.8MBまで)')) : readFileData(f)) : Promise.reject(new Error('写真かPDFを選んでください')));
      rd.then(function (data) { return api('a_sched_ocr', { data: data, mode: 'sched' }); })
        .then(function (r) { return api('a_sched_parse', { text: r.text }).then(function (p) { return { p: p, via: r.via, text: r.text }; }); })
        .then(function (o) {
          sfRead(); var it = o.p.items || [];
          if (it.length === 1) { var x = it[0]; SF.date = x.date; SF.ym = x.date.slice(0, 7); SF.start = x.start || ''; SF.end = x.end || ''; SF.title = x.title || ''; SF.place = x.place || ''; if (x.memo) SF.memo = x.memo; $('#sfs').value = SF.start; $('#sfe').value = SF.end; $('#sft').value = SF.title; $('#sfp').value = SF.place; $('#sfm').value = SF.memo; $('#sfcal').innerHTML = ''; var bc = document.querySelectorAll('.sfd'); bindCal(); toast('読み取りました' + (o.via === 'drive' ? '(ざっくりです)' : '') + '。内容を確認して「登録する」を押してください'); }
          else if (it.length > 1) { items = it; $('#sx').value = o.text; document.querySelector('details.card').open = true; drawPv(o.p.bad); toast(it.length + '件見つかりました。下で確認して「登録する」を押してください'); }
          else { $('#sx').value = o.text; document.querySelector('details.card').open = true; toast('予定として読み取れませんでした。下の文字を直して「確認する」を押してください'); }
        })
        .catch(function (e) { toast(e.message || '読み取れませんでした'); }).then(function () { inp.value = ''; });
    };
    Array.prototype.forEach.call(document.querySelectorAll('.pvrow .sfed'), function (b) {
      b.onclick = function () {
        b.disabled = true;
        api('a_sched_get', { id: b.dataset.id }).then(function (r) { sfReset(r.event); schedAdminView(true); setTimeout(function () { var c = $('#sfc'); if (c && c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 400); }).catch(function (e) { b.disabled = false; toast(e.message); });
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll('.pvrow .x[data-id]'), function (b) {
      b.onclick = function () { cf('この予定を削除します(回答も消えます)。よろしいですか?', function () { api('a_sched_delete', { id: b.dataset.id }).then(function () { toast('削除しました'); schedAdminView(); }).catch(function (e) { toast(e.message); }); }); };
    });
  }).catch(function (e) { sub('予定の登録', errCard(e), 'officer'); });
}

/* ---------- 総会: 事業報告・事業計画 ---------- */
var RP = { dept: '', year: null, kind: '報告', data: null, edit: null };
function reiwaY(y) { return '令和' + y + '年度'; }
function rpLabel() { var y = RP.data ? RP.data.year : RP.year; return RP.kind === '報告' ? reiwaY(y - 2019) + ' 事業報告' : reiwaY(y - 2018) + ' 事業計画'; }
function lsGet(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 記憶できなくてもよい */ } }
function reportView() {
  sub('事業報告・計画', '<div class="skel" style="height:240px"></div>', 'officer');
  RP.year = null; RP.seeded = {};   // 総会の年は、今日の日付から自動で決まる(選ばない)。開くたびに、管理者があとから足したカードも取り込む
  api('o_report_list', {}).then(function (d) { RP.data = d; RP.year = d.year; reportDraw(); }).catch(function (e) { sub('事業報告・計画', errCard(e), 'officer'); });
}
var RP_MODE = { '町会長業務': 'check', '防災部': 'check', '施設部': 'check', '防犯部': 'tally', '事業部': 'event', '庶務部': 'note', 'その他': 'event' };
RP.seeded = {}; RP.editing = {};
function repSlash(v) { return String(v || '').replace(/-/g, '/'); }
function repDash(v) { var m = String(v || '').match(/^(\d{4})\D(\d{1,2})\D(\d{1,2})$/); return m ? m[1] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[3]).slice(-2) : ''; }
function repBind(d) {
  var save = function (id, patch, el) {
    patch.year = d.year; patch.id = id;
    api('o_report_fill', patch).then(function (r) { RP.data = r; d = r; toast('保存しました'); }).catch(function (e) { toast(e.message); if (el && el.type === 'checkbox') el.checked = !el.checked; });
  };
  Array.prototype.forEach.call(document.querySelectorAll('.rpc'), function (card) {
    var dep = card.dataset.dept;
    var rowId = function (el) { var r = el.closest('[data-id]'); return r ? r.dataset.id : ''; };
    Array.prototype.forEach.call(card.querySelectorAll('.rk'), function (c) { c.onchange = function () { save(rowId(c), { checked: c.checked ? '1' : '' }, c); }; });
    Array.prototype.forEach.call(card.querySelectorAll('.rt'), function (c) { c.onchange = function () { save(rowId(c), { content: c.value }); }; });
    Array.prototype.forEach.call(card.querySelectorAll('.dd'), function (c) { c.onchange = function () { save(rowId(c), { date: repSlash(c.value) }); }; });
    Array.prototype.forEach.call(card.querySelectorAll('.pp'), function (c) { c.onchange = function () { save(rowId(c), { people: c.value }); }; });
    Array.prototype.forEach.call(card.querySelectorAll('.cc'), function (c) { c.onchange = function () { save(rowId(c), { count: c.value }); }; });
    Array.prototype.forEach.call(card.querySelectorAll('.nt'), function (c) { c.onchange = function () { save(rowId(c), { note: c.value }); }; });
    var refresh = function (r, msg) { RP.data = r; reportDraw(); if (msg) toast(msg); };
    var rowsOf = function (c) { return d.items.filter(function (i) { return i.kind === '報告' && i.dept === dep && i.content === c; }); };
    Array.prototype.forEach.call(card.querySelectorAll('.x[data-a=excl]'), function (b) {
      b.onclick = function () { api('o_report_fill', { year: d.year, id: rowId(b), excluded: b.dataset.on === '1' ? '1' : '' }).then(function (r) { refresh(r, b.dataset.on === '1' ? '今回は対象外にしました(報告書に載りません)' : '戻しました'); }).catch(function (e) { toast(e.message); }); };
    });
    Array.prototype.forEach.call(card.querySelectorAll('.x[data-a=gexcl]'), function (b) {
      b.onclick = function () { var on = b.dataset.on === '1', ch = Promise.resolve(), last; rowsOf(b.dataset.c).forEach(function (i) { ch = ch.then(function () { return api('o_report_fill', { year: d.year, id: i.id, excluded: on ? '1' : '' }); }).then(function (r) { last = r; }); }); ch.then(function () { if (last) refresh(last, on ? '今回は対象外にしました(報告書に載りません)' : '戻しました'); }).catch(function (e) { toast(e.message); }); };
    });
    Array.prototype.forEach.call(card.querySelectorAll('.x[data-a=gdel]'), function (b) {
      b.onclick = function () {
        var tpl = b.dataset.tpl === '1', rows = rowsOf(b.dataset.c).slice().sort(function (x, y) { return (x.person === '追加') - (y.person === '追加'); });
        cf(tpl ? '「' + b.dataset.c.slice(0, 20) + '」を、報告書から削除します。次回以降も出ません。よろしいですか?(今回だけ外すなら「今回は対象外」を使ってください)' : 'この項目を削除します。よろしいですか?', function () {
          var ch = Promise.resolve(), last; rows.forEach(function (i) { ch = ch.then(function () { return api('o_report_delete', { year: d.year, id: i.id }); }).then(function (r) { last = r; }); });
          ch.then(function () { if (last) refresh(last, '削除しました'); }).catch(function (e) { toast(e.message); });
        });
      };
    });
    Array.prototype.forEach.call(card.querySelectorAll('.x[data-a=del]'), function (b) {
      b.onclick = function () { var id = rowId(b); cf(b.dataset.tpl === '1' ? 'この項目を、報告書から削除します。次回以降も出ません。よろしいですか?(今回だけ外すなら「今回は対象外」を使ってください)' : 'この項目を削除します。よろしいですか?', function () { api('o_report_delete', { year: d.year, id: id }).then(function (r) { RP.data = r; reportDraw(); toast('削除しました'); }).catch(function (e) { toast(e.message); }); }); };
    });
    var add = function (content, type, person, extra) {
      var p = { year: d.year, kind: '報告', dept: dep, type: type, person: person || '追加', content: content, date: '', count: '', people: '', note: '' }; for (var k in (extra || {})) p[k] = extra[k];
      return api('o_report_save', p).then(function (r) { RP.data = r; reportDraw(); toast('追加しました'); }).catch(function (e) { toast(e.message); });
    };
    Array.prototype.forEach.call(card.querySelectorAll('.aok'), function (b) {
      b.onclick = function () {
        var inp = b.parentNode.querySelector('.ain'), v = inp.value.trim(), x = b.dataset.x || ''; if (!v) { toast('内容を入れてください'); return; }
        if (x.indexOf('text:') === 0) add(v, 'text', x.slice(5)); else add(v, x, '追加', x === 'check' ? { checked: '1' } : {});
      };
    });
    Array.prototype.forEach.call(card.querySelectorAll('.ad'), function (b) { b.onclick = function () { add(b.dataset.c, 'event', '追加'); }; });
  });
}
function repMine(d) { return d.myDepts && d.myDepts.length ? d.myDepts : (d.myDept ? [d.myDept] : []); }
function repScopeDept(d) { if (!d.admin) { var mm = repMine(d); return mm.indexOf(RP.dept) >= 0 ? RP.dept : (mm[0] || ''); } var pick = lsGet('rpShow') || d.myDept || ''; return pick && pick !== '*' ? pick : ''; }
function repTimeLabel(t) { return t ? String(t).slice(5, 16).replace('-', '/') : ''; }
/** ①事業報告 → ②事業計画 → ③提出 の進み具合 */
/** 兼部の人: 部を切り替えるボタン。部ごとに「提出」して完了にする */
function repMineTabs(d) {
  var mm = repMine(d); if (d.admin || mm.length < 2) return '';
  var left = mm.filter(function (k) { var sb = (d.subs || {})[k]; return !(sb && !sb.dirty); });
  return '<div class="card rpmine" style="padding:10px"><div class="muted" style="font-size:12.5px;margin:0 0 6px">兼部のため、部ごとに「提出」して完了します。</div><div style="display:flex;gap:6px;flex-wrap:wrap">' + mm.map(function (k) {
    var sb = (d.subs || {})[k], done = sb && !sb.dirty, on = k === repScopeDept(d);
    return '<button type="button" data-d="' + esc(k) + '" style="flex:1;min-width:30%;padding:10px 6px;border-radius:12px;font:inherit;font-weight:700;border:1.5px solid ' + (on ? 'var(--brand,#06c755)' : '#cfd6dd') + ';background:' + (on ? 'var(--brand,#06c755)' : '#fff') + ';color:' + (on ? '#fff' : '#333') + '">' + esc(k) + '<br><small style="font-weight:400">' + (done ? '✓ 提出済み' : '未提出') + '</small></button>';
  }).join('') + '</div>' + (left.length ? '<div class="muted" style="font-size:12.5px;margin-top:6px">まだ提出していない部: ' + esc(left.join('・')) + '</div>' : '<div style="font-size:13px;margin-top:6px;color:var(--brand,#06c755);font-weight:700">すべての部を提出しました。ありがとうございました。</div>') + '</div>';
}
function repFlowHtml(d, dep) {
  var pg = (d.prog || {})[dep] || { reportTotal: 0, unanswered: 0, planCount: 0, reportOk: false, planOk: false }, sb = (d.subs || {})[dep];
  var started = (pg.reportTotal - pg.unanswered) > 0 || pg.planCount > 0 || !!pg.noneR || !!pg.noneP;
  var s3 = sb ? (sb.dirty ? '提出済(提出後に修正あり)' : '提出済 ' + repTimeLabel(sb.at)) : (started ? '途中保存中' : '未提出');
  var cur = RP.kind === '報告' ? 1 : (pg.planOk && pg.reportOk ? 3 : 2);
  var badge = '<i class="here">イマココ</i>';
  return '<div class="rpflow"><div class="st ' + (pg.reportOk ? 'ok ' : '') + (cur === 1 ? 'now' : '') + '">' + (cur === 1 ? badge : '') + '<b>① 事業報告</b>' + (pg.reportOk ? (pg.reportTotal ? '入力済み' : '項目なし') : pg.unanswered + '件 未提出') + '</div><span class="ar">▶</span>' +
    '<div class="st ' + (pg.planOk ? 'ok ' : '') + (cur === 2 ? 'now' : '') + '">' + (cur === 2 ? badge : '') + '<b>② 事業計画</b>' + (pg.planOk ? (pg.planCount ? pg.planCount + '件' : '項目なし') : '未登録') + '</div><span class="ar">▶</span>' +
    '<div class="st ' + (sb && !sb.dirty ? 'ok ' : '') + (cur === 3 ? 'now' : '') + '">' + (cur === 3 ? badge : '') + '<b>③ 提出</b>' + esc(s3) + '</div></div>';
}
/** その部に確認する項目が1つもないとき(施設部・その他など)のチェック。入れると、そのまま次へ(完了)に進める */
function repNoneHtml(d, dep, rep) {
  var pg = (d.prog || {})[dep] || {}, n = rep ? pg.reportTotal : pg.planCount, auto = rep ? pg.autoR : pg.autoP;
  if (n || auto || !d.canEdit) return '';
  var on = rep ? pg.noneR : pg.noneP;
  return '<label class="cx rpnone" style="display:flex;margin:0 0 8px;padding:10px;border:1.5px solid #cfd6dd;border-radius:12px;background:#fff"><input type="checkbox" id="rpnone"' + (on ? ' checked' : '') + '> ' + (rep ? '確認する項目なしのまま次へ' : '確認する項目なしのまま完了') + '</label>';
}
function repNextHtml(d, dep) {
  var pg = (d.prog || {})[dep] || {};
  return '<div class="rpnext">' + repNoneHtml(d, dep, true) + '<button class="rpyel" id="rpgoplan"' + (pg.reportOk ? '' : ' disabled') + '>次へ(事業報告完了) ▶</button><button class="rptmp" id="rpsave" type="button">一時保存</button>' +
    '<div class="why">' + (pg.reportOk ? '次は、来年度の計画を登録します(今年の報告をもとに下書きができます)。' : (pg.reportTotal ? '「実施済」か「やらない」にしていない項目が ' + pg.unanswered + ' 件あります。' : '事業報告の項目がありません。「確認する項目なしのまま次へ」にチェックすると進めます。')) + '</div></div>';
}
function repNoneBind(d, sd) {
  if (!$('#rpnone')) return;
  $('#rpnone').onchange = function () { var c = this; c.disabled = true; api('o_report_none', { year: d.year, dept: sd, kind: RP.kind, on: c.checked }).then(function (r) { RP.data = r; reportDraw(); }).catch(function (e) { c.disabled = false; c.checked = !c.checked; toast(e.message); }); };
}
function repSubmitHtml(d, dep) {
  var pg = (d.prog || {})[dep] || {}, sb = (d.subs || {})[dep], ok = pg.reportOk && pg.planOk;
  var why = !pg.reportOk ? '事業報告に、まだ入力していない項目があります。' : !pg.planOk ? '事業計画を登録すると、提出できます(項目がなければ「確認する項目なしのまま完了」にチェック)。' : '';
  return '<div class="rpsubm' + (sb && !sb.dirty ? ' done' : '') + '"><b>提出</b>' + repNoneHtml(d, dep, false) + (sb ? '<div style="margin:4px 0">' + (sb.dirty ? '提出後に修正があります。再提出すると、管理システムに反映されます。' : '提出済みです(' + esc(sb.at) + ' ' + esc(sb.by) + ')。') + 'あとから直して、再提出もできます。</div>' : '<div style="margin:4px 0">報告と計画がそろうと提出できます。入力した内容は、そのつど自動で保存されています(途中でやめても、続きから再開できます)。</div>') +
    '<button class="btn" id="rpsubmit"' + (ok && (!sb || sb.dirty) ? '' : ' disabled') + ' style="margin-top:6px">' + (sb ? (sb.dirty ? '修正を再提出する' : '提出済み') : '提出する') + '</button>' +
    '<button class="sbtn" id="rpsave" style="margin-top:6px;width:100%">一時保存</button>' + (why ? '<div class="why">' + esc(why) + '</div>' : '') + '</div>';
}
function repBindBottom(d, sd, rep) {
  repNoneBind(d, sd);
  if ($('#rpgoplan')) $('#rpgoplan').onclick = function () { var b = this; b.disabled = true; api('o_report_plan_seed', { year: d.year, dept: sd }).then(function (r) { RP.data = r; RP.kind = '計画'; reportDraw(); window.scrollTo(0, 0); toast(r.seeded ? '今年の報告をもとに、計画の下書きを入れました。時期などを入れてください' : '事業計画の登録へ進みました'); }).catch(function (e) { b.disabled = false; toast(e.message); }); };
  if ($('#rpsubmit')) $('#rpsubmit').onclick = function () { var b = this; b.disabled = true; api('o_report_submit', { year: d.year, dept: sd }).then(function (r) { RP.data = r; reportDraw(); window.scrollTo(0, 0); toast('提出しました。管理システムに届きました'); }).catch(function (e) { b.disabled = false; toast(e.message); }); };
  if ($('#rpsave')) $('#rpsave').onclick = function () { toast('一時保存しました。続きは、いつでもここから再開できます'); setTimeout(function () { go('home'); }, 400); };
}
/** 入力のたびに、上の進み具合と下のボタンだけを新しくする(入力中の欄を消さないため) */
function repRefreshFlow(r) {
  RP.data = r; var d = r, sd = repScopeDept(d), rep = RP.kind === '報告';
  var fb = $('.rpflow'); if (fb && sd) { var tmp = document.createElement('div'); tmp.innerHTML = repFlowHtml(d, sd); fb.parentNode.replaceChild(tmp.firstChild, fb); }
  var bt = $('#rpbottom'); if (bt && sd && d.canEdit) { bt.innerHTML = rep ? repNextHtml(d, sd) : repSubmitHtml(d, sd); repBindBottom(d, sd, rep); }
}
var RP_FLAB = { date: ['開催日', '例: 5/3・5/10 ／ 通年', ''], count: ['開催回数', '例: 3 ／ 年6回×2(場所名)', '回'], people: ['参加人数', '', '人'], note: ['備考', '', ''] };
/** 防災部・防災会: もう片方が先に回答した(または片方だけのタグの)項目は、ここには出ない。そのことを赤い枠で知らせる */
/** 各カードの「実施済(計画は実施予定)」「やらない」のチェック。どちらかにチェックが入ればそのカードは対応済 */
function repCheckRow(i, rep, ro) {
  var dis = ro ? ' disabled' : '';
  return '<div class="cxrow"><label class="cx"><input type="checkbox" data-w="done"' + (i.checked ? ' checked' : '') + dis + '> ' + (rep ? '実施済' : '実施予定') + '</label><label class="cx skip"><input type="checkbox" data-w="skip"' + (i.excluded ? ' checked' : '') + dis + '> やらない</label></div>';
}
var PT_LABEL = { '共通防災部': '共通業務(防災部)', '共通防災会': '共通業務(防災会)', '単独防災部': '単独業務(防災部)', '単独防災会': '単独業務(防災会)', '両方': '防災部/防災会' };
function repPoolBadge(dep, i) {   // 防災部・防災会のカードに、区分を小さく出す
  if (dep !== '防災部' || !i.ptag || !PT_LABEL[i.ptag]) return '';
  return ' <span class="ptb">' + esc(PT_LABEL[i.ptag] + (i.ptag === '両方' && i.claim ? '・' + i.claim + 'の分' : '')) + '</span>';
}
function repPoolGrey(dep, d, rep) {   // 相手の部(防災部と防災会)で入力するカードは、グレーで見るだけ+赤い枠の案内
  if (dep !== '防災部' || !(d.poolOther || []).length) return '';
  var kind = rep ? '報告' : '計画';
  return d.poolOther.filter(function (x) { return x.kind === kind && x.side; }).map(function (x) {
    return '<div class="fc poolg" aria-disabled="true"><div class="gt">' + esc(String(x.content).replace(/\s*\n\s*/g, ' ')) + '</div><div class="poolnote">このカードは' + esc(x.side) + 'で入力します</div></div>';
  }).join('');
}
/** カードに「欄を足す」: 管理者がONにしていない欄(開催日・回数・人数・備考)を、担当者がこのカードだけに足せる */
function repAddFieldHtml(i, f, ro, rep) {
  if (ro || i.excluded) return '';
  var miss = ['date', 'count', 'people', 'note'].filter(function (k) { return f.indexOf(k) < 0; }); if (!miss.length) return '';
  var nm = { date: rep ? '日付' : '時期', count: '回数', people: '人数', note: '備考' };
  return '<div class="fadd"><button type="button" class="fadd-t" title="入力する欄を足します">＋ 入力欄を足す</button><span class="fadd-l" style="display:none">' + miss.map(function (k) { return '<button type="button" data-f="' + k + '">' + nm[k] + '</button>'; }).join('') + '</span></div>';
}
/** カードの1つの欄。入っている値は文字で表示して、横に ✏(編集)。空の欄は、そのまま入力できる。edit=true なら入力欄 */
function repRowHtml(i, k, rep, ro, edit) {
  var lab = RP_FLAB[k], v = k === 'date' ? i.date : k === 'count' ? i.count : k === 'people' ? i.people : i.note, has = String(v || '').trim() !== '';
  var name = !rep && k === 'date' ? '時期' : (k === 'count' && i.unit ? '数' : lab[0]), lock = ro || i.excluded;
  if (has && !edit) return '<div class="fr pv" data-k="' + k + '"><label>' + name + '</label><div class="pvt">' + esc(v) + '</div>' + (lock ? '' : '<button type="button" class="ped" data-a="fedit" data-k="' + k + '" title="編集">✏️</button>') + '</div>';
  var dis = lock ? ' disabled' : '', ok = has && !lock ? '<button type="button" class="ped fok" data-a="fok" title="入力を終わる">✓</button>' : '';
  if (k === 'count' && i.unit) {   // 数字だけ入れるカード(単位は管理者が決める)
    var nv = String(v || '').replace(i.unit, '').trim();
    return '<div class="fr" data-k="count"><label>数</label><input type="text" class="fi fu" data-k="count" data-unit="' + esc(i.unit) + '" inputmode="numeric" maxlength="12" placeholder="数字だけ入れてください" value="' + esc(nv) + '"' + dis + '><span class="u">' + esc(i.unit) + '</span>' + ok + '</div>';
  }
  return '<div class="fr" data-k="' + k + '"><label>' + name + '</label><input type="text" class="fi" data-k="' + k + '" maxlength="' + (k === 'note' ? 300 : k === 'date' ? 200 : k === 'count' ? 120 : 40) + '"' + (k === 'people' ? ' inputmode="numeric"' : '') + ' placeholder="' + esc(lab[1]) + '" value="' + esc(v) + '"' + dis + '>' + (lab[2] && (k !== 'count' || !v || /^\d+$/.test(String(v).trim())) ? '<span class="u">' + lab[2] + '</span>' : '') + (k === 'count' && !lock ? '<button type="button" class="cal ccb" title="年◯回×場所の数 などを組み立てる">✏️</button>' : '') + (k === 'date' && !lock ? '<button type="button" class="cal" title="カレンダーから選ぶ(複数可)">📅</button>' : '') + ok + '</div>';
}
/** 報告・計画の、1つの活動=1枚のカード。管理者がONにした欄(開催日・開催回数・参加人数・備考)だけを、穴埋め式で聞く */
function repFillCard(dep, d, list, sums, rep) {
  var ro = !d.canEdit, dis = ro ? ' disabled' : '';
  var h = '<div class="card rpc2" data-dept="' + esc(dep) + '"><h2>' + esc(dep === '防災部' ? '防災部・防災会' : dep) + '　' + (rep ? reiwaY(d.year - 2019) + '活動報告' : reiwaY(d.year - 2018) + ' 事業計画') + '</h2>' +
    '<p class="rphint">' + (rep ? '各カードの「実施済」か「やらない」に、チェックを入れてください(数字などがあれば入れます)。' : '各カードの「実施予定」か「やらない」に、チェックを入れてください(時期などがあれば入れます)。') + '</p>';
  h += list.length ? list.map(function (i) {
    var f = i.fields || ['date', 'count', 'people', 'note'], tpl = rep && i.person !== '追加' && i.type && i.type !== 'text';
    var body = f.map(function (k) { return repRowHtml(i, k, rep, ro, false); }).join('');
    return '<div class="fc' + (i.excluded ? ' ex' : '') + '" data-id="' + esc(i.id) + '"><div class="gt">' + esc(i.content) + (i.excluded ? '(やらない)' : '') + repPoolBadge(dep, i) + '</div>' + (i.hasPre && !i.excluded ? '<p class="muted" style="margin:0 0 6px;font-size:12px">管理者が先に入れてあります。違いがなければ、そのまま次へ進めます。直すときは、横の ✏️ を押してください。</p>' : '') + body + repAddFieldHtml(i, f, ro, rep) + repCheckRow(i, rep, ro) +
      (ro ? '' : '<button class="xb" type="button" data-a="xmenu" data-pt="' + esc(i.ptag || '') + '" data-ex="' + (i.excluded ? '1' : '0') + '" data-tpl="' + (tpl ? '1' : '0') + '" title="対象外・削除">✕</button><div class="rpbt"><button class="x pe" data-a="savequit" type="button" title="いまの内容を保存して、ホームに戻ります">💾 一旦保存して終了</button>' + '</div>') + '</div>';
  }).join('') : '<p class="muted" style="margin:0 0 8px">まだ項目がありません。' + (rep ? '' : '「報告が終わりました」から進むと、今年の報告をもとに下書きが入ります。') + '</p>';
  h += repPoolGrey(dep, d, rep);
  if (!ro) h += '<button type="button" class="addtog" style="all:unset;cursor:pointer;display:block;font-weight:700;color:var(--brand,#06c755);border:1.5px dashed currentColor;border-radius:12px;padding:10px;text-align:center;margin:6px 0">＋ 確認項目を追加</button><div class="rpadd2 addrow" style="display:none"><input type="text" class="ain" maxlength="200" placeholder="活動内容の名称を入力"><button class="aok" type="button">登録</button></div><p class="muted" style="margin:4px 2px 0;font-size:12px">ほかの活動は、20件以上(80件まで)入れられます。</p>';
  return h + '</div>';
}
/** カレンダーで日付を複数えらぶ。入力欄には「2026/10/19,2026/11/12」の形で入る */
function repCalOpen(cur, done) {
  var sel = {}, now = new Date(), vy = now.getFullYear(), vm = now.getMonth(), m, re = /(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/g;
  var f2 = function (n) { return (n < 10 ? '0' : '') + n; }, key = function (y, mo, dd) { return y + '/' + f2(mo) + '/' + f2(dd); };
  while ((m = re.exec(cur || ''))) sel[key(+m[1], +m[2], +m[3])] = 1;
  var ks = Object.keys(sel).sort(); if (ks.length) { vy = +ks[0].slice(0, 4); vm = +ks[0].slice(5, 7) - 1; }
  var ov = document.createElement('div'); ov.className = 'calov'; document.body.appendChild(ov);
  var draw = function () {
    var first = new Date(vy, vm, 1).getDay(), days = new Date(vy, vm + 1, 0).getDate(), g = '';
    ['日', '月', '火', '水', '木', '金', '土'].forEach(function (w) { g += '<div class="w">' + w + '</div>'; });
    for (var e = 0; e < first; e++) g += '<button class="e" type="button" tabindex="-1"></button>';
    for (var x = 1; x <= days; x++) { var k = key(vy, vm + 1, x); g += '<button type="button" data-k="' + k + '" class="' + (sel[k] ? 'sel' : '') + '">' + x + '</button>'; }
    var cs = Object.keys(sel).sort();
    ov.innerHTML = '<div class="calbx"><div class="ch"><button type="button" id="calp">◀</button><span>' + vy + '年' + (vm + 1) + '月</span><button type="button" id="caln">▶</button></div><div class="calg">' + g + '</div><div class="calsel">' + (cs.length ? '選んだ日(' + cs.length + '日): ' + cs.join(', ') : '日をタップして選びます(何日でも選べます・もう一度押すと外れます)') + '</div><div class="calbt"><button type="button" id="calc" style="background:#eef1f4">やめる</button><button type="button" id="calok" style="background:var(--brand,#06c755);color:#fff">決定</button></div></div>';
    ov.querySelector('#calp').onclick = function () { vm--; if (vm < 0) { vm = 11; vy--; } draw(); };
    ov.querySelector('#caln').onclick = function () { vm++; if (vm > 11) { vm = 0; vy++; } draw(); };
    Array.prototype.forEach.call(ov.querySelectorAll('.calg button[data-k]'), function (b) { b.onclick = function () { if (sel[b.dataset.k]) delete sel[b.dataset.k]; else sel[b.dataset.k] = 1; draw(); }; });
    ov.querySelector('#calc').onclick = function () { ov.remove(); };
    ov.querySelector('#calok').onclick = function () { ov.remove(); done(Object.keys(sel).sort().join(',')); };
  };
  ov.onclick = function (ev) { if (ev.target === ov) ov.remove(); };
  draw();
}
/** 回数の組み立て: 「年6回×2(浜田山1丁目公園、浜田山南公園)」のような書き方を、数字を入れるだけで作る */
function repCountOpen(cur, done) {
  var ov = document.createElement('div'); ov.className = 'calov'; document.body.appendChild(ov);
  var m = /年\s*(\d+)\s*回\s*[×x*]\s*(\d+)\s*[((]?([^))]*)/.exec(cur || '') || /^\s*(\d+)\s*$/.exec(cur || '');
  var n1 = m ? m[1] : '', n2 = m && m[2] ? m[2] : '1', pl = m && m[3] ? m[3] : '';
  ov.innerHTML = '<div class="calbx"><div class="ch"><span>開催回数を組み立てる</span></div>' +
    '<div class="fr" style="display:flex;gap:8px;align-items:center;margin:6px 0"><label style="flex:0 0 7.5em;font-size:13px">1か所の年間回数</label><input id="cc1" type="number" inputmode="numeric" min="0" value="' + esc(n1) + '" style="flex:1;padding:9px;border:1.5px solid var(--line);border-radius:10px;font:inherit"><span>回</span></div>' +
    '<div class="fr" style="display:flex;gap:8px;align-items:center;margin:6px 0"><label style="flex:0 0 7.5em;font-size:13px">場所の数</label><input id="cc2" type="number" inputmode="numeric" min="1" value="' + esc(n2) + '" style="flex:1;padding:9px;border:1.5px solid var(--line);border-radius:10px;font:inherit"><span>か所</span></div>' +
    '<div class="fr" style="display:flex;gap:8px;align-items:center;margin:6px 0"><label style="flex:0 0 7.5em;font-size:13px">場所の名前</label><input id="cc3" type="text" maxlength="80" placeholder="例: 浜田山1丁目公園、浜田山南公園" value="' + esc(pl) + '" style="flex:1;padding:9px;border:1.5px solid var(--line);border-radius:10px;font:inherit"></div>' +
    '<div class="calsel" id="ccv"></div><p class="muted" style="margin:0 0 8px;font-size:12px">月は「開催日」の欄に「5月、9月、1月」のように書きます。</p>' +
    '<div class="calbt"><button type="button" id="ccx" style="background:#eef1f4">やめる</button><button type="button" id="ccok" style="background:var(--brand,#06c755);color:#fff">決定</button></div></div>';
  var val = function () {
    var a = ov.querySelector('#cc1').value.trim(), b = parseInt(ov.querySelector('#cc2').value, 10) || 1, p = ov.querySelector('#cc3').value.trim();
    if (!a) return ''; if (b <= 1 && !p) return a;
    return '年' + a + '回' + (b > 1 ? '×' + b : '') + (p ? '(' + p + ')' : '');
  };
  var upd = function () { ov.querySelector('#ccv').textContent = '入る内容: ' + (val() || '(回数を入れてください)'); };
  Array.prototype.forEach.call(ov.querySelectorAll('input'), function (x) { x.oninput = upd; }); upd();
  ov.querySelector('#ccx').onclick = function () { ov.remove(); };
  ov.querySelector('#ccok').onclick = function () { var v = val(); if (!v) { toast('回数を入れてください'); return; } ov.remove(); done(v); };
  ov.onclick = function (ev) { if (ev.target === ov) ov.remove(); };
}
function repFillBind(d, rep) {
  Array.prototype.forEach.call(document.querySelectorAll('.rpc2'), function (card) {
    var dep = card.dataset.dept, rowId = function (el) { var r = el.closest('[data-id]'); return r ? r.dataset.id : ''; };
    var itemOf = function (id) { return (d.items || []).filter(function (x) { return x.id === id; })[0]; };
    // 1つの欄を、表示(値+✏)と入力のあいだで入れ替える。入れ替えても、ほかの欄の入力は消えない
    var swapRow = function (id, k, edit) {
      var it = itemOf(id), el = card.querySelector('.fc[data-id="' + id + '"] .fr[data-k="' + k + '"]'); if (!it || !el) return;
      var tmp = document.createElement('div'); tmp.innerHTML = repRowHtml(it, k, rep, !d.canEdit, edit); var ne = tmp.firstChild; el.parentNode.replaceChild(ne, el); bindRow(ne); if (edit) { var fi = ne.querySelector('.fi'); if (fi) fi.focus(); }
    };
    var save = function (id, patch, el, after) { patch.year = d.year; patch.id = id; api('o_report_fill', patch).then(function (r) { repRefreshFlow(r); d = r; toast('保存しました'); if (after) after(); }).catch(function (e) { toast(e.message); if (el && el.type === 'checkbox') el.checked = !el.checked; }); };
    var valOf = function (c) { if (c.dataset.unit) { var dg = String(c.value || '').normalize('NFKC').replace(/[^0-9.,]/g, ''); c.value = dg; return dg ? dg + c.dataset.unit : ''; } return c.value; };
    var bindRow = function (row) {
      var k = row.dataset.k, id = rowId(row), fi = row.querySelector('.fi');
      var done = function () { swapRow(id, k, false); };
      if (fi) fi.onchange = function () { var p = {}; p[k] = valOf(fi); save(id, p, null, done); };
      var ok = row.querySelector('.fok'); if (ok) ok.onclick = function () { var p = {}; p[k] = valOf(fi); var cur = String((itemOf(id) || {})[k === 'date' ? 'date' : k === 'count' ? 'count' : k === 'people' ? 'people' : 'note'] || ''); if (p[k] === cur) done(); else save(id, p, null, done); };
      var pe = row.querySelector('.ped[data-a=fedit]'); if (pe) pe.onclick = function () { swapRow(id, k, true); };
      var cb = row.querySelector('.ccb'); if (cb) cb.onclick = function () { repCountOpen(fi.value, function (v) { fi.value = v; save(id, { count: v }, null, done); }); };
      var cl = row.querySelector('.cal:not(.ccb)'); if (cl) cl.onclick = function () { repCalOpen(fi.value, function (v) { fi.value = v; save(id, { date: v }, null, done); }); };
    };
    Array.prototype.forEach.call(card.querySelectorAll('.fc .fr[data-k]'), bindRow);
    Array.prototype.forEach.call(card.querySelectorAll('.x[data-a=savequit]'), function (b) { b.onclick = function () { toast('一旦保存しました。続きは、いつでもここから再開できます'); setTimeout(function () { go('home'); }, 400); }; });
    Array.prototype.forEach.call(card.querySelectorAll('.fc'), function (fc) {
      var tt = fc.querySelector('.fadd-t'); if (tt) tt.onclick = function () { var l = fc.querySelector('.fadd-l'); l.style.display = l.style.display === 'none' ? 'inline' : 'none'; };
      Array.prototype.forEach.call(fc.querySelectorAll('.fadd-l button'), function (b) { b.onclick = function () { api('o_report_fill', { year: d.year, id: fc.dataset.id, addField: b.dataset.f }).then(function (r) { RP.data = r; toast('入力欄を足しました'); reportDraw(); }).catch(function (e) { toast(e.message); }); }; });
    });
    var tg = card.querySelector('.addtog'); if (tg) tg.onclick = function () { var r = card.querySelector('.addrow'); r.style.display = r.style.display === 'none' ? 'flex' : 'none'; if (r.style.display !== 'none') r.querySelector('.ain').focus(); };
    Array.prototype.forEach.call(card.querySelectorAll('.fk'), function (c) { c.onchange = function () { save(rowId(c), { checked: c.checked ? '1' : '' }, c); }; });
    var refresh = function (r, msg) { RP.data = r; reportDraw(); if (msg) toast(msg); };
    Array.prototype.forEach.call(card.querySelectorAll('.cx input'), function (c) {   // 「実施済(実施予定)」か「やらない」: どちらか片方だけ。チェックが入れば対応済
      c.onchange = function () {
        var p = { year: d.year, id: rowId(c) }; if (c.dataset.w === 'done') p.checked = c.checked ? '1' : ''; else p.excluded = c.checked ? '1' : '';
        api('o_report_fill', p).then(function (r) { refresh(r); }).catch(function (e) { toast(e.message); reportDraw(); });
      };
    });
    Array.prototype.forEach.call(card.querySelectorAll('.xb'), function (b) {
      b.onclick = function () {
        var id = rowId(b), ex = b.dataset.ex === '1', tpl = b.dataset.tpl === '1', ov = document.createElement('div'); ov.className = 'calov'; document.body.appendChild(ov);
        ov.innerHTML = '<div class="calbx"><div class="ch"><span>この項目をどうしますか?</span></div>' + (dep === '防災部' && d.pool && d.pool.length && d.canEdit ? '<div class="ptsec">区分(防災部・防災会)</div>' + [['共通防災部', '共通業務(防災部)', '防災部が代表で答える'], ['共通防災会', '共通業務(防災会)', '防災会が代表で答える'], ['単独防災部', '単独業務(防災部)', '防災部だけの業務'], ['単独防災会', '単独業務(防災会)', '防災会だけの業務'], ['両方', '防災部/防災会', 'どちらも報告書・計画書に載せる']].map(function (x) { return '<button type="button" class="xm pt' + (b.dataset.pt === x[0] ? ' on' : '') + '" data-w="pt:' + x[0] + '">' + (b.dataset.pt === x[0] ? '✓ ' : '') + x[1] + '<small>' + x[2] + '</small></button>'; }).join('') + (b.dataset.pt ? '<button type="button" class="xm pt" data-w="pt:">区分をなしにする(先に入力した側が代表)</button>' : '') : '') + '<button type="button" class="xm" data-w="del" style="display:block;width:100%;margin:8px 0;padding:12px;border:1.5px solid #e5b4b4;border-radius:12px;background:#fff;color:#c0392b;font:inherit">削除する' + (rep && tpl ? '(次回以降も出さない)' : '') + '</button><div class="calbt"><button type="button" id="xmx" style="background:#eef1f4">やめる</button></div></div>';
        ov.onclick = function (ev) { if (ev.target === ov || ev.target.id === 'xmx') ov.remove(); };
        Array.prototype.forEach.call(ov.querySelectorAll('.xm'), function (m) { m.onclick = function () {
          var w = m.dataset.w; ov.remove();
          if (w.indexOf('pt:') === 0) { api('o_report_tag', { year: d.year, id: id, tag: w.slice(3) }).then(function (r) { refresh(r, w.length > 3 ? '「' + PT_LABEL[w.slice(3)] + '」にしました' : '区分をなしにしました'); }).catch(function (e) { toast(e.message); }); return; }
          if (w === 'ex') { api('o_report_fill', { year: d.year, id: id, excluded: ex ? '' : '1' }).then(function (r) { refresh(r, ex ? '戻しました' : '今回は対象外にしました(報告書に載りません)'); }).catch(function (e) { toast(e.message); }); }
          else cf(tpl && rep ? 'この項目を、報告書から削除します。次回以降も出ません。よろしいですか?(今回だけ外すなら「対象外」を使ってください)' : 'この項目を削除します。よろしいですか?', function () { api('o_report_delete', { year: d.year, id: id }).then(function (r) { refresh(r, '削除しました'); }).catch(function (e) { toast(e.message); }); });
        }; });
      };
    });
    Array.prototype.forEach.call(card.querySelectorAll('.x[data-a=excl]'), function (b) { b.onclick = function () { api('o_report_fill', { year: d.year, id: rowId(b), excluded: b.dataset.on === '1' ? '1' : '' }).then(function (r) { refresh(r, b.dataset.on === '1' ? '今回は対象外にしました(報告書に載りません)' : '戻しました'); }).catch(function (e) { toast(e.message); }); }; });
    Array.prototype.forEach.call(card.querySelectorAll('.x[data-a=del]'), function (b) {
      b.onclick = function () {
        var id = rowId(b), tpl = b.dataset.tpl === '1';
        cf(tpl ? 'この項目を、報告書から削除します。次回以降も出ません。よろしいですか?(今回だけ外すなら「今回は対象外」を使ってください)' : 'この項目を削除します。よろしいですか?', function () { api('o_report_delete', { year: d.year, id: id }).then(function (r) { refresh(r, '削除しました'); }).catch(function (e) { toast(e.message); }); });
      };
    });
    var ab = card.querySelector('.aok'); if (ab) ab.onclick = function () {
      var inp = card.querySelector('.ain'), v = inp.value.trim(); if (!v) { toast('内容を入れてください'); return; }
      api('o_report_save', { year: d.year, kind: rep ? '報告' : '計画', dept: dep, type: '', person: '追加', content: v, date: '', count: '', people: '', note: '' }).then(function (r) { RP.data = r; reportDraw(); toast('追加しました'); }).catch(function (e) { toast(e.message); });
    };
  });
}
function reportDraw() {
  var d0 = RP.data; if (d0.modes) RP_MODE = d0.modes;
  if (d0.canEdit && !RP.seeded[d0.year]) {
    var need = RP.kind === '報告' && (d0.admin ? Object.keys(RP_MODE) : repMine(d0).filter(function (k) { return RP_MODE[k]; })).some(function (k) { return !d0.items.some(function (i) { return i.kind === '報告' && i.dept === k; }); });
    RP.seeded[d0.year] = 1;
    if (!need) api('o_report_seed', { year: d0.year }).then(function (r) { if (r.seeded) { RP.data = r; reportDraw(); } }).catch(function () { /* 取り込めなくても、いまの内容で使える */ });
    if (need) { sub('事業報告・計画', '<div class="skel" style="height:240px"></div>', 'officer'); api('o_report_seed', { year: d0.year }).then(function (r) { RP.data = r; reportDraw(); }).catch(function () { reportDraw(); }); return; }
  }
  var d = RP.data, rep = RP.kind === '報告';
  var items = d.items.filter(function (i) { return i.kind === RP.kind; }), by = {}, order = [], sums = rep ? (d.summaries || {}) : (d.goals || {});
  items.forEach(function (i) { if (!by[i.dept]) { by[i.dept] = []; order.push(i.dept); } by[i.dept].push(i); });
  if (!d.admin) repMine(d).forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); });            // 自分の部(兼部ならぜんぶ)は、まだ何もなくても出す
  if (d.admin) Object.keys(sums).forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); });
  { var fx = Object.keys(RP_MODE); order = fx.filter(function (k) { return order.indexOf(k) >= 0 || (d.admin ? true : repMine(d).indexOf(k) >= 0); }).concat(order.filter(function (k) { return fx.indexOf(k) < 0; })); }
  if (!d.admin) { var sd0 = repScopeDept(d); if (sd0) order = [sd0]; }   // 兼部の人は、上のボタンで選んだ部だけを出す
  if (d.admin) { var pick = lsGet('rpShow') || d.myDept || ''; if (pick && pick !== '*') order = order.filter(function (k) { return k === pick; }).concat(order.indexOf(pick) < 0 ? [pick] : []); }
  var h = '<p class="muted" style="margin:0 4px 8px">総会で配る「事業報告書」「事業計画書」の元になります。' + (d.admin ? '管理者は、すべての部を見られます。' : 'ここには、あなたの職務(<b>' + esc(d.job || d.myDept) + '</b>)の分だけが出ます。') + 'あとから何度でも直せます。</p>' +
    '<p class="muted" style="margin:0 4px 10px">' + d.year + '年の総会(' + reiwaY(d.year - 2019) + 'の報告 / ' + reiwaY(d.year - 2018) + 'の計画)の分です。今日の日付から、自動で決まります。</p>' +
    repMineTabs(d) + (repScopeDept(d) ? repFlowHtml(d, repScopeDept(d)) : '') + '<div class="rpseg"><button data-k="報告" class="' + (RP.kind === '報告' ? 'on' : '') + '">' + reiwaY(d.year - 2019) + ' 事業報告</button><button data-k="計画" class="' + (RP.kind === '計画' ? 'on' : '') + '">' + reiwaY(d.year - 2018) + ' 事業計画</button></div>' +
    (d.admin ? '<div class="card"><label class="muted" style="display:block;margin-bottom:4px">表示する部(管理者は選べます。職務を設定すると、その部が最初に出ます)</label><select id="rpshow" style="width:100%;font:inherit;padding:9px;border-radius:10px;border:1.5px solid var(--line)"><option value="*">すべての部</option>' + d.depts.map(function (x) { return '<option' + (x === (lsGet('rpShow') || d.myDept || '*') ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select></div>' : '') +
    (d.canEdit && rep && d.prevPlanCount && order.some(function (k) { return !RP_MODE[k]; }) ? '<button class="btn" id="rpcarry" style="margin-bottom:8px;background:#fff;color:var(--brand,#06c755);border:1.5px solid currentColor">' + (d.year - 1) + '年の事業計画(' + d.prevPlanCount + '件)から取り込む</button><p class="muted" style="margin:0 4px 10px;font-size:12px">前の年に入れた「計画」を、この報告の下書きにします。あとから回数・参加人数・備考を入れてください。</p>' : '') +
    (false ? '<button class="btn" id="rpadd" style="margin-bottom:12px">＋ ' + (rep ? '報告' : '計画') + 'を追加する</button>' : (!d.canEdit ? '<div class="card"><p class="muted" style="margin:0">この年(' + d.year + '年)の分は、見るだけです(' + d.minYear + '年の総会の分から入力できます)。</p></div>' : '')) + '<div id="rpform"></div>';
  h += order.length ? order.map(function (dep) {
    var list = by[dep] || [];
    return repFillCard(dep, d, list, sums, rep);
    return '<div class="card" data-dept="' + esc(dep) + '"><h2>' + esc(dep) + '</h2>' +
      ((rep && dep === '防犯部') ? '' : '<div class="rpsum"><label class="muted" style="display:block;margin-bottom:4px">' + (rep ? '今年度達成できたこと・注視したこと(任意)' : '事業部目標(任意)') + '</label><textarea class="rpsx" rows="3" maxlength="800" placeholder="' + (rep ? '例) 他の町会と連携を図り、昨今の町会の在り方について話し合う機会を設けた。' : '例) 会員が安心して暮らせるよう、防災意識の向上と地域の絆づくりに努める。') + '"' + (d.canEdit ? '' : ' disabled') + '>' + esc(sums[dep] || '') + '</textarea>' + (d.canEdit ? '<button class="sbtn rpsb" style="margin:6px 0 4px">この文章を保存</button><p class="muted" style="margin:0 0 10px;font-size:12px">未記載の場合は、管理者(田辺)が対応します。</p>' : '') + '</div>') +
      (list.length ? list.map(function (i) {
        var meta = [i.count ? '回数: ' + i.count : '', i.people ? '参加: ' + i.people : ''].filter(Boolean).join('　');
        return '<div class="rpitem" data-id="' + esc(i.id) + '">' + (!rep && d.canEdit ? '<input class="pd" type="text" maxlength="40" placeholder="時期(例: 5月・9月 ／ 通年)" value="' + esc(i.date) + '" aria-label="時期">' : (i.date ? '<div class="rd">' + esc(i.date) + '</div>' : '')) + '<div class="rc">' + esc(i.content) + '</div>' + (meta ? '<div class="rm">' + esc(meta) + '</div>' : '') + (i.note ? '<div class="rm">備考: ' + esc(i.note) + '</div>' : '') +
          (d.canEdit ? '<div class="rb"><button data-a="edit">内容を直す</button><button data-a="del">' + (rep ? '削除' : 'やらない(削除)') + '</button></div>' : '') + '</div>';
      }).join('') : '<p class="muted" style="margin:0">まだ入力がありません。' + (d.canEdit ? '「＋ 追加する」から入れてください。' : '') + '</p>') + '</div>';
  }).join('') : '<div class="card"><p class="muted" style="margin:0">まだ入力がありません。「＋ 追加する」から入れてください。</p></div>';
  var sd = repScopeDept(d);
  if (sd && d.canEdit) h += '<div id="rpbottom">' + (rep ? repNextHtml(d, sd) : repSubmitHtml(d, sd)) + '</div>';
  h += '<p class="muted" style="text-align:center;font-size:11px;margin:10px 0 0">画面の版 20261101-m / カードは管理システムの最新の設定にそろえています</p>';
  sub('事業報告・計画', h, 'officer');
  repBindBottom(d, sd, rep);
  repFillBind(d, rep);
  Array.prototype.forEach.call(document.querySelectorAll('.rpitem .pd'), function (inp) { inp.onchange = function () { var id = inp.closest('.rpitem').dataset.id; api('o_report_fill', { year: d.year, id: id, date: inp.value }).then(function (r) { RP.data = r; toast('保存しました'); }).catch(function (e) { toast(e.message); }); }; });
  Array.prototype.forEach.call(document.querySelectorAll('.rpmine button'), function (b) { b.onclick = function () { RP.dept = b.dataset.d; reportDraw(); window.scrollTo(0, 0); }; });
  Array.prototype.forEach.call(document.querySelectorAll('.rpseg button'), function (b) { b.onclick = function () { RP.kind = b.dataset.k; reportDraw(); }; });
  if ($('#rpadd')) $('#rpadd').onclick = function () { reportForm(null); };
  repBind(d);
  if ($('#rpshow')) $('#rpshow').onchange = function () { lsSet('rpShow', this.value); reportDraw(); };
  if ($('#rpcarry')) $('#rpcarry').onclick = function () { var b = this; cf((d.year - 1) + '年の事業計画を、この事業報告の下書きとして入れます。よろしいですか?', function () { b.disabled = true; api('o_report_carry', { year: d.year }).then(function (r) { RP.data = r; reportDraw(); toast(r.carried ? r.carried + '件を入れました。数字などを入れてください' : '取り込めるものはありませんでした'); }).catch(function (e) { b.disabled = false; toast(e.message); }); }); };
  Array.prototype.forEach.call(document.querySelectorAll('.rpsx'), function (x) {   // 総括・目標は、入力すると自動で保存
    x.onchange = function () { var card = x.closest('.card'), dep = card.dataset.dept; api(rep ? 'o_report_summary' : 'o_report_goal', { year: d.year, dept: dep, text: x.value }).then(function (r) { RP.data = r; toast('保存しました'); }).catch(function (e) { toast(e.message); }); };
  });
  Array.prototype.forEach.call(document.querySelectorAll('.rpitem button'), function (b) {
    b.onclick = function () {
      var id = b.closest('.rpitem').dataset.id, it = d.items.filter(function (x) { return x.id === id; })[0];
      if (b.dataset.a === 'edit') return reportForm(it);
      cf('「' + (it.content || '').slice(0, 20) + '」を削除します。よろしいですか?', function () { api('o_report_delete', { year: d.year, id: id }).then(function (r) { RP.data = r; reportDraw(); toast('削除しました'); }).catch(function (e) { toast(e.message); }); });
    };
  });
}
function reportForm(it) {
  var d = RP.data, f = it || { dept: d.admin ? (lsGet('rpDept') || d.depts[0]) : d.myDept, person: '', date: '', content: '', count: '', people: '', note: '' };
  var inList = d.depts.indexOf(f.dept) >= 0;
  var box = $('#rpform');
  box.innerHTML = '<div class="card rpform"><h2>' + (it ? '内容を直す' : esc(rpLabel()) + 'を追加') + '</h2>' +
    (d.admin ? '<label>部(担当)</label><select id="rfd">' + d.depts.map(function (x) { return '<option' + (inList && x === f.dept ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '<option value="__o"' + (inList ? '' : ' selected') + '>その他(自分で入力)</option></select>' +
      '<input id="rfo" type="text" maxlength="20" placeholder="部の名前" style="margin-top:6px;' + (inList ? 'display:none' : '') + '" value="' + (inList ? '' : esc(f.dept)) + '">'
      : '<label>部(担当)</label><div style="font-weight:700;padding:6px 0">' + esc(d.myDept) + '</div><input id="rfd" type="hidden" value="' + esc(d.myDept) + '">') +
    '<label>開催日・時期(例: 2026/12/07 ／ 5月・9月・1月 ／ 通年)</label><div style="display:flex;gap:6px"><input id="rfh" type="text" maxlength="40" value="' + esc(f.date) + '"><input id="rfhp" type="date" style="width:46px;padding:0" aria-label="日付をカレンダーから選ぶ"></div>' +
    '<label>内容(何をしたか・する予定か)</label><textarea id="rfc" rows="4" maxlength="1500">' + esc(f.content) + '</textarea>' +
    '<div class="two"><div><label>回数</label><input id="rfn" type="text" maxlength="40" value="' + esc(f.count) + '" placeholder="例: 12回"></div><div><label>参加人数</label><input id="rfq" type="text" maxlength="40" value="' + esc(f.people) + '" placeholder="例: 約200人"></div></div>' +
    '<label>備考(自由記載。そのまま報告書に載ります)</label><textarea id="rfm" rows="2" maxlength="500">' + esc(f.note) + '</textarea>' +
    '<div style="display:flex;gap:8px;margin-top:12px"><button class="sbtn" id="rfx">やめる</button><button class="btn" id="rfs" style="flex:1">' + (it ? '保存する' : '追加する') + '</button></div></div>';
  box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if ($('#rfo')) $('#rfd').onchange = function () { $('#rfo').style.display = this.value === '__o' ? '' : 'none'; };
  $('#rfhp').onchange = function () { if (this.value) $('#rfh').value = this.value.replace(/-/g, '/'); };
  $('#rfx').onclick = function () { box.innerHTML = ''; };
  $('#rfs').onclick = function () {
    var dept = $('#rfd').value === '__o' ? $('#rfo').value.trim() : $('#rfd').value, b = this; b.disabled = true;
    api('o_report_save', { year: d.year, id: it ? it.id : '', kind: it ? it.kind : RP.kind, dept: dept, person: it ? it.person : '', date: $('#rfh').value, content: $('#rfc').value, count: $('#rfn').value, people: $('#rfq').value, note: $('#rfm').value })
      .then(function (r) { lsSet('rpDept', dept); if (r.movedTo) { toast('保存しました。日付から、令和' + (r.year - 2019) + '年度定期総会の分に入れました'); reportView(); return; } RP.data = r; RP.year = r.year; reportDraw(); toast(r.movedTo ? '保存しました。日付から、令和' + (r.year - 2019) + '年度定期総会の分に入れました' : '保存しました'); }).catch(function (e) { b.disabled = false; toast(e.message); });
  };
}

/* ---------- 総会資料(PDF・写真を横にスライドして見る) ---------- */
var SK = { year: null, data: null };
var PDFJS_V = '3.11.174';
function loadPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  return new Promise(function (ok, ng) {
    var s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/' + PDFJS_V + '/pdf.min.js';
    s.onload = function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/' + PDFJS_V + '/pdf.worker.min.js'; ok(window.pdfjsLib); };
    s.onerror = function () { ng(new Error('PDFを読むための部品を読み込めませんでした。通信を確認してください。')); };
    document.head.appendChild(s);
  });
}
/** PDF → ページごとの写真(JPEG)。onPage(dataURL, 番号, 総数) を順に呼ぶ */
function pdfEach(file, onPage) {
  return loadPdfJs().then(function (lib) {
    return file.arrayBuffer().then(function (buf) { return lib.getDocument({ data: buf }).promise; });
  }).then(function (pdf) {
    var n = Math.min(pdf.numPages, 60), chain = Promise.resolve();
    for (var i = 1; i <= n; i++) (function (no) {
      chain = chain.then(function () { return pdf.getPage(no); }).then(function (pg) {
        var v0 = pg.getViewport({ scale: 1 }), k = 1500 / Math.max(v0.width, v0.height) * (v0.width > v0.height ? 1 : 1.0), vp = pg.getViewport({ scale: Math.min(3, Math.max(0.5, k)) });
        var c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
        var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
        return pg.render({ canvasContext: x, viewport: vp }).promise.then(function () { return onPage(c.toDataURL('image/jpeg', 0.82), no, n); });
      });
    })(i);
    return chain;
  });
}
/* ====== 捨て看板(デザイン案)。管理システムとLINEで同じ見た目を作る ====== */
var KB_F = [['title', 'タイトル', 'area', 2], ['date', '開催日', 'date'], ['place', '場所', 'text'], ['open', '開場', 'time'], ['start', '開演', 'time'], ['body', '演目・内容(1行が1列になります)', 'area', 3, 'align'], ['cast', '出演者(1行が1列になります)', 'area', 3, 'align'], ['note', '備考(無料のご案内など)', 'area', 2, 'notepos'], ['sponsor', '協賛', 'area', 2], ['host', '主催', 'text'], ['note2', '備考(助成など)', 'area', 2], ['comment', '発注先へのコメント(なければ空のままでOK)', 'area', 2]];
var KB_PRESET = { comment: ['出演者の後の（ ）(演目)は、なくても問題ありません', '文字の大きさは、収まる範囲で調整してもらって構いません', '急ぎです。間に合わない場合はご連絡ください'], title: ['浜田山町会防犯演芸会', '浜田山町会防災ヒーローショー', '浜田山町会ウィンターコンサート', '浜田山町会クリスマスコンサート'], place: ['浜田山会館1階ホール', 'みずほ銀行前'], cast: ['三遊亭 あら馬　　落語', '三笑亭 夢太郎　　落語'], body: ['高井戸消防署のお話し', '鳳神谷ツルギによる防災ヒーローショー'], sponsor: ['高井戸警察署', '東京消防庁 杉並消防署 高井戸出張所'], get note2() { return ['「令和' + (kbFy() - 2018) + '年度東京都地域の底力発展事業助成」対象事業']; } };
function kbFy() { if (window.KB_FY) return Number(window.KB_FY); var t = new Date(); return t.getMonth() < 3 ? t.getFullYear() - 1 : t.getFullYear(); }
/** 前の依頼をコピーして新しい依頼にする: 開催日は空にし(選び直す)、助成の「令和◯年度」は今の年度にそろえる */
function kbCopy(data) {
  var d = Object.assign(kbNew(), JSON.parse(JSON.stringify(data || {}))); d.red = d.red || {}; d.date = '';
  if (d.note2) d.note2 = d.note2.replace(/令和\d+(年度東京都地域)/, '令和' + (kbFy() - 2018) + '$1');
  return d;
}
function kbSL(d) { return d && d.sponsorLabel === '協賛' ? '協賛' : '協力'; }
function kbNew() { var y = kbFy(); return { title: '', date: '', place: '浜田山会館1階ホール', open: '', start: '', body: '', cast: '', sponsorLabel: '協力', align: { body: 'top', cast: 'top' }, noteDir: 'h', notePos: 'bottom', note: 'どなた様も無料でご観覧いただけます', sponsor: '', host: '浜田山町会', note2: '「令和' + (y - 2018) + '年度東京都地域の底力発展事業助成」対象事業', red: {} }; }
function kbDow(s) { var d = new Date(s + 'T00:00:00'); return '日月火水木金土'.charAt(d.getDay()); }
function kbShow(d, k) { var v = String(d[k] == null ? '' : d[k]); if (k === 'date' && /^\d{4}-\d{2}-\d{2}$/.test(v)) return Number(v.slice(5, 7)) + '月' + Number(v.slice(8, 10)) + '日(' + kbDow(v) + ')'; return v; }
function kbRedSet(d, k) { var o = {}; ((d.red || {})[k] || []).forEach(function (i) { o[i] = 1; }); return o; }
function kbSpan(d, k, text, off) { if (!text) return '&nbsp;'; var s = kbRedSet(d, k), h = ''; for (var i = 0; i < text.length; i++) { var c = esc(text.charAt(i)); h += s[i + off] ? '<span class="kr">' + c + '</span>' : c; } return h; }
var KB_VMAP = { 'ー': '丨', '－': '丨', '―': '丨', '-': '丨', '(': '︵', ')': '︶', '(': '︵', ')': '︶', '「': '﹁', '」': '﹂', '『': '﹃', '』': '﹄', '、': '︑', '。': '︒', '～': '︙', '〜': '︙', ':': '︰', ':': '︰', '（': '︵', '）': '︶', '［': '﹇', '］': '﹈', '【': '︻', '】': '︼', '〔': '︹', '〕': '︺', '：': '︰', '…': '︙', '・': '・' };
/** 縦書き: 1文字ずつ積む(フォントによって縦書きの表示が崩れないように) */
function kbVs(d, k, text, off) { if (!text) return '<span class="c">　</span>'; var s = kbRedSet(d, k), h = ''; for (var i = 0; i < text.length; i++) { var ch = text.charAt(i); if (ch === ' ' || ch === '　') { h += '<span class="c g"></span>'; continue; } var c = esc(KB_VMAP[ch] || ch); h += '<span class="c' + (s[i + off] ? ' kr' : '') + '">' + c + '</span>'; } return h; }
function kbCols(d, k) { var off = 0, out = []; String(kbShow(d, k)).split('\n').forEach(function (l) { if (l.trim()) out.push({ t: l, off: off }); else if (out.length) out.push({ t: '', off: off }); off += l.length + 1; }); while (out.length && !out[out.length - 1].t) out.pop(); return out; }
/** 備考の向きと位置。横書き: 上部=日付・開場の下 / 中央=出演者の隣 / 下部=主催・協賛の下(いままでの位置)。縦書き: 出演者の隣に縦の列(上部・中央・下部は列の中の位置) */
var KB_NH_W = 110, KB_NH_F = 14;
var KB_SZ_M = { s: .85, m: 1, l: 1.15, x: 1.3 }, KB_SZF = { title: ['title', ''], date: ['date', ''], place: ['place', ''], open: ['time', '(開演も同じ)'], body: ['body', ''], cast: ['cast', ''], note: ['note', ''], sponsor: ['sponsor', '(主催も同じ)'], note2: ['note2', ''] };
function kbSzV(d, k) { var v = d && d.size && d.size[k]; return v === 's' || v === 'l' || v === 'x' ? v : 'm'; }
function kbSz(d, k) { return KB_SZ_M[kbSzV(d, k)]; }
function kbFs(d, k, base, len, w) { var f = base * kbSz(d, k); if (len && kbSz(d, k) > 1) f = Math.max(base, Math.min(f, (w || 316) / len)); return Math.round(f * 10) / 10; }
var KB_GAP = [0, 10, 22, 40];
function kbGv(d, k) { var v = d && d.gap ? Number(d.gap[k]) : 0; return v >= 1 && v <= 3 ? v : 0; }
function kbGp(d, k) { return KB_GAP[kbGv(d, k)]; }
function kbMb(d, k) { return kbGv(d, k) ? ';margin-bottom:' + kbGp(d, k) + 'px' : ''; }
function kbMl(d, k) { return kbGv(d, k) ? ';margin-left:' + kbGp(d, k) + 'px' : ''; }
/** 横書きの項目の文字サイズ(選んだ大きさ。長い行は、幅に収まる範囲まで) */
function kbHF(d) {
  var mxl = function (k) { return kbCols(d, k).reduce(function (m, x) { return Math.max(m, x.t.length); }, 0); };
  return { date: kbFs(d, 'date', 30, kbShow(d, 'date').length), place: kbFs(d, 'place', 22, kbShow(d, 'place').length), time: kbFs(d, 'time', 19, Math.max(String(d.open || '').length, String(d.start || '').length) + 3), note: kbFs(d, 'note', 16, mxl('note')), sp: kbFs(d, 'sponsor', 15, Math.max(mxl('sponsor') + 3, d.host ? String(d.host).length + 3 : 0), 300), n2: kbFs(d, 'note2', 11.5, mxl('note2'), 300) };
}
function kbSizeCtl(d, fk) {
  var m = KB_SZF[fk]; if (!m) return '';
  var row = function (attr, label, opts, cur) { return '<div class="kbal" data-' + attr + 'g="' + m[0] + '">' + label + ': ' + opts.map(function (a) { return '<button type="button" data-' + attr + '="' + m[0] + '" data-v="' + a[0] + '" class="' + (String(cur) === String(a[0]) ? 'on' : '') + '">' + a[1] + '</button>'; }).join('') + '</div>'; };
  var gl = { title: '左の列との間を空ける', body: '左の列との間を空ける', cast: '左の列との間を空ける', note: '下(縦書きなら左)に空きを入れる' };
  return row('sz', '文字の大きさ' + m[1], [['s', '小'], ['m', 'ふつう'], ['l', '大'], ['x', '特大']], kbSzV(d, m[0])) + (m[0] === 'note2' ? '' : row('gp', gl[m[0]] || '下に空きを入れる', [[0, 'なし'], [1, '少し'], [2, 'ふつう'], [3, '広く']], kbGv(d, m[0])));
}
/** 縦書きの列の文字サイズと、真ん中の高さ。選んだ大きさで幅(340px)を超えるときは、全体を縮めて収める */
function kbVF(d) {
  var tc = kbCols(d, 'title'), bc = kbCols(d, 'body'), cc = kbCols(d, 'cast'), nDir = kbNoteDir(d), nPos = kbNotePos(d), nv = nDir === 'v' ? kbCols(d, 'note') : [], nw = nDir === 'h' && nPos === 'middle' ? kbNoteWrap(d) : [];
  var mx = function (c) { return c.reduce(function (m, x) { return Math.max(m, x.t.length); }, 0); }, nf = KB_NH_F * kbSz(d, 'note');
  var fT0 = Math.max(22, Math.min(44, Math.floor(400 / Math.max(1, mx(tc))))), fB0 = Math.max(16, Math.min(26, Math.floor(400 / Math.max(1, mx(bc.concat(cc, nv))))));
  var f = { t: fT0 * kbSz(d, 'title'), b: fB0 * kbSz(d, 'body'), c: fB0 * kbSz(d, 'cast'), n: fB0 * kbSz(d, 'note') };
  var nCol = tc.length + bc.length + cc.length + nv.length, gaps = 8 * Math.max(0, nCol - 1) + (nw.length ? KB_NH_W + (nCol ? 8 : 0) : 0) + (tc.length ? kbGp(d, 'title') : 0) + (bc.length ? kbGp(d, 'body') : 0) + (cc.length ? kbGp(d, 'cast') : 0) + (nv.length ? kbGp(d, 'note') : 0), sum = tc.length * f.t + bc.length * f.b + cc.length * f.c + nv.length * f.n;
  if (['title', 'body', 'cast', 'note'].some(function (k) { return kbSz(d, k) !== 1; }) && sum > 0 && sum + gaps > 340) { var q = Math.max(.5, (340 - gaps) / sum); if (q < 1) { f.t *= q; f.b *= q; f.c *= q; f.n *= q; } }
  ['t', 'b', 'c', 'n'].forEach(function (k) { f[k] = Math.floor(f[k] * 10) / 10; });
  f.MH = Math.max(mx(tc) * f.t * 1.08, mx(bc) * f.b * 1.08, mx(cc) * f.c * 1.08, mx(nv) * f.n * 1.08, 40, nw.length * nf * 1.4 + 8) + 8; f.nf = nf;
  return f;
}

function kbNoteDir(d) { return d && d.noteDir === 'v' ? 'v' : 'h'; }
function kbNotePos(d) { var p = d && d.notePos; return ['top', 'middle', 'bottom'].indexOf(p) >= 0 ? p : (kbNoteDir(d) === 'v' ? 'top' : 'bottom'); }
function kbNoteWrap(d) { var out = [], per = Math.floor(KB_NH_W / (KB_NH_F * kbSz(d, 'note'))); kbCols(d, 'note').forEach(function (c) { if (!c.t) out.push({ t: '', off: c.off }); for (var i = 0; i < c.t.length; i += per) out.push({ t: c.t.slice(i, i + per), off: c.off + i }); }); return out; }
function kbNoteCtl(d) {
  var dir = kbNoteDir(d), pos = kbNotePos(d), bt = function (a, v, l, on) { return '<button type="button" data-' + a + '="' + v + '" class="' + (on ? 'on' : '') + '">' + l + '</button>'; };
  return '<div class="kbal" data-ndg>向き: ' + bt('nd', 'h', '横書き', dir === 'h') + bt('nd', 'v', '縦書き', dir === 'v') + '</div>' +
    '<div class="kbal" data-npg>位置: ' + bt('np', 'top', '上部', pos === 'top') + bt('np', 'middle', '中央', pos === 'middle') + bt('np', 'bottom', '下部', pos === 'bottom') + '</div>' +
    '<div style="font-size:12px;color:#666;margin:4px 0 0;line-height:1.5">横書き: 上部=日付・開場の下 / 中央=出演者の隣 / 下部=主催・協賛の下(いままでの位置)<br>縦書き: 出演者の隣に縦の列で入ります(上部・中央・下部は列の中の位置)</div>';
}
function kbRender(d) {
  var tc = kbCols(d, 'title'), bc = kbCols(d, 'body'), cc = kbCols(d, 'cast'), mx = function (c) { return c.reduce(function (m, x) { return Math.max(m, x.t.length); }, 0); };
  var nDir = kbNoteDir(d), nPos = kbNotePos(d), nv = nDir === 'v' ? kbCols(d, 'note') : [], nw = nDir === 'h' && nPos === 'middle' ? kbNoteWrap(d) : [], nf = KB_NH_F * kbSz(d, 'note');
  var V = kbVF(d), HF = kbHF(d), H = V.MH, top = '', NC = kbCols(d, 'note');
  var AL = { top: 'flex-start', middle: 'center', bottom: 'flex-end' }, al = function (k) { return AL[(d.align || {})[k]] || 'flex-start'; };
  var dt = kbShow(d, 'date'); if (dt) top += '<div class="kbd" style="font-size:' + HF.date + 'px' + kbMb(d, 'date') + '">' + kbSpan(d, 'date', dt, 0) + '</div>';
  var pl = kbShow(d, 'place'); if (pl) top += '<div class="kbp" style="font-size:' + HF.place + 'px' + kbMb(d, 'place') + '">' + kbSpan(d, 'place', pl, 0) + '</div>';
  if (d.open) top += '<div class="kbo" style="font-size:' + HF.time + 'px' + (d.start ? '' : kbMb(d, 'time')) + '">開場　' + kbSpan(d, 'open', String(d.open), 0) + '</div>';
  if (d.start) top += '<div class="kbo" style="font-size:' + HF.time + 'px' + kbMb(d, 'time') + '">開演　' + kbSpan(d, 'start', String(d.start), 0) + '</div>';
  if (nDir === 'h' && nPos === 'top') NC.forEach(function (c, i) { top += '<div class="kbn" style="font-size:' + HF.note + 'px' + (i === NC.length - 1 ? kbMb(d, 'note') : '') + '">' + kbSpan(d, 'note', c.t, c.off) + '</div>'; });
  var mid = tc.map(function (c, i) { return '<div class="kbt" style="font-size:' + V.t + 'px' + (i === tc.length - 1 ? kbMl(d, 'title') : '') + '">' + kbVs(d, 'title', c.t, c.off) + '</div>'; }).join('') + bc.map(function (c, i) { return '<div style="font-size:' + V.b + 'px;align-self:' + al('body') + (i === bc.length - 1 ? kbMl(d, 'body') : '') + '">' + kbVs(d, 'body', c.t, c.off) + '</div>'; }).join('') + cc.map(function (c, i) { return '<div style="font-size:' + V.c + 'px;align-self:' + al('cast') + (i === cc.length - 1 ? kbMl(d, 'cast') : '') + '">' + kbVs(d, 'cast', c.t, c.off) + '</div>'; }).join('');
  var AL2 = { top: 'flex-start', middle: 'center', bottom: 'flex-end' };
  mid += nv.map(function (c, i) { return '<div style="font-size:' + V.n + 'px;align-self:' + (AL2[nPos] || 'flex-start') + (i === nv.length - 1 ? kbMl(d, 'note') : '') + '">' + kbVs(d, 'note', c.t, c.off) + '</div>'; }).join('') +
    (nw.length ? '<div class="kbnh" style="width:' + KB_NH_W + 'px;font-size:' + nf + 'px">' + nw.map(function (l) { return '<div>' + kbSpan(d, 'note', l.t, l.off) + '</div>'; }).join('') + '</div>' : '');
  var bot = '';
  if (d.host) bot += '<div class="kbf" style="font-size:' + HF.sp + 'px' + (kbCols(d, 'sponsor').length ? '' : kbMb(d, 'sponsor')) + '">主催　' + kbSpan(d, 'host', String(d.host), 0) + '</div>';
  kbCols(d, 'sponsor').forEach(function (c, i, arr) { bot += '<div class="kbf" style="font-size:' + HF.sp + 'px' + (i === arr.length - 1 ? kbMb(d, 'sponsor') : '') + '">' + (i ? '　　' : kbSL(d) + '　') + kbSpan(d, 'sponsor', c.t, c.off) + '</div>'; });
  if (nDir === 'h' && nPos === 'bottom') NC.forEach(function (c, i) { bot += '<div class="kbn" style="font-size:' + HF.note + 'px' + (i === NC.length - 1 ? kbMb(d, 'note') : '') + '">' + kbSpan(d, 'note', c.t, c.off) + '</div>'; });
  var nb = kbCols(d, 'note2').map(function (c) { return kbSpan(d, 'note2', c.t, c.off); }).join('<br>');
  return '<div class="kbw"><div class="kb">' + top + (mid ? '<div class="kbm" style="height:' + Math.round(H) + 'px">' + mid + '</div>' : '') + bot + (nb ? '<div class="kbx" style="font-size:' + HF.n2 + 'px">' + nb + '</div>' : '') + '</div><div class="kbl"><i></i><i></i></div></div>';
}
function kbChips(d, k) {
  var t = kbShow(d, k), s = kbRedSet(d, k), h = '';
  for (var i = 0; i < t.length; i++) { var ch = t.charAt(i); h += ch === '\n' ? '<br>' : '<button type="button" class="kbc' + (s[i] ? ' on' : '') + '" data-i="' + i + '">' + esc(ch === ' ' ? '␣' : ch) + '</button>'; }
  return h || '<span style="color:#888;font-size:12.5px">先に上の欄に文字を入れてください</span>';
}
/** 過去の依頼や登録したテンプレートに出てきた出演者(管理システム・LINEが一覧と一緒に渡す) */
var KB_HIST = { cast: [], body: [] }, KB_TPLS = [];
function kbPreOpts(k) { return KB_PRESET[k]; }
function kbHistHtml(k) {
  var have = {}; (KB_PRESET[k] || []).forEach(function (v) { have[v] = 1; });
  var l = (KB_HIST[k] || []).filter(function (v) { return v && !have[v]; });
  if (!l.length) return '';
  return '<details class="kbhist"><summary>過去の' + (k === 'cast' ? '出演者' : '演目') + 'から選ぶ(' + l.length + ')</summary><div class="kbpre">' + l.map(function (v) { return '<button type="button" data-pre="' + k + '" data-v="' + esc(v) + '">' + esc(v) + '</button>'; }).join('') + '</div></details>';
}
/** テンプレート(型)。選ぶと内容が入る(開催日は空)。いまの内容を名前をつけて登録もできる。h = { pick(data), save(name)→Promise, del(id)→Promise, get()→data } */
function kbTplMount(el, h) {
  var draw = function () {
    var ts = KB_TPLS || [];
    el.innerHTML = '<div class="kbtpl"><b>テンプレート</b>' +
      (ts.length ? '<div class="kbtr"><select data-tsel><option value="">選んでください(' + ts.length + '件)</option>' + ts.map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(t.name) + '</option>'; }).join('') + '</select><button type="button" data-tuse>この型を使う</button><button type="button" data-tdel class="kbtd">削除</button></div>' : '<p class="kbtn">まだありません。下で登録すると、次から選べます。</p>') +
      '<div class="kbtr"><input type="text" data-tname maxlength="40" placeholder="登録する名前(例: 防犯演芸会)"><button type="button" data-tsave>いまの内容を登録</button></div></div>';
    var sel = el.querySelector('[data-tsel]'), find = function () { var v = sel && sel.value; return v ? ts.filter(function (t) { return t.id === v; })[0] : null; };
    var u = el.querySelector('[data-tuse]'); if (u) u.onclick = function () { var t = find(); if (!t) { toast('テンプレートを選んでください'); return; } var cur = h.get(); if (cur && String(cur.title || '').trim() && !confirm('いま入れている内容は、「' + t.name + '」の内容に置き換わります。よろしいですか?')) return; h.pick(t.data); };
    var dl = el.querySelector('[data-tdel]'); if (dl) dl.onclick = function () { var t = find(); if (!t) { toast('削除するテンプレートを選んでください'); return; } if (!confirm('テンプレート「' + t.name + '」を削除します。よろしいですか?')) return; h.del(t.id).then(function () { toast('削除しました'); draw(); }).catch(function (e) { toast(e.message || String(e)); }); };
    el.querySelector('[data-tsave]').onclick = function () { var n = el.querySelector('[data-tname]').value.trim(); if (!n) { toast('登録する名前を入れてください'); return; } var cur = h.get(); if (!cur || !String(cur.title || '').trim()) { toast('先にタイトルなどを入れてください'); return; } if (ts.some(function (t) { return t.name === n; }) && !confirm('同じ名前のテンプレートがあります。上書きしますか?')) return; h.save(n).then(function () { toast('テンプレートに登録しました'); draw(); }).catch(function (e) { toast(e.message || String(e)); }); };
  };
  draw();
}
/** 入力欄と「赤くする文字」の選択。root に作り、prev に仕上がりを出す。変更のたびに onChange */
function kbEditor(root, prev, d, onChange, mode) {
  mode = mode || 'all';
  var draw = function () { prev.innerHTML = kbRender(d); if (onChange) onChange(); };
  if ((' ' + (root.className || '') + ' ').indexOf(' kbed ') < 0) root.className = (root.className || '') + ' kbed';
  root.innerHTML = (mode === 'design' ? '<div class="kbdint"><b>見た目を整えます。</b>仕上がりを見ながら、押すだけで変わります。<ul><li><b>赤くする文字</b>: 「赤くする文字を選ぶ」を開いて、赤にしたい文字を押します(もう一度押すと戻ります)。</li><li><b>文字の大きさ</b>: 小・ふつう・大・特大から選びます。</li><li><b>空き</b>: 列や行のあいだをあけます(なし・少し・ふつう・広く)。</li><li><b>配置・向き</b>: 演目などを上・真ん中・下にそろえます。備考は横書き・縦書きと位置が選べます。</li></ul>変えない項目は、そのままで大丈夫です。</div>' : '') + KB_F.map(function (f) {
    var k = f[0], inp = f[2] === 'area' ? '<textarea data-kb="' + k + '" rows="' + (f[3] || 2) + '">' + esc(d[k] || '') + '</textarea>' : '<input data-kb="' + k + '" type="' + f[2] + '" value="' + esc(d[k] || '') + '">';
    var pre = KB_PRESET[k] ? '<div class="kbpre">' + kbPreOpts(k).map(function (v) { return '<button type="button" data-pre="' + k + '" data-v="' + esc(v) + '">' + esc(v) + '</button>'; }).join('') + (k === 'place' ? '<button type="button" data-pre="place" data-v="">その他(自分で入力)</button>' : '') + (k === 'sponsor' || k === 'cast' || k === 'note2' || k === 'comment' || k === 'body' ? '<button type="button" data-pre="' + k + '" data-v="">クリア</button>' : '') + '</div>' + (k === 'cast' || k === 'body' ? kbHistHtml(k) : '') : '';
    var ctl = (f[4] === 'notepos' ? kbNoteCtl(d) : '') + (f[4] === 'align' ? '<div class="kbal" data-alg="' + k + '">配置: ' + [['top', '上部'], ['middle', '真ん中'], ['bottom', '下']].map(function (a) { return '<button type="button" data-al="' + k + '" data-v="' + a[0] + '" class="' + (((d.align || {})[k] || 'top') === a[0] ? 'on' : '') + '">' + a[1] + '</button>'; }).join('') + '</div>' : '') + (kbSizeCtl(d, k)) + (k === 'comment' ? '' : '<details class="kbred" data-red="' + k + '"><summary>赤くする文字を選ぶ</summary><div class="kbbt"><button type="button" data-all="' + k + '">全部赤</button><button type="button" data-none="' + k + '">赤をやめる</button></div><div class="kbch" data-ch="' + k + '">' + kbChips(d, k) + '</div></details>');
    if (mode === 'design') {
      if (k === 'comment') return '';
      var nm = { title: 'タイトル', date: '開催日', place: '場所', open: '開場', start: '開演', body: '演目・内容', cast: '出演者', note: '備考', sponsor: '協賛・協力', host: '主催', note2: '備考(助成など)' }[k] || f[1], tx = String(kbShow(d, k) || '').replace(/\n+/g, ' / ');
      return '<div class="kbfld kbdsec"><label>' + nm + (tx ? ' <small>' + esc(tx.length > 22 ? tx.slice(0, 22) + '…' : tx) + '</small>' : ' <small>(未入力)</small>') + '</label>' + ctl + '</div>';
    }
    return '<div class="kbfld"><label>' + (k === 'sponsor' ? '<span data-sltxt>' + kbSL(d) + '</span>' : f[1]) + (f[2] === 'area' && k !== 'comment' ? ' <small style="font-weight:400;color:#777">(空の行を入れると、空白の列・行になります)</small>' : '') + '</label>' + (k === 'sponsor' ? '<div class="kbal" data-slg>看板の表記: ' + ['協力', '協賛'].map(function (x) { return '<button type="button" data-sl="' + x + '" class="' + (kbSL(d) === x ? 'on' : '') + '">' + x + '</button>'; }).join('') + '</div>' : '') + inp + pre + (mode === 'content' ? '' : ctl) + '</div>';
  }).join('');
  d.red = d.red || {};
  var chips = function (k) { var e = root.querySelector('[data-ch="' + k + '"]'); if (e) e.innerHTML = kbChips(d, k); };
  var plus30 = function (t) { var m = /^(\d{1,2}):(\d{2})$/.exec(t || ''); if (!m) return ''; var x = (Number(m[1]) * 60 + Number(m[2]) + 30) % 1440; return ('0' + Math.floor(x / 60)).slice(-2) + ':' + ('0' + x % 60).slice(-2); };
  var lastOpen = d.open || '';
  var setVal = function (k, v) { d[k] = v; var n = kbShow(d, k).length; d.red[k] = (d.red[k] || []).filter(function (i) { return i < n; }); chips(k);
    if (k === 'open') {   // 開場を選ぶと、開演は30分後に自動で入る(自分で直した開演は、そのまま残す)
      var auto = plus30(v), prevAuto = plus30(lastOpen);
      if (auto && (!d.start || d.start === prevAuto)) { d.start = auto; var si = root.querySelector('[data-kb="start"]'); if (si) si.value = auto; chips('start'); }
      lastOpen = v;
    }
    draw(); };
  Array.prototype.forEach.call(root.querySelectorAll('[data-kb]'), function (el) { el.oninput = el.onchange = function () { setVal(el.dataset.kb, el.value); }; });
  root.onclick = function (ev) {
    var t = ev.target, k;
    if (t.classList && t.classList.contains('kbc')) { k = t.closest('[data-ch]').dataset.ch; var i = Number(t.dataset.i), a = d.red[k] || []; d.red[k] = a.indexOf(i) >= 0 ? a.filter(function (x) { return x !== i; }) : a.concat([i]); t.classList.toggle('on'); draw(); return; }
    if (t.dataset && t.dataset.sl) { d.sponsorLabel = t.dataset.sl; Array.prototype.forEach.call(root.querySelectorAll('[data-sl]'), function (b) { b.classList.toggle('on', b === t); }); var lt = root.querySelector('[data-sltxt]'); if (lt) lt.textContent = d.sponsorLabel; draw(); return; }
    if (t.dataset && (t.dataset.nd || t.dataset.np)) {
      if (t.dataset.nd) { d.noteDir = t.dataset.nd; d.notePos = d.noteDir === 'v' ? 'top' : 'bottom'; } else d.notePos = t.dataset.np;
      Array.prototype.forEach.call(root.querySelectorAll('[data-nd]'), function (b) { b.classList.toggle('on', b.dataset.nd === kbNoteDir(d)); });
      Array.prototype.forEach.call(root.querySelectorAll('[data-np]'), function (b) { b.classList.toggle('on', b.dataset.np === kbNotePos(d)); }); draw(); return;
    }
    if (t.dataset && t.dataset.sz) { d.size = d.size || {}; d.size[t.dataset.sz] = t.dataset.v; Array.prototype.forEach.call(root.querySelectorAll('[data-sz="' + t.dataset.sz + '"]'), function (b) { b.classList.toggle('on', b === t); }); draw(); return; }
    if (t.dataset && t.dataset.gp) { d.gap = d.gap || {}; d.gap[t.dataset.gp] = Number(t.dataset.v); Array.prototype.forEach.call(root.querySelectorAll('[data-gp="' + t.dataset.gp + '"]'), function (b) { b.classList.toggle('on', b === t); }); draw(); return; }
    if (t.dataset && t.dataset.al) { k = t.dataset.al; d.align = d.align || {}; d.align[k] = t.dataset.v; Array.prototype.forEach.call(root.querySelectorAll('[data-al="' + k + '"]'), function (b) { b.classList.toggle('on', b === t); }); draw(); return; }
    if (t.dataset && t.dataset.pre) { k = t.dataset.pre; var inp = root.querySelector('[data-kb="' + k + '"]'); var nv = t.dataset.v; if ((k === 'sponsor' || k === 'cast' || k === 'comment' || k === 'body') && nv) { var cur = String(inp.value || '').split('\n').filter(function (x) { return x.trim(); }); if (cur.indexOf(nv) < 0) cur.push(nv); nv = cur.join('\n'); } inp.value = nv; setVal(k, nv); if (!t.dataset.v && k === 'place') inp.focus(); return; }
    if (t.dataset && t.dataset.all) { k = t.dataset.all; var n = kbShow(d, k).length, arr = []; for (var j = 0; j < n; j++) if (kbShow(d, k).charAt(j) !== '\n') arr.push(j); d.red[k] = arr; chips(k); draw(); return; }
    if (t.dataset && t.dataset.none) { k = t.dataset.none; d.red[k] = []; chips(k); draw(); }
  };
  draw();
}

/** 看板を、A4縦の画像(canvas)に描く。メールで送るPDFの元 */
function kbCanvas(d, meta) {
  var W = 1240, Hh = 1754, cv = document.createElement('canvas'); cv.width = W; cv.height = Hh;
  var g = cv.getContext('2d'), F = '"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans JP","Meiryo",sans-serif', RED = '#e60012';
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, Hh); g.textBaseline = 'top';
  var seg = function (parts, cx, y, size, bold) {   // parts: [[文字列, 赤か]] を中央ぞろえで描く
    g.font = (bold ? 'bold ' : '') + size + 'px ' + F; var w = 0; parts.forEach(function (p) { p.w = g.measureText(p[0]).width; w += p.w; });
    var x = cx - w / 2; parts.forEach(function (p) { g.fillStyle = p[1] ? RED : '#000'; g.fillText(p[0], x, y); x += p.w; });
  };
  seg([['捨て看板依頼書(デザイン案)', 0]], W / 2, 60, 46, true); seg([['赤くしたいところは', 0], ['赤', 1], ['で記載', 0]], W / 2, 125, 28);
  var runs = function (str, key, off, x, y, size, align) {
    g.font = size + 'px ' + F; var set = kbRedSet(d, key), ws = [], w = 0, i; for (i = 0; i < str.length; i++) { ws[i] = g.measureText(str.charAt(i)).width; w += ws[i]; }
    var sx = align === 'center' ? x - w / 2 : x; for (i = 0; i < str.length; i++) { g.fillStyle = set[i + off] ? RED : '#000'; g.fillText(str.charAt(i), sx, y); sx += ws[i]; }
  };
  var vcol = function (c, key, xc, y, size) {
    var set = kbRedSet(d, key); g.font = size + 'px ' + F; g.textAlign = 'center';
    for (var i = 0; i < c.t.length; i++) { var ch = c.t.charAt(i); if (ch === ' ' || ch === '　') { y += size * .5; continue; } g.fillStyle = set[i + c.off] ? RED : '#000'; g.fillText(KB_VMAP[ch] || ch, xc, y); y += size * 1.08; }
    g.textAlign = 'left';
  };
  var tc = kbCols(d, 'title'), bc = kbCols(d, 'body'), cc = kbCols(d, 'cast'), mx = function (c) { return c.reduce(function (m, x) { return Math.max(m, x.t.length); }, 0); };
  var nDir = kbNoteDir(d), nPos = kbNotePos(d), nv = nDir === 'v' ? kbCols(d, 'note') : [], nw = nDir === 'h' && nPos === 'middle' ? kbNoteWrap(d) : [], nf = KB_NH_F * kbSz(d, 'note');
  var V = kbVF(d), HF = kbHF(d), MH = V.MH, gp = function (k) { return kbGp(d, k); };
  var colH = function (c, size) { var h = 0; for (var i = 0; i < c.t.length; i++) h += (c.t.charAt(i) === ' ' || c.t.charAt(i) === '　') ? size * .5 : size * 1.08; return h; };
  var dt = kbShow(d, 'date'), pl = kbShow(d, 'place'), spons = kbCols(d, 'sponsor'), notes = kbCols(d, 'note'), n2 = kbCols(d, 'note2');
  var hCss = 14 + (dt ? 37.5 * HF.date / 30 + gp('date') : 0) + (pl ? 28.6 * HF.place / 22 + gp('place') : 0) + (d.open ? 25.7 * HF.time / 19 : 0) + (d.start ? 25.7 * HF.time / 19 : 0) + ((d.open || d.start) ? gp('time') : 0) + ((tc.length + bc.length + cc.length + nv.length + nw.length) ? 10 + MH + 8 : 0) + (d.host ? 24 * HF.sp / 15 : 0) + spons.length * 24 * HF.sp / 15 + ((d.host || spons.length) ? gp('sponsor') : 0) + (nDir === 'h' && nPos !== 'middle' ? notes.length * 22.4 * HF.note / 16 + (notes.length ? 6 + gp('note') : 0) : 0) + (n2.length ? 8 + n2.length * 16 * HF.n2 / 11.5 + 8 : 0) + 12 + 4;
  var s = Math.min(2.4, 1100 / (hCss + 46)), pw = 360 * s, px = W / 2 - pw / 2, py = 190, y = py + 14 * s, cx = W / 2;
  var top = y;
  if (dt) { runs(dt, 'date', 0, cx, y, HF.date * s, 'center'); y += 37.5 * s * HF.date / 30 + gp('date') * s; }
  if (pl) { runs(pl, 'place', 0, cx, y, HF.place * s, 'center'); y += 28.6 * s * HF.place / 22 + gp('place') * s; }
  if (d.open) { runs('開場　' + d.open, 'open', -3, cx, y, HF.time * s, 'center'); y += 25.7 * s * HF.time / 19 + (d.start ? 0 : gp('time') * s); }
  if (d.start) { runs('開演　' + d.start, 'start', -3, cx, y, HF.time * s, 'center'); y += 25.7 * s * HF.time / 19 + gp('time') * s; }
  if (nDir === 'h' && nPos === 'top') { if (notes.length) y += 6 * s; notes.forEach(function (c) { runs(c.t, 'note', c.off, cx, y, HF.note * s, 'center'); y += 22.4 * s * HF.note / 16; }); y += gp('note') * s; }
  if (tc.length + bc.length + cc.length + nv.length + nw.length) {
    y += 10 * s; var cols = tc.map(function (c) { return { c: c, k: 'title', f: V.t, g: 0 }; }).concat(bc.map(function (c) { return { c: c, k: 'body', f: V.b }; })).concat(cc.map(function (c) { return { c: c, k: 'cast', f: V.c }; })).concat(nv.map(function (c) { return { c: c, k: 'note', f: V.n }; }));
    ['title', 'body', 'cast', 'note'].forEach(function (k) { var last = null; cols.forEach(function (x) { if (x.k === k) last = x; }); if (last) last.g = gp(k); });
    var tw = cols.reduce(function (m, x) { return m + x.f * s + (x.g || 0) * s; }, 0) + 8 * s * Math.max(0, cols.length - 1) + (nw.length ? KB_NH_W * s + (cols.length ? 8 * s : 0) : 0), right = cx + tw / 2;
    cols.forEach(function (x) {
      var al = x.k === 'title' ? 'top' : x.k === 'note' ? nPos : ((d.align || {})[x.k] || 'top'), ch = colH(x.c, x.f * s), free = MH * s - ch, yy = al === 'middle' ? y + free / 2 : al === 'bottom' ? y + free : y;
      vcol(x.c, x.k, right - x.f * s / 2, yy, x.f * s); right -= x.f * s + 8 * s + (x.g || 0) * s;
    });
    if (nw.length) { var ny0 = y + (MH * s - nw.length * nf * 1.4 * s) / 2; nw.forEach(function (l, i) { runs(l.t, 'note', l.off, right - KB_NH_W * s, ny0 + i * nf * 1.4 * s, nf * s, 'left'); }); }
    y += MH * s + 8 * s;
  }
  var lx = px + 14 * s;
  if (d.host) { runs('主催　' + d.host, 'host', -3, lx, y, HF.sp * s, 'left'); y += 24 * s * HF.sp / 15; }
  spons.forEach(function (c, i) { runs((i ? '　　' : kbSL(d) + '　') + c.t, 'sponsor', c.off - (i ? 2 : 3), lx, y, HF.sp * s, 'left'); y += 24 * s * HF.sp / 15; });
  if (d.host || spons.length) y += gp('sponsor') * s;
  if (nDir === 'h' && nPos === 'bottom') { if (notes.length) y += 6 * s; notes.forEach(function (c) { runs(c.t, 'note', c.off, cx, y, HF.note * s, 'center'); y += 22.4 * s * HF.note / 16; }); y += gp('note') * s; }
  if (n2.length) { y += 8 * s; n2.forEach(function (c) { runs(c.t, 'note2', c.off, cx, y, HF.n2 * s, 'center'); y += 16 * s * HF.n2 / 11.5; }); y += 8 * s; }
  y += 12 * s; var ph = y - py;
  g.lineWidth = 2 * s; g.strokeStyle = '#222'; g.strokeRect(px, py, pw, ph);
  g.fillStyle = '#666'; g.fillRect(px + 119 * s, py + ph, 16 * s, 46 * s); g.fillRect(px + 225 * s, py + ph, 16 * s, 46 * s);
  var ym = py + ph + 46 * s + 50; g.fillStyle = '#000'; g.font = '30px ' + F; g.textAlign = 'left'; meta = meta || {};
  var ymd = function (v) { return /^\d{4}-\d{2}-\d{2}$/.test(v || '') ? Number(v.slice(0, 4)) + '年' + Number(v.slice(5, 7)) + '月' + Number(v.slice(8, 10)) + '日' : (v || '(未定)'); };
  [['到着希望日: ' + ymd(meta.arrive)], ['領収書名: ' + (meta.receipt || '浜田山町会')]].concat(meta.qty ? [['枚数: ' + meta.qty + '枚']] : []).forEach(function (l) { g.fillText(l[0], 220, ym); ym += 44; });
  if (d.comment && String(d.comment).trim()) { g.fillText('コメント:', 220, ym); ym += 44; g.font = '26px ' + F; String(d.comment).split('\n').forEach(function (ln) { for (var o = 0; o < ln.length || o === 0; o += 24) { g.fillText(ln.slice(o, o + 24), 240, ym); ym += 36; if (!ln.length) break; } }); }
  return cv;
}
/** canvas をA4のPDF(画像1枚)にして、base64 で返す */
function kbPdfB64(d, meta) {
  var cv = kbCanvas(d, meta), bin = atob(cv.toDataURL('image/jpeg', 0.9).split(',')[1]), o = [], pos = 0, out = '%PDF-1.4\n';
  var add = function (body) { o.push(out.length); out += body; };
  add('1 0 obj\n<</Type/Catalog/Pages 2 0 R>>\nendobj\n'); add('2 0 obj\n<</Type/Pages/Kids[3 0 R]/Count 1>>\nendobj\n');
  add('3 0 obj\n<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</Im0 4 0 R>>>>/Contents 5 0 R>>\nendobj\n');
  add('4 0 obj\n<</Type/XObject/Subtype/Image/Width ' + cv.width + '/Height ' + cv.height + '/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ' + bin.length + '>>\nstream\n' + bin + '\nendstream\nendobj\n');
  var cs = 'q 595.28 0 0 841.89 0 0 cm /Im0 Do Q\n'; add('5 0 obj\n<</Length ' + cs.length + '>>\nstream\n' + cs + 'endstream\nendobj\n');
  var xr = out.length; out += 'xref\n0 6\n0000000000 65535 f \n'; o.forEach(function (p) { out += ('0000000000' + p).slice(-10) + ' 00000 n \n'; });
  out += 'trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n' + xr + '\n%%EOF';
  return btoa(out);
}
/* ====== 捨て看板の依頼(役員) ====== */
function kbvSync(r) { if (r && r.tpls) KB_TPLS = r.tpls; if (r && r.hist) KB_HIST.cast = r.hist; if (r && r.histBody) KB_HIST.body = r.histBody; }
/** 捨て看板をPDFにして開く(PDFをDriveに保存して、そのリンクを開きます) */
function kbvPdf(d, meta, btn) {
  if (!String(d && d.title || '').trim()) { toast('タイトルを入れてください'); return; }
  if (KBV.busy) return; KBV.busy = true; var t0 = btn ? btn.textContent : ''; if (btn) { btn.disabled = true; btn.textContent = 'PDFを作っています…'; }
  var done = function () { KBV.busy = false; if (btn) { btn.disabled = false; btn.textContent = t0; } }, pdf = '';
  try { pdf = kbPdfB64(d, meta || {}); } catch (e) { done(); toast('PDFを作れませんでした', true); return; }
  api('o_kanban_pdf', { pdf: pdf, title: d.title }).then(function (r) { done(); if (r && r.url) openExternal(r.url); else toast('PDFを開けませんでした', true); }).catch(function (e) { done(); toast((e && e.message) || 'PDFを作れませんでした', true); });
}
var KBV = { wz: 1, wzK: 'body', wzV: false, tpl: '', wzOpen0: '', wzOpenChg: false, mail: '', step: 'list', d: null, list: null, arrive: '', other: false, receipt: '', qty: '20', busy: false, sched: false, sendOn: '' };
function kbvYmd(s) { return /^\d{4}-\d{2}-\d{2}$/.test(s || '') ? Number(s.slice(0, 4)) + '年' + Number(s.slice(5, 7)) + '月' + Number(s.slice(8, 10)) + '日' : (s || ''); }
/* ---- 質問形式(①〜⑨): テンプレを選ぶ → 日付 → 場所 → 開場 → 開演 → 演目 → 備考 → 協力 → 仕上がり確認。そのあと ⑩発注の情報 ⑪送り方 ---- */
var KBW_N = 8, KBW_C = '①②③④⑤⑥⑦⑧⑨⑩⑪', KBW_T = ['どのテンプレートを使いますか?', '日付はいつですか?', '場所に変更はありますか?', '開場は何時ですか?', '開演の時間は合っていますか?', '演目・出演者を、順番に選んでください', '備考はありますか?', '協力(協賛)を選んでください'];
/** 1行ずつの出し入れ。赤くした文字の位置も、行といっしょに動かす */
function kbLines(d, k) { var t = String(d[k] || ''); if (t === '') return []; var off = 0, red = (d.red || {})[k] || []; return t.split('\n').map(function (l) { var r = []; red.forEach(function (i) { if (i >= off && i < off + l.length) r.push(i - off); }); off += l.length + 1; return { t: l, r: r }; }); }
function kbSetLines(d, k, arr) { var off = 0, red = []; arr.forEach(function (x) { x.r.forEach(function (i) { red.push(off + i); }); off += x.t.length + 1; }); d[k] = arr.map(function (x) { return x.t; }).join('\n'); d.red = d.red || {}; d.red[k] = red; }
function kbwPlus30(t) { var m = /^(\d{1,2}):(\d{2})$/.exec(t || ''); if (!m) return ''; var x = (Number(m[1]) * 60 + Number(m[2]) + 30) % 1440; return ('0' + Math.floor(x / 60)).slice(-2) + ':' + ('0' + x % 60).slice(-2); }
function kbwGo(n) { KBV.step = 'wiz'; KBV.wz = n; kanbanDraw(); window.scrollTo(0, 0); }
function kbwNext() { if (KBV.wz >= KBW_N) { KBV.step = 'confirm'; kanbanDraw(); window.scrollTo(0, 0); } else kbwGo(KBV.wz + 1); }
function kbwBack() { if (KBV.wz <= 1) { KBV.step = 'list'; kanbanDraw(); } else kbwGo(KBV.wz - 1); }
function kbwChips(list, attr) { return list.map(function (v) { return '<button type="button" class="wzchip" data-' + attr + '="' + esc(v) + '">' + esc(v) + '</button>'; }).join(''); }
function kbwDraw() {
  var n = KBV.wz, d = KBV.d, h = '', bind = function () {}, ok = '<button class="btn" id="wzok">次へ</button>', today = new Date(), ymd = today.getFullYear() + '-' + ('0' + (today.getMonth() + 1)).slice(-2) + '-' + ('0' + today.getDate()).slice(-2);
  var uniq = function (a) { var o = {}; return a.filter(function (v) { if (!v || o[v]) return false; o[v] = 1; return true; }); };
  if (n === 1) {
    var ts = KB_TPLS || [];
    h = (ts.length ? '' : '<p class="muted">登録されたテンプレートがまだありません。「新しく作る」で進めてください(終わりに、管理システムでテンプレートに登録できます)。</p>') + ts.map(function (t, i) { return '<button type="button" class="wzopt" data-i="' + i + '"><b>' + esc(t.name) + '</b><small>' + esc(String((t.data || {}).title || '')) + '</small></button>'; }).join('') + '<button type="button" class="wzopt wzopt2" data-i="-1"><b>テンプレートを使わず、新しく作る</b></button>'; ok = '';
    bind = function () { Array.prototype.forEach.call(document.querySelectorAll('.wzopt'), function (b) { b.onclick = function () { var i = Number(b.dataset.i); if (i >= 0) { KBV.d = kbCopy(ts[i].data); KBV.tpl = ts[i].name; } else { KBV.d = kbNew(); KBV.tpl = ''; } KBV.wzOpen0 = KBV.d.open || ''; KBV.wzOpenChg = false; kbwNext(); }; }); };
  } else if (n === 2) {
    h = '<input type="date" id="wzdate" class="wzin" value="' + esc(d.date) + '"><p class="muted" style="margin:14px 0 4px">看板のタイトル' + (KBV.tpl ? '(テンプレート「' + esc(KBV.tpl) + '」のまま。変えるときは直してください)' : '') + '</p><input type="text" id="wztitle" class="wzin" maxlength="60" value="' + esc(d.title) + '" placeholder="例: 浜田山町会ウィンターコンサート">' + (KB_PRESET.title.length ? '<div class="wzchips">' + kbwChips(KB_PRESET.title, 'pt') + '</div>' : '');
    bind = function () { Array.prototype.forEach.call(document.querySelectorAll('[data-pt]'), function (b) { b.onclick = function () { $('#wztitle').value = b.dataset.pt; }; }); $('#wzok').onclick = function () { var dv = $('#wzdate').value, tv = $('#wztitle').value.trim(); if (!dv) { toast('開催日を選んでください'); return; } if (!tv) { toast('タイトルを入れてください'); return; } d.date = dv; if (tv !== d.title) { d.title = tv; d.red.title = []; } kbwNext(); }; };
  } else if (n === 3) {
    h = '<p style="margin:0 0 10px">いまの場所: <b>' + esc(d.place || '(未入力)') + '</b></p>' + (d.place ? '<button class="btn" id="wzok">このままでOK</button>' : '') + '<p class="muted" style="margin:16px 0 4px">変えるときは、選ぶか、入力してください</p><div class="wzchips">' + kbwChips(KB_PRESET.place, 'pl') + '</div><input type="text" id="wzplace" class="wzin" maxlength="60" placeholder="別の場所を入力" style="margin-top:8px"><button class="btn sec2" id="wzset" style="margin-top:8px">この場所にする</button>'; ok = '';
    bind = function () { var set = function (v) { if (v !== d.place) { d.place = v; d.red.place = []; } kbwNext(); }; Array.prototype.forEach.call(document.querySelectorAll('[data-pl]'), function (b) { b.onclick = function () { set(b.dataset.pl); }; }); if ($('#wzok')) $('#wzok').onclick = function () { kbwNext(); }; $('#wzset').onclick = function () { var v = $('#wzplace').value.trim(); if (!v) { toast('場所を入力してください'); return; } set(v); }; };
  } else if (n === 4) {
    h = (d.open ? '<p style="margin:0 0 10px">いまの開場: <b>' + esc(d.open) + '</b>' + (KBV.tpl ? '(テンプレートどおり)' : '') + '</p><button class="btn" id="wzok">この時間でOK</button><p class="muted" style="margin:16px 0 4px">変えるときは、時間を選んでください</p>' : '') + '<input type="time" id="wzopen" class="wzin" value="' + esc(d.open) + '"><button class="btn sec2" id="wzset" style="margin-top:8px">この時間にする</button><button class="btn sec2" id="wzno" style="margin-top:8px">開場の表示はなし</button>'; ok = '';
    bind = function () { var set = function (v) { d.open = v; if (v !== (KBV.wzOpen0 || '')) KBV.wzOpenChg = true; d.red.open = []; kbwNext(); }; if ($('#wzok')) $('#wzok').onclick = function () { kbwNext(); }; $('#wzset').onclick = function () { var v = $('#wzopen').value; if (!v) { toast('時間を選んでください'); return; } set(v); }; $('#wzno').onclick = function () { set(''); }; };
  } else if (n === 5) {
    var def = (!d.start || (KBV.wzOpenChg && d.open)) ? kbwPlus30(d.open) : d.start;
    h = (def ? '<p style="margin:0 0 10px">開演は <b style="font-size:20px">' + esc(def) + '</b> でよろしいですか?<br><span class="muted" style="font-size:12.5px">' + (def === kbwPlus30(d.open) ? '(開場の30分後です)' : '(テンプレートどおり)') + '</span></p><button class="btn" id="wzok">はい、これでOK</button><p class="muted" style="margin:16px 0 4px">違うときは、時間を選んでください</p>' : '<p class="muted" style="margin:0 0 6px">開演の時間を選んでください</p>') + '<input type="time" id="wzstart" class="wzin" value="' + esc(d.start) + '"><button class="btn sec2" id="wzset" style="margin-top:8px">この時間にする</button><button class="btn sec2" id="wzno" style="margin-top:8px">開演の表示はなし</button>'; ok = '';
    bind = function () { var set = function (v) { if (v !== d.start) { d.start = v; d.red.start = []; } kbwNext(); }; if ($('#wzok')) $('#wzok').onclick = function () { set(def); }; $('#wzset').onclick = function () { var v = $('#wzstart').value; if (!v) { toast('時間を選んでください'); return; } set(v); }; $('#wzno').onclick = function () { set(''); }; };
  } else if (n === 6 || n === 8) {
    var k = n === 6 ? (KBV.wzK || 'body') : 'sponsor', lines = kbLines(d, k), have = {}; lines.forEach(function (x) { have[x.t] = 1; });
    var cand = uniq((KB_PRESET[k] || []).concat(KB_HIST[k] || [])).filter(function (v) { return !have[v]; });
    var tabs = n === 6 ? '<div class="wztabs">' + [['body', '演目・内容'], ['cast', '出演者']].map(function (x) { return '<button type="button" data-tab="' + x[0] + '" class="' + (k === x[0] ? 'on' : '') + '">' + x[1] + ' ' + kbLines(d, x[0]).length + '</button>'; }).join('') + '</div>' : '<div class="wzsl">看板の表記: ' + ['協力', '協賛'].map(function (x) { return '<button type="button" data-sl="' + x + '" class="' + (kbSL(d) === x ? 'on' : '') + '">' + x + '</button>'; }).join('') + '</div>';
    h = tabs + '<p class="muted" style="margin:0 0 6px">' + (n === 6 ? (k === 'body' ? '演目・内容(例: 防災ヒーローショー)' : '出演者(例: 三遊亭 あら馬　　落語)') + 'を、1つずつ入れます。<b>1つ目が、看板の右端の列</b>になります。' : '看板の「' + kbSL(d) + '」に載せる団体を、1つずつ入れます。ない場合は、そのまま「次へ」を押してください。') + '</p>' +
      (lines.length ? '<ol class="wzl">' + lines.map(function (x, i) { return '<li><span>' + (x.t ? esc(x.t) : '<i class="muted">(空白の列)</i>') + '</span><em><button type="button" data-mv="' + i + '" data-d="-1"' + (i === 0 ? ' disabled' : '') + '>▲</button><button type="button" data-mv="' + i + '" data-d="1"' + (i === lines.length - 1 ? ' disabled' : '') + '>▼</button><button type="button" data-del="' + i + '">✕</button></em></li>'; }).join('') + '</ol>' : '<p class="muted wzempty">まだ入っていません。下から選ぶか、入力してください。</p>') +
      (cand.length ? '<div class="wzcl"><span class="muted">選ぶ(押すと追加):</span> <button type="button" class="wzlay" id="wzlay">' + (KBV.wzV ? '横に並べて表示' : '縦に並べて表示') + '</button></div><div class="' + (KBV.wzV ? 'wzcol' : 'wzchips') + '">' + kbwChips(cand, 'add') + '</div>' : '') +
      '<textarea id="wzadd" class="wzin" rows="2" placeholder="自分で入力(1つ分)"></textarea><div class="wzrow"><button class="btn sec2" id="wzaddb">追加する</button>' + (n === 6 ? '<button class="btn sec2" id="wzblank">空白の列を入れる</button>' : '') + '</div>';
    bind = function () {
      var put = function (arr) { kbSetLines(d, k, arr); kbwDraw(); };
      Array.prototype.forEach.call(document.querySelectorAll('[data-tab]'), function (b) { b.onclick = function () { KBV.wzK = b.dataset.tab; kbwDraw(); }; });
      Array.prototype.forEach.call(document.querySelectorAll('[data-sl]'), function (b) { b.onclick = function () { d.sponsorLabel = b.dataset.sl; kbwDraw(); }; });
      Array.prototype.forEach.call(document.querySelectorAll('[data-add]'), function (b) { b.onclick = function () { var a = kbLines(d, k); a.push({ t: b.dataset.add, r: [] }); put(a); }; });
      Array.prototype.forEach.call(document.querySelectorAll('[data-del]'), function (b) { b.onclick = function () { var a = kbLines(d, k); a.splice(Number(b.dataset.del), 1); put(a); }; });
      Array.prototype.forEach.call(document.querySelectorAll('[data-mv]'), function (b) { b.onclick = function () { var a = kbLines(d, k), i = Number(b.dataset.mv), j = i + Number(b.dataset.d); if (j < 0 || j >= a.length) return; a.splice(j, 0, a.splice(i, 1)[0]); put(a); }; });
      if ($('#wzlay')) $('#wzlay').onclick = function () { KBV.wzV = !KBV.wzV; kbwDraw(); };
      $('#wzaddb').onclick = function () { var v = $('#wzadd').value.replace(/\s+$/, '').replace(/^\n+/, ''); if (!v.trim()) { toast('入力してください'); return; } var a = kbLines(d, k); v.split('\n').forEach(function (l) { if (l.trim()) a.push({ t: l, r: [] }); }); put(a); };
      if ($('#wzblank')) $('#wzblank').onclick = function () { var a = kbLines(d, k); a.push({ t: '', r: [] }); put(a); };
      $('#wzok').onclick = function () { var a = kbLines(d, k); while (a.length && !a[a.length - 1].t) a.pop(); kbSetLines(d, k, a); kbwNext(); };
    };
  } else if (n === 7) {
    h = '<p class="muted" style="margin:0 0 6px">いまの備考:</p><textarea id="wznote" class="wzin" rows="3" placeholder="(なし)">' + esc(d.note) + '</textarea>' + (d.note ? '<p class="muted" style="font-size:12.5px;margin:6px 0 0">そのままなら「次へ」を押してください。</p>' : '') + '<div class="wzrow"><button class="btn sec2" id="wzdef">「どなた様も無料でご観覧いただけます」にする</button><button class="btn sec2" id="wzno">備考なし</button></div>';
    bind = function () { var set = function (v) { if (v !== d.note) { d.note = v; d.red.note = []; } kbwNext(); }; $('#wzok').onclick = function () { set($('#wznote').value.replace(/\s+$/, '')); }; $('#wzdef').onclick = function () { set('どなた様も無料でご観覧いただけます'); }; $('#wzno').onclick = function () { set(''); }; };
  }
  var back = '<button class="btn wzback" id="wzback">戻る</button>';
  var title = '<div class="wzh"><span class="wzn">' + KBW_C.charAt(n - 1) + '</span><span class="wzp">質問 ' + n + ' / ' + KBW_N + '(このあと ⑨仕上がり確認 → ⑩発注の情報 → ⑪送り方)</span></div><div class="wzbar"><i style="width:' + Math.round(n / (KBW_N + 1) * 100) + '%"></i></div><h2 class="wzq">' + KBW_T[n - 1] + '</h2>';
  sub('捨て看板依頼', '<div class="card wz">' + title + h + (n > 1 ? '<div class="wzpv"><details><summary>いまの仕上がりを見る</summary><div style="overflow-x:auto">' + kbRender(d) + '</div></details></div>' : '') + '<div class="wzbtn">' + ok + back + '</div></div>', 'officer');
  var bk = $('#wzback'); if (bk) bk.onclick = kbwBack;
  bind();
}
function kanbanView() {
  if (!KBV.list) { sub('捨て看板依頼', '<div class="skel" style="height:200px"></div>', 'officer'); api('o_kanban_list', {}).then(function (r) { KBV.list = r; kbvSync(r); kanbanDraw(); }).catch(function (e) { sub('捨て看板依頼', errCard(e), 'officer'); }); return; }
  kanbanDraw();
}
function kanbanDraw() {
  var st = KBV.step, h = '';
  if (st === 'list') {
    h = '<div class="card"><h2>捨て看板の依頼</h2><p class="muted" style="margin:0 0 10px">演芸会やヒーローショーなどの看板を、内容を入れるだけで作れます。仕上がりを確認して、よければ依頼になります。</p><button class="btn" id="kbnew">＋ 新しく依頼する(質問に答えるだけ)</button></div>' +
      '<div class="card"><h2>これまでの依頼</h2>' + ((KBV.list.items || []).length ? KBV.list.items.map(function (x, i) { return '<div class="kbit" data-i="' + i + '" style="border-top:1px solid var(--line);padding:10px 0"><b>' + esc(x.title) + '</b><div class="muted" style="font-size:13px">' + esc(kbvYmd(x.date) ? '開催日 ' + kbvYmd(x.date) : '') + ' ／ 到着希望 ' + esc(kbvYmd(x.arrive)) + ' ／ ' + esc(x.state) + (KBV.list.admin ? ' ／ ' + esc(x.by) : '') + '</div>' + (x.sched === '予約中' ? '<div style="margin-top:6px;padding:8px 10px;background:#fff7e0;border-radius:8px;font-size:13px">📅 <b>' + esc(kbvYmd(x.sendOn)) + '</b> の朝に、発注先へ自動で送ります <button class="btn kbcancel" data-i="' + i + '" style="margin-left:6px;padding:4px 12px;background:#fff;color:#c0392b;border:1.5px solid #c0392b">予約を取り消す</button></div>' : '') + '<button class="btn kbcp" data-i="' + i + '" style="margin-top:6px;background:#fff;color:var(--brand,#06c755);border:1.5px solid currentColor">前回をコピーして作る</button> <button class="btn kbpdf" data-i="' + i + '" style="margin-top:6px;background:#fff;color:#555;border:1.5px solid #ccc">PDFにする</button></div>'; }).join('') : '<p class="muted" style="margin:0">まだありません。</p>') + '</div>';
    sub('捨て看板依頼', h, 'officer');
    $('#kbnew').onclick = function () { KBV.d = kbNew(); KBV.tpl = ''; KBV.wzK = 'body'; kbwGo(1); };
    Array.prototype.forEach.call(document.querySelectorAll('.kbit .kbcp'), function (b) { b.onclick = function () { var x = KBV.list.items[Number(b.dataset.i)]; KBV.d = kbCopy(x.data); KBV.tpl = '前回の依頼'; KBV.wzK = 'body'; KBV.wzOpen0 = KBV.d.open || ''; KBV.wzOpenChg = false; kbwGo(2); }; });
    Array.prototype.forEach.call(document.querySelectorAll('.kbit .kbcancel'), function (b) { b.onclick = function () { var x = KBV.list.items[Number(b.dataset.i)]; if (!x || !confirm('「' + String(x.title || '').slice(0, 30) + '」の予約送信を取り消します。発注先には送られません。よろしいですか?')) return; b.disabled = true; api('o_kanban_cancel', { id: x.id }).then(function (r) { KBV.list = r; kbvSync(r); toast('予約を取り消しました'); kanbanDraw(); }).catch(function (e) { b.disabled = false; toast(e.message); }); }; });
    Array.prototype.forEach.call(document.querySelectorAll('.kbit .kbpdf'), function (b) { b.onclick = function () { var x = KBV.list.items[Number(b.dataset.i)]; kbvPdf(kbCopy(x.data), { arrive: x.arrive, receipt: '浜田山町会' }, b); }; });
    return;
  }
  if (st === 'wiz') { kbwDraw(); return; }
  if (st === 'form') {
    h = '<div class="card"><h2>看板の内容</h2><p class="muted" style="margin:0 0 10px">入れると、下に仕上がりが出ます。「赤くする文字を選ぶ」で、赤くしたい文字だけを選べます。</p><div id="kbtpl"></div><div id="kbroot"></div></div><div class="card"><h2>仕上がり</h2><div id="kbprev" style="overflow-x:auto"></div><button class="btn" id="kbok" style="margin-top:12px">仕上がりを確認する</button><button class="btn" id="kbcancel" style="margin-top:8px;background:#fff;color:#555;border:1.5px solid #ccc">やめる</button></div>';
    sub('捨て看板依頼', h, 'officer');
    kbTplMount($('#kbtpl'), { get: function () { return KBV.d; }, pick: function (dt) { KBV.d = kbCopy(dt); kanbanDraw(); window.scrollTo(0, 0); },
      save: function (n) { return api('o_kanban_tpl_save', { name: n, data: KBV.d }).then(kbvSync); }, del: function (id) { return api('o_kanban_tpl_delete', { id: id }).then(kbvSync); } });
    kbEditor($('#kbroot'), $('#kbprev'), KBV.d, null);
    $('#kbok').onclick = function () { if (!String(KBV.d.title || '').trim()) { toast('タイトルを入れてください'); return; } KBV.step = 'confirm'; kanbanDraw(); window.scrollTo(0, 0); };
    $('#kbcancel').onclick = function () { KBV.step = 'list'; kanbanDraw(); };
    return;
  }
  if (st === 'confirm') {
    h = '<div class="card wz"><div class="wzh"><span class="wzn">⑨</span><span class="wzp">仕上がり確認</span></div><div class="wzbar"><i style="width:' + Math.round(9 / 9 * 100) + '%"></i></div><h2 class="wzq">この仕上がりでよろしいですか?</h2><div style="overflow-x:auto">' + kbRender(KBV.d) + '</div><button class="btn" id="kbyes" style="margin-top:14px">OK(これで依頼する)</button><p class="muted" style="margin:14px 0 6px">直したいところを選んでください</p><div class="wzchips">' + ['①テンプレ', '②日付・タイトル', '③場所', '④開場', '⑤開演', '⑥演目・出演者', '⑦備考', '⑧協力'].map(function (x, i) { return '<button type="button" class="wzchip" data-fix="' + (i + 1) + '">' + x + '</button>'; }).join('') + '</div><button class="btn" id="kbback" style="margin-top:8px;background:#fff;color:#555;border:1.5px solid #ccc">赤い文字・大きさ・空きを、くわしく調整する</button><button class="btn" id="kbpdf" style="margin-top:8px;background:#fff;color:var(--brand,#06c755);border:1.5px solid currentColor">PDFにする(確認・保存用)</button></div>';
    sub('捨て看板依頼', h, 'officer');
    $('#kbyes').onclick = function () { KBV.step = 'order'; kanbanDraw(); window.scrollTo(0, 0); };
    $('#kbback').onclick = function () { KBV.step = 'form'; kanbanDraw(); };
    Array.prototype.forEach.call(document.querySelectorAll('[data-fix]'), function (b) { b.onclick = function () { var n = Number(b.dataset.fix); if (n === 1 && !confirm('テンプレートを選び直すと、いまの内容は置き換わります。よろしいですか?')) return; kbwGo(n); }; });
    $('#kbpdf').onclick = function () { kbvPdf(KBV.d, {}, this); };
    return;
  }
  if (st === 'order') {
    var today = new Date(), ymd = today.getFullYear() + '-' + ('0' + (today.getMonth() + 1)).slice(-2) + '-' + ('0' + today.getDate()).slice(-2), t2 = new Date(today.getTime() + 2 * 86400000), ymd2 = t2.getFullYear() + '-' + ('0' + (t2.getMonth() + 1)).slice(-2) + '-' + ('0' + t2.getDate()).slice(-2);
    h = '<div class="card"><h2>⑩ 発注の情報と、⑪ 送り方</h2><p class="muted" style="margin:0 0 6px">発注先は、管理システムで設定した宛先に送ります。</p>' +
      '<label class="muted" style="display:block;margin:6px 0 4px">⑩ いつまでに到着してほしいですか?</label><input type="date" id="kbarr" min="' + ymd + '" value="' + esc(KBV.arrive) + '" style="width:100%;box-sizing:border-box;font:inherit;padding:10px;border:1.5px solid #cfd6dd;border-radius:10px">' +
      '<label class="muted" style="display:block;margin:14px 0 4px">⑩ 領収書の宛名</label>' +
      '<div id="kbrc"><p style="margin:0 0 8px"><b>「浜田山町会」</b>でよろしいですか?</p><div style="display:flex;gap:8px"><button class="btn" id="kbr1" style="flex:1;' + (KBV.other ? 'background:#fff;color:#555;border:1.5px solid #ccc' : '') + '">はい</button><button class="btn" id="kbr2" style="flex:1;' + (KBV.other ? '' : 'background:#fff;color:#555;border:1.5px solid #ccc') + '">いいえ(入力する)</button></div></div>' +
      '<input type="text" id="kbrt" maxlength="60" placeholder="領収書の宛名を入力" value="' + esc(KBV.receipt) + '" style="' + (KBV.other ? '' : 'display:none;') + 'width:100%;box-sizing:border-box;font:inherit;padding:10px;border:1.5px solid #cfd6dd;border-radius:10px;margin-top:8px">' +
      '<label class="muted" style="display:block;margin:14px 0 4px">看板の枚数(ふつうは20枚)</label><div id="kbqv" style="display:flex;align-items:center;gap:12px"><b id="kbqt" style="font-size:22px">' + esc(KBV.qty || '20') + '枚</b><button type="button" id="kbqe" style="background:#fff;border:1.5px solid #cfd6dd;border-radius:10px;padding:6px 14px;font:inherit">✏ 編集</button></div><input type="text" id="kbq" inputmode="numeric" maxlength="6" placeholder="例: 20" value="' + esc(KBV.qty || '20') + '" style="display:none;width:100%;box-sizing:border-box;font:inherit;padding:10px;border:1.5px solid #cfd6dd;border-radius:10px">' +
      '<label class="muted" style="display:block;margin:14px 0 4px">⑪ 発注先へのメールを送るのは?</label><div style="display:flex;gap:8px"><button class="btn" id="kbs1" style="flex:1;' + (KBV.sched ? 'background:#fff;color:#555;border:1.5px solid #ccc' : '') + '">今すぐ送る</button><button class="btn" id="kbs2" style="flex:1;' + (KBV.sched ? '' : 'background:#fff;color:#555;border:1.5px solid #ccc') + '">日を決めて送る(予約)</button></div>' + (KBV.sched ? '<input type="date" id="kbson" min="' + ymd2 + '" value="' + esc(KBV.sendOn) + '" style="width:100%;box-sizing:border-box;font:inherit;padding:10px;border:1.5px solid #cfd6dd;border-radius:10px;margin-top:8px"><p class="muted" style="font-size:12.5px;margin:6px 0 0">その日の朝に、自動で発注先へ送ります。前日に役員のチャットでお知らせします。やめるときは、「これまでの依頼」の「予約を取り消す」を押してください(取り消さなければ、そのまま送ります)。</p>' : '') + '<button class="btn" id="kbsend" style="margin-top:16px">' + (KBV.sched ? 'この内容で予約して依頼する' : 'この内容で依頼する') + '</button><button class="btn" id="kbback2" style="margin-top:8px;background:#fff;color:#555;border:1.5px solid #ccc">戻る</button></div>';
    sub('捨て看板依頼', h, 'officer');
    $('#kbqe').onclick = function () { $('#kbqv').style.display = 'none'; $('#kbq').style.display = ''; $('#kbq').focus(); };
    var keep = function () { KBV.arrive = $('#kbarr').value; KBV.receipt = $('#kbrt').value; KBV.qty = $('#kbq').value; if ($('#kbson')) KBV.sendOn = $('#kbson').value; };
    $('#kbs1').onclick = function () { keep(); KBV.sched = false; kanbanDraw(); };
    $('#kbs2').onclick = function () { keep(); KBV.sched = true; kanbanDraw(); };
    $('#kbr1').onclick = function () { keep(); KBV.other = false; kanbanDraw(); };
    $('#kbr2').onclick = function () { keep(); KBV.other = true; kanbanDraw(); };
    $('#kbback2').onclick = function () { keep(); KBV.step = 'confirm'; kanbanDraw(); };
    $('#kbsend').onclick = function () {
      keep(); if (!KBV.arrive) { toast('到着希望日を選んでください'); return; }
      if (KBV.other && !KBV.receipt.trim()) { toast('領収書の宛名を入力してください'); return; }
      if (KBV.sched && !KBV.sendOn) { toast('メールを送る日を選んでください'); return; }
      if (KBV.sched && KBV.sendOn < ymd2) { toast('送る日は、明後日以降にしてください'); return; }
      var b = this; if (KBV.busy) return; KBV.busy = true; b.disabled = true;
      var rcp = KBV.other ? KBV.receipt.trim() : '浜田山町会', pdf = ''; try { pdf = kbPdfB64(KBV.d, { arrive: KBV.arrive, receipt: rcp, qty: KBV.qty }); } catch (e) { pdf = ''; }
      if (KBV.sched && !pdf) { KBV.busy = false; b.disabled = false; toast('予約用のPDFを作れませんでした'); return; }
      api('o_kanban_submit', { data: KBV.d, arrive: KBV.arrive, receipt: rcp, qty: KBV.qty, pdf: pdf, sendOn: KBV.sched ? KBV.sendOn : '' }).then(function (r) { KBV.busy = false; KBV.list = r; kbvSync(r); KBV.mail = r.mailNote || ''; KBV.scheduled = r.scheduled || ''; KBV.step = 'done'; kanbanDraw(); window.scrollTo(0, 0); }).catch(function (e) { KBV.busy = false; b.disabled = false; toast(e.message); });
    };
    return;
  }
  h = '<div class="card"><h2>' + (KBV.scheduled ? '予約しました' : '依頼しました') + '</h2><p style="margin:0 0 10px">' + (KBV.scheduled ? '<b>' + esc(kbvYmd(KBV.scheduled)) + '</b> の朝に、発注先へ自動でメールを送ります。前日に、役員のチャットでお知らせします。やめるときは、「これまでの依頼」の「予約を取り消す」を押してください(取り消さなければ、そのまま送ります)。<br>' : '') + (KBV.scheduled ? '' : /^送信済/.test(KBV.mail || '') ? '発注先に、PDFつきのメールを送りました。' : (KBV.mail && !/未設定/.test(KBV.mail) ? '依頼は届きましたが、発注先へのメールは送れませんでした(管理者が管理システムから送ります)。' : '')) + '役員にお知らせが届きました。到着希望日は <b>' + esc(kbvYmd(KBV.arrive)) + '</b>、領収書の宛名は <b>' + esc(KBV.other ? KBV.receipt : '浜田山町会') + '</b> で承りました。</p><div style="overflow-x:auto">' + kbRender(KBV.d) + '</div><button class="btn" id="kbdpdf" style="margin-top:14px;background:#fff;color:var(--brand,#06c755);border:1.5px solid currentColor">PDFを開く</button><button class="btn" id="kbdone" style="margin-top:8px">閉じる</button></div>';
  sub('捨て看板依頼', h, 'officer');
  $('#kbdpdf').onclick = function () { kbvPdf(KBV.d, { arrive: KBV.arrive, receipt: KBV.other ? KBV.receipt : '浜田山町会', qty: KBV.qty }, this); };
  $('#kbdone').onclick = function () { KBV.step = 'list'; KBV.other = false; KBV.arrive = ''; KBV.receipt = ''; KBV.qty = '20'; KBV.sched = false; KBV.sendOn = ''; KBV.scheduled = ''; kanbanDraw(); };
}

function sokaiView() {
  sub('総会', '<div class="skel" style="height:200px"></div>', 'officer');
  api('o_sokai_list', SK.year ? { year: SK.year } : {}).then(function (d) { SK.data = d; SK.year = d.year; sokaiDraw(); }).catch(function (e) { sub('総会', errCard(e), 'officer'); });
}
function sokaiDraw() {
  var d = SK.data, ys = [d.year - 1, d.year, d.year + 1].filter(function (y, i, a) { return a.indexOf(y) === i; });
  var h = '<div class="card"><label class="muted" style="display:block;margin-bottom:4px">総会を開く年</label><select id="sky" style="width:100%;font:inherit;padding:9px;border-radius:10px;border:1.5px solid var(--line)">' + ys.map(function (y) { return '<option value="' + y + '"' + (y === d.year ? ' selected' : '') + '>' + y + '年(' + reiwaY(y - 2019) + 'の総会)</option>'; }).join('') + '</select></div>' +
    '<div class="card rpform"><h2>総会当日の出席者数</h2><p class="muted" style="margin:0 0 6px">当日の出席者数と、委任状の出席者数を入れます。管理システムの司会台本にも、同じ数字が入ります。</p><div class="two"><div><label for="sat">本日の出席者数</label><input id="sat" type="number" min="0" max="9999" inputmode="numeric" placeholder="0" value="' + esc(d.attend && d.attend.at !== undefined ? d.attend.at : '') + '"></div><div><label for="spr">委任状の出席者数</label><input id="spr" type="number" min="0" max="9999" inputmode="numeric" placeholder="0" value="' + esc(d.attend && d.attend.pr !== undefined ? d.attend.pr : '') + '"></div></div><p id="ssum" class="small" style="margin:8px 2px 0"></p><button class="btn" id="sgo" style="margin-top:10px">出席者数を保存する</button></div>' +
    '<div class="card"><h2>資料</h2>' + (d.docs.length ? d.docs.map(function (x) {
      return '<div class="skdoc" data-id="' + esc(x.id) + '"><img src="' + esc(x.pages[0].thumb.replace('w1600', 'w200')) + '" alt="" loading="lazy"><div style="flex:1"><b>' + esc(x.title) + '</b><div class="muted">' + x.pages.length + 'ページ ・ ' + esc((x.at || '').slice(5, 10)) + ' ' + esc(x.by || '') + '</div></div><span class="muted">›</span></div>';
    }).join('') : '<p class="muted" style="margin:0">まだ資料がありません。</p>') + '</div>' +
    '<div class="card rpform"><h2>資料を入れる・足す</h2><p class="muted" style="margin:0 0 6px">PDFや、写真(何枚でも)を選べます。PDFは1ページずつ写真にして保存します(60ページまで)。</p>' +
    '<label>資料の名前(既にある資料に足すときは、下で選びます)</label><input id="skt" type="text" maxlength="60" placeholder="例: 令和8年度 総会議案書">' +
    (d.docs.length ? '<label>足す先</label><select id="skd"><option value="">新しい資料として入れる</option>' + d.docs.map(function (x) { return '<option value="' + esc(x.id) + '">' + esc(x.title) + ' に足す</option>'; }).join('') + '</select>' : '') +
    '<label>ファイル</label><input id="skf" type="file" accept="application/pdf,image/*" multiple><div id="skp" class="muted" style="margin-top:8px"></div><button class="btn" id="skgo" style="margin-top:10px">アップロードする</button></div>';
  sub('総会', h, 'officer');
  $('#sky').onchange = function () { SK.year = +this.value; sokaiView(); };
  Array.prototype.forEach.call(document.querySelectorAll('.skdoc'), function (r) { r.onclick = function () { location.hash = '#o_sokai/' + encodeURIComponent(r.dataset.id); }; });
  $('#skgo').onclick = sokaiUpload;
  var sum = function () { var a = $('#sat').value, b = $('#spr').value; $('#ssum').innerHTML = (a === '' && b === '') ? '' : '合計出席者数: <b>' + ((+a || 0) + (+b || 0)) + '名</b>'; };
  $('#sat').oninput = sum; $('#spr').oninput = sum; sum();
  $('#sgo').onclick = function () {
    var a = $('#sat').value.trim(), b = $('#spr').value.trim(), btn = this;
    if (a === '' && b === '') return toast('数字を入れてください');
    btn.disabled = true;
    api('o_sokai_attend', { year: SK.year, at: a, pr: b }).then(function (r) { SK.data.attend = r.attend; toast('出席者数を保存しました'); btn.disabled = false; }).catch(function (e) { btn.disabled = false; toast(e.message || '保存できませんでした'); });
  };
}
function sokaiUpload() {
  var files = Array.prototype.slice.call($('#skf').files || []), title = $('#skt').value.trim(), docId = $('#skd') ? $('#skd').value : '';
  if (!files.length) return toast('ファイルを選んでください');
  if (!docId && !title) return toast('資料の名前を入れてください');
  var btn = $('#skgo'), pr = $('#skp'), done = 0; btn.disabled = true;
  function send(data, name) {
    var req = { year: SK.year, name: name, data: data }; if (docId) req.docId = docId; else req.title = title;
    return api('o_sokai_add', req).then(function (r) { docId = r.docId; SK.data = { year: r.year, docs: r.docs, admin: SK.data.admin, attend: SK.data.attend }; done++; pr.textContent = done + 'ページ 保存しました…'; });
  }
  var chain = Promise.resolve();
  files.forEach(function (f) {
    chain = chain.then(function () {
      if (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)) return pdfEach(f, function (data, no, n) { pr.textContent = '「' + f.name + '」 ' + no + '/' + n + 'ページを保存中…'; return send(data, f.name.replace(/\.pdf$/i, '') + '_' + no + '.jpg'); });
      if (/^image\//.test(f.type)) return shrinkImage(f, 1600).then(function (data) { return send(data, f.name); });
      throw new Error('「' + f.name + '」は使えません(PDFか写真だけです)');
    });
  });
  chain.then(function () { toast(done + 'ページを保存しました'); sokaiDraw(); }).catch(function (e) { btn.disabled = false; pr.textContent = ''; toast(e.message || '保存できませんでした'); if (done) sokaiView(); });
}
function sokaiDocView(id) {
  var run = function () {
    var x = SK.data.docs.filter(function (z) { return z.id === id; })[0];
    if (!x) return sub('総会', '<div class="card"><p class="muted">この資料は見つかりません。</p></div>', 'o_sokai');
    sub(x.title, '<div class="pgn" id="pgn">1 / ' + x.pages.length + '</div><div class="pgv" id="pgv">' + x.pages.map(function (p, i) { return '<div class="pgi"><img src="' + esc(p.thumb) + '" alt="' + (i + 1) + 'ページ" ' + (i < 2 ? '' : 'loading="lazy"') + '></div>'; }).join('') + '</div>' +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="sbtn" id="pgz">拡大して見る</button>' + (SK.data.admin ? '<button class="sbtn" id="pgdel" style="color:var(--bad)">このページを削除</button><button class="sbtn" id="pgdelall" style="color:var(--bad)">資料ごと削除</button>' : '') + '</div>' +
      '<p class="muted" style="margin-top:8px">左右にスライドするとページが変わります。</p>', 'o_sokai');
    var v = $('#pgv'), n = x.pages.length;
    v.onscroll = function () { var i = Math.round(v.scrollLeft / Math.max(1, v.clientWidth + 10)); $('#pgn').textContent = (Math.min(n - 1, i) + 1) + ' / ' + n; };
    $('#pgz').onclick = function () { v.classList.toggle('zm'); this.textContent = v.classList.contains('zm') ? '元の大きさに戻す' : '拡大して見る'; };
    if (SK.data.admin) {
      $('#pgdel').onclick = function () { var i = Math.min(n - 1, Math.round(v.scrollLeft / Math.max(1, v.clientWidth + 10))); cf((i + 1) + 'ページ目を削除します。よろしいですか?', function () { api('a_sokai_delete', { year: SK.year, docId: id, fid: x.pages[i].fid }).then(function (r) { SK.data.docs = r.docs; toast('削除しました'); sokaiDocView(id); }).catch(function (e) { toast(e.message); }); }); };
      $('#pgdelall').onclick = function () { cf('「' + x.title + '」をすべて削除します。よろしいですか?', function () { api('a_sokai_delete', { year: SK.year, docId: id }).then(function (r) { SK.data.docs = r.docs; toast('削除しました'); location.hash = '#o_sokai'; }).catch(function (e) { toast(e.message); }); }); };
    }
  };
  if (SK.data) return run();
  api('o_sokai_list', {}).then(function (d) { SK.data = d; SK.year = d.year; run(); }).catch(function (e) { sub('総会', errCard(e), 'o_sokai'); });
}
/* ---------- 説明書(画面の最後尾の帯。管理システムの「LINE説明書」で入れた資料) ---------- */
var MN = { docs: null };
function manualShow(x, back) {
  sub(x.title, '<div class="pgn" id="pgn">1 / ' + x.pages.length + '</div><div class="pgv" id="pgv">' + x.pages.map(function (p, i) { return '<div class="pgi"><img src="' + esc(p.thumb) + '" alt="' + (i + 1) + 'ページ" ' + (i < 2 ? '' : 'loading="lazy"') + '></div>'; }).join('') + '</div>' +
    '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="sbtn" id="pgz">拡大して見る</button></div>' +
    '<p class="muted" style="margin-top:8px">左右にスライドするとページが変わります。</p>', back);
  var v = $('#pgv'), n = x.pages.length;
  v.onscroll = function () { var i = Math.round(v.scrollLeft / Math.max(1, v.clientWidth + 10)); $('#pgn').textContent = (Math.min(n - 1, i) + 1) + ' / ' + n; };
  $('#pgz').onclick = function () { v.classList.toggle('zm'); this.textContent = v.classList.contains('zm') ? '元の大きさに戻す' : '拡大して見る'; };
}
function manualView(id) {
  var run = function () {
    var docs = MN.docs || [];
    if (!docs.length) return sub('説明書', '<div class="card"><p class="muted" style="margin:0">説明書は、まだ登録されていません。</p></div>', 'home');
    var one = id ? docs.filter(function (z) { return z.id === id; })[0] : (docs.length === 1 ? docs[0] : null);
    if (one) return manualShow(one, docs.length === 1 ? 'home' : 'manual');
    sub('説明書', '<div class="card"><h2>説明書</h2>' + docs.map(function (x) {
      return '<div class="skdoc" data-id="' + esc(x.id) + '"><img src="' + esc(x.pages[0].thumb.replace('w1600', 'w200')) + '" alt="" loading="lazy"><div style="flex:1"><b>' + esc(x.title) + '</b>' + (x.officer ? ' <span class="tg">役員用</span>' : '') + '<div class="muted">' + x.pages.length + 'ページ</div></div></div>';
    }).join('') + '</div>', 'home');
    Array.prototype.forEach.call(document.querySelectorAll('.skdoc'), function (r) { r.onclick = function () { location.hash = '#manual/' + encodeURIComponent(r.dataset.id); }; });
  };
  if (MN.docs && id) return run();
  sub('説明書', '<div class="skel" style="height:200px"></div>', 'home');
  api('manual_list', {}).then(function (d) { MN.docs = d.docs; run(); }).catch(function (e) { sub('説明書', errCard(e), 'home'); });
}
function dowJs(ymd) { var p = ymd.split('-'); return '日月火水木金土'.charAt(new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay()); }

/* ---------- イベント ---------- */
var EV = { state: null };
function evLoad() { return api('ev_state').then(function (s) { EV.state = s; return s; }); }
function gradeTag(g) { return g ? ' <span class="muted">(' + esc(g) + ')</span>' : ''; }
function evWd_(d) { var m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(d || ''); return m ? m[1] + '/' + (+m[2]) + '/' + (+m[3]) + '(' + ['日', '月', '火', '水', '木', '金', '土'][new Date(+m[1], m[2] - 1, +m[3]).getDay()] + ')' : ''; }
function evStateTag_(ev) {
  var fd = function (v) { var m = /^(\d{4})-(\d{1,2})-(\d{1,2})[ T](\d{1,2}:\d{2})/.exec(v || ''); return m ? (+m[2]) + '月' + (+m[3]) + '日 ' + m[4] : ''; };
  if (ev.open) return '<span class="tg ok">予約受付中' + (ev.rsvEnd ? ' 〜' + esc(fd(ev.rsvEnd)) : ev.end ? ' 〜' + esc(fmtDate(ev.end)) : '') + '</span>';
  if (ev.state === 'イベント終了') return '<span class="tg">イベントは終了しました</span>';
  if (ev.state === '予約終了') return '<span class="tg">予約の受付は終了しました</span>';
  if (ev.rsvStart && ev.status === '予約開始') return '<span class="tg">イベント前(予約は ' + esc(fd(ev.rsvStart)) + ' から)</span>';
  return '<span class="tg">イベント前(まだ予約は始まっていません)</span>';
}
/* 🤖通知案内: 日付+時間+場所 */
function evRobot_(ev) {
  if (ev.state === 'イベント終了') return '';
  var nt = ev.nt || {}, dt = evWd_(nt.date || ev.date), tm = nt.time || '', pl = nt.place || ''; if (!dt && !tm && !pl) return '';
  return '<div style="display:flex;gap:10px;align-items:flex-start;margin:10px 0 0;padding:10px 12px;border-radius:14px;background:#fff8d6;border:1px solid #ecd567"><span style="font-size:30px;line-height:1">🤖</span><div style="font-weight:700;line-height:1.7">' + (dt ? '📅 ' + esc(dt) + '<br>' : '') + (tm ? '🕐 ' + esc(tm) + '<br>' : '') + (pl ? '📍 ' + esc(pl) : '') + '</div></div>';
}
/* イベントの申込が始まっているとき、入ったらまず大きな画面でお知らせ(申込済みのイベントは出さない) */
function evIntro_(s) {
  if (!EV.intro) return; EV.intro = false;
  var WD = ['日', '月', '火', '水', '木', '金', '土'];
  var list = (s.events || []).filter(function (e) { return e.open && !(e.apps && e.apps.length); }); if (!list.length) return;
  var old = document.getElementById('evintro'); if (old) old.remove();
  var d = document.createElement('div'); d.id = 'evintro'; d.style.cssText = 'position:fixed;inset:0;z-index:9000;background:#fff8d6;overflow:auto;display:flex;flex-direction:column;justify-content:center;padding:24px 20px;box-sizing:border-box;text-align:center';
  d.innerHTML = '<div style="font-size:64px;line-height:1">🤖</div><div style="font-weight:800;color:#7a5a00;margin:4px 0 10px">AIの案内</div>' + list.map(function (e) {
    var nt = e.nt || {}, dt = evWd_(nt.date || e.date); e = Object.assign({}, e, { time: nt.time || e.time, place: nt.place || e.place });
    return '<div style="position:relative;margin:0 auto 18px;max-width:340px;padding:16px 14px;border-radius:18px;background:#fff;border:2px solid #ecd567;box-shadow:0 2px 8px rgba(0,0,0,.08)"><span style="position:absolute;top:-10px;left:50%;margin-left:-9px;width:16px;height:16px;background:#fff;border-left:2px solid #ecd567;border-top:2px solid #ecd567;transform:rotate(45deg)"></span>' +
      '<div style="font-size:20px;font-weight:800;line-height:1.5;color:#7a5a00">🎉 ' + esc(e.name) + 'の申込が<br>開始されました</div>' +
      '<div style="margin:8px 0 0;font-weight:700;font-size:16px">対象の方はお申し込みをお忘れなく</div>' +
      '<div style="margin:12px 0 0;padding:10px;border-radius:12px;background:#fff8d6;line-height:1.8;font-size:17px;font-weight:700">' + (dt ? esc(dt) + '　' : '') + esc(e.time || '') + (e.place ? '<br>' + esc(e.place) : '') + '</div></div>';
  }).join('') + '<div style="max-width:340px;width:100%;margin:6px auto 0"><button type="button" class="btn" id="evgo" style="color:#fff">申込に進む</button><button type="button" class="btn" id="evhome" style="margin:10px 0 0;background:#fff;color:#000;border:2px solid #ccc;box-shadow:none">対象外なのでホームに戻る</button></div>';
  document.body.appendChild(d);
  $('#evgo').onclick = function () { d.remove(); };
  $('#evhome').onclick = function () { d.remove(); go('home'); };
}
function eventView() {
  sub('イベント', '<div class="skel" style="height:300px"></div>');
  evLoad().then(function (s) {
    setTimeout(function () { evIntro_(s); }, 50);
    if (s.noMember) return sub('イベント', '<div class="notice-box">ご自身の会員番号が確認できないため、この機能はまだ使えません。役員にお問い合わせください。</div>');
    var h = '<p class="muted" style="margin:0 0 12px">' + esc(s.year) + '年度のお申し込みです。ご家族は同じ「対象者」を共有します。</p>' +
      (s.feeUnpaid ? '<div class="notice-box" style="border:2px solid #c0392b;background:#fdecea"><b style="color:#c0392b">町会費が 未納です</b><br>' + esc(s.feeYear) + '年度の町会費が 未納のため、祭礼の「自動申込」は 停止中です(納入されると 自動で 再開します)。当日 QRを 見せても「未納です」と 表示されます。</div>' : '');
    s.events.forEach(function (ev) {
      var chs = ev.apps.map(function (a) { return a.channel === '紙申込書' ? '紙の申込書' : a.channel === 'グーグルフォーム' ? 'フォーム' : a.channel; });
      h += '<div class="card"><h2>' + esc(ev.name) + (ev.apps.length ? ' <span class="tg ok">申込済み(' + esc(chs.join('・')) + ')</span>' : '') + '</h2>' +
        evStateTag_(ev) + (ev.date ? '<span class="tg">イベント開始日 ' + esc(fmtDate(ev.date)) + '</span>' : '') + evRobot_(ev) +
        (ev.note ? '<div class="mbody" style="margin-top:8px">' + linkify(ev.note) + '</div>' : '');
      if (ev.apps.length) h += '<p class="small" style="margin:10px 0 0">' + (ev.apps.some(function (a) { return a.channel === '紙申込書'; }) ? '紙でお申し込みの方は、引換券で受け取れます。' : '') + '当日は、<b>会員証のQR</b>を受付で見せてください(フォームのQRメールをお持ちの方はそれでも大丈夫です)。QRがわからないときは、お名前で受付できます。</p>';
      if (ev.apps.length) h += '<div style="margin-top:10px">' + ev.apps.map(function (a) {
        return '<div class="rp' + (a.mine ? ' me' : '') + '"><div class="who">' + esc(a.channel) + (a.auto ? '' : 'から申込') + ' ・ ' + esc(fmtMd(a.date)) + (a.received ? ' ・ 受取済み' : '') + '</div>' +
          '<div class="tx">' + a.people.map(function (p) { return esc(p.name) + gradeTag(p.grade); }).join('、') + ' ／ ' + a.count + '個' + (a.note ? '<br><span class="muted">' + esc(a.note) + '</span>' : '') + '</div>' +
          (a.editable ? '<div class="inrow" style="margin-top:8px"><button class="sbtn" data-ed="' + esc(ev.name) + '|' + esc(a.id) + '">直す</button><button class="sbtn" data-cx="' + esc(a.id) + '" style="color:var(--bad);border-color:var(--bad)">取り消す</button></div>' :
            (a.channel !== 'LINE' && !a.auto ? '<div class="small">LINE以外の申込は、役員が直します。</div>' : '')) + '</div>';
      }).join('') + '</div>';
      else h += '<p class="muted" style="margin:10px 0 0">申込はまだありません。</p>';
      var pl = s.people.filter(function (p) { return !p.event || p.event === ev.name; });
      if (ev.name === '祭礼') {
        var au = pl.filter(function (p) { return p.auto; });
        h += '<div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line)"><b>毎年 自動申込</b>' + (au.length ? au.map(function (p) {
          return '<div class="inrow" style="align-items:center;margin:8px 0 0"><div style="flex:1;min-width:0">' + esc(p.name) + gradeTag(p.grade) + ' <span class="tg ok">自動申込</span>' + (p.autoPaused ? ' <span class="tg">今年は 停止中</span>' : '') + (s.feeUnpaid ? ' <span class="tg" style="color:#c0392b">未納で停止中</span>' : '') + '</div>' + (p.autoPaused ? '<button class="sbtn" data-aon="' + esc(p.id) + '" style="margin-right:6px">再開する</button>' : '') + '<button class="sbtn" data-aoff="' + esc(p.id) + '" style="color:var(--bad);border-color:var(--bad)">やめる</button></div>';
        }).join('') : '<p class="muted" style="margin:6px 0 0">設定している お子様は いません。</p>') +
          '<p class="small" style="margin:6px 0 0">小学校を 卒業するまで、毎年 自動で 申込されます。町会費が 9/1 時点で 未納の年は 止まり、納入されると 自動で 再開します。申し込むときに「毎年 自動申込」を 選べます。</p><p class="small" style="margin:6px 0 0">毎年9月1日に リマインドを お送りします(チャットに 届きます)。9月10日までに チャットの 既読が ない場合は、申込を 停止します。(停止しても、ここの「再開する」で もどせます)</p>' +
          (pl.filter(function (p) { return !p.auto && /^(小[1-6]|年長|年中|年少|未就学|幼稚園|保育園)/.test(p.grade || ''); }).map(function (p) { return '<button class="sbtn" style="margin:6px 6px 0 0" data-aon="' + esc(p.id) + '">＋ ' + esc(p.name) + 'さんを 自動申込にする</button>'; }).join('')) + '</div>';
      }
      if (ev.name === '祭礼' && s.guardian) h += '<div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line)"><b>保護者</b><div class="muted" style="margin-top:4px">' + esc(s.guardian.name) + ' ・ ' + esc(s.guardian.email) + '</div><button class="sbtn" id="gedit" style="margin-top:6px">直す</button></div>';
      h += '<div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line)"><b>' + esc(ev.name) + 'の対象者</b>' + (pl.length ? pl.map(function (p) {
        return '<div class="inrow" style="align-items:center;margin:8px 0 0"><div style="flex:1;min-width:0">' + esc(p.name) + (ev.name === '祭礼' ? gradeTag(p.grade) : '') + '</div><button class="sbtn" data-pe="' + esc(p.id) + '|' + esc(ev.name) + '">直す</button></div>';
      }).join('') : '<p class="muted" style="margin:6px 0 0">まだ登録がありません。</p>') + '<div style="height:8px"></div><button class="btn ghost" data-pn="' + esc(ev.name) + '">＋ ' + esc(ev.name) + '対象者登録</button>' + (ev.name === '祭礼' ? '<p class="small" style="margin:6px 0 0">生年月日で登録すると、学年が毎年自動で変わります。</p>' : '<p class="small" style="margin:6px 0 0">70歳以上の方が対象です。</p>') + '</div>';
      var mine = ev.apps.filter(function (a) { return a.mine; })[0], other = ev.apps.filter(function (a) { return !a.mine; })[0];
      h += '<div style="height:12px"></div>' + (ev.open && !ev.apps.length ? '<button class="btn" data-ap="' + esc(ev.name) + '">申し込む</button>' : '') +
        (ev.open && ev.apps.length ? '<button class="btn" type="button" disabled aria-disabled="true" style="opacity:.4;filter:grayscale(1);cursor:not-allowed">申し込む(申込済みのため押せません)</button>' : '') +
        (ev.apps.length ? '<p class="small" style="margin:8px 0 8px">' + (other && other.auto ? '「' + esc(other.channel) + '」が、自動で入っています(受取は QRで)。' : other ? 'ご家族の方が、すでに「' + esc(other.channel === 'グーグルフォーム' ? 'フォーム' : other.channel === '紙申込書' ? '紙の申込書' : other.channel) + '」で申込済みです。' : '') + '申込は、1会員(ご家族を含む)につき1件です。<b>数量を変えたいときは、チャットで役員へお送りください。</b></p><button class="sbtn" data-mailnew="1">チャットで役員へ送る</button>' : '') + '</div>';
    });
    sub('イベント', h);
    Array.prototype.forEach.call(document.querySelectorAll('[data-ap]'), function (b) { b.onclick = function () { EV.edit = null; EV.back = null; go('evapply/' + b.dataset.ap); }; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-ed]'), function (b) { b.onclick = function () { var x = b.dataset.ed.split('|'); EV.edit = x[1]; go('evapply/' + x[0]); }; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-pe]'), function (b) { b.onclick = function () { var x = b.dataset.pe.split('|'); EV.pev = x[1]; go('evperson/' + x[0]); }; });
    var ge = $('#gedit'); if (ge) ge.onclick = function () { go('evguardian'); };
    Array.prototype.forEach.call(document.querySelectorAll('[data-aon],[data-aoff]'), function (b) {
      b.onclick = function () {
        var on = !!b.dataset.aon, id = b.dataset.aon || b.dataset.aoff;
        cf(on ? '毎年、小学校を卒業するまで 自動で申込します。よろしいですか?' : '自動申込を やめます(これまでの申込は そのままです)。よろしいですか?', function () {
          b.disabled = true; api('ev_auto_set', { personIds: [id], on: on }).then(function () { toast(on ? '自動申込にしました' : 'やめました'); EV.state = null; eventView(); }).catch(function (e) { b.disabled = false; toast(e.message); });
        });
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-mailnew]'), function (b) { b.onclick = function () { go('mailnew'); }; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-pn]'), function (b) { b.onclick = function () { go('evreg/' + b.dataset.pn); }; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-cx]'), function (b) {
      b.onclick = function () {
        cf('この申込を取り消します。よろしいですか?', function () {
        b.disabled = true; api('ev_cancel', { id: b.dataset.cx }).then(function () { toast('取り消しました'); eventView(); }).catch(function (e) { b.disabled = false; toast(e.message); });
        });
      };
    });
  }).catch(function (e) { offErr('イベント', e, 'home'); });
}
function gradeLabel(y, m, d, year) {
  var age = year - y - ((m > 4 || (m === 4 && d > 1)) ? 1 : 0);
  if (age < 0) return '';
  if (age >= 12) return '中学生以上(対象外)';
  if (age >= 6) return '小学校' + (age - 5) + '年生(対象)';
  return age === 5 ? '年長(対象)' : age === 4 ? '年中(対象)' : age === 3 ? '年少(対象)' : '未就学(対象)';
}
/** 対象者の登録と申込を、ひとつの画面で(登録だけして申込を忘れないように)。祭礼=保護者(最初だけ)+お子様の行 / 演芸会=70歳以上のチェック+氏名の行 */
function evRegView(name) {
  var fest = name === '祭礼';
  var go2 = function (s) {
    var ev = s.events.filter(function (x) { return x.name === name; })[0];
    if (!ev) return go('event');
    var Y = s.year, pl = s.people.filter(function (p) { return !p.event || p.event === name; });
    var app = ev.apps[0] || null, canApply = ev.open && (!app || app.editable), locked = ev.open && app && !app.editable;
    var inApp = {}; if (app) app.people.forEach(function (p) { inApp[p.name] = 1; });
    var nrow = 0;
    var opts = function (from, to, desc) { var o = '<option value="">--</option>'; for (var i = from; i <= to; i++) { var v = desc ? to - (i - from) : i; o += '<option value="' + v + '">' + v + '</option>'; } return o; };
    function newRow() {
      var i = ++nrow;
      return '<div class="card nr" data-r="' + i + '" style="margin:10px 0;padding:12px;background:var(--bg2,#f6f8fb)"><div class="field"><label class="l" for="rn' + i + '">' + (fest ? 'お子様氏名' : '氏名') + '</label><input class="inp rn" id="rn' + i + '" maxlength="30"></div>' +
        (fest ? '<div class="field"><span class="l" style="display:block;font-weight:700;margin-bottom:6px">お子様生年月日</span><div class="inrow" style="gap:6px"><select class="inp ry" aria-label="年">' + opts(Y - 12, Y, true) + '</select><select class="inp rm" aria-label="月">' + opts(1, 12) + '</select><select class="inp rd" aria-label="日">' + opts(1, 31) + '</select></div><div class="hint rg" style="margin-top:4px"></div></div>' : '') +
        (canApply && !app ? '<label class="opt"><input type="checkbox" class="rap" checked><span>' + (fest ? '今年度の申込に入れる' : '今年度のお土産引換の申込に入れる') + '</span></label>' : '') + '</div>';
    }
    var h = '<div class="card">' + (ev.note ? '<div class="notice-box">' + linkify(ev.note) + '</div>' : '');
    if (fest && !s.guardian) h += '<div class="notice-box">最初の登録のときだけ、保護者の方のお名前とメールアドレスをおたずねします(次回からは不要です)。</div><div class="field"><label class="l" for="gn">保護者のお名前<span class="req">必須</span></label><input class="inp" id="gn" maxlength="40"></div><div class="field"><label class="l" for="gm">保護者のメールアドレス<span class="req">必須</span></label><input class="inp" id="gm" type="email" inputmode="email" maxlength="120"></div>';
    else if (fest) h += '<p class="small" style="margin:0 0 8px">保護者: ' + esc(s.guardian.name) + '(' + esc(s.guardian.email) + ') <button class="sbtn" id="gedit" type="button">直す</button></p>';
    if (!fest) h += '<div class="field"><span class="l" style="display:block;font-weight:700;margin-bottom:6px">あなた(またはご家族)は70歳以上ですか?<span class="req">必須</span></span><label class="opt"><input type="checkbox" id="o70"' + (pl.length ? ' checked' : '') + '><span>はい(70歳以上です)</span></label></div><b>お土産引換の対象者を、全員登録してください</b>';
    else h += '<b>登録済みのお子様</b>';
    h += '<div id="exl">' + (pl.length ? pl.map(function (p) {
      var bad = fest && !/^(小[1-6]|年長|年中|年少|未就学|幼稚園|保育園)/.test(p.grade || ''), chk = app ? !!inApp[p.name] : !bad;
      return '<div class="inrow" style="align-items:center;margin:8px 0 0"><div style="flex:1;min-width:0">' + esc(p.name) + (fest ? gradeTag(p.grade) : '') + '</div>' +
        (canApply && !bad ? '<label class="opt" style="margin:0"><input type="checkbox" class="exap" data-id="' + esc(p.id) + '" data-n="' + esc(p.name) + '"' + (chk ? ' checked' : '') + (app && !inApp[p.name] ? ' disabled' : '') + '><span>申込</span></label>' : (app && inApp[p.name] ? '<span class="tg ok">申込済み</span>' : '')) +
        '<button class="sbtn" data-pe="' + esc(p.id) + '">編集</button><button class="sbtn" data-pd="' + esc(p.id) + '" data-n="' + esc(p.name) + '" style="color:var(--bad);border-color:var(--bad)">削除</button></div>';
    }).join('') : '<p class="muted" style="margin:6px 0 0">まだ登録がありません。</p>') + '</div>' +
      '<div id="nrows">' + newRow() + '</div><button class="sbtn" id="addrow" type="button">＋ ' + (fest ? '次のお子様を追加' : '追加する') + '</button>';
    if (canApply) h += '<div class="field" style="margin-top:14px"><label class="l" for="an">連絡事項(任意)</label><input class="inp" id="an" maxlength="200" value="' + esc(app ? app.note : '') + '"></div><p class="hint">「申込」にチェックを入れた方で、今年度の申込をします。申込個数は人数で自動です。</p>';
    else if (locked) h += '<p class="small">すでに他の方法で申込があります。人数を増やしたいときは、役員へご連絡ください(登録だけはできます)。</p>';
    else if (ev.apps.length) h += '<p class="small">申込のあとで人数を増やしたいときは、役員へご連絡ください(登録だけはできます)。</p>';
    else h += '<p class="small">いまは申込の受付期間ではありません。登録だけ先にしておけます。</p>';
    h += '<button class="btn" id="rsv" style="margin-top:12px">' + (canApply ? '保存して申し込む' : '保存する') + '</button></div>';
    sub(name + '対象者登録' + (canApply ? '・申込' : ''), h, 'event');
    function bindRow(r) {
      var gl = function () { var y = +$('.ry', r).value, m = +$('.rm', r).value, d = +$('.rd', r).value; $('.rg', r).textContent = y && m && d ? '学年: ' + gradeLabel(y, m, d, Y) : ''; };
      if (fest) ['.ry', '.rm', '.rd'].forEach(function (k) { $(k, r).onchange = gl; });
    }
    Array.prototype.forEach.call(document.querySelectorAll('.nr'), bindRow);
    $('#addrow').onclick = function () { var d = document.createElement('div'); d.innerHTML = newRow(); var r = d.firstChild; $('#nrows').appendChild(r); bindRow(r); $('.rn', r).focus(); };
    var ge = $('#gedit'); if (ge) ge.onclick = function () { go('evguardian'); };
    Array.prototype.forEach.call(document.querySelectorAll('#exl [data-pe]'), function (b) { b.onclick = function () { EV.pev = name; EV.back = 'evreg/' + name; go('evperson/' + b.dataset.pe); }; });
    Array.prototype.forEach.call(document.querySelectorAll('#exl [data-pd]'), function (b) {
      b.onclick = function () {
        cf('「' + b.dataset.n + '」さんを削除します。すでにした申込には影響しません。よろしいですか?', function () {
        b.disabled = true; api('ev_person_delete', { id: b.dataset.pd }).then(function () { toast('削除しました'); EV.state = null; evRegView(name); }).catch(function (e) { b.disabled = false; toast(e.message); });
        });
      };
    });
    $('#rsv').onclick = function () {
      var rows = [];
      Array.prototype.forEach.call(document.querySelectorAll('.nr'), function (r) {
        var n = $('.rn', r).value.trim(); if (!n) return;
        var birth = fest ? ($('.ry', r).value && $('.rm', r).value && $('.rd', r).value ? $('.ry', r).value + '-' + $('.rm', r).value + '-' + $('.rd', r).value : '') : '';
        rows.push({ name: n, birth: birth, apply: !!($('.rap', r) && $('.rap', r).checked) });
      });
      var needG = fest && !s.guardian;
      if (needG && rows.length) { if (!$('#gn').value.trim()) return toast('保護者のお名前を入力してください'); if (!$('#gm').value.trim()) return toast('保護者のメールアドレスを入力してください'); }
      if (!fest && rows.length && !$('#o70').checked) return toast('「70歳以上ですか」に「はい」のチェックを入れてください');
      if (fest && rows.some(function (r) { return !r.birth; })) return toast('お子様の生年月日を選んでください');
      var exIds = Array.prototype.map.call(document.querySelectorAll('.exap:checked'), function (c) { return c.dataset.id; });
      if (!rows.length && !exIds.length && !(app && canApply)) return toast(fest ? 'お子様の氏名を入力してください' : '氏名を入力してください');
      var b = $('#rsv'); b.disabled = true;
      var chain = Promise.resolve();
      rows.forEach(function (r, i) {
        chain = chain.then(function () { return api('ev_person_save', { event: name, name: r.name, birth: r.birth, over70: !fest, guardian: needG ? $('#gn').value : '', email: needG ? $('#gm').value : '' }); });
      });
      chain.then(function () {
        EV.state = null;
        var wantNew = rows.filter(function (r) { return r.apply; }).map(function (r) { return r.name; });
        if (!canApply || (!exIds.length && !wantNew.length)) return null;
        return evLoad().then(function (st) {
          var norm = function (t) { return String(t).replace(/[\s　]+/g, ''); }, ids = exIds.slice();
          st.people.forEach(function (p) { if ((!p.event || p.event === name) && wantNew.some(function (n) { return norm(n) === norm(p.name); }) && ids.indexOf(p.id) < 0) ids.push(p.id); });
          return api('ev_apply', { event: name, personIds: ids, note: $('#an') ? $('#an').value : '', appId: app ? app.id : '' }).then(function () { return 'applied'; });
        });
      }).then(function (r) { toast(r === 'applied' ? '保存して、申込しました' : '保存しました'); EV.state = null; go('event'); })
        .catch(function (e) { b.disabled = false; EV.state = null; toast(e.message); });
    };
  };
  if (EV.state) go2(EV.state); else evLoad().then(go2).catch(function (e) { offErr('対象者', e, 'event'); });
}
function evPersonView(id) {
  var go2 = function (s) {
    var p = id === 'new' ? null : s.people.filter(function (x) { return x.id === id; })[0];
    if (id !== 'new' && !p) return go('event');
    var ev = (p && p.event) || EV.pev || '祭礼', fest = ev === '祭礼', Y = s.year, bm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(p ? p.birth : '');
    var opts = function (from, to, sel, unit, desc) { var o = '<option value="">--</option>'; for (var i = from; i <= to; i++) { var v = desc ? to - (i - from) : i; o += '<option value="' + v + '"' + (sel === v ? ' selected' : '') + '>' + v + unit + '</option>'; } return o; };
    var form = fest ?
      (!p && !s.guardian ? '<div class="notice-box">最初の登録のときだけ、保護者の方のお名前とメールアドレスをおたずねします(次回からは不要です)。</div><div class="field"><label class="l" for="gn">保護者のお名前<span class="req">必須</span></label><input class="inp" id="gn" maxlength="40"></div><div class="field"><label class="l" for="gm">保護者のメールアドレス<span class="req">必須</span></label><input class="inp" id="gm" type="email" inputmode="email" maxlength="120"></div>' : '') +
      '<div class="field"><span class="l" style="display:block;font-weight:700;margin-bottom:6px">生年月日<span class="req">必須</span></span><div class="inrow" style="gap:6px"><select class="inp" id="by" aria-label="年">' + opts(Y - 12, Y, bm ? +bm[1] : 0, '年', true) + '</select><select class="inp" id="bm" aria-label="月">' + opts(1, 12, bm ? +bm[2] : 0, '月') + '</select><select class="inp" id="bd" aria-label="日">' + opts(1, 31, bm ? +bm[3] : 0, '日') + '</select></div><p class="hint">対象は小学生以下のお子様です(生まれ年は ' + (Y - 12) + '〜' + Y + ' 年)。</p><div id="gl" style="font-size:17px;font-weight:700;margin-top:6px;min-height:26px"></div></div>' :
      '<div class="field"><span class="l" style="display:block;font-weight:700;margin-bottom:6px">あなた(またはご家族)は70歳以上ですか?<span class="req">必須</span></span><label class="opt"><input type="checkbox" id="o70"' + (p ? ' checked' : '') + '><span>はい(70歳以上です)</span></label></div>';
    sub(ev + '対象者' + (p ? 'を直す' : '登録'), '<div class="card"><div class="field"><label class="l" for="pn">氏名<span class="req">必須</span></label><input class="inp" id="pn" maxlength="30" value="' + esc(p ? p.name : '') + '"></div>' + form +
      '<button class="btn" id="psv">保存する</button>' + (p ? '<div style="height:10px"></div><button class="btn ghost" id="pdl" style="color:var(--bad);border-color:var(--bad)">この方を削除</button>' : '') + '</div>', EV.back || 'event');
    function showGrade() { var gl = $('#gl'); if (!gl) return; var y = +$('#by').value, m = +$('#bm').value, d = +$('#bd').value; gl.textContent = y && m && d ? '学年: ' + gradeLabel(y, m, d, Y) : ''; }
    if (fest) { ['by', 'bm', 'bd'].forEach(function (k) { $('#' + k).onchange = showGrade; }); showGrade(); }
    $('#psv').onclick = function () {
      var b = $('#psv'); b.disabled = true;
      var birth = fest ? ($('#by').value && $('#bm').value && $('#bd').value ? $('#by').value + '-' + $('#bm').value + '-' + $('#bd').value : '') : '';
      api('ev_person_save', { id: p ? p.id : '', event: ev, name: $('#pn').value, birth: birth, over70: fest ? false : $('#o70').checked, guardian: $('#gn') ? $('#gn').value : '', email: $('#gm') ? $('#gm').value : '' }).then(function () { toast('保存しました'); EV.state = null; go(EV.back || 'event'); }).catch(function (e) { b.disabled = false; toast(e.message); });
    };
    var d = $('#pdl'); if (d) d.onclick = function () {
      cf('「' + p.name + '」さんを削除します。すでにした申込には影響しません。よろしいですか?', function () {
      d.disabled = true; api('ev_person_delete', { id: p.id }).then(function () { toast('削除しました'); EV.state = null; go(EV.back || 'event'); }).catch(function (e) { d.disabled = false; toast(e.message); });
      });
    };
  };
  if (EV.state) go2(EV.state); else evLoad().then(go2).catch(function (e) { offErr('対象者', e, 'event'); });
}
function evGuardianView() {
  var go2 = function (s) {
    var g = s.guardian || { name: '', email: '' };
    sub('保護者の情報', '<div class="card"><div class="field"><label class="l" for="gn">保護者のお名前<span class="req">必須</span></label><input class="inp" id="gn" maxlength="40" value="' + esc(g.name) + '"></div>' +
      '<div class="field"><label class="l" for="gm">保護者のメールアドレス<span class="req">必須</span></label><input class="inp" id="gm" type="email" inputmode="email" maxlength="120" value="' + esc(g.email) + '"></div><button class="btn" id="gsv">保存する</button></div>', 'event');
    $('#gsv').onclick = function () { var b = $('#gsv'); b.disabled = true; api('ev_guardian_save', { guardian: $('#gn').value, email: $('#gm').value }).then(function () { toast('保存しました'); EV.state = null; go('event'); }).catch(function (e) { b.disabled = false; toast(e.message); }); };
  };
  if (EV.state) go2(EV.state); else evLoad().then(go2).catch(function (e) { offErr('保護者の情報', e, 'event'); });
}
function evApplyView(name) {
  var draw = function (s) {
    var ev = s.events.filter(function (x) { return x.name === name; })[0];
    if (!ev) return go('event');
    var cur = EV.edit ? ev.apps.filter(function (a) { return a.id === EV.edit; })[0] : null;
    if (!ev.open || (EV.edit && !cur) || (!EV.edit && ev.apps.length)) return go('event');
    var fest = name === '祭礼', chosen = {}, pl = s.people.filter(function (p) { return !p.event || p.event === name; });
    if (cur) cur.people.forEach(function (p) { chosen[p.name] = 1; });
    var prev = ev.apps[0] || {};
    var h = '<div class="card">' + (ev.note ? '<div class="notice-box">' + linkify(ev.note) + '</div>' : '') +
      '<div class="field"><span class="l" style="display:block;font-weight:700;margin-bottom:6px">' + (fest ? 'お菓子を受け取るお子様' : '参加する方') + '<span class="req">必須</span></span>' +
      (pl.length ? pl.map(function (p) {
        var bad = fest && !/^(小[1-6]|年長|年中|年少|未就学|幼稚園|保育園)/.test(p.grade || '');
        return '<label class="opt" style="margin-bottom:8px;' + (bad ? 'opacity:.55' : '') + '"><input type="checkbox" data-id="' + esc(p.id) + '" data-n="' + esc(p.name) + '"' + (chosen[p.name] ? ' checked' : '') + (bad || (cur && !chosen[p.name]) ? ' disabled' : '') + '><span>' + esc(p.name) + gradeTag(p.grade) + (bad ? ' <span class="muted">小学生以下のみ</span>' : '') + '</span></label>';
      }).join('') : '<p class="muted">先に「' + name + '対象者」を登録してください。</p>') +
      '<button class="sbtn" id="addp" type="button">＋ ' + name + '対象者を登録する</button></div>';
    h += '<div class="field"><span class="l" style="display:block;font-weight:700;margin-bottom:6px">申込個数</span><div id="acn" style="font-size:20px;font-weight:700">0個</div><p class="hint">選んだ人数が、自動で入ります。</p></div>' +
      (fest && !cur ? '<div class="field"><div style="margin:0 0 8px;padding:10px;background:#fff7e0;border:1px solid #f0d890;border-radius:10px;font-size:.92em;line-height:1.6"><b>毎年 自動申込の ルール</b><br>毎年9月1日に リマインドを お送りします(チャットに 届きます)。9月10日までに チャットの 既読が ない場合は、申込を 停止します。<br>これに 賛同の上、ご希望の方は、下の ボタンから 自動申込を ご利用ください。</div><label class="opt"><input type="checkbox" id="aut"><span><b>来年からも、小学校を卒業するまで 毎年 自動で申し込む</b><br><span class="muted">町会費が 9/1 時点で 未納の年は 止まり、納入されると 自動で 再開します。(あとから やめられます)</span></span></label></div>' : '') +
      '<div class="field"><label class="l" for="an">連絡事項(任意)</label><input class="inp" id="an" maxlength="200" value="' + esc(cur ? cur.note : '') + '"></div>' +
      (fest && s.guardian ? '<p class="small" style="margin:0 0 8px">保護者: ' + esc(s.guardian.name) + '(' + esc(s.guardian.email) + ')</p>' : '') +
      '<button class="btn" id="asv">' + (cur ? '修正して保存' : '申し込む') + '</button><p class="small" style="margin:8px 0 0">申込は1会員につき1件です。申込のあとで人数を増やしたいときは、役員へご連絡ください。</p></div>';
    sub(name + (cur ? 'の申込を直す' : 'に申し込む'), h, 'event');
    $('#addp').onclick = function () { go('evreg/' + name); };
    function recount() { $('#acn').textContent = document.querySelectorAll('[data-id]:checked').length + '個'; }
    Array.prototype.forEach.call(document.querySelectorAll('[data-id]'), function (c) { c.onchange = recount; }); recount();
    $('#asv').onclick = function () {
      var ids = Array.prototype.map.call(document.querySelectorAll('[data-id]:checked'), function (c) { return c.dataset.id; });
      var b = $('#asv'); b.disabled = true;
      api('ev_apply', { event: name, appId: cur ? cur.id : '', personIds: ids, note: $('#an').value, auto: !!($('#aut') && $('#aut').checked) })
        .then(function () { toast(cur ? '修正しました' : '申し込みました'); EV.edit = null; go('event'); }).catch(function (e) { b.disabled = false; toast(e.message); });
    };
  };
  evLoad().then(draw).catch(function (e) { offErr('申込', e, 'event'); });
}

/* ---------- 豆知識 + 今日の質問(投票・クイズ・なぞなぞ・自由記入) ---------- */
var QLABEL = { '投票': '今日の質問', '自由記入': '今日の質問', 'クイズ': '今日のクイズ', 'なぞなぞ': '今日のなぞなぞ' };
/* 豆知識 = 毎日3問クイズ(quiz.js / quiz-data.json)。前の豆知識の画面は tipsViewOld に残してあります */
function tipsView() {
  sub('GAME', '<div id="qzbox"><div class="skel" style="height:260px"></div></div>');
  var go2 = function () { var el = document.getElementById('qzbox'); if (el && window.HmtQuiz) HmtQuiz.mount(el, { call: api }); };
  if (window.HmtQuiz) return go2();
  var sc = document.createElement('script'); sc.src = 'quiz.js?v=55'; sc.onload = go2;
  sc.onerror = function () { var el = document.getElementById('qzbox'); if (el) el.innerHTML = '<div class="card"><p class="muted" style="margin:0">クイズを よみこめませんでした。通信を確かめて、もう一度ひらいてください。</p></div>'; };
  document.head.appendChild(sc);
}
function tipsViewOld() {
  sub('豆知識', '<div class="skel" style="height:260px"></div>');
  api('tips_list').then(function (d) {
    var t = d.tip, q = d.question, h = '';
    if (t) h += '<div class="card"><h2>今日の豆知識</h2><span class="tg" style="margin:0">' + esc(t.category) + '</span><div style="font-size:19px;font-weight:700;line-height:1.5;margin-top:6px">' + esc(t.title) + '</div><div class="mbody" style="margin-top:6px">' + linkify(t.body) + '</div></div>';
    if (q) {
      var quiz = q.kind === 'クイズ' || q.kind === 'なぞなぞ';
      h += '<div class="card"><h2>' + esc(QLABEL[q.kind] || '今日の質問') + '</h2><span class="tg imp" style="margin:0">' + esc(q.kind === '自由記入' ? 'みんなに質問' : q.kind) + '</span>' +
        '<div style="font-size:19px;font-weight:700;line-height:1.5;margin-top:6px">' + esc(q.title) + '</div>' + (q.body ? '<div class="mbody" style="margin-top:6px">' + linkify(q.body) + '</div>' : '');
      if (q.kind !== '自由記入' && !q.answered) h += '<div style="margin-top:14px">' + q.choices.map(function (c, i) { return '<button class="btn ghost" style="margin-bottom:10px;justify-content:flex-start;text-align:left" data-ch="' + i + '">' + esc(c) + '</button>'; }).join('') + '</div><p class="small" style="margin:0">タップすると回答します(あとで変えられません)。' + (quiz ? '' : '結果は、明日お見せします。') + '</p>';
      else if (q.kind === '自由記入' && !q.answered) h += '<div style="margin-top:14px"><textarea class="inp" id="tx" maxlength="100" placeholder="ひとことで(100字まで)" aria-label="答え" style="min-height:90px"></textarea><div style="height:10px"></div><button class="btn" id="txs">答えを送る</button><p class="small" style="margin:8px 0 0">お名前は出ません。明日、みんなの答えが見られます。</p></div>';
      else if (quiz && q.correctLabel) h += '<div class="banner ' + (q.isCorrect ? 'ok' : 'advisory') + '" style="margin:14px 0 0"><div><b>' + (q.isCorrect ? '正解!' : 'ざんねん…') + '</b><div>' + (q.isCorrect ? '' : '正解は「' + esc(q.correctLabel) + '」です。') + '</div>' + (q.explain ? '<div style="margin-top:6px">' + esc(q.explain) + '</div>' : '') + '</div></div><p class="small" style="margin:8px 0 0">あなたの答え: ' + esc(q.mine) + '。みんなの答えの割合は、明日お見せします。</p>';
      else h += '<div class="notice-box" style="margin:14px 0 0">回答ありがとうございます。あなたの答え: <b>' + esc(q.mine) + '</b><br>' + (q.kind === '自由記入' ? 'みんなの答えは、明日お見せします。' : '結果は、明日お見せします。') + '</div>';
      h += '</div>';
    }
    if (!t && !q) h += '<div class="card"><p class="muted" style="margin:0">きょうの豆知識・質問はありません。</p></div>';
    if (d.past.length) {
      h += '<div class="sec">きのうまでの結果</div>' + d.past.map(function (r) {
        var x = '<div class="card"><div class="muted" style="font-size:13px">' + esc(fmtDate(r.date)) + ' ・ ' + esc(r.kind === '自由記入' ? '質問' : r.kind) + ' ・ ' + esc(r.total) + '人が回答' + (r.correctPct != null ? ' ・ 正解率 ' + r.correctPct + '%' : '') + '</div><div style="font-size:17px;font-weight:700;line-height:1.5;margin:2px 0 10px">' + esc(r.title) + '</div>';
        if (r.kind !== '自由記入') {
          x += r.results.map(function (c) {
            return '<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;gap:8px"><span>' + (c.correct ? '✔ ' : '') + esc(c.label) + (c.correct ? '<span class="tg ok" style="margin-left:6px">正解</span>' : '') + '</span><b>' + c.pct + '%</b></div><div class="bar" aria-hidden="true"><i style="width:' + c.pct + '%"></i></div></div>';
          }).join('') + (r.explain ? '<p class="small" style="margin:6px 0 0">' + esc(r.explain) + '</p>' : '');
        } else x += r.answers.length ? r.answers.map(function (a) { return '<div class="rp"><div class="tx">' + esc(a.text) + '</div>' + (d.staff ? '<div style="margin-top:6px"><button class="sbtn" data-da="' + esc(a.id) + '">この答えを消す</button></div>' : '') + '</div>'; }).join('') : '<p class="muted" style="margin:0">答えはありません。</p>';
        return x + '</div>';
      }).join('');
    }
    sub('豆知識', h);
    var send = function (extra, btn) { if (btn) btn.disabled = true; api('tips_answer', Object.assign({ id: q.id }, extra)).then(function () { toast('回答しました'); tipsView(); }).catch(function (e) { if (btn) btn.disabled = false; toast(e.message); }); };
    Array.prototype.forEach.call(document.querySelectorAll('[data-ch]'), function (b) { b.onclick = function () { send({ choice: +b.dataset.ch }, b); }; });
    var ts = $('#txs'); if (ts) ts.onclick = function () { var v = $('#tx').value; if (!v.trim()) return toast('答えを入力してください'); send({ text: v }, ts); };
    Array.prototype.forEach.call(document.querySelectorAll('[data-da]'), function (b) {
      b.onclick = function () { cf('この答えを消します。よろしいですか?', function () { b.disabled = true; api('tips_ans_delete', { id: b.dataset.da }).then(function () { tipsView(); }).catch(function (e) { b.disabled = false; toast(e.message); }); }); };
    });
  }).catch(function (e) { offErr('豆知識', e, 'home'); });
}

/* ---------- つぶやき(町会掲示板): LINEのトークのような吹き出し。名前は出さない ---------- */
var BD = { sex: '', age: '', cat: '', open: false };
try { var _ba = JSON.parse(localStorage.getItem('hmt_bdattr') || '{}'); BD.sex = _ba.sex || ''; BD.age = _ba.age || ''; BD.cat = _ba.cat || ''; } catch (e) {}
function bdSave() { try { localStorage.setItem('hmt_bdattr', JSON.stringify({ sex: BD.sex, age: BD.age, cat: BD.cat })); } catch (e) {} }
function bdAttrHtml(a) {
  if (!a) return '';
  var t = [a.sex ? '<span class="at s' + (a.sex === '男' ? 'm' : a.sex === '女' ? 'f' : 'n') + '">' + (a.sex === '男' ? '♂' : a.sex === '女' ? '♀' : '－') + '</span>' : '', a.age ? '<span class="at">' + esc(a.age) + '</span>' : '', a.cat ? '<span class="at c">' + esc(a.cat) + '</span>' : ''].join('');
  return t ? '<div class="ats">' + t + '</div>' : '';
}
function bdBubble(x, o) {   // x: 投稿またはコメント / o: {kind, staff, link, thread, line}
  var hid = x.status !== '公開', tid = esc(x.id);
  if (o.thread) {   // Threads のような、かざりの少ない1本のながれ
    var cmt = o.link && !x.mode ? '<a href="#" class="bl" data-cm="' + tid + '">💬 ' + (x.comments ? x.comments : 'コメント') + '</a>' : '';
    return '<article class="tw' + (x.mine ? ' me' : '') + (hid ? ' gone' : '') + '"><div class="thl">' + av(x.icon, '', x.ph) + (o.line ? '<i class="thline"></i>' : '') + '</div><div class="thr">' +
      '<div class="thh"><b>' + (x.mine ? 'あなた' : '町会の方') + '</b><span class="muted" style="font-size:12px">' + esc(fmtMd(x.date)) + '</span>' + (hid ? '<span class="tg warn" style="margin:0">' + esc(x.status) + '</span>' : '') + (x.mode ? '<span class="tg imp" style="margin:0">' + esc(x.mode) + '</span>' : '') + '</div>' +
      bdAttrHtml(x.attr) + '<div class="bt' + (o.clamp ? ' clamp' : '') + '">' + bodyHtml(x.body) + '</div>' +
      (hid || x.mode ? '' : '<div class="rxbox" data-rk="' + o.kind + '" data-rid="' + tid + '"></div>') +
      '<div class="bmeta" style="margin-left:0">' + cmt +
      (x.mine || o.staff ? '<button type="button" class="bq" data-op="delete|' + tid + '">削除</button>' : '') +
      (o.staff ? '<button type="button" class="bq" data-op="' + (hid ? 'show' : 'hide') + '|' + tid + '">' + (hid ? '再表示' : '非表示') + '</button>' : '') +
      (!x.mine ? '<button type="button" class="bq" data-rp="' + tid + '"' + (x.reported ? ' disabled' : '') + '>' + (x.reported ? '依頼済み' : '削除依頼') + '</button>' : '') + '</div></div></article>';
  }
  var meta = '<div class="bmeta"><span>' + esc(fmtMd(x.date)) + '</span>' +
    (o.link ? '<a href="#" class="bl" data-cm="' + tid + '">💬 ' + (x.comments ? x.comments : 'コメント') + '</a>' : '') +
    (hid ? '<span class="tg warn" style="margin:0">' + esc(x.status) + '</span>' : '') +
    (x.mine || o.staff ? '<button type="button" class="bq" data-op="delete|' + tid + '">削除</button>' : '') +
    (o.staff ? '<button type="button" class="bq" data-op="' + (hid ? 'show' : 'hide') + '|' + tid + '">' + (hid ? '再表示' : '非表示') + '</button>' : '') +
    (!x.mine ? '<button type="button" class="bq" data-rp="' + tid + '"' + (x.reported ? ' disabled' : '') + '>' + (x.reported ? '依頼済み' : '削除依頼') + '</button>' : '') + '</div>';
  return '<div class="brow' + (x.mine ? ' me' : '') + '">' + (x.mine ? '' : av(x.icon, '', x.ph)) + '<div class="bcol"><div class="bb">' + bdAttrHtml(x.attr) + '<div class="bt' + (o.clamp ? ' clamp' : '') + '">' + bodyHtml(x.body) + '</div>' +
    (hid ? '' : '<div class="rxbox" data-rk="' + o.kind + '" data-rid="' + tid + '"></div>') + '</div>' + meta + '</div></div>';
}
function bdBind(items, par, kind, list, redraw, opt) {
  reactBindAll(kind, list, par, '.rxbox[data-rk=' + kind + ']');
  Array.prototype.forEach.call(document.querySelectorAll('[data-rp]'), function (b) {
    b.onclick = function () {
      cf('削除依頼を出します。数人から依頼があると、いったん非表示になり、役員が確認します。よろしいですか?', function () {
      b.disabled = true; api('board_report', { id: b.dataset.rp }).then(function () { toast('削除依頼を出しました'); redraw(); }).catch(function (e) { b.disabled = false; toast(e.message); });
      });
    };
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-hraise]'), function (b) {
    b.onclick = function (ev) {
      ev.preventDefault(); ev.stopPropagation();
      window.HP_APPLY = b.dataset.hraise; go('help');   // 氏名・性別・年齢を聞く「行けます」の画面へ
    };
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-op]'), function (b) {
    b.onclick = function () {
      var x = b.dataset.op.split('|');
      var go2 = function () {
      b.disabled = true; api('board_action', { id: x[1], op: x[0] }).then(function () { toast('完了しました'); if (opt && opt.onDelPost && x[0] === 'delete' && x[1] === opt.postId) opt.onDelPost(); else redraw(); }).catch(function (e) { b.disabled = false; toast(e.message); });
      };
      if (x[0] === 'delete') cf('削除します。よろしいですか?', go2); else go2();
    };
  });
}
/** 本文の中の写真の印 [[写真:ID]] を、写真に直して表示する */
function showCert(id) {
  var run = function () { window.HmtDraw.cert({ call: function (a, b) { return api(a, b); } }, id); };
  if (window.HmtDraw) return run();
  var sc = document.createElement('script'); sc.src = 'quiz-draw.js?v=11'; sc.onload = run; sc.onerror = function () { toast('よみこめませんでした。通信を たしかめてください'); }; document.head.appendChild(sc);
}
document.addEventListener('click', function (e) { var b = e.target && e.target.closest ? e.target.closest('[data-cert]') : null; if (b) { e.preventDefault(); showCert(b.getAttribute('data-cert')); } });
function phUrl(id, w) { return 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(id) + '&sz=w' + (w || 800); }
function bodyHtml(b) {
  var ids = [], certs = [], txt = String(b == null ? '' : b).replace(/\n?\[\[賞状:([A-Za-z0-9_~-]+)\]\]/g, function (m, id) { certs.push(id); return ''; }).replace(/\n?\[\[写真:([A-Za-z0-9_-]+)\]\]/g, function (m, id) { ids.push(id); return ''; });
  return (txt.trim() ? linkify(txt) : '') + certs.map(function (id) { return '<button type="button" class="sbtn" data-cert="' + esc(id) + '" style="margin:8px 0;min-height:48px;width:100%">賞状を見る</button>'; }).join('') + ids.map(function (id) {
    return '<a class="bphl" href="https://drive.google.com/file/d/' + encodeURIComponent(id) + '/view" target="_blank" rel="noopener"><img class="bph" loading="lazy" alt="写真" src="' + phUrl(id) + '"></a>';
  }).join('');
}
function bodyText(b) { return String(b == null ? '' : b).replace(/\n?\[\[賞状:[A-Za-z0-9_~-]+\]\]/g, '').replace(/\n?\[\[写真:[A-Za-z0-9_-]+\]\]/g, '').trim() || (/\[\[写真:/.test(b) ? '(写真)' : ''); }
var ICONS = ['🙂', '😊', '😄', '😎', '🤓', '🥳', '😇', '🤠', '👵', '👴', '👩', '👨', '👧', '👦', '🧑', '🐶', '🐱', '🐰', '🐻', '🐼', '🦊', '🐸', '🐥', '🦉', '🐢', '🌸', '🌻', '🍀', '🌈', '⭐', '🌙', '☀️', '🍙', '🍵', '🍎', '🍊', '⚽', '🎵', '📚', '🚲'];
function iconGrid(cur) { return '<div class="icg" id="icg" role="radiogroup" aria-label="アイコン">' + ICONS.map(function (i) { return '<button type="button" role="radio" data-i="' + esc(i) + '" aria-checked="' + (cur === i) + '" class="' + (cur === i ? 'on' : '') + '" aria-label="' + esc(i) + '">' + esc(i) + '</button>'; }).join('') + '</div>'; }
function cropSquare(file, size) {
  return new Promise(function (ok, ng) {
    var url = URL.createObjectURL(file), img = new Image();
    img.onload = function () {
      var m = Math.min(img.width, img.height), c = document.createElement('canvas'); c.width = c.height = size;
      var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, size, size); x.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, size, size);
      URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = function () { URL.revokeObjectURL(url); ng(new Error('写真を読み込めませんでした。')); };
    img.src = url;
  });
}
function iconView() {
  var me = S.me;
  function draw() {
    var cur = me.iconSet ? me.icon : '';
    sub('アイコン', '<div class="card"><div style="text-align:center"><div id="icbig">' + av(me.icon, 'lg', me.photo) + '</div><p class="muted" style="margin:8px 0 0">チャット・助け合い・つぶやきの吹き出しに出ます。<br>お名前は出ません。</p></div></div>' +
      '<div class="card"><h2>絵から選ぶ</h2>' + iconGrid(cur) + '<button class="btn ghost" id="icreset" style="margin-top:14px">決めない(👥にもどす)</button></div>' +
      '<div class="card"><h2>写真にする(任意)</h2><p class="hint" style="margin:0 0 10px">丸く切り取って、小さく表示します。チャットと助け合いでは写真が出ます。</p><input type="file" id="icfile" accept="image/*" hidden>' +
      '<button class="btn ghost" id="icpick">📷 写真をえらぶ</button>' + (me.photo ? '<div style="height:8px"></div><button class="btn ghost" id="icnophoto">写真をはずす</button>' +
      '<label class="opt" style="margin-top:12px"><input type="checkbox" id="ictw"' + (me.tweetPhoto ? ' checked' : '') + '><span>つぶやきでも写真を出す</span></label><div class="notice-box" style="margin-top:8px">つぶやきは名前を出さない場所です。顔が分かる写真を出すと、だれの投稿か分かってしまいます。ふだんは、チェックを外したまま(つぶやきでは絵が出ます)をおすすめします。</div>' : '') + '</div>', 'home');
    Array.prototype.forEach.call(document.querySelectorAll('#icg button'), function (b) { b.onclick = function () { set({ icon: b.dataset.i }, 'アイコンを変えました'); }; });
    $('#icreset').onclick = function () { set({ icon: '' }, 'もとにもどしました'); };
    $('#icpick').onclick = function () { $('#icfile').click(); };
    $('#icfile').onchange = function () {
      var f = this.files && this.files[0]; this.value = ''; if (!f) return;
      toast('写真を送っています…');
      cropSquare(f, 192).then(function (data) { return api('photo_up', { data: data }); }).then(function (r) { return set({ photo: r.id }, '写真をアイコンにしました'); }).catch(function (e) { toast(e.message || '写真を送れませんでした'); });
    };
    var np = $('#icnophoto'); if (np) np.onclick = function () { set({ photo: '' }, '写真をはずしました'); };
    var tw = $('#ictw'); if (tw) tw.onchange = function () { set({ tweetPhoto: tw.checked }, tw.checked ? 'つぶやきでも写真を出します' : 'つぶやきでは絵を出します'); };
  }
  function set(payload, msg) {
    return api('icon_set', payload).then(function (r) { me.icon = r.icon; me.iconSet = r.iconSet; me.photo = r.photo; me.tweetPhoto = r.tweetPhoto; try { saveMe(me); } catch (e) {} draw(); toast(msg); }).catch(function (e) { toast(e.message); });
  }
  draw();
}
function av(i, cls, ph) { return '<span class="av' + (cls ? ' ' + cls : '') + '" aria-hidden="true">' + (ph ? '<img alt="" loading="lazy" src="' + phUrl(ph, 128) + '">' : esc(i || '👥')) + '</span>'; }
var BC = { photos: [], busy: 0 };
var BD_EVENTS = ['祭礼', '演芸会', 'コンサート', 'ヒーローショー', 'ピラティス'];
var BD_CHOICES = {
  sex: ['男', '女', '性別なし'], age: ['赤ちゃん', '未就学児', '〜10代', '20代', '30代', '40代', '50代', '60代', '70代', '80代〜'],
  cat: ['トラブル相談', 'YouTube', '音楽', '浜小', '高中', '受験', '塾', '特売', 'レシピ', '公共交通機関', '雑談', 'テレビ', '質問', '相談', 'お知らせ', 'イベント', '町内', '選挙', '探してます']
};
var MAIL_CATS = ['回覧', '祭礼', '演芸会', 'ピラティス', 'コンサート', 'イベント全般', '相談', 'サポーター連絡'];
function mailGroups() { return [{ o: MT, k: 'imp', list: ['重要'] }, { o: MT, k: 'cat', list: MAIL_CATS }]; }
/** 画面の下に固定する入力欄。「＋」を押すと、写真と(あれば)カテゴリなどが出る */
var EMOJIS = ['😀','😊','😂','🥰','😍','😭','😢','😅','🤔','😮','🙏','👍','👏','🙌','💪','❤️','💕','✨','🎉','🌸','🌞','☔','⛄','🍙','🍵','🍺','🎵','📷','🚲','🏠','⚠️','🆗','🙇','😴','🤗','😎','👋','🔥','💯','🌈']; 
function bdComposer(ph, o) {
  o = o || {}; var gs = o.groups || []; BC.photos = []; BC.busy = 0; BC.groups = gs;
  var any = gs.some(function (g) { return g.o[g.k]; });
  var chip = function (gi, v) { var g = gs[gi]; return '<button type="button" class="ch' + (g.o[g.k] === v ? ' on' : '') + '" data-g="' + gi + '" data-av="' + esc(v) + '" aria-pressed="' + (g.o[g.k] === v) + '">' + esc(v) + '</button>'; };
  var rows = gs.map(function (g, gi) { return '<div class="brw">' + g.list.map(function (v) { return chip(gi, v); }).join('') + '</div>'; }).join('');
  return '<div class="bcomp' + (o.inline ? ' inl' : '') + '" id="bcomp">' + (o.pre || '') + '<div class="bpvs" id="bpvs" hidden></div>' +
    '<div class="battr" id="battr"' + (BD.open ? '' : ' hidden') + '><div class="brw"><button type="button" class="ch ph" id="bpick">📷 写真をつける</button><input type="file" id="bfile" accept="image/*" hidden></div>' + rows +
    (gs.length ? '<div class="small" style="margin:2px 2px 0">' + esc(o.note || '') + '</div>' : '') + '</div>' +
    '<div class="brw2"><button type="button" class="batt' + (any ? ' on' : '') + '" id="battbtn" aria-label="写真・カテゴリなどをつける" aria-expanded="' + !!BD.open + '">＋</button>' +
    '<textarea id="bin" rows="1" maxlength="' + (o.max || 2000) + '" placeholder="' + ph + '" aria-label="' + ph + '"></textarea><button type="button" id="bsend" class="bsend" aria-label="送る">' + svg('send') + '</button></div></div>';
}
function bdPhotosDraw() {
  var el = $('#bpvs'); if (!el) return;
  el.hidden = !BC.photos.length && !BC.busy;
  el.innerHTML = BC.photos.map(function (p, i) { return '<span class="bpv"><img alt="えらんだ写真" src="' + p.src + '"><button type="button" data-rmp="' + i + '" aria-label="写真をはずす">×</button></span>'; }).join('') + (BC.busy ? '<span class="bpv ld">送信中…</span>' : '');
  Array.prototype.forEach.call(el.querySelectorAll('[data-rmp]'), function (b) { b.onclick = function () { BC.photos.splice(+b.dataset.rmp, 1); bdPhotosDraw(); }; });
}
/** つぶやきの投稿に時間がかかるあいだの待ちアニメ(20パターン)。毎回ちがうものを出し、ひと巡りするまで同じものは出さない。
 *  bdRain_(text) で開始、戻り値 end() で最低3.5秒見せてから消す / kill() で即消す。force=0..19 でパターン指定(確認用) */
var RAINP_ = (function () {
  function A(ch, x, y, an, o) {
    o = o || {};
    return '<i class="rpa" style="--x:' + x + '%;--y:' + y + '%;--an:' + an + (o.t ? ';--t:' + o.t + 's' : '') + (o.d ? ';--d:' + o.d + 's' : '') + (o.it ? ';--it:' + o.it : '') + (o.fs ? ';--fs:' + o.fs + 'px' : '') + (o.h ? ';--h:' + o.h + 'deg' : '') + (o.tx != null ? ';--tx:' + o.tx : '') + (o.ty != null ? ';--ty:' + o.ty : '') + '">' + ch + '</i>';
  }
  function fly(ch, x, y, d, o) { o = o || {}; o.d = d; o.tx = (50 - x) + 'vw'; o.ty = 'calc(' + (15 - y) + 'vh + 110px)'; o.t = o.t || 1.6; o.it = o.it || 2; return A(ch, x, y, 'rpfly', o); }
  function up(ch, x, y, d, ty, o) { o = o || {}; o.d = d; o.ty = ty; o.t = o.t || 1.8; o.it = o.it || 2; return A(ch, x, y, 'rpup', o); }
  function st(x, y, d, s) { return '<i class="rpst" style="--x:' + x + '%;--y:' + y + '%;--d:' + d + 's;--s:' + (s || 34) + 'px;--tx:' + (((x * 7) % 5) - 2) * 6 + 'px;--ty:-36vh"></i>'; }
  function bub(x, y, d, s) { return '<i class="rpbub" style="--x:' + x + '%;--y:' + y + '%;--d:' + d + 's;--s:' + s + 'px;--tx:' + (50 - x) + 'vw;--ty:calc(' + (15 - y) + 'vh + 110px);--an:rpfly"></i>'; }
  function burst(x, y, d, c) { var r = '', i, a; for (i = 0; i < 12; i++) { a = i * Math.PI / 6; r += '<i class="rpbd" style="--x:' + x + '%;--y:' + y + '%;--d:' + d + 's;--c:' + c + ';--tx:' + Math.round(Math.cos(a) * 46) + 'px;--ty:' + Math.round(Math.sin(a) * 46) + 'px"></i>'; } return r; }
  function rep(n, f) { var r = '', i; for (i = 0; i < n; i++) r += f(i); return r; }
  var G = {
    sky: 'linear-gradient(#5f84ab,#9dbbd9 55%,#d9e7f3)', night: 'linear-gradient(#141a3c,#2c3a78 60%,#5b6bb0)', pink: 'linear-gradient(#f7a8c8,#fcd0e0 60%,#fff0f5)',
    mint: 'linear-gradient(#5cc7c0,#a5e6df 60%,#e3f9f6)', warm: 'linear-gradient(#f6a95a,#fbd49a 60%,#fff1d8)', green: 'linear-gradient(#7fc47f,#b9e3b0 60%,#eef9e4)',
    purple: 'linear-gradient(#5b3a9e,#9a73d6 60%,#d9c4f3)', grey: 'linear-gradient(#6b7580,#a2aab3 60%,#d6dbe0)', dawn: 'linear-gradient(#ff8a5b,#ffc46b 55%,#fff0b8)', ice: 'linear-gradient(#6aa3d6,#b8dcf5 60%,#eef8ff)'
  };
  return [
    { bg: G.sky, caps: ['雨が 降って…', '水が 蒸発して…', '雲が できました!'], v: '' /* 既存の蒸発 */ },
    { bg: G.night, cl: 'pop', caps: ['雷様の 子どもたちが 来たよ', 'ドーン ドーン…', 'ドーン! 雲が できました!'], v: rep(5, function (i) { return A('👶', 8 + i * 12, 70, 'rpmarch', { t: 2.2, d: i * 0.15, fs: 30 }); }) + A('🥁', 74, 66, 'rpbeat', { t: .5, it: 'infinite', d: 1.8, fs: 52 }) + A('⚡', 80, 52, 'rpbob', { t: .6, it: 'infinite', d: 2, fs: 30 }) + '<i class="rpri" style="--d:2.2s"></i><i class="rpfl" style="--d:2.2s"></i>' },
    { bg: G.pink, caps: ['くるくる 回して…', 'ふわふわ 集まって…', '綿あめの 雲が できました!'], v: rep(9, function (i) { return fly(i % 2 ? '✨' : '🍬', 10 + i * 10, 72 - (i % 3) * 8, i * 0.2, { fs: 24 }); }) + A('🍥', 44, 78, 'rpspin', { t: 1.2, it: 'infinite', fs: 44 }) },
    { bg: G.sky, cl: 'drop', caps: ['風船が 飛んでいくよ', 'ふわ〜 ふわ〜…', '雲が ぽんっと できました!'], v: rep(8, function (i) { return up('🎈', 8 + i * 11, 88, i * 0.18, '-85vh', { h: i * 47, fs: 34, t: 2.4 }); }) },
    { bg: G.night, caps: ['ひつじが 1匹…', '2匹…3匹…', 'ふわふわの 雲が できました!'], v: rep(5, function (i) { return A('🐑', 10 + i * 15, 74, 'rpmarch', { t: 2.4, d: i * 0.3, fs: 32 }); }) + A('🌙', 78, 8, 'rpbob', { t: 2.4, it: 'infinite', fs: 40 }) + A('⭐', 18, 10, 'rpbob', { t: 1.4, it: 'infinite', fs: 22 }) },
    { bg: G.mint, cl: 'pop', caps: ['あわあわ あわあわ…', 'ぷくぷく 集まって…', 'ぽんっ! 雲が できました!'], v: rep(12, function (i) { return bub(8 + i * 7.5, 78 + (i % 3) * 5, i * 0.16, 20 + (i % 4) * 8); }) },
    { bg: G.warm, caps: ['いいお湯だな〜', 'ほかほか 湯気が のぼって…', '雲が できました!'], v: A('🛁', 36, 74, 'rpsway', { t: 2.4, it: 'infinite', fs: 64 }) + A('🦆', 50, 68, 'rpbob', { t: 1, it: 'infinite', fs: 30 }) + rep(7, function (i) { return st(26 + i * 7, 66, i * 0.3, 30); }) + A('♨️', 74, 76, 'rpbob', { t: 1.6, it: 'infinite', fs: 30 }) },
    { bg: G.night, caps: ['お星さまが 降ってきた', 'きらきら 集まって…', '雲が できました!'], v: rep(12, function (i) { return fly(i % 3 ? '⭐' : '✨', 6 + i * 8, -4 - (i % 3) * 8, i * 0.15, { fs: 22 + (i % 3) * 6, t: 1.9 }); }) },
    { bg: G.sky, cl: 'pop', caps: ['おひさま 出てきた', '虹が かかって…', '雲が できました!'], v: A('☀️', 8, 6, 'rppst', { t: 1, d: .3, fs: 46 }) + A('🌈', 22, 38, 'rppst', { t: 1.3, d: 1, fs: 190 }) },
    { bg: G.warm, caps: ['ポンポン はじけて…', 'ポップコーン できた!', '雲が できました!'], v: rep(14, function (i) { return A('🍿', 6 + i * 6.5, 86, 'rpup', { t: 1.2 + (i % 3) * .2, d: (i * .17) % 2, it: 3, fs: 22 + (i % 3) * 8, ty: '-' + (30 + (i % 4) * 9) + 'vh', tx: ((i % 2 ? 1 : -1) * 6) + 'vw' }); }) + A('🍿', 40, 76, 'rpbeat', { t: .4, it: 'infinite', fs: 60 }) },
    { bg: G.purple, cl: 'pop', caps: ['ちちんぷいぷい…', 'えいっ!', '魔法で 雲が できました!'], v: A('🪄', 58, 54, 'rpwave', { t: .7, it: 'infinite', fs: 54 }) + rep(10, function (i) { return fly('✨', 14 + i * 8, 80 - (i % 3) * 12, i * .2, { fs: 22 }); }) },
    { bg: G.green, caps: ['たんぽぽの わたげが…', 'ふ〜っ と 飛んで…', '雲が できました!'], v: A('🌼', 44, 80, 'rpsway', { t: 2, it: 'infinite', fs: 54 }) + rep(10, function (i) { return st(40 + (i % 4) * 4, 72, i * .25, 22); }) },
    { bg: G.sky, caps: ['鳥さんが 集まって…', 'ぱたぱた…', '雲が できました!'], v: rep(7, function (i) { return fly('🐦', i % 2 ? 100 : -8, 10 + i * 9, i * .22, { fs: 28, t: 1.9 }); }) },
    { bg: G.grey, caps: ['雲の 工場 稼働中!', 'ガシャン ガシャン…', '雲が できました!'], v: A('🏭', 36, 74, 'rpbeat', { t: 1.2, it: 'infinite', fs: 70 }) + A('⚙️', 12, 80, 'rpspin', { t: 1.6, it: 'infinite', fs: 38 }) + A('⚙️', 76, 82, 'rpspin', { t: 1.1, it: 'infinite', fs: 30 }) + rep(6, function (i) { return st(36 + i * 3, 72, i * .4, 28); }) },
    { bg: G.pink, cl: 'up', caps: ['くるくる 巻いて…', 'おいしそう…', 'ソフトクリームの 雲 できました!'], v: A('🍦', 40, 70, 'rpsway', { t: 1.8, it: 'infinite', fs: 72 }) },
    { bg: G.ice, cl: 'slide', caps: ['ぴゅ〜〜〜', 'びゅんびゅん 吹いて…', '雲が 飛んできました!'], v: rep(8, function (i) { return A(i % 2 ? '🍃' : '💨', -10, 14 + i * 9, 'rpup', { t: 1.2, d: i * .2, it: 3, fs: 28, tx: '115vw', ty: (i % 2 ? '-' : '') + '6vh' }); }) },
    { bg: G.purple, cl: 'up', caps: ['ワン・ツー・スリー…', 'ちゃんちゃら〜', 'ジャーン! 雲が でました!'], v: A('🎩', 42, 78, 'rpbob', { t: 1.2, it: 'infinite', fs: 64 }) + rep(6, function (i) { return up('✨', 34 + i * 6, 74, i * .3, '-30vh', { fs: 22 }); }) },
    { bg: G.night, cl: 'pop', caps: ['夜空に どーん', 'ひゅ〜 ぱぁっ!', '雲が できました!'], v: rep(5, function (i) { var cc = ['#ffd54f', '#ff6b9d', '#6bd5ff', '#9dff7a', '#ffa64d'][i], x = 16 + i * 17, y = 16 + (i % 2) * 24; return burst(x, y, i * .4, cc) + burst(x, y, i * .4 + .9, cc); }) + rep(6, function (i) { return up('✨', 10 + i * 15, 90, i * .35, '-55vh', { fs: 18 }); }) },
    { bg: G.dawn, caps: ['朝日が のぼって…', 'おはよう!', '雲が できました!'], v: A('☀️', 36, 56, 'rpsun', { t: 2.4, fs: 96 }) + A('🐓', 70, 80, 'rpbob', { t: .8, it: 'infinite', fs: 36 }) },
    { bg: G.ice, caps: ['雪が ちらちら…', 'ゆきだるま できた!', '雲が できました!'], v: rep(14, function (i) { return A('❄️', 4 + i * 7, -6, 'rpup', { t: 2.2 + (i % 3) * .3, d: (i * .21) % 2.2, it: 3, fs: 18 + (i % 3) * 6, ty: '95vh', tx: ((i % 2 ? 1 : -1) * 5) + 'vw' }); }) + A('⛄', 44, 78, 'rppst', { t: 1, d: 1, fs: 54 }) }
  ];
})();
function bdRain_(text, force) {
  var n = RAINP_.length, k = (force != null && force >= 0 && force < n) ? force : -1;
  if (k < 0) {
    var bag = []; try { bag = JSON.parse(localStorage.getItem('rn_bag') || '[]'); } catch (e) { bag = []; }
    bag = (Array.isArray(bag) ? bag : []).filter(function (x) { return x >= 0 && x < n; });
    if (!bag.length) { for (var j = 0; j < n; j++) bag.push(j); for (var m = n - 1; m > 0; m--) { var r = Math.floor(Math.random() * (m + 1)), tmp = bag[m]; bag[m] = bag[r]; bag[r] = tmp; } }
    k = bag.pop(); try { localStorage.setItem('rn_bag', JSON.stringify(bag)); } catch (e) { }
  }
  var P = RAINP_[k], el = document.createElement('div'); el.className = 'rnov'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); el.style.background = P.bg;
  var h = '<div class="rncl ' + (P.cl || '') + '"><div class="rnclb">' + CLOUD + '<span class="rnt">' + esc(String(text || '').replace(/\s+/g, ' ').slice(0, 24)) + '</span></div></div>', i;
  if (k === 0) {
    h += '<div class="rnpd"><b></b><b></b></div>';
    for (i = 0; i < 7; i++) h += '<i class="rnd" style="--x:' + (14 + i * 12) + '%;--d:' + (i * 0.17).toFixed(2) + 's"></i>';
    for (i = 0; i < 9; i++) h += '<i class="rnv" style="--x:' + (24 + i * 6.5) + '%;--s:' + (26 + (i % 3) * 12) + 'px;--d:' + (0.9 + i * 0.22).toFixed(2) + 's;--sw:' + (i % 2 ? 18 : -18) + 'px"></i>';
  } else h += P.v;
  el.innerHTML = h + '<p class="rncap">' + P.caps[0] + '</p>';
  document.body.appendChild(el);
  var cap = el.querySelector('.rncap'), t0 = Date.now(), T = [setTimeout(function () { cap.textContent = P.caps[1]; }, 1100), setTimeout(function () { cap.textContent = P.caps[2]; }, 2600)];
  var gone = false;
  function rm() { if (gone) return; gone = true; T.forEach(clearTimeout); if (el.parentNode) el.parentNode.removeChild(el); }
  return {
    pat: k,
    end: function () { var w = Math.max(0, 3500 - (Date.now() - t0)); return new Promise(function (ok) { setTimeout(function () { el.classList.add('out'); setTimeout(function () { rm(); ok(); }, 500); }, w); }); },
    kill: rm
  };
}
function bdComposerBind(sendFn) {
  var ta = $('#bin'), btn = $('#bsend'), gs = BC.groups || [];
  function grow() { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 130) + 'px'; }
  ta.oninput = grow;
  var ab = $('#battbtn');
  ab.onclick = function () { BD.open = !BD.open; $('#battr').hidden = !BD.open; ab.setAttribute('aria-expanded', String(BD.open)); ab.textContent = BD.open ? '×' : '＋'; };
  function mark() { var a = gs.some(function (g) { return g.o[g.k]; }) || BC.photos.length; ab.classList.toggle('on', !!a); }
  Array.prototype.forEach.call(document.querySelectorAll('[data-g]'), function (c) {
    c.onclick = function () {
      var g = gs[+c.dataset.g], v = c.dataset.av; g.o[g.k] = g.o[g.k] === v ? '' : v; if (g.save) g.save();
      Array.prototype.forEach.call(document.querySelectorAll('[data-g="' + c.dataset.g + '"]'), function (d) { var on = d.dataset.av === g.o[g.k]; d.classList.toggle('on', on); d.setAttribute('aria-pressed', String(on)); });
      mark();
    };
  });
  var pk = $('#bpick'), fi = $('#bfile');
  pk.onclick = function () { if (BC.photos.length + BC.busy >= 3) return toast('写真は3枚までです'); fi.click(); };
  if (!gs.length) ab.onclick = function () { pk.onclick(); };   // タグなし: 「＋」を押すと、すぐ写真えらび
  fi.onchange = function () {
    var f = fi.files && fi.files[0]; fi.value = ''; if (!f) return;
    BC.busy++; bdPhotosDraw();
    shrinkImage(f, 1000).then(function (data) { return api('photo_up', { data: data }).then(function (r) { BC.photos.push({ id: r.id, src: data }); }); })
      .catch(function (e) { toast(e.message || '写真を送れませんでした'); }).then(function () { BC.busy--; bdPhotosDraw(); mark(); });
  };
  btn.onclick = function () {
    var t = ta.value; if (BC.busy) return toast('写真を送っています。少しお待ちください');
    if (!t.trim() && !BC.photos.length) return;
    btn.disabled = true; sendFn(t, BC.photos.map(function (p) { return p.id; })).then(function () { ta.value = ''; grow(); BC.photos = []; bdPhotosDraw(); mark(); btn.disabled = false; }).catch(function (e) { btn.disabled = false; toast(e.message); });
  };
}
/** 送信まで時間がかかるとき: ひよこのゲージを出す(最低0.8秒。成功しても失敗しても、終わったら消える) */
function chickWrap_(msg, p) {
  var el = document.createElement('div'); el.className = 'ckov'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite');
  el.innerHTML = '<div class="ckc"><div class="gtrk"><i></i><span>🐤</span></div><b>' + esc(msg) + '</b></div>'; document.body.appendChild(el);
  var t0 = Date.now(), rm = function () { if (el.parentNode) el.parentNode.removeChild(el); };
  var wait = function (f) { return function (v) { var w = Math.max(0, 800 - (Date.now() - t0)); return new Promise(function (ok) { setTimeout(ok, w); }).then(function () { rm(); return f(v); }); }; };
  return p.then(wait(function (v) { return v; }), wait(function (e) { throw e; }));
}
function bdToBottom() { setTimeout(function () { window.scrollTo(0, document.body.scrollHeight); }, 30); }
/** 消えるまでを、ストップウォッチで見せる。白い扇が「あとこれぐらい」(1日で消える) */
function blTimer_(p, d, delay) {
  var total = (d.keepHours || 24) * 3600000, left = Math.max(0, blExp(p, d) - Date.now()), f = Math.min(1, left / total), a = f * 2 * Math.PI, cx = 50, cy = 58, r = 34;
  var pie = f >= .999 ? '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff"/>' : f <= 0 ? '' : '<path d="M' + cx + ' ' + cy + 'L' + cx + ' ' + (cy - r) + 'A' + r + ' ' + r + ' 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + (cx + r * Math.sin(a)).toFixed(2) + ' ' + (cy - r * Math.cos(a)).toFixed(2) + 'Z" fill="#fff"/>';
  var ticks = ''; for (var i = 0; i < 12; i++) { var t = i * Math.PI / 6; ticks += '<line x1="' + (cx + 31 * Math.sin(t)).toFixed(1) + '" y1="' + (cy - 31 * Math.cos(t)).toFixed(1) + '" x2="' + (cx + 36 * Math.sin(t)).toFixed(1) + '" y2="' + (cy - 36 * Math.cos(t)).toFixed(1) + '" stroke="#8a8f98" stroke-width="' + (i % 3 ? 1.2 : 2.2) + '"/>'; }
  return '<div class="gtm" style="animation-delay:' + delay.toFixed(1) + 's" role="img" aria-label="' + esc(blLeft(left)) + '"><svg viewBox="0 0 100 100" width="92" height="92" aria-hidden="true">' +
    '<rect x="42" y="3" width="16" height="9" rx="2" fill="#111"/><rect x="46" y="10" width="8" height="8" fill="#111"/>' +
    '<rect x="14" y="20" width="12" height="7" rx="2" fill="#111" transform="rotate(-42 20 23)"/><rect x="74" y="20" width="12" height="7" rx="2" fill="#111" transform="rotate(42 80 23)"/>' +
    '<circle cx="' + cx + '" cy="' + cy + '" r="40" fill="#111"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#111"/>' + pie + ticks + '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="#8a8f98"/></svg>' +
    '<b>' + esc(blLeft(left)) + '</b></div>';
}
function blExp(p, d) { var t = Date.parse(String(p.date || '').replace(' ', 'T') + '+09:00'); return (isNaN(t) ? Date.now() : t) + (d.keepHours || 24) * 3600000; }
function blLeft(ms) { if (ms <= 0) return 'まもなく消えます'; var m = Math.ceil(ms / 60000), h = Math.floor(m / 60); return 'あと' + (h ? h + '時間' : '') + (m % 60 ? (m % 60) + '分' : '') + 'で消えます'; }
var CLOUD = '<svg class="cl" viewBox="0 0 100 74" preserveAspectRatio="none" aria-hidden="true"><path d="M22 66C9 66 3 54 8 45C1 38 6 26 17 27C19 14 33 8 44 14C50 5 66 5 72 14C83 11 94 19 92 31C99 36 99 52 88 57C85 66 73 68 66 63C58 70 45 68 40 62C34 67 25 68 22 66Z"/></svg>';
function bdNorm_(t) { try { return String(t || '').normalize('NFKC').toLowerCase().replace(/\s+/g, ' '); } catch (e) { return String(t || '').toLowerCase(); } }
var BSQ_ = '';
/** つぶやきの検索: 合う雲だけが、下から「もくもく」と出てくる */
/** 「自分」「わたし」などで、自分のつぶやきが出る。「3丁目」などで、その丁目の人のつぶやきが出る */
var BD_SELF_ = ['自分', 'じぶん', '私', 'わたし', 'わたくし', '僕', 'ぼく', '俺', 'おれ'];
function bdSearch_(q, anim) {
  BSQ_ = q; var ws = bdNorm_(q).split(' ').filter(Boolean), n = 0, k = 0;
  Array.prototype.forEach.call(document.querySelectorAll('#blist .bln'), function (el) {
    var ok = !ws.length || ws.every(function (w) { return el.dataset.s.indexOf(w) >= 0 || (el.dataset.me === '1' && BD_SELF_.indexOf(w) >= 0) || (el.dataset.d && /丁目|永福町/.test(w) && el.dataset.d.indexOf(w) >= 0); });
    el.style.display = ok ? '' : 'none'; el.classList.remove('rise');
    if (ok) { n++; if (anim && ws.length) { void el.offsetWidth; el.style.setProperty('--rd', (k++ * 0.14).toFixed(2) + 's'); el.classList.add('rise'); el.addEventListener('animationend', function f(e) { if (e.animationName !== 'brise') return; el.classList.remove('rise'); el.removeEventListener('animationend', f); }); } }
  });
  var m = $('#bsm'); if (m) m.textContent = !ws.length ? '' : n ? '「' + q.trim() + '」の雲が ' + n + '個 見つかりました' : '「' + q.trim() + '」の雲は ありません';
  var x = $('#bsx'); if (x) x.hidden = !ws.length;
}
/** 雲に、押されたスタンプを出す(絵文字+数) */
var STAMP_ICO_ = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="12" r="8.5"/><path d="M8 14c.8 1.2 1.8 1.8 3 1.8s2.2-.6 3-1.8M8.5 9.8h.01M13.5 9.8h.01M19 3v5M16.5 5.5h5"/></svg>';
function blStamps_(p, d) {
  var c = (p.react && p.react.counts) || {}, h = (d.items || []).filter(function (x) { return c[x.k] > 0; }).map(function (x) { return '<span class="bst' + (p.react.mine === x.k ? ' me' : '') + '">' + esc(x.e) + (c[x.k] > 1 ? '<i>' + c[x.k] + '</i>' : '') + '</span>'; }).join('');
  if (!p.react) return h ? '<div class="bsts" aria-label="押されたスタンプ">' + h + '</div>' : '';
  return '<div class="bsts" aria-label="スタンプ"><button type="button" class="bsb" data-sb aria-label="スタンプを押す">' + STAMP_ICO_ + '</button>' + h + '</div>';
}
/** 雲の長押し・スタンプ用の、小さい雲風タグ。外をタップで閉じる */
function blMenuClose_() { var a = document.querySelectorAll('.blm,.blm-bg'); Array.prototype.forEach.call(a, function (x) { x.remove(); }); }
function blMenu_(el, tags) {
  blMenuClose_();
  var r = el.getBoundingClientRect(), y = r.bottom + 90 < window.innerHeight ? r.bottom - 4 : Math.max(60, r.top - 84);
  var bg = document.createElement('div'); bg.className = 'blm-bg'; bg.onclick = function (e) { e.stopPropagation(); blMenuClose_(); };
  var m = document.createElement('div'); m.className = 'blm'; m.setAttribute('role', 'menu'); m.style.top = y + 'px';
  tags.forEach(function (t) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'blt' + (t.cls ? ' ' + t.cls : ''); if (!t.fn) b.disabled = true;
    b.innerHTML = (t.cls === 'inf' || t.cls === 'st' ? '' : CLOUD) + '<span>' + t.h + '</span>';
    if (t.fn) b.onclick = function (e) { e.stopPropagation(); blMenuClose_(); t.fn(); };
    m.appendChild(b);
  });
  document.body.appendChild(bg); document.body.appendChild(m);
}
/** 雲のスタンプボタン: 押すと、スタンプの雲タグが並ぶ。選ぶとその場で数が変わる */
function blStampBtn_(el, p, d) {
  var b = el.querySelector('[data-sb]'); if (!b || !p.react) return;
  b.onclick = function (e) {
    e.stopPropagation();
    blMenu_(el, (d.items || []).map(function (it) {
      return { h: it.e + (p.react.mine === it.k ? '✓' : ''), cls: 'st', fn: function () {
        api('react', { kind: 'board', id: p.id, key: it.k }).then(function (x) {
          p.react.counts = x.counts; p.react.mine = x.mine;
          var o = el.querySelector('.bsts'); if (o) o.outerHTML = blStamps_(p, d);
          blStampBtn_(el, p, d);
        }).catch(function (er) { toast(er.message); });
      } };
    }));
  };
}
/** 雲の長押し: 返信 / 削除 / 非表示 / 押されたスタンプ(❤️1 など) */
function blLongMenu_(el, p, d, redraw) {
  var hid = p.status !== '公開', can = p.mine || d.staff, c = (p.react && p.react.counts) || {};
  var st = (d.items || []).filter(function (x) { return c[x.k] > 0; }).map(function (x) { return x.e + c[x.k]; }).join(' ');
  var tags = [{ h: '返信', fn: function () { blGlass(p, d, redraw, el, { reply: true }); } }];
  if (can) tags.push({ h: '削除', fn: function () { cf('削除します。よろしいですか?', function () { api('board_action', { id: p.id, op: 'delete' }).then(function () { toast('削除しました'); blVanish(el, redraw); }).catch(function (e) { toast(e.message); }); }); } });
  if (d.staff) tags.push({ h: hid ? '再表示' : '非表示', fn: function () { api('board_action', { id: p.id, op: hid ? 'show' : 'hide' }).then(function () { toast('完了しました'); redraw(); }).catch(function (e) { toast(e.message); }); } });
  if (st) tags.push({ h: st, cls: 'inf' });
  blMenu_(el, tags);
}
function bdBalloon(p, i, d) {
  var txt = bodyText(p.body), long = txt.length > 30 || /\[\[写真:/.test(p.body || ''), exp = blExp(p, d);
  var cc = (p.cmts || []).slice(0, 3).map(function (c, k) { return '<div class="cc c' + k + '">' + CLOUD + '<span>' + esc(String(c.body).slice(0, 14)) + '</span></div>'; }).join('');
  return '<div class="bln' + (cc ? ' hc' : '') + '" data-id="' + esc(p.id) + '"' + (p.mine ? ' data-me="1"' : '') + (p.dist ? ' data-d="' + esc(bdNorm_(p.dist)) + '"' : '') + ' data-s="' + esc(bdNorm_(txt + ' ' + (p.cmts || []).map(function (c) { return c.body; }).join(' '))) + '" data-exp="' + exp + '" style="--d:-' + ((i * 1.1) % 5).toFixed(1) + 's">' + cc + CLOUD + '<div class="bo">' + av(p.icon, 'sm', p.ph) +
    '<div class="bx">' + esc(txt.length > 70 ? txt.slice(0, 70) : txt) + '</div><div class="bm">' + (long ? '…つづきは タップ ' : '') + (p.comments > 0 ? '💬' + p.comments : '') + '</div>' + blStamps_(p, d) + '<div class="bl2" data-left>' + esc(blLeft(exp - Date.now()).replace(/で消えます$/, '')) + '</div></div></div>';
}
/** 雲をタップ: くもったガラスに、手書きの文字で会話が浮かぶ。スタンプ・返信(写真つき)・削除・非表示・閉じる */
function blPhotos_(body) { var ids = []; String(body || '').replace(/\[\[写真:([A-Za-z0-9_-]+)\]\]/g, function (m, id) { ids.push(id); return ''; }); return ids; }
function blGlass(p, d, redraw, cloudEl, opt) {
  pbFont();
  var old = document.getElementById('glass'); if (old) old.remove();
  var g = document.createElement('div'); g.id = 'glass'; g.className = 'glass'; g.setAttribute('data-id', p.id); g.style.setProperty('--gl', ({ s: '18px', m: '22px', l: '28px' })[tpGet_('gsz', 'm')] || '22px');
  var hid = p.status !== '公開', can = p.mine || d.staff;
  g.innerHTML = '<div class="gtop"><button type="button" class="bsm" id="gst">スタンプ</button><button type="button" class="bsm" id="grp">返信</button>' + (can ? '<button type="button" class="bsm" id="gdl">削除</button>' : '') + (d.staff ? '<button type="button" class="bsm" id="ghd">' + (hid ? '再表示' : '非表示') + '</button>' : '') + '<button type="button" class="bsm" id="gcl">閉じる</button></div>' +
    '<div class="gtx"><div class="gload" role="status" aria-label="読み込み中"><div class="gtrk"><i></i><span>🐤</span></div><b>読み込み中…</b></div></div><div class="gsm" id="gsm" hidden><div class="rxbox" data-rk="board" data-rid="' + esc(p.id) + '"></div></div><div id="grw"></div>';
  document.body.appendChild(g);
  var close = function () { g.remove(); };
  g.querySelector('#gcl').onclick = close;
  g.querySelector('#gst').onclick = function () { var m = g.querySelector('#gsm'); m.hidden = !m.hidden; if (!m.hidden) reactBindAll('board', [p], d, '#glass .rxbox'); };
  var openReply = function () {   // 返信: 吹き出し風の入力(写真つき)
    var w = g.querySelector('#grw'); if (w.innerHTML) { w.innerHTML = ''; return; }
    var ph = [], busy = 0;
    w.innerHTML = '<div class="rpb"><i class="rpt"></i><textarea id="rpin" maxlength="500" rows="3" placeholder="返信を書く(名前は出ません)"></textarea><div class="rpv" id="rpv"></div><div class="rpr"><button type="button" class="bsm" id="rppk">📷 写真</button><input type="file" id="rpfi" accept="image/*" hidden><span style="flex:1"></span><button type="button" class="bsm" id="rpx">やめる</button><button type="button" class="bsm go" id="rpgo">送る</button></div></div>';
    var ta = w.querySelector('#rpin'), draw = function () { w.querySelector('#rpv').innerHTML = ph.map(function (x) { return '<img src="' + x.src + '" alt="写真">'; }).join('') + (busy ? '<span class="muted">送信中…</span>' : ''); };
    ta.focus(); w.scrollIntoView({ block: 'end' });
    w.querySelector('#rpx').onclick = function () { w.innerHTML = ''; };
    w.querySelector('#rppk').onclick = function () { if (ph.length + busy >= 3) return toast('写真は3枚までです'); w.querySelector('#rpfi').click(); };
    w.querySelector('#rpfi').onchange = function () {
      var f = this.files && this.files[0]; this.value = ''; if (!f) return; busy++; draw();
      shrinkImage(f, 1000).then(function (data) { return api('photo_up', { data: data }).then(function (r) { ph.push({ id: r.id, src: data }); }); })
        .catch(function (e) { toast(e.message || '写真を送れませんでした'); }).then(function () { busy--; draw(); });
    };
    w.querySelector('#rpgo').onclick = function () {
      var t = ta.value.trim(); if (busy) return toast('写真を送っています。少しお待ちください'); if (!t && !ph.length) return toast('返信を書くか、写真をつけてください');
      this.disabled = true; api('board_comment', { id: p.id, body: t, photos: ph.map(function (x) { return x.id; }) }).then(function () { toast('返信しました'); close(); redraw(); }).catch(function (e) { toast(e.message); });
    };
  };
  g.querySelector('#grp').onclick = openReply;
  if (opt && opt.reply) openReply();
  var gone = function () {   // 削除したら、雲が渦をまいて消える
    close(); if (cloudEl) blVanish(cloudEl, redraw); else redraw();
  };
  var dl = g.querySelector('#gdl'); if (dl) dl.onclick = function () { cf('削除します。よろしいですか?', function () { api('board_action', { id: p.id, op: 'delete' }).then(function () { toast('削除しました'); gone(); }).catch(function (e) { toast(e.message); }); }); };
  var hb = g.querySelector('#ghd'); if (hb) hb.onclick = function () { api('board_action', { id: p.id, op: hid ? 'show' : 'hide' }).then(function () { toast('完了しました'); close(); redraw(); }).catch(function (e) { toast(e.message); }); };
  api('board_get', { id: p.id }).then(function (r) {
    var lines = [{ me: p.mine, t: bodyText(p.body), ph: blPhotos_(p.body) }].concat((r.comments || []).map(function (c) { return { me: c.mine, t: bodyText(c.body), ph: blPhotos_(c.body) }; }));
    g.querySelector('.gtx').innerHTML = lines.map(function (x, i) { return '<p class="gl" style="animation-delay:' + (i * 1.1).toFixed(1) + 's;--r:' + (((i * 7) % 5) - 2) + 'deg"><span class="gw">' + (x.me ? '自分' : '会員') + '＞</span>' + esc(x.t === '(写真)' ? '' : x.t) + '</p>' + (x.ph.length ? '<div class="gph" style="animation-delay:' + (i * 1.1 + .6).toFixed(1) + 's">' + x.ph.map(function (id) { return '<a href="https://drive.google.com/file/d/' + encodeURIComponent(id) + '/view" target="_blank" rel="noopener"><img loading="lazy" alt="写真" src="' + phUrl(id, 500) + '"></a>'; }).join('') + '</div>' : ''); }).join('') + blTimer_(p, d, lines.length * 1.1);
  }).catch(function (e) { g.querySelector('.gtx').innerHTML = '<p class="gl">' + esc(e.message || '読めませんでした') + '</p>'; });
}
/** 雲が消える動き(ランダム): 渦まき / プシュッ / 跳ねながら / 雨 */
var BLV_MS = { burst: 2300, fly: 2300, melt: 2300, roll: 2500, raijin: 4800, kita: 2800, kitaminami: 5600 };
var BLV_FACE = function (c1, c2, mouth) { return '<svg viewBox="0 0 46 46" width="46" height="46" aria-hidden="true"><circle cx="23" cy="23" r="19" fill="' + c1 + '" stroke="' + c2 + '" stroke-width="2"/><circle cx="10" cy="27" r="5" fill="#f8b4c4" opacity=".8"/><circle cx="36" cy="27" r="5" fill="#f8b4c4" opacity=".8"/><path d="M12 18q4-4 8 0M26 18q4-4 8 0" fill="none" stroke="#333" stroke-width="2" stroke-linecap="round"/><ellipse cx="23" cy="31" rx="4" ry="5" fill="' + mouth + '"/></svg>'; };
var BLV_RJ = '<svg viewBox="0 0 46 54" width="46" height="54" aria-hidden="true"><circle cx="9" cy="35" r="7" fill="#e53935" stroke="#fff" stroke-width="1.5"/><polygon points="13,10 16,0 20,10" fill="#ffe27a"/><polygon points="26,10 30,0 33,10" fill="#ffe27a"/><circle cx="23" cy="21" r="14" fill="#6ec1e4"/><path d="M10 14q13-14 26 0" fill="#222"/><circle cx="18" cy="21" r="3.2" fill="#fff"/><circle cx="28" cy="21" r="3.2" fill="#fff"/><circle cx="18" cy="21" r="1.5" fill="#222"/><circle cx="28" cy="21" r="1.5" fill="#222"/><ellipse class="mo" cx="23" cy="29" rx="5" ry="2.5" fill="#b71c1c"/><rect x="14" y="34" width="18" height="12" rx="3" fill="#ffd24a"/><path d="M17 34v8M23 34v9M29 34v8" stroke="#222" stroke-width="2"/><rect class="lg1" x="15" y="45" width="5" height="8" rx="2" fill="#6ec1e4"/><rect class="lg2" x="26" y="45" width="5" height="8" rx="2" fill="#6ec1e4"/></svg>';
function blVanish(el, after, force) {
  var kinds = ['swirl', 'poof', 'bounce', 'rain', 'burst', 'fly', 'melt', 'roll', 'raijin', 'kita', 'kitaminami'], k = force || kinds[Math.floor(Math.random() * kinds.length)], h = '', ms = BLV_MS[k] || 2700;
  if (k === 'raijin') h = '<div class="rj">' + BLV_RJ + '</div>';
  if (k === 'kita') { h = '<div class="kz">' + BLV_FACE('#d6e8fa', '#6f9fd0', '#7a9fc9') + '</div>'; for (var w = 0; w < 5; w++) h += '<i class="wl" style="top:' + (18 + w * 14) + '%;animation-delay:' + (w * .12).toFixed(2) + 's"></i>'; }
  if (k === 'kitaminami') { h = '<div class="kz">' + BLV_FACE('#d6e8fa', '#6f9fd0', '#7a9fc9') + '</div><div class="ms">' + BLV_FACE('#ffe0b2', '#f08a3c', '#e57373') + '</div>'; for (var w2 = 0; w2 < 4; w2++) h += '<i class="wl" style="top:' + (24 + w2 * 16) + '%;animation-delay:' + (w2 * .15).toFixed(2) + 's"></i><i class="wl wr" style="top:' + (30 + w2 * 16) + '%;animation-delay:' + (w2 * .15 + .5).toFixed(2) + 's"></i>'; }
  if (k === 'poof') { h = ''; for (var i = 0; i < 7; i++) { var a = (i / 7) * 6.283; h += '<i class="pfp" style="--x:' + Math.round(Math.cos(a) * 70) + 'px;--y:' + Math.round(Math.sin(a) * 50) + 'px"></i>'; } }
  if (k === 'rain') { for (var j = 0; j < 14; j++) h += '<i class="rd" style="left:' + (8 + j * 6.2) + '%;animation-delay:' + (Math.random() * .6).toFixed(2) + 's"></i>'; }
  if (h) el.insertAdjacentHTML('beforeend', h);
  el.classList.add(k === 'swirl' ? 'swirl' : 'v-' + k);
  setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); if (after) after(); }, ms);
}
try { window.HMD_blVanish = blVanish; } catch (e) { /* 無視 */ }
var BL_T = null;
function bdBalloonBind(d, redraw) {
  var byId = {}; d.posts.forEach(function (p) { byId[p.id] = p; });
  Array.prototype.forEach.call(document.querySelectorAll('#blist .bln'), function (el) {
    var p0 = byId[el.dataset.id], tm = null, long = false, x0 = 0, y0 = 0;
    if (p0) blStampBtn_(el, p0, d);
    function clr() { if (tm) { clearTimeout(tm); tm = null; } }
    el.addEventListener('pointerdown', function (e) {
      if (e.target.closest && e.target.closest('[data-sb]')) return;
      long = false; clr(); x0 = e.clientX; y0 = e.clientY;
      tm = setTimeout(function () { tm = null; long = true; try { if (navigator.vibrate) navigator.vibrate(15); } catch (er) { /* 無視 */ } if (p0) blLongMenu_(el, p0, d, redraw); }, 520);
    });
    el.addEventListener('pointermove', function (e) { if (Math.abs(e.clientX - x0) + Math.abs(e.clientY - y0) > 8) clr(); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { el.addEventListener(ev, clr); });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    el.onclick = function (e) { if (long) { long = false; e.preventDefault(); return; } if (e.target.closest && e.target.closest('[data-sb]')) return; var p = byId[el.dataset.id]; if (p) blGlass(p, d, redraw, el); };
  });
  if (BL_T) clearInterval(BL_T);
  BL_T = setInterval(function () {
    if (location.hash !== '#board') { clearInterval(BL_T); BL_T = null; var o0 = document.getElementById('glass'); if (o0) o0.remove(); return; }
    var now = Date.now(), n = 0;
    Array.prototype.forEach.call(document.querySelectorAll('#blist .bln:not(.fly):not(.pop)'), function (el, k) {
      var left = Number(el.dataset.exp) - now, lb = el.querySelector('[data-left]'); if (lb) lb.textContent = blLeft(left).replace(/で消えます$/, '');
      if (left <= 0) {   // 1日たった雲は、消える 渦(または、パンと割れる)
        blVanish(el); var ov = document.getElementById('glass'); if (ov && ov.getAttribute('data-id') === el.dataset.id) ov.remove();
      }
    });
  }, 15000);
}
/** 助け合いの募集は、つぶやきには出さない(古いAPIでも出ないように、画面側でも外す) */
/** つぶやきの案内は、はじめて開いたときに1回だけ出す(「はじめる」で閉じる) */
function bdNote_() {
  try { if (localStorage.getItem('hmd_bnote2')) return ''; } catch (e) { /* 覚えられなければ毎回出す */ }
  if (document.getElementById('bint')) return '';
  var o = document.createElement('div'); o.id = 'bint'; o.className = 'bint'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'つぶやきの案内');
  o.innerHTML = '<div><h3>ここではあなたのつぶやきが雲になります☁️</h3><p>長押しで削除や返信ができます<br>タップで全体の文＋返信が読めます</p><p>興味ある投稿にはぜひリアクションしてください！<br>スタンプも選べます</p><p>この雲は24時間で消える時限式です<br>消える時の動きもご注目❤️</p><button type="button" id="bintok">はじめる</button></div>';
  document.body.appendChild(o); window.addEventListener('hashchange', function hc() { window.removeEventListener('hashchange', hc); o.remove(); });
  o.querySelector('#bintok').onclick = function () { try { localStorage.setItem('hmd_bnote2', '1'); } catch (e) { /* 無視 */ } o.remove(); };
  return '';
}
function bdNoHelp_(p) { return !p.helpId && !/^\s*【助け合い/.test(String(p.body || '')); }
function boardView() {
  seenBoard();
  if (!MEM.board_list) sub('つぶやき', '<div class="skel" style="height:300px"></div>');
  function load(first) {
    var had = first && !!MEM.board_list;
    function paint(d, stale) {
      var f = first && (stale || !had);
      var kept = f ? '' : ($('#bin') ? $('#bin').value : ''), sy = window.scrollY;
      var h = '<div class="bsr"><span aria-hidden="true">🔍</span><input id="bsq" type="search" enterkeyhint="search" placeholder="ことばで さがす(例: 映画 / 自分 / 3丁目)" aria-label="つぶやきを検索" autocomplete="off"><button type="button" id="bsx" hidden aria-label="けす">×</button></div><div class="small" id="bsm" style="margin:0 4px 6px" aria-live="polite"></div>' + bdNote_() + '<div id="blist" class="blw">' +
        (d.posts.filter(bdNoHelp_).length ? d.posts.filter(bdNoHelp_).reverse().map(function (p, i) { return bdBalloon(p, i, d); }).join('') : '<div class="card"><p class="muted" style="margin:0">いまは雲がありません。最初のひとことをどうぞ。</p></div>') + '</div>' + bdComposer('いまどうしてる?', {});
      sub('つぶやき', h);
      document.body.classList.add('bchat');
      $('#bin').value = kept;
      bdBalloonBind(d, function () { load(false); });
      var bq = $('#bsq'), bt = null; bq.value = BSQ_;
      bq.oninput = function () { clearTimeout(bt); bt = setTimeout(function () { bdSearch_(bq.value, true); }, 280); };
      $('#bsx').onclick = function () { bq.value = ''; bdSearch_('', false); };
      if (BSQ_) bdSearch_(BSQ_, false);
      bdComposerBind(function (t, ph) {
        var okList = false, rn = bdRain_(t);   // 投稿に時間がかかるので、雨水が蒸発して雲ができるアニメを見せる
        return api('board_post', { body: t, photos: ph, sex: '', age: '', cat: '' }).then(function () {   // 雲の一覧を、アニメのうしろで先に読みこみ、アニメが終わるときには もう画面に雲が出ているようにする
          return api('board_list').then(function (d2) { okList = true; MEM.board_list = d2; if (location.hash === '#board') { var tb = $('#bin'); if (tb) { tb.value = ''; tb.style.height = 'auto'; } BC.photos = []; paint(d2, false); } }, function () { /* 読めなければ、アニメのあとで読みなおす */ });
        }).then(function () { return rn.end(); }).then(function () { if (!okList) load(false); }, function (e) { rn.kill(); throw e; });
      });
      if (!f) window.scrollTo(0, sy);
    }
    if (had) paint(MEM.board_list, true);
    api('board_list').then(function (d) { MEM.board_list = d; if (location.hash === '#board') paint(d, false); }).catch(function (e) { if (!had) offErr('つぶやき', e, 'home'); });
  }
  load(true);
}
function boardNewView() { go('board'); }
/* ---------- 投稿BOX(お手紙を書いて、ポストに入れる。匿名。返信なし。役員だけが「各種口コミ」で読む) ---------- */
var PB = { kind: 'event', ev: '', busy: false, stars: 0, ph: [], phBusy: 0, round: '', pil: [] };
function pbFont() { if (!document.getElementById('pbfont')) { var lk = document.createElement('link'); lk.id = 'pbfont'; lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Yomogi&family=Zen+Kurenaido&display=swap'; document.head.appendChild(lk); } }
function postboxView() {
  var kinds = [['event', '🎪 イベントの口コミ'], ['opinion', '📮 町会へのご意見']];
  var h = '<div class="pbw"><div class="pbk" role="group" aria-label="手紙の種類">' + kinds.map(function (k) { return '<button type="button" class="ch' + (PB.kind === k[0] ? ' on' : '') + '" data-pk="' + k[0] + '" aria-pressed="' + (PB.kind === k[0]) + '">' + k[1] + '</button>'; }).join('') + '</div>' +
    '<div class="pbk" id="pbevs"' + (PB.kind === 'event' ? '' : ' hidden') + '>' + BD_EVENTS.map(function (e) { return '<button type="button" class="ch' + (PB.ev === e ? ' on' : '') + '" data-pe="' + e + '" aria-pressed="' + (PB.ev === e) + '">' + e + '</button>'; }).join('') + '</div>' +
    '<div class="pbmat" id="pbpaper"><div class="pbpaper"><svg class="pbdeco" viewBox="0 0 120 50" width="96" height="40" aria-hidden="true"><g fill="none" stroke="#8aa58a" stroke-width="1.6" stroke-linecap="round"><path d="M8 40c10-18 26-26 46-28"/><path d="M22 30c-2-7 1-12 7-15M34 22c-1-7 3-11 9-12M46 16c1-6 5-9 11-9"/></g><g fill="#d98a8a"><circle cx="78" cy="14" r="5"/><circle cx="90" cy="22" r="4"/><circle cx="72" cy="28" r="3.5"/></g><g fill="#b8d4b0"><ellipse cx="100" cy="10" rx="6" ry="3" transform="rotate(-30 100 10)"/><ellipse cx="104" cy="30" rx="6" ry="3" transform="rotate(20 104 30)"/></g></svg><div class="pbto" id="pbto"></div><textarea id="pbtx" rows="7" maxlength="1500" aria-label="お手紙の内容" placeholder="ここに書いてください"></textarea><div class="pbfr" id="pbfr">町会員より</div></div></div>' +
    '<div class="pbk" id="pbrd" hidden></div>' +
    '<div class="pbstar" id="pbstar" role="group" aria-label="★の評価(なくてもOK)"><span class="pbsl">★は任意です(★5は役員の励みになります)</span><span class="pbss">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-st="' + n + '" aria-label="★' + n + '">★</button>'; }).join('') + '</span></div>' +
    '<div class="pbph" id="pbphw" hidden><button type="button" id="pbphb" style="all:unset;cursor:pointer;display:block;box-sizing:border-box;width:100%;text-align:center;padding:12px;border-radius:12px;border:2px solid var(--navy);background:#fff;color:var(--navy);font-weight:800;font-size:15px">📷 手書きの手紙を、写真で送る</button><input type="file" id="pbphf" accept="image/*" hidden><div class="pbpv" id="pbpv"></div><p class="small" style="margin:4px 0 0">(ピラティスの口コミだけ、写真が送れます。手書きのお手紙を撮ってください)</p></div>' +
    '<p class="pbsm">役員もボランティアでの活動です。厳しすぎる口調や誹謗中傷は、おやめください。匿名のため、役員からの返信はできません。(お名前は出ず、「町会員(○丁目)」とだけ伝わります)</p>' +
    '<button type="button" class="btn" id="pbgo">📮 ポストに入れる</button>' +
    '<div class="pbpost" id="pbpost" hidden><div class="pbmail" id="pbmail">✉️</div><div class="pbbox">📮</div><p id="pbdone"></p><button type="button" class="btn" id="pbagain" style="color:#fff">もう1通 書く</button></div></div>';
  pbFont();
  sub('投稿BOX', h, 'dash');
  api('pb_info').then(function (r) { PB.pil = r.pilates || []; if (PB.round && !PB.pil.some(function (q) { return q.key === PB.round; })) PB.round = ''; sync(); var e = $('#pbfr'); if (e) e.textContent = r.district ? '町会員(' + r.district + ')より' : '町会員より'; }).catch(function () {});
  function sync() {
    $('#pbevs').hidden = PB.kind !== 'event';
    $('#pbphw').hidden = !(PB.kind === 'event' && PB.ev === 'ピラティス');
    var isP = PB.kind === 'event' && PB.ev === 'ピラティス', rd = $('#pbrd'); rd.hidden = !isP;
    if (isP) {
      rd.innerHTML = '<div class="small" style="width:100%;margin:0 2px">どの回に参加しましたか?</div>' + (PB.pil.length ? PB.pil.map(function (q) { return '<button type="button" class="ch' + (PB.round === q.key ? ' on' : '') + '" data-rd="' + esc(q.key) + '" aria-pressed="' + (PB.round === q.key) + '">第' + q.n + '回 ' + esc(kcMd(q.date)) + '</button>'; }).join('') : '<div class="small" style="width:100%;margin:0 2px;color:#b87400">まだ、口コミを出せる回がありません(開催日が来ると出せます)。</div>');
      Array.prototype.forEach.call(rd.querySelectorAll('[data-rd]'), function (b) { b.onclick = function () { PB.round = b.dataset.rd; sync(); }; });
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-st]'), function (c) { c.classList.toggle('on', +c.dataset.st <= PB.stars); c.setAttribute('aria-pressed', String(+c.dataset.st <= PB.stars)); });
    $('#pbpv').innerHTML = PB.ph.map(function (p, i) { return '<span class="bpv"><img alt="えらんだ写真" src="' + p.src + '"><button type="button" data-pbrm="' + i + '" aria-label="写真をはずす">×</button></span>'; }).join('') + (PB.phBusy ? '<span class="bpv ld">送信中…</span>' : '');
    Array.prototype.forEach.call(document.querySelectorAll('[data-pbrm]'), function (b) { b.onclick = function () { PB.ph.splice(+b.dataset.pbrm, 1); sync(); }; });
    $('#pbto').textContent = PB.kind === 'event' ? (PB.ev ? '浜田山町会 さんへ(' + PB.ev + ')' : '浜田山町会 さんへ') : '浜田山町会 さんへ';
    Array.prototype.forEach.call(document.querySelectorAll('[data-pk]'), function (c) { var on = c.dataset.pk === PB.kind; c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on)); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-pe]'), function (c) { var on = c.dataset.pe === PB.ev; c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on)); });
  }
  sync();
  Array.prototype.forEach.call(document.querySelectorAll('[data-st]'), function (c) { c.onclick = function () { var n = +c.dataset.st; PB.stars = PB.stars === n ? 0 : n; sync(); }; });
  $('#pbphb').onclick = function () { if (PB.ph.length + PB.phBusy >= 3) return toast('写真は3枚までです'); $('#pbphf').click(); };
  $('#pbphf').onchange = function () {
    var f = this.files && this.files[0]; this.value = ''; if (!f) return;
    PB.phBusy++; sync();
    shrinkImage(f, 1400).then(function (data) { return api('photo_up', { data: data }).then(function (x) { PB.ph.push({ id: x.id, src: data }); }); })
      .catch(function (e) { toast(e.message || '写真を送れませんでした'); }).then(function () { PB.phBusy--; sync(); });
  };
  Array.prototype.forEach.call(document.querySelectorAll('[data-pk]'), function (c) { c.onclick = function () { PB.kind = c.dataset.pk; sync(); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-pe]'), function (c) { c.onclick = function () { PB.ev = PB.ev === c.dataset.pe ? '' : c.dataset.pe; sync(); }; });
  $('#pbgo').onclick = function () {
    var t = $('#pbtx').value; if (PB.busy) return;
    if (PB.kind === 'event' && !PB.ev) return toast('どのイベントか、えらんでください');
    if (PB.kind === 'event' && PB.ev === 'ピラティス' && !PB.round) return toast('どの回に参加したか、えらんでください');
    var usePh = PB.kind === 'event' && PB.ev === 'ピラティス' ? PB.ph : [];
    if (PB.phBusy) return toast('写真を送っています。少し待ってください');
    if (!t.trim() && !usePh.length) return toast('お手紙の内容を書いてください(ピラティスは写真でもOK)');
    PB.busy = true; $('#pbgo').disabled = true;
    api('board_post', { body: t, mode: PB.kind, event: PB.ev, round: PB.ev === 'ピラティス' ? PB.round : '', stars: PB.stars || '', photos: usePh.map(function (x) { return x.id; }) }).then(function () {
      PB.stars = 0; PB.ph = []; PB.round = '';
      PB.busy = false; $('#pbpaper').classList.add('fly'); $('#pbgo').hidden = true;
      setTimeout(function () { $('#pbpaper').hidden = true; $('#pbpost').hidden = false; $('#pbdone').textContent = '投函しました。ありがとうございました。役員が読みます(返信はありません)。'; $('#pbmail').classList.add('drop'); }, 650);
    }).catch(function (e) { PB.busy = false; $('#pbgo').disabled = false; toast(e.message || '送れませんでした'); });
  };
  $('#pbagain').onclick = function () { PB.ev = ''; PB.stars = 0; PB.ph = []; PB.round = ''; postboxView(); };
}
/** スライドして保存するスイッチ。ひだりのつまみを、みぎまでスライドすると、fn()を実行する(うっかり押し防止・文字が読みやすい) */
function sldHtml(attr) { return '<div class="sld" ' + (attr || '') + ' role="button" tabindex="0" aria-label="右へスライドして保存"><span class="sldt">スライドして保存</span><i class="sldk" aria-hidden="true">›</i></div>'; }
function sldBind(el, fn) {
  var k = el.querySelector('.sldk'), t = el.querySelector('.sldt'), x0 = 0, dx = 0, on = false, busy = false;
  function max() { return el.clientWidth - k.offsetWidth - 4; }
  function set(v) { dx = Math.max(0, Math.min(max(), v)); k.style.transform = 'translateX(' + dx + 'px)'; el.style.setProperty('--sp', max() ? (dx / max()) : 0); }
  function reset() { k.style.transition = 'transform .2s'; set(0); el.classList.remove('ok', 'ld'); t.textContent = 'スライドして保存'; busy = false; }
  function fire() {
    if (busy) return; busy = true; k.style.transition = 'transform .15s'; set(max()); el.classList.add('ld'); t.textContent = '保存中…';
    Promise.resolve().then(fn).then(function () { el.classList.remove('ld'); el.classList.add('ok'); t.textContent = '保存しました ✓'; setTimeout(reset, 1600); }).catch(function (e) { toast((e && e.message) || '保存できませんでした'); reset(); });
  }
  k.onpointerdown = function (e) { if (busy) return; on = true; x0 = e.clientX - dx; k.style.transition = 'none'; try { k.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); };
  k.onpointermove = function (e) { if (on) set(e.clientX - x0); };
  k.onpointerup = k.onpointercancel = function () { if (!on) return; on = false; if (dx >= max() * 0.85) fire(); else { k.style.transition = 'transform .2s'; set(0); } };
  el.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fire(); } };
}
/* ---------- 数値管理(管理者): 自動で集計できる数字は自動。足りない数字は、手で追加・編集 ---------- */
var NM = { year: 0, d: null, edit: null };
function numView() {
  function load() {
    if (!NM.d) sub('数値管理', '<div class="skel" style="height:240px"></div>', 'officer');
    api('a_num_list', { year: NM.year || 0 }).then(function (d) { NM.d = d; NM.year = d.year; draw(); }).catch(function (e) { offErr('数値管理', e, 'officer'); });
  }
  function fmt(a) { return a.value === '' || a.value == null ? '<span class="muted">未入力</span>' : '<b>' + esc(String(a.value)) + '</b> ' + esc(a.unit || ''); }
  function draw() {
    var d = NM.d, yb = '<div class="kcbar" role="group" aria-label="年">' + d.years.map(function (y) { return '<button type="button" class="ch' + (d.year === y ? ' on' : '') + '" data-ny="' + y + '" aria-pressed="' + (d.year === y) + '">' + y + '年</button>'; }).join('') + '</div>';
    var gs = {}; d.auto.forEach(function (a) { (gs[a.group] = gs[a.group] || []).push(a); });
    var auto = Object.keys(gs).map(function (g) {
      return '<div class="card"><h2>' + esc(g) + ' <span class="tg">自動集計</span></h2>' + gs[g].map(function (a) {
        if (a.edit) return '<div class="nmr"><span>' + esc(a.label) + '</span><span><input class="inp nmin" inputmode="numeric" maxlength="5" data-e="' + esc(a.edit.event) + '" data-y="' + a.edit.year + '"' + (a.edit.round ? ' data-r="' + a.edit.round + '"' : '') + ' value="' + esc(a.value) + '"> ' + esc(a.unit) + '</span></div><div style="margin:2px 0 8px">' + sldHtml('data-e="' + esc(a.edit.event) + '" data-y="' + a.edit.year + '"') + '</div>';
        return '<div class="nmr"><span>' + esc(a.label) + '</span><span>' + fmt(a) + '</span></div>';
      }).join('') + '</div>';
    }).join('');
    var ed = NM.edit, glist = '<datalist id="nmg">' + d.groups.concat(['その他']).filter(function (v, i, a) { return a.indexOf(v) === i; }).map(function (g) { return '<option value="' + esc(g) + '">'; }).join('') + '</datalist>';
    var form = '<div class="card" id="nmf"><h2>' + (ed ? '手で入れた数字を直す' : '＋ 数字を手で追加') + '</h2>' + glist +
      '<label class="muted" for="nmgrp">区分(例: 会員・イベント・その他)</label><input class="inp" id="nmgrp" list="nmg" maxlength="20" value="' + esc(ed ? ed.group : '') + '" placeholder="区分">' +
      '<label class="muted" for="nmlb">項目(例: 夏祭り 屋台数)</label><input class="inp" id="nmlb" maxlength="40" value="' + esc(ed ? ed.label : '') + '" placeholder="項目の名前">' +
      '<div style="display:flex;gap:8px"><div style="flex:1"><label class="muted" for="nmv">数字</label><input class="inp" id="nmv" maxlength="30" inputmode="decimal" value="' + esc(ed ? ed.value : '') + '"></div><div style="width:90px"><label class="muted" for="nmu">単位</label><input class="inp" id="nmu" maxlength="10" value="' + esc(ed ? ed.unit : '') + '" placeholder="人・件・円"></div></div>' +
      '<label class="muted" for="nmn">メモ(なくてもOK)</label><input class="inp" id="nmn" maxlength="200" value="' + esc(ed ? ed.note : '') + '">' +
      '<div style="margin:10px 0 0">' + sldHtml('id="nmsv"') + '</div>' + (ed ? '<button class="btn ghost" id="nmcx" type="button" style="margin-top:8px">直すのをやめる</button>' : '') + '</div>';
    var man = '<div class="card"><h2>手で入れた数字 <span class="tg">' + d.year + '年</span></h2>' + (d.manual.length ? d.manual.map(function (m) {
      return '<div class="nmr"><span><b>' + esc(m.group) + '</b> ' + esc(m.label) + (m.note ? '<br><span class="small">' + esc(m.note) + '</span>' : '') + '</span><span><b>' + esc(m.value) + '</b> ' + esc(m.unit) + '<br><button type="button" class="bq" data-ne="' + esc(m.id) + '">直す</button> <button type="button" class="bq" data-nd="' + esc(m.id) + '">削除</button></span></div>';
    }).join('') : '<p class="muted" style="margin:0">まだありません。下の「＋ 数字を手で追加」から入れられます。</p>') + '</div>';
    sub('数値管理', yb + '<p class="pbsm" style="text-align:left;margin:0 2px 8px">自動で集計できる数字は、いつも最新になります。足りない数字は、手で追加できます。</p>' + auto + man + form, 'officer');
    Array.prototype.forEach.call(document.querySelectorAll('[data-ny]'), function (b) { b.onclick = function () { NM.year = +b.dataset.ny; NM.d = null; NM.edit = null; load(); }; });
    Array.prototype.forEach.call(document.querySelectorAll('.nmin'), function (inp) {
      var sl = inp.closest('.nmr').nextElementSibling.querySelector('.sld');
      sldBind(sl, function () { return api('o_kuchi_people', { event: inp.dataset.e, year: inp.dataset.y, round: inp.dataset.r || undefined, n: inp.value }); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-ne]'), function (b) { b.onclick = function () { NM.edit = d.manual.filter(function (m) { return m.id === b.dataset.ne; })[0]; draw(); var f = $('#nmf'); if (f) f.scrollIntoView({ behavior: 'smooth' }); }; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-nd]'), function (b) { b.onclick = function () { cf('この数字を削除します。よろしいですか?', function () { api('a_num_delete', { id: b.dataset.nd }).then(function () { toast('削除しました'); NM.d = null; load(); }).catch(function (e) { toast(e.message); }); }); }; });
    if ($('#nmcx')) $('#nmcx').onclick = function () { NM.edit = null; draw(); };
    sldBind($('#nmsv'), function () {
      return api('a_num_save', { id: ed ? ed.id : '', year: d.year, group: $('#nmgrp').value, label: $('#nmlb').value, value: $('#nmv').value, unit: $('#nmu').value, note: $('#nmn').value }).then(function () { NM.edit = null; NM.d = null; setTimeout(load, 900); });
    });
  }
  load();
}
/* ---------- 演芸会 紙申込登録(管理者): 紙の申込書の写真 → 印刷された回覧元名から班を判定 → 申込した方を選んで登録 ---------- */
var PP = { cand: null, sel: null, done: 0 };
function paperView() {
  function top(msg) {
    PP.cand = null; PP.sel = null;
    sub('紙申込登録', '<div class="card"><p style="margin:0 0 8px">紙の申込書を、写真に撮ってください。<b>印刷されている回覧元の名前</b>から、どの班の申込かを判定します。</p>' +
      '<label class="btn" for="ppf" style="display:block;text-align:center;cursor:pointer">📷 申込書の写真を撮る・選ぶ</label><input type="file" id="ppf" accept="image/*" hidden>' +
      '<div id="ppst" class="small" style="margin-top:8px">' + (msg || (PP.done ? 'このあと、' + PP.done + '件 登録しました。つづけて、次の申込書をどうぞ。' : '')) + '</div></div>' +
      '<div class="card"><h2>写真がうまくいかないとき</h2><p class="muted" style="margin:0 0 6px">回覧元の名前を打って探せます</p><div style="display:flex;gap:8px"><input class="inp" id="ppq" maxlength="30" placeholder="回覧元の名前(一部でOK)" style="flex:1"><button class="btn" id="ppqb" type="button" style="width:auto;padding:0 16px">探す</button></div></div>', 'officer');
    $('#ppf').onchange = function () {
      var f = this.files && this.files[0]; this.value = ''; if (!f) return;
      $('#ppst').textContent = '写真を読み取っています…(少し待ってください)';
      shrinkImage(f, 1600).then(function (data) { PP.img = data; return api('a_paper_ocr', { data: data }); }).then(function (r) { cands(r.cands, r.text); }).catch(function (e) { $('#ppst').textContent = ''; toast(e.message || '読み取れませんでした'); });
    };
    $('#ppqb').onclick = function () { var q = $('#ppq').value.trim(); if (!q) return; api('a_paper_find', { q: q }).then(function (r) { cands(r.cands, ''); }).catch(function (e) { toast(e.message); }); };
  }
  function cands(list, text) {
    PP.cand = list;
    var h = list.length ? list.map(function (c, i) {
      return '<button type="button" class="ppc" data-i="' + i + '"><b>' + esc(c.head) + '</b> さん(回覧元)<br><span class="small">' + esc(c.district) + ' ' + esc(c.group) + '班 ・ ' + esc(c.address || '') + (c.score < 100 ? ' ・ 似ている度 ' + c.score + '%' : '') + '</span></button>';
    }).join('') : '<p class="muted" style="margin:0">回覧元の名前が、写真から見つかりませんでした。写真を撮りなおすか、名前を打って探してください。</p>';
    sub('紙申込登録', '<div class="card"><h2>どの班ですか?</h2><p class="muted" style="margin:0 0 8px">写真の回覧元の名前から、近い順に出しています。合っているものを押してください。</p>' + h + '</div>' +
      (text ? '<details class="card"><summary class="small">写真から読み取った文字(確認用)</summary><div class="small" style="white-space:pre-wrap;margin-top:6px">' + esc(text) + '</div></details>' : '') + '<button class="btn ghost" id="ppbk" type="button">もどる</button>', 'officer');
    $('#ppbk').onclick = function () { top(''); };
    Array.prototype.forEach.call(document.querySelectorAll('.ppc'), function (b) { b.onclick = function () { PP.sel = PP.cand[+b.dataset.i]; pick(); }; });
  }
  function pick() {
    var c = PP.sel, any = c.members.some(function (m) { return m.inText; });
    var rows = c.members.map(function (m, i) {
      return '<label class="hcrow" data-i="' + i + '"><input type="radio" name="ppm" value="' + esc(m.no) + '" data-n="' + esc(m.name) + '"><span><b>' + esc(m.name) + '</b>' + (m.circ ? ' <span class="tg">回覧元</span>' : '') + (m.inText ? ' <span class="tg ok">写真に名前あり</span>' : '') + '</span></label>';
    }).join('') + '<label class="hcrow"><input type="radio" name="ppm" value="' + esc(c.headNo) + '" data-n="" data-unk="1"><span><b>この班の方(お名前は わからない)</b></span></label>';
    sub('紙申込登録', '<div class="card"><h2>' + esc(c.district) + ' ' + esc(c.group) + '班(回覧元: ' + esc(c.head) + ')</h2><p class="muted" style="margin:0 0 6px">申込した方を選んでください。' + (any ? '写真に名前があった方に印がついています。' : '') + '<br><span class="small">※ 回覧元の名前は印刷ですが、いまの回覧元とちがう場合もあります。班にいる方なら大丈夫です。</span></p><div id="ppl">' + rows + '</div></div>' +
      '<div class="card"><label class="muted" for="ppu">申込の個数</label><input class="inp" id="ppu" inputmode="numeric" maxlength="3" value="1">' +
      '<label class="muted" for="ppn">申込者の名前(1行に1人。選んだ方だけなら、空でOK)</label><textarea class="inp" id="ppn" rows="3" maxlength="200"></textarea>' +
      '<label class="muted" for="ppo">メモ(なくてもOK)</label><input class="inp" id="ppo" maxlength="100">' +
      '<button class="btn" id="ppgo" type="button" style="margin-top:10px">登録する</button><button class="btn ghost" id="ppbk" type="button" style="margin-top:8px">もどる</button></div>', 'officer');
    $('#ppbk').onclick = function () { cands(PP.cand, ''); };
    $('#ppgo').onclick = function () {
      var r = document.querySelector('input[name=ppm]:checked'); if (!r) return toast('申込した方を選んでください');
      var names = $('#ppn').value.split(/\n/).map(function (x) { return x.trim(); }).filter(Boolean), unk = !!r.dataset.unk;
      if (!names.length) names = [unk ? '(お名前 未確認)' : r.dataset.n];
      var req = { photo: PP.img || '', memberNo: r.value, units: $('#ppu').value, names: names, note: $('#ppo').value.trim(), unknown: unk };
      var go1 = function (force) {
        $('#ppgo').disabled = true; req.force = force;
        api('a_paper_save', req).then(function (x) {
          if (x.duplicate) { $('#ppgo').disabled = false; return cf(x.message + '\nそれでも、もう1件 追加しますか?', function () { go1(true); }, '追加する'); }
          PP.done++; PP.img = ''; toast(x.message); top('登録しました。つづけて、次の申込書をどうぞ。');
        }).catch(function (e) { $('#ppgo').disabled = false; toast(e.message); });
      };
      go1(false);
    };
  }
  top('');
}
/* ---------- 各種口コミ(役員): イベントごと・年ごとの人数と口コミ ---------- */
var KC = { kind: '全体', d: null };
/** ★の表示(★★★☆☆) */
function kcMd(d) { var m = /^\d{4}-(\d{1,2})-(\d{1,2})/.exec(String(d || '')); return m ? (+m[1]) + '/' + (+m[2]) : String(d || ''); }
function starsHtml(n) { n = +n || 0; if (!n) return ''; return '<b>' + '★'.repeat(n) + '</b><span style="color:#cfd2d6">' + '★'.repeat(5 - n) + '</span>'; }
function kcAvg(posts) { var a = posts.filter(function (p) { return p.stars > 0; }); if (!a.length) return ''; var v = a.reduce(function (t, p) { return t + p.stars; }, 0) / a.length; return '<div class="kcavg">★ 平均 ' + (Math.round(v * 10) / 10) + '(' + a.length + '件)</div>'; }
/** 口コミ1件を、イラスト(顔)つきの ふきだし で出す。手書き風の文字 */
/* ---- 口コミのイラスト: イベントごとに人物が変わり、★で表情が変わる(★なし・3〜5=にっこり / ★1=泣き / ★2=しょんぼり) ---- */
function kcMood(n) { n = +n || 0; return n === 1 ? 'cry' : n === 2 ? 'sad' : 'smile'; }
/** 顔(目・口)。(x,y)=顔の中心より少し上、w=大きさ。old=ピラティス等のとじた目(いまの絵) */
function kcFeat(mood, x, y, w, c, old) {
  var L = x - 6.5 * w, R = x + 6.5 * w, a = 'stroke="' + c + '" stroke-width="' + (1.5 * w) + '" fill="none" stroke-linecap="round"', h = '';
  if (mood === 'smile') {
    h = old ? '<path d="M' + (L - 2 * w) + ' ' + y + 'q' + 2 * w + ' ' + 2 * w + ' ' + 4 * w + ' 0M' + (R - 2 * w) + ' ' + y + 'q' + 2 * w + ' ' + 2 * w + ' ' + 4 * w + ' 0M' + (x - 3 * w) + ' ' + (y + 9 * w) + 'q' + 3 * w + ' ' + 2 * w + ' ' + 6 * w + ' 0" ' + a + '/>'
      : '<path d="M' + (L - 3 * w) + ' ' + (y + 1 * w) + 'q' + 3 * w + ' ' + -4 * w + ' ' + 6 * w + ' 0M' + (R - 3 * w) + ' ' + (y + 1 * w) + 'q' + 3 * w + ' ' + -4 * w + ' ' + 6 * w + ' 0" ' + a + '/><path d="M' + (x - 5 * w) + ' ' + (y + 8 * w) + 'q' + 5 * w + ' ' + 7 * w + ' ' + 10 * w + ' 0z" fill="#c4505a" stroke="none"/>';
  } else if (mood === 'cry') {
    h = '<path d="M' + (L - 3 * w) + ' ' + (y - 1 * w) + 'l' + 6 * w + ' ' + 2 * w + 'M' + (R + 3 * w) + ' ' + (y - 1 * w) + 'l' + -6 * w + ' ' + 2 * w + 'M' + (x - 4 * w) + ' ' + (y + 12 * w) + 'q' + 4 * w + ' ' + -6 * w + ' ' + 8 * w + ' 0" ' + a + '/>' +
      '<path d="M' + L + ' ' + (y + 3 * w) + 'q' + -3 * w + ' ' + 5 * w + ' 0 ' + 8 * w + 'q' + 3 * w + ' ' + -3 * w + ' 0 ' + -8 * w + 'zM' + R + ' ' + (y + 3 * w) + 'q' + 3 * w + ' ' + 5 * w + ' 0 ' + 8 * w + 'q' + -3 * w + ' ' + -3 * w + ' 0 ' + -8 * w + 'z" fill="#5fb2ff" stroke="none"/>';
  } else {
    h = '<circle cx="' + L + '" cy="' + (y + 1 * w) + '" r="' + 1.5 * w + '" fill="' + c + '"/><circle cx="' + R + '" cy="' + (y + 1 * w) + '" r="' + 1.5 * w + '" fill="' + c + '"/>' +
      '<path d="M' + (L - 4 * w) + ' ' + (y - 3 * w) + 'l' + 6 * w + ' ' + -2 * w + 'M' + (R + 4 * w) + ' ' + (y - 3 * w) + 'l' + -6 * w + ' ' + -2 * w + 'M' + (x - 4 * w) + ' ' + (y + 11 * w) + 'q' + 4 * w + ' ' + -4 * w + ' ' + 8 * w + ' 0" ' + a + '/>';
  }
  return h;
}
function kcBody(cloth, skin, neck) { return '<path d="M6 80c2-16 16-22 34-22s32 6 34 22z" fill="' + cloth + '"/><rect x="34" y="46" width="12" height="14" fill="' + skin + '"/><ellipse cx="40" cy="34" rx="15" ry="17" fill="' + skin + '"/>'; }
var KC_W = [
  { skin: '#f1d9c3', hair: '#1b1b1f', cloth: '#6a6a70', k: 'bob' }, { skin: '#f1d9c3', hair: '#1b1b1f', cloth: '#111', k: 'short' },
  { skin: '#efd2bb', hair: '#3b2a24', cloth: '#d27aa2', k: 'long' }, { skin: '#f1d9c3', hair: '#2a2a2e', cloth: '#7fa9c9', k: 'bun' },
  { skin: '#e9c9ae', hair: '#6b3a2e', cloth: '#8f8a3f', k: 'long' }, { skin: '#f1d9c3', hair: '#1b1b1f', cloth: '#e7a640', k: 'short' }];
function kcHair(k, c) {
  if (k === 'bob') return '<path d="M16 38c-2-18 8-26 24-26s26 8 24 26l-6 6V30c-8 0-14-4-18-8-4 6-10 8-18 8v14z" fill="' + c + '"/>';
  if (k === 'short') return '<path d="M22 30c0-12 8-18 20-17 10 1 14 8 12 16-6-2-12-6-16-10-2 6-8 10-16 11z" fill="' + c + '"/>';
  if (k === 'long') return '<path d="M17 52c-4-26 6-40 23-40s27 14 23 40l-8-4V32c-8-2-14-6-16-12-3 7-8 11-14 12v16z" fill="' + c + '"/>';
  return '<circle cx="40" cy="12" r="7" fill="' + c + '"/><path d="M22 32c0-12 8-18 18-18s18 6 18 18c-8-2-14-6-18-10-4 4-10 8-18 10z" fill="' + c + '"/>';
}
/** 1人の人物(80x80)。kind ごとに変わる */
function kcPerson(kind, i, mood, role) {
  var h = '', f;
  if (kind === '演芸会') {   // おじいちゃん・おばあちゃん
    var gm = i % 2 === 0;
    if (gm) h = kcBody('#8a6f4f', '#eed3b8') + '<path d="M22 30c-4 4-4 12-2 16l5-3c-2-4-1-9 0-12zM58 30c4 4 4 12 2 16l-5-3c2-4 1-9 0-12z" fill="#c9c9d1"/><path d="M26 22c4-9 24-9 28 0-6-3-22-3-28 0z" fill="#c9c9d1"/>' +
      '<g fill="none" stroke="#6b5a4a" stroke-width="1.3"><circle cx="33.5" cy="35" r="5"/><circle cx="46.5" cy="35" r="5"/><path d="M38.5 35h3"/></g><path d="M33 44q7 3 14 0q-3 4-7 4t-7-4z" fill="#c9c9d1"/><path d="M28 27l4-2M52 27l-4-2" stroke="#b9a58f" stroke-width="1"/>';
    else h = kcBody('#b98ab0', '#eed3b8') + '<circle cx="40" cy="12" r="9" fill="#c9c9d1"/><path d="M22 32c0-13 8-19 18-19s18 6 18 19c-8-2-14-6-18-10-4 4-10 8-18 10z" fill="#c9c9d1"/>' +
      '<g fill="none" stroke="#a0624a" stroke-width="1.3"><circle cx="33.5" cy="35" r="5"/><circle cx="46.5" cy="35" r="5"/><path d="M38.5 35h3"/></g><path d="M29 44l3 1M51 44l-3 1" stroke="#caa98e" stroke-width="1"/>';
    return h + kcFeat(mood, 40, 36, 0.9, '#3a2c24', false);
  }
  if (kind === 'ヒーローショー') {   // 戦隊ヒーロー風(オリジナル)
    var col = ['#d6322b', '#2a62c9', '#e7b416', '#e6779d', '#2e9e55'][i % 5];
    return '<path d="M4 80c2-16 16-22 36-22s34 6 36 22z" fill="' + col + '"/><path d="M26 60l14 12 14-12" fill="#fff" stroke="#fff"/><path d="M0 62c10-4 18-2 24 4l-6 12zM80 62c-10-4-18-2-24 4l6 12z" fill="' + col + '" opacity=".75"/>' +
      '<rect x="33" y="48" width="14" height="12" fill="#f1d9c3"/><circle cx="40" cy="32" r="19" fill="' + col + '"/><path d="M40 10v10" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M22 32c0-6 8-10 18-10s18 4 18 10v4c0 4-8 6-18 6s-18-2-18-6z" fill="#17181c"/><path d="M24 42c4 8 28 8 32 0v6c-4 6-28 6-32 0z" fill="#f1d9c3"/>' +
      kcFeat(mood, 40, 34, 0.8, '#fff', false).replace(/#c4505a/g, '#fff');
  }
  if (kind === '町会へのご意見') {   // 若者会員
    var g = i % 2 === 0, cl = ['#3fa7a0', '#e0605a', '#5b7cc4', '#e7a640'][i % 4];
    if (g) h = kcBody(cl, '#f1d9c3') + '<path d="M22 30c0-12 8-18 20-17 10 1 14 8 12 16-6-2-12-6-16-10-2 6-8 10-16 11z" fill="#3a2a22"/><path d="M20 28c2-14 12-18 22-16 10 2 16 8 18 16z" fill="' + cl + '"/><path d="M18 30h30" stroke="' + cl + '" stroke-width="4" stroke-linecap="round"/><path d="M20 36q-3 8 1 12" stroke="#fff" stroke-width="2" fill="none"/>';
    else h = kcBody(cl, '#f1d9c3') + '<path d="M16 40c-4-20 6-30 24-30s28 10 24 30l-4-6c-2-10-8-14-20-14s-18 4-20 14z" fill="#7a3d2a"/><path d="M60 28c8 0 10 14 6 24-2-8-4-14-6-14z" fill="#7a3d2a"/><circle cx="60" cy="27" r="3.5" fill="#e7a640"/>';
    return h + kcFeat(mood, 40, 36, 1, '#222', false);
  }
  f = KC_W[i % KC_W.length];   // ピラティス・コンサート: いまの絵(目をとじた感じ)
  return kcBody(f.cloth, f.skin) + '<path d="M12 76c14-6 38-10 62-2" stroke="#fff" stroke-width="1.5" fill="none" opacity=".8"/>' + kcHair(f.k, f.hair) + kcFeat(mood, 40, 38, 1, '#222', true);
}
/** 祭礼: 親と子 */
function kcFamily(i, mood) {
  var par = i % 2 === 0 ? 'm' : 'f', hair = par === 'm' ? '#2f2420' : '#3b2a24';
  var p = kcBody(par === 'm' ? '#5b7a9a' : '#d27aa2', '#f1d9c3') + (par === 'm' ? '<path d="M22 30c0-12 8-18 20-17 10 1 14 8 12 16-6-2-12-6-16-10-2 6-8 10-16 11z" fill="' + hair + '"/>' : kcHair('long', hair)) + kcFeat(mood, 40, 36, 1, '#222', false);
  var k = '<path d="M6 80c2-14 14-20 34-20s32 6 34 20z" fill="#f2b84b"/><rect x="34" y="48" width="12" height="12" fill="#f5dcc6"/><ellipse cx="40" cy="36" rx="17" ry="18" fill="#f5dcc6"/><path d="M23 32c2-12 10-17 17-17s15 5 17 17c-6-2-12-6-17-9-5 3-11 7-17 9z" fill="#3a2a22"/>' + (i % 2 ? '<circle cx="22" cy="26" r="6" fill="#3a2a22"/><circle cx="58" cy="26" r="6" fill="#3a2a22"/>' : '') + kcFeat(mood, 40, 40, 1, '#222', false);
  return '<g transform="translate(0,0) scale(.86)">' + p + '</g><g transform="translate(52,30) scale(.6)">' + k + '</g>';
}
function kcFace(i, kind, stars) {
  var mood = kcMood(stars), fam = kind === '祭礼';
  return '<svg viewBox="0 0 ' + (fam ? 110 : 80) + ' 80" width="' + (fam ? 90 : 66) + '" height="66" aria-hidden="true">' + (fam ? kcFamily(i, mood) : kcPerson(kind, i, mood)) + '</svg>';
}
function kcReview(p, i, kind, tag) {
  return '<div class="kcrv' + (i % 2 ? ' r' : '') + '"><div class="av">' + kcFace(i, kind, p.stars) + '</div><div class="bb">' + (tag ? '<div class="kct">' + esc(kind) + (p.round ? ' 第' + p.round.split('-')[1] + '回' : '') + '</div>' : '') + (p.stars ? '<div class="rt">' + starsHtml(p.stars) + ' [' + esc(p.by || '町会員様') + ']</div>' : '<div class="rt">[' + esc(p.by || '町会員様') + ']</div>') +
    '<div class="tx">' + bodyHtml(p.body) + '</div><div class="ft">投稿者：' + esc(p.by || '町会員様') + '　' + esc(fmtMd(p.date)) + ' <button type="button" class="bq" data-kd="' + esc(p.id) + '">削除</button></div></div></div>';
}
function kuchiView() {
  pbFont();
  if (S.me && S.me.badges && S.me.badges.o_kuchi) { S.me.badges.officer = Math.max(0, (+S.me.badges.officer || 0) - S.me.badges.o_kuchi); S.me.badges.o_kuchi = 0; }
  var kinds = ['全体', '祭礼', '演芸会', 'コンサート', 'ヒーローショー', 'ピラティス', '町会へのご意見'];
  function draw() {
    var d = KC.d, bar = '<div class="kcbar" role="group" aria-label="種類">' + kinds.map(function (k) { return '<button type="button" class="ch' + (KC.kind === k ? ' on' : '') + '" data-kc="' + k + '" aria-pressed="' + (KC.kind === k) + '">' + k + '</button>'; }).join('') + '</div>';
    var body = !d ? '<div class="skel" style="height:200px"></div>' : d.years.map(function (y) {
      var st = '';
      if (d.all) return '<div class="card kcy"><h2>' + y.year + '年</h2><div class="kcl">口コミ ' + y.posts.length + '件</div>' + kcAvg(y.posts) + (y.posts.length ? y.posts.map(function (p, i) { return kcReview(p, i, p.kind, 1); }).join('') : '<p class="muted" style="margin:4px 0 0">まだありません</p>') + '</div>';
      if (y.stat) st = (y.date ? '<div class="small" style="margin-bottom:4px">イベント日: ' + esc(y.date) + '</div>' : '') + '<div class="kcst"><b>' + y.stat.apply + '</b>人申込　<b>' + y.stat.received + '</b>人受取　' + (y.stat.prepared == null ? '準備数 未入力' : '<b>' + y.stat.prepared + '</b>個準備') + '</div>';
      else if (d.peopleEdit && y.rounds) st = '<div class="small" style="margin-bottom:4px">年4回。回ごとに、参加人数と開催日を入れてください(開催日から1週間、会員の「掲示板・口コミ」が光ります)</div>' + y.rounds.map(function (q) {
        return '<div class="kcrd"><b>第' + q.n + '回</b><input class="inp kcn" inputmode="numeric" maxlength="5" data-y="' + y.year + '" data-r="' + q.n + '" value="' + (q.people == null ? '' : q.people) + '" placeholder="人数" aria-label="第' + q.n + '回の参加人数">人<input class="inp kcd" type="date" data-y="' + y.year + '" data-r="' + q.n + '" value="' + esc(q.date || '') + '" aria-label="第' + q.n + '回の開催日"></div>';
      }).join('') + '<div class="kcst">年間 合計 <b>' + (y.people == null ? 0 : y.people) + '</b> 人</div><div style="margin:6px 0 2px">' + sldHtml('data-y="' + y.year + '" data-all="1"') + '</div>';
      else if (d.peopleEdit) st = '<div class="kcst"><input class="inp kcn" inputmode="numeric" maxlength="5" data-y="' + y.year + '" value="' + (y.people == null ? '' : y.people) + '" placeholder="人数" aria-label="' + y.year + '年の参加人数"> 人参加 </div><div class="kcst"><label class="small" for="kcd' + y.year + '">イベント日(この日から1週間、会員の「掲示板・口コミ」が光ります)</label><input class="inp kcd" type="date" id="kcd' + y.year + '" data-y="' + y.year + '" value="' + esc(y.date || '') + '"></div><div style="margin:6px 0 2px">' + sldHtml('data-y="' + y.year + '"') + '</div>';
      return '<div class="card kcy"><h2>' + y.year + '年</h2>' + st + '<div class="kcl">口コミ' + (y.posts.length ? ' ' + y.posts.length + '件' : '') + '</div>' + (y.rounds ? '' : kcAvg(y.posts)) +
        (y.rounds ? y.rounds.map(function (q) {   // ピラティス: 回ごとに分けて出す
          var ps = y.posts.filter(function (p) { return p.round === y.year + '-' + q.n; });
          return '<div class="kcrh">第' + q.n + '回' + (q.date ? ' ・ ' + esc(kcMd(q.date)) : '') + (q.people != null ? ' ・ 参加 ' + q.people + '人' : '') + ' ・ 口コミ ' + ps.length + '件</div>' + kcAvg(ps) + (ps.length ? ps.map(function (p, i) { return kcReview(p, i, KC.kind); }).join('') : '<p class="muted" style="margin:2px 0 6px">まだありません</p>');
        }).join('') + (function () { var o = y.posts.filter(function (p) { return !p.round; }); return o.length ? '<div class="kcrh">回の指定なし(以前の口コミ) ・ ' + o.length + '件</div>' + o.map(function (p, i) { return kcReview(p, i, KC.kind); }).join('') : ''; })()
        : (y.posts.length ? y.posts.map(function (p, i) { return kcReview(p, i, KC.kind); }).join('') : '<p class="muted" style="margin:4px 0 0">まだありません</p>')) + '</div>';
    }).join('');
    sub('各種口コミ', bar + '<p class="pbsm" style="text-align:left;margin:0 2px 8px">投稿者は「○丁目会員様」とだけ表示されます(お名前は出ません)。返信はできません。</p>' + body, 'officer');
    Array.prototype.forEach.call(document.querySelectorAll('[data-kc]'), function (b) { b.onclick = function () { KC.kind = b.dataset.kc; KC.d = null; load(); }; });
    Array.prototype.forEach.call(document.querySelectorAll('.kcy .sld'), function (b) {
      sldBind(b, function () {
        var y = b.dataset.y;
        if (b.dataset.all) {
          var chain = Promise.resolve();
          [1, 2, 3, 4].forEach(function (n) { chain = chain.then(function () { return api('o_kuchi_people', { event: KC.kind, year: y, round: n, n: document.querySelector('.kcn[data-y="' + y + '"][data-r="' + n + '"]').value, date: document.querySelector('.kcd[data-y="' + y + '"][data-r="' + n + '"]').value }); }); });
          return chain;
        }
        var v = document.querySelector('.kcn[data-y="' + y + '"]').value, dd = document.querySelector('.kcd[data-y="' + y + '"]').value; return api('o_kuchi_people', { event: KC.kind, year: y, n: v, date: dd });
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-kd]'), function (b) {
      b.onclick = function () { cf('この口コミを削除します。よろしいですか?', function () { api('board_action', { id: b.dataset.kd, op: 'delete' }).then(function () { toast('削除しました'); load(); }).catch(function (e) { toast(e.message); }); }); };
    });
  }
  function load() { draw(); api('o_kuchi_get', { kind: KC.kind }).then(function (d) { KC.d = d; draw(); }).catch(function (e) { offErr('各種口コミ', e, 'officer'); }); }
  load();
}

var HC_FORM = 'https://forms.gle/8bjUouj9LuuiJ3E18';
/** 回覧元ご本人なら専用画面、そうでなければGoogleフォーム */
function headchgEntry() { api('h_info').then(function (d) { if (d.isHead) go('headchg'); else openExternal(HC_FORM); }).catch(function (e) { toast(e.message); }); }
function headchgView() {
  sub('回覧元変更', '<div class="skel" style="height:300px"></div>', 'home');
  api('h_info').then(function (d) {
    if (!d.isHead) { sub('回覧元変更', '<div class="card"><p style="margin:0 0 10px">回覧元の変更は、下のフォームからお申し込みください。</p><button class="btn" id="hcform">フォームを開く</button></div>', 'home'); $('#hcform').onclick = function () { openExternal(HC_FORM); }; return; }
    var pick = null, busy = false;
    sub('回覧元変更', '<div class="card"><h2>' + esc(d.district + ' ' + d.group + '班') + '</h2><p class="muted" style="margin:0 0 6px">いまの回覧元: <b>' + esc(d.me.name) + '</b>(あなた)<br>' +
      '新しく回覧元になる方に、チェックをつけてください(1人)。</p><div id="hclist">' +
      d.members.map(function (m, i) { return '<label class="hcrow" data-i="' + i + '"><input type="checkbox" data-i="' + i + '" aria-label="' + esc(m.name) + '"><span><b>' + esc(m.name) + '</b><span class="muted" style="display:block;font-size:13px">' + esc(m.address || '(住所なし)') + '</span></span></label>'; }).join('') +
      (d.members.length ? '' : '<p>この班に、ほかの会員が見つかりません。役員にご相談ください。</p>') + '</div></div>' +
      '<div class="card" id="hcform" hidden><h2 id="hcttl"></h2>' +
      '<label class="muted" for="hcaddr">正しい住所(新しい回覧元の方の住所を入れてください)</label><input id="hcaddr" autocomplete="off" style="width:100%;font-size:18px;padding:10px;box-sizing:border-box;border:2px solid var(--line);border-radius:10px;margin:4px 0 12px">' +
      '<label class="muted" for="hcnote">備考(なくてもOK)</label><textarea id="hcnote" rows="3" maxlength="300" placeholder="例: 12月から交代します" style="width:100%;font-size:17px;padding:10px;box-sizing:border-box;border:2px solid var(--line);border-radius:10px;margin:4px 0 12px;font-family:inherit"></textarea>' +
      '<button class="btn" id="hcgo">この内容で申請する</button><p class="small" style="margin:8px 2px 0">押すと、名簿(スプレッドシート)にすぐ反映され、役員にチャットでお知らせします。あなたは回覧元ではなくなります。</p></div>', 'home');
    Array.prototype.forEach.call(document.querySelectorAll('#hclist input'), function (c) {
      c.onchange = function () {
        Array.prototype.forEach.call(document.querySelectorAll('#hclist input'), function (x) { if (x !== c) x.checked = false; x.closest('.hcrow').classList.toggle('on', x.checked); });
        pick = c.checked ? d.members[+c.dataset.i] : null;
        $('#hcform').hidden = !pick;
        if (pick) { $('#hcttl').textContent = '新しい回覧元: ' + pick.name + ' 様'; $('#hcaddr').value = pick.address || ''; $('#hcform').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
      };
    });
    $('#hcgo').onclick = function () {
      if (!pick || busy) return;
      var addr = $('#hcaddr').value.trim(), note = $('#hcnote').value.trim();
      if (!addr) return toast('正しい住所を入れてください');
      cf(d.group + '班の回覧元を ' + pick.name + ' 様に変更します。\nあなたは回覧元ではなくなります。よろしいですか?', function () {
        busy = true; $('#hcgo').disabled = true;
        api('h_circ_change', { memberNo: pick.no, address: addr, note: note }).then(function (r) {
          busy = false;
          nt(r.group + '班の回覧元を ' + r.name + ' 様に変更しました。役員にもお知らせしました。', function () { startMe(); go('home'); });
        }).catch(function (e) { busy = false; var g = $('#hcgo'); if (g) g.disabled = false; toast(e.message); });
      }, '変更する');
    };
  }).catch(function (e) { offErr('回覧元変更', e, 'home'); });
}
function seenBoard() { if (S.me && S.me.badges && +S.me.badges.board > 0) { S.me.badges.board = 0; try { saveMe(S.me); } catch (e) {} api('board_seen').catch(function () {}); } }
function boardDetailView(id) {
  seenBoard();
  sub('つぶやき', '<div class="skel" style="height:300px"></div>', 'board');
  function load(first) {
    api('board_get', { id: id }).then(function (p) {
      var kept = first ? '' : ($('#bin') ? $('#bin').value : ''), sy = window.scrollY;
      var post = { id: p.id, date: p.date, attr: p.attr, body: p.body, status: p.status, mine: p.mine, reported: p.reported, react: p.react, comments: 0 };
      var sp = !!p.mode; post.mode = p.mode;
      var h = '<div id="blist">' + bdBubble(post, { kind: 'board', staff: p.staff, thread: true, line: p.comments.length > 0 }) + (p.staff && p.reports ? '<div class="small" style="text-align:center">削除依頼 ' + p.reports + '件</div>' : '') +
        (sp ? '<div class="bsep">この投稿には、返信・コメントはできません</div>' : '<div class="bsep">コメント' + (p.comments.length ? ' ' + p.comments.length : '') + '</div>') +
        (sp ? '' : p.comments.length ? p.comments.map(function (c, i) { return bdBubble(c, { kind: 'comment', staff: p.staff, thread: true, line: i < p.comments.length - 1 }); }).join('') : '<p class="muted" style="text-align:center;margin:8px 0">まだコメントはありません。</p>') + '</div>' +
        (p.status === '公開' && !sp ? bdComposer('コメントを書く', { max: 800 }) : '');
      sub('つぶやき', h, 'board');
      if (p.status === '公開' && !sp) document.body.classList.add('bchat');
      if ($('#bin')) $('#bin').value = kept;
      if (!sp) reactBindAll('board', [{ id: p.id, react: p.react }], p.react, '.rxbox[data-rk=board]');
      bdBind(null, p.react || {}, 'comment', p.comments, function () { load(false); }, { postId: p.id, onDelPost: function () { go('board'); } });
      if ($('#bsend')) bdComposerBind(function (t, ph) { return api('board_comment', { id: p.id, body: t, photos: ph }).then(function () { load(false); bdToBottom(); }); });
      if (first && p.comments.length) bdToBottom(); else if (!first) window.scrollTo(0, sy);
    }).catch(function (e) { offErr('つぶやき', e, 'board'); });
  }
  load(true);
}

/* ---------- 助け合い(災害時)。Threadsのような、1本のながれ ---------- */
function refreshBadges() { return api('badges').then(function (b) { if (!S.me) return; S.me.badges = b; saveMe(S.me); renderNav((location.hash || '').replace('#', '').split('/')[0]); }).catch(function () {}); }
/* ---------- サポーター募集(役員のお手伝いを、会員から募る。壁にピン留め) ---------- */
var SUP = { d: null, adm: false, det: null, form: null, bc: null, ap: null };
function supHash() { return (location.hash || '').replace('#', '').split('/')[0]; }
function supBack() { return SUP.adm ? 'officer' : 'home'; }
function supTitle(x) { return Array.from(String(x.content || '').split('\n')[0]).slice(0, 24).join(''); }
function supView() {
  SUP.adm = supHash() === 'o_supporter' && isOfficer(); SUP.det = null; SUP.form = null; SUP.bc = null; SUP.ap = null;
  if (!MEM.sup_list) sub('サポーター募集', '<div class="skel" style="height:300px"></div>', supBack());
  swrList('sup_list', function (d) { SUP.d = d; supDraw(); }, function (e) { offErr('サポーター募集', e, supBack()); });
}
function supReload() { MEM.sup_list = null; return api('sup_list').then(function (d) { MEM.sup_list = d; SUP.d = d; SUP.det = null; SUP.form = null; SUP.bc = null; supDraw(); }); }
function supWall(items) {
  if (!items.length) return '<div class="sbb empty"><div class="swc" style="--r:-1deg;cursor:default;min-height:90px"><i class="scm"></i><b>いま、募集は ありません</b><span class="nb">募集が出ると、ここに貼られます。</span></div></div><div class="bbtray"></div>';
  return '<div class="sbb">' + items.map(function (x) {
    var r = ((hpHash(x.id) % 40) - 20) / 10, tags = (x.tags || []).slice(0, 3).map(function (t) { return '<span class="at">' + esc(t) + '</span>'; }).join('');
    return '<button type="button" class="swc" data-sid="' + esc(x.id) + '" style="--r:' + r + 'deg" aria-label="募集の詳細を見る"><i class="scm"></i>' + (x.urgent ? '<span class="sur">急募</span>' : '') + '<b>' + esc(supTitle(x)) + '</b>' +
      '<span class="nb">' + esc([x.when, x.place].filter(Boolean).join(' / ')) + '</span>' + (x.count ? '<span class="nm">募集 ' + esc(x.count) + '</span>' : '') + '<div class="tgs">' + tags + '</div></button>';
  }).join('') + '</div><div class="bbtray"></div>';
}
function supRow(k, v) { return v ? '<div class="sr"><span class="sk">' + k + '</span><span class="sv">' + esc(v).replace(/\n/g, '<br>') + '</span></div>' : ''; }
function supDetail(items) {
  var x = items.filter(function (i) { return i.id === SUP.det; })[0]; if (!x) { SUP.det = null; return ''; }
  var tags = (x.tags || []).map(function (t) { return '<span class="at">' + esc(t) + '</span>'; }).join('');
  return '<div class="hdov" data-sclose><div class="bbd"><button type="button" class="hdx" data-sclose aria-label="とじる">×</button>' +
    '<div class="ttl">サポーター募集(役員のお手伝い)' + (x.urgent ? '<span class="ur">急募</span>' : '') + '</div>' + supRow('募集内容', x.content) + supRow('開催日時', x.when) + supRow('集合場所', x.place) + supRow('募集人数', x.count) + supRow('募集年代', x.ages) + supRow('本イベント責任者', x.lead) +
    (tags ? '<div class="tgs">' + tags + '</div>' : '') + '<div class="inrow" style="margin-top:14px;gap:8px"><button type="button" class="hmg" data-sop="yes" style="flex:2 1 0;margin:0">やります</button><button type="button" class="sbtn" data-sop="chat" style="flex:1 1 0;min-height:52px;font-size:16px">質問</button></div><p class="small" style="margin:8px 0 0">「やります」を押すと、お名前・電話番号などをお聞きして、役員に届きます。聞きたいことがあるときは「質問」(チャット)を使ってください。</p></div></div>';
}
/** 「やります」: お名前 → 電話番号 → 連絡事項(任意) → 確認、を1つずつ聞く */
function supApplyForm(items) {
  var a = SUP.ap; if (!a) return '';
  var x = items.filter(function (i) { return i.id === a.id; })[0]; if (!x) { SUP.ap = null; return ''; }
  var ttl = '「' + esc(supTitle(x)) + '」に「やります」', st = a.step, body = '', nx = '次へ', last = st === 4;
  if (st === 1) body = '<p class="sq">① 参加される方の<b>お名前</b>を入れてください。</p><input class="inp" id="ap-name" maxlength="40" autocomplete="name" value="' + esc(a.name) + '" placeholder="例: 浜田 太郎">';
  else if (st === 2) body = '<p class="sq">② 当日連絡がとれる<b>電話番号</b>を入れてください。</p><input class="inp" id="ap-tel" type="tel" inputmode="tel" maxlength="16" autocomplete="tel" value="' + esc(a.tel) + '" placeholder="例: 09012345678"><p class="small" style="margin:6px 0 0">役員だけに届きます。</p>';
  else if (st === 3) body = '<p class="sq">③ 役員に伝えたいことがあれば書いてください。<b>(なくてもだいじょうぶです)</b></p><textarea class="inp" id="ap-memo" rows="4" maxlength="400" placeholder="例: 午前だけ参加できます">' + esc(a.memo) + '</textarea>';
  else { body = '<p class="sq">④ この内容で送ります。まちがいがなければ「送る」を押してください。</p><div class="apc"><div><span>参加者名</span><b>' + esc(a.name) + '</b></div><div><span>電話番号</span><b>' + esc(a.tel) + '</b></div><div><span>連絡事項</span><b>' + esc(a.memo || 'なし') + '</b></div></div>'; nx = '送る'; }
  return '<div class="hdov"><div class="hdc n2"><button type="button" class="hdx" id="ap-x" aria-label="とじる">×</button><b>' + ttl + '</b><div class="apstep">' + st + ' / 4</div>' + body +
    '<div class="inrow" style="margin-top:12px;gap:8px">' + (st > 1 ? '<button type="button" class="sbtn" id="ap-back" style="flex:1 1 0;min-height:48px">もどる</button>' : '') + '<button type="button" class="btn" id="ap-next" style="flex:2 1 0;margin:0">' + nx + '</button></div></div></div>';
}
function supApplyBind() {
  var a = SUP.ap; if (!a) return;
  var x = $('#ap-x'); if (x) x.onclick = function () { SUP.ap = null; supDraw(); };
  var bk = $('#ap-back'); if (bk) bk.onclick = function () { supApplyRead(); a.step--; supDraw(); };
  var nb = $('#ap-next'); if (nb) nb.onclick = function () {
    supApplyRead();
    if (a.step === 1 && !a.name) return toast('お名前を入力してください');
    if (a.step === 2 && !/^\+?[0-9]{9,12}$/.test(String(a.tel).replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 65248); }).replace(/[\s\-ー−‐]/g, ''))) return toast('電話番号を、数字で入力してください');
    if (a.step < 4) { a.step++; supDraw(); return; }
    nb.disabled = true;
    api('sup_apply', { id: a.id, name: a.name, tel: a.tel, memo: a.memo }).then(function () { SUP.ap = null; SUP.det = null; toast('「やります」を役員に送りました。ありがとうございます'); return supReload(); }).catch(function (e) { nb.disabled = false; toast(e.message); });
  };
  var f = $('#ap-name') || $('#ap-tel') || $('#ap-memo'); if (f) { try { f.focus(); } catch (e) {} }
}
function supApplyRead() { var a = SUP.ap; if (!a) return; var n = $('#ap-name'), t = $('#ap-tel'), m = $('#ap-memo'); if (n) a.name = n.value.trim(); if (t) a.tel = t.value.trim(); if (m) a.memo = m.value.trim(); }
function supBcForm(items) {
  var x = items.filter(function (i) { return i.id === SUP.bc; })[0]; if (!x) { SUP.bc = null; return ''; }
  return '<div class="hdov"><div class="hdc n2"><button type="button" class="hdx" id="bc-x" aria-label="とじる">×</button><b>応募者に一斉連絡</b><p class="small" style="margin:6px 0">「' + esc(supTitle(x)) + '」に応募の連絡をくれた <b>' + (x.apps || []).length + '人</b> へ、会員のチャット(サポーター連絡)で届きます。</p><p class="small" style="margin:0 0 6px">' + esc((x.apps || []).join('、')) + '</p><textarea class="inp" id="bc-t" rows="5" maxlength="1000" placeholder="例: 当日はよろしくお願いします。集合は9:30に会館前です。"></textarea><button type="button" class="btn" id="bc-ok" style="margin-top:10px">送る</button></div></div>';
}
function supAdmDraw(d) {
  var y = window.scrollY, list = d.items.length ? d.items.map(function (x) {
    var n = (x.apps || []).length, b = function (op, l, c) { return '<button type="button" class="sbtn ' + (c || '') + '" data-sop="' + op + '" data-id="' + esc(x.id) + '" style="min-height:40px;flex:1 1 30%">' + l + '</button>'; };
    return '<div class="card so"' + (x.closed ? ' style="opacity:.78"' : '') + '><b>' + esc(supTitle(x)) + '</b>' + (x.closed ? '<span class="urg" style="background:#6b7280;color:#fff;border-color:#6b7280">締切済み</span>' : x.urgent ? '<span class="urg">急募</span>' : '') + '<div class="sm">' + esc([x.when, x.place].filter(Boolean).join(' / ') || '日時・場所は未記入') + '</div><div class="ap">応募の連絡: ' + n + '人' + (n ? '(' + esc(x.apps.join('、')) + ')' : '') + (x.cap ? ' / 募集 ' + x.cap + '名' : '') + '</div>' + (x.full && !x.closed ? '<div class="small" style="margin:6px 0 0;padding:8px 10px;border-radius:8px;background:#fff3d6;color:#6a4b00;font-weight:700">定員(' + x.cap + '名)に達しました。募集を締め切れます。</div>' : '') +
      '<div class="inrow" style="margin-top:8px;flex-wrap:wrap;gap:6px">' + b('bc', '応募者に一斉連絡', 'fill') + b('edit', '編集') + (x.closed ? '' : b('urgent', x.urgent ? '急募をはずす' : '急募にする')) + b('close', x.closed ? '募集を再開する' : '募集を締め切る', x.full && !x.closed ? 'fill' : '') + b('del', '削除', 'dg') + '</div></div>';
  }).join('') : '<p class="small" style="margin:8px 4px">いま出している募集は、ありません。</p>';
  sub('サポーター募集', '<button type="button" class="hmg" id="sup-new" style="margin:0 0 12px">＋ サポーターを募集する</button><p class="small" style="margin:0 4px 12px">募集を出すと、みんなのメニューに「サポーター募集」が出ます(黒板に貼られます)。会員の応募は、チャットの「サポーター連絡」に届きます。</p><h3 style="margin:6px 4px">募集中(' + d.items.length + ')</h3>' + list + supBcForm(d.items), 'officer');
  var nb = $('#sup-new'); if (nb) nb.onclick = function () { SUP.form = { id: '', content: '', when: '', place: '', count: '', ages: d.ageDef, tags: [], lead: '', urgent: false }; supFormDraw(); };
  Array.prototype.forEach.call(document.querySelectorAll('[data-sop]'), function (b) { b.onclick = function () { SUP.det = b.dataset.id; supOp(b.dataset.sop); }; });
  var bx = $('#bc-x'); if (bx) bx.onclick = function () { SUP.bc = null; supDraw(); };
  var bo = $('#bc-ok'); if (bo) bo.onclick = function () { var t = $('#bc-t').value.trim(); if (!t) return toast('連絡の内容を入力してください'); bo.disabled = true; api('sup_broadcast', { id: SUP.bc, body: t }).then(function (r) { toast(r.sent + '人に送りました'); SUP.bc = null; return supReload(); }).catch(function (e) { bo.disabled = false; toast(e.message); }); };
  window.scrollTo(0, y);
}
function supDraw() {
  var d = SUP.d; if (!d) return; if (SUP.form) return supFormDraw(); if (SUP.adm) return supAdmDraw(d);
  var y = window.scrollY;
  sub('サポーター募集', '<p class="small" style="margin:0 4px 10px">役員のお手伝いをしてくださる方を募集しています。気になる募集を押すと、くわしく見られます。</p>' + supWall(d.items) + supDetail(d.items) + supApplyForm(d.items), 'home');
  Array.prototype.forEach.call(document.querySelectorAll('[data-sid]'), function (b) { b.onclick = function () { SUP.det = b.dataset.sid; supDraw(); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-sclose]'), function (b) { b.onclick = function (e) { if (e.target !== b) return; SUP.det = null; supDraw(); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-sop]'), function (b) { b.onclick = function () { supOp(b.dataset.sop); }; });
  supApplyBind();
  window.scrollTo(0, y);
}
function supOp(op) {
  var x = SUP.d.items.filter(function (i) { return i.id === SUP.det; })[0]; if (!x) return;
  if (op === 'yes') { var nm = ''; try { nm = (S.me && (S.me.name || (S.me.member && S.me.member.name))) || ''; } catch (e) { nm = ''; } SUP.ap = { id: x.id, step: 1, name: nm, tel: '', memo: '' }; supDraw(); return; }
  if (op === 'chat') { MT.cat = ''; MT.imp = ''; MT.type = '役員'; MT.prefill = { subject: '「' + supTitle(x) + '」について質問', body: '「' + supTitle(x) + '」について質問です。\n\n(質問を書いてください)' }; go('mailnew'); return; }
  if (op === 'bc') { SUP.bc = x.id; supDraw(); return; }
  if (op === 'edit') { SUP.form = { id: x.id, content: x.content, when: x.when, place: x.place, count: x.count, ages: x.ages, tags: (x.tags || []).slice(), lead: x.lead, urgent: x.urgent }; SUP.det = null; supFormDraw(); return; }
  if (op === 'urgent') { api('sup_urgent', { id: x.id }).then(function (r) { toast(r.urgent ? '急募にしました' : '急募をはずしました'); return supReload(); }).catch(function (e) { toast(e.message); }); return; }
  if (op === 'close') {
    var go1 = function () { api('sup_close', { id: x.id }).then(function (r) { toast(r.closed ? '締め切りました(会員の黒板から外れました)' : '募集を再開しました'); return supReload(); }).catch(function (e) { toast(e.message); }); };
    if (x.closed) go1(); else cf('この募集を締め切ります。会員の黒板から外れます(応募者への連絡はできます)。よろしいですか?', go1); return;
  }
  if (op === 'del') cf('この募集を削除します。よろしいですか?', function () { api('sup_delete', { id: x.id }).then(function () { toast('削除しました'); return supReload(); }).catch(function (e) { toast(e.message); }); });
}
function supFormDraw() {
  var f = SUP.form, d = SUP.d || {}, inp = function (id, lab, v, ph, hint) { return '<div class="field"><label class="l" for="' + id + '">' + lab + '</label>' + (hint ? '<p class="hint">' + hint + '</p>' : '') + '<input class="inp" id="' + id + '" maxlength="80" value="' + esc(v || '') + '" placeholder="' + esc(ph || '') + '"></div>'; };
  sub(f.id ? '募集を編集' : 'サポーターを募集', '<div class="card"><div class="field"><label class="l" for="sf-c">募集内容<span class="req">必須</span></label><textarea class="inp" id="sf-c" maxlength="800" rows="4" placeholder="例: 防災訓練の受付・案内のお手伝い">' + esc(f.content) + '</textarea></div>' +
    inp('sf-w', '開催日時', f.when, '例: 12月20日(土) 10:00〜12:00') + inp('sf-p', '集合場所', f.place, '例: 浜田山会館 1階') + inp('sf-n', '募集人数', f.count, '例: 5名', '数字で入れてください。応募が人数に達すると、役員画面でお知らせします。') + inp('sf-a', '募集年代', f.ages, d.ageDef || '') +
    '<div class="field"><span class="l" style="display:block;font-weight:700;margin-bottom:6px">タグ(いくつでも)</span>' + hpChips('data-sft', d.tags || [], f.tags, true) + '</div>' + inp('sf-l', '本イベント責任者', f.lead, '例: 山田 太郎') +
    (f.id ? '' : '<label style="display:flex;gap:8px;align-items:center;margin:6px 0 12px"><input type="checkbox" id="sf-u"' + (f.urgent ? ' checked' : '') + '> 急募にする</label>') +
    '<p class="small" style="margin:0 0 10px">連絡は、チャットの「サポーター連絡」で届きます。電話番号などは書かないでください。</p><button type="button" class="btn" id="sf-ok">' + (f.id ? '保存する' : '掲載する') + '</button><button type="button" class="btn alt" id="sf-no" style="margin-top:8px">やめる</button></div>', 'o_supporter');
  document.getElementById('bk').onclick = function () { SUP.form = null; supDraw(); };
  Array.prototype.forEach.call(document.querySelectorAll('[data-sft]'), function (b) { b.onclick = function () { var v = b.dataset.sft, i = f.tags.indexOf(v); if (i >= 0) f.tags.splice(i, 1); else f.tags.push(v); b.classList.toggle('on', i < 0); b.setAttribute('aria-pressed', i < 0 ? 'true' : 'false'); }; });
  $('#sf-no').onclick = function () { SUP.form = null; supDraw(); };
  $('#sf-ok').onclick = function () {
    var req = { id: f.id, content: $('#sf-c').value.trim(), when: $('#sf-w').value.trim(), place: $('#sf-p').value.trim(), count: $('#sf-n').value.trim(), ages: $('#sf-a').value.trim(), tags: f.tags, lead: $('#sf-l').value.trim(), urgent: $('#sf-u') ? $('#sf-u').checked : false };
    if (!req.content) return toast('募集内容を入力してください');
    this.disabled = true; var b = this;
    api('sup_save', req).then(function () { toast(f.id ? '保存しました' : '掲載しました'); return supReload(); }).catch(function (e) { b.disabled = false; toast(e.message); });
  };
}
var HP = { scr: 'home', mode: 'need', d: null, av: null, pick: null, ask: null, rf: null, af: null, ap: null, ch: null, flt: { need: { tags: [], area: '', on: null }, go: { tags: [], area: '', on: null } } };
var HPBACK = { recruit: 'done', avail: 'task' };
function hpRf0() { return { step: 1, name: '', scale: '1人', need: '', age: '', sex: '', place: '', lat: null, lng: null, note: '' }; }
function helpView() {
  HP.scr = window.HP_OPEN === 'task' || window.HP_OPEN === 'done' ? window.HP_OPEN : (window.HP_APPLY ? 'mine' : 'start'); window.HP_OPEN = ''; HP.ap = window.HP_APPLY ? { id: window.HP_APPLY, step: 1, name: hpMyName(), sex: '', age: '' } : null; window.HP_APPLY = ''; HP.ch = null; HP.ask = null; HP.rf = hpRf0(); HP.af = { sex: '', age: '', tags: [], msg: '' }; HP.flt = { need: { tags: [], area: '', on: null }, go: { tags: [], area: '', on: null } };
  if (!MEM.help_list) sub('助け合い', '<div class="skel" style="height:300px"></div>');
  swrList('help_list', function (d) { HP.d = d; drawHelp(); refreshBadges(); }, function (e) { offErr('助け合い', e, 'home'); });
  api('help_avail_get').then(function (a) { HP.av = a; if (HP.d && (HP.scr === 'avail' || HP.mode === 'go')) drawHelp(); }).catch(function () {});
  hpLoadPick();
}
function helpReload() {
  var y = window.scrollY;
  return Promise.all([api('help_list'), api('help_avail_get'), api('help_avail_list').catch(function () { return null; })]).then(function (r) { MEM.help_list = r[0]; HP.d = r[0]; HP.av = r[1]; if (r[2]) HP.pick = r[2]; drawHelp(); window.scrollTo(0, y); refreshBadges(); }).catch(function (e) { toast(e.message); });
}
var HPTXT = { raise: '連絡は、チャットの「助け合い」からできます(つながってから3日間)。' };
/** つながった(手を挙げた)ときの案内。「OK」で、そのチャットを開く */
function hpMatched(r) {
  var id = r && r.chatId, until = r && r.until ? String(r.until).slice(5).replace('-', '/') + 'まで(3日間)' : '3日間';
  nt('つながりました。連絡は、チャットの「助け合い」から、' + until + 'できます。', function () { MB.pane = 'inbox'; MB.filter = 'helpchat'; helpReload(); go(id ? 'mail/' + id : 'mail'); });
}
function hpKindLabel(x) { return x.kind === 'お願い' ? 'この案件いけます' : 'お願いしたい'; }
function hpChips(attr, list, on, multi) { return '<div class="hpchs">' + list.map(function (v) { var o = multi ? on.indexOf(v) >= 0 : on === v; return '<button type="button" class="hpch' + (o ? ' on' : '') + '" ' + attr + '="' + esc(v) + '" aria-pressed="' + o + '">' + esc(v) + '</button>'; }).join('') + '</div>'; }
function hpTabs(cur, act) {
  return '<div class="hptabs" role="group" aria-label="助け合いのメニュー"><button type="button" data-htab="home" aria-pressed="' + (cur === 'start' || cur === 'home') + '">🏠 ホーム</button><button type="button" data-htab="chat" aria-pressed="false">💬 マッチング済</button><button type="button" data-htab="mine" aria-pressed="' + (cur === 'mine') + '">📋 あなたのタスク</button><button type="button" data-htab="done" aria-pressed="' + (cur === 'done') + '">🤝 助けて欲しい人' + (act ? '<i>' + act + '</i>' : '') + '</button><button type="button" data-htab="task" aria-pressed="' + (cur === 'task') + '">📌 お手伝いできます' + (HP.taskN ? '<i>' + HP.taskN + '</i>' : '') + '</button></div>';
}
function hpFltBox(d) {
  var f = HP.flt[HP.mode], areas = HP.mode === 'go' ? hpAreasOf(d) : ((HP.av && HP.av.areas) || []);
  return '<div class="hpflt"><div class="small" style="margin:0 0 6px"><b>できること</b>(いくつでも)</div>' + hpChips('data-ft', d.cats || [], f.tags, true) + (areas.length ? '<div class="small" style="margin:10px 0 6px"><b>地域</b></div>' + hpChips('data-fa', areas, f.area, false) : '') +
    '<button type="button" class="hpsrch" id="hflt-go">検索</button>' + (f.on ? '<p class="small" style="margin:8px 0 0;text-align:center">絞り込み中 <button type="button" class="sbtn xs" id="hflt-clr">やめる</button></p>' : '') + '</div>';
}
function hpOkTags(tags, f) { return !f || !f.tags.length || tags.some(function (t) { return f.tags.indexOf(t) >= 0; }); }
var HP_AREAS_DEF = ['浜田山1丁目', '浜田山2丁目', '浜田山3丁目', '浜田山4丁目', 'その他地域', '浜田山全域'];
function hpAreasOf(d) { return HP_AREAS_DEF; }
function hpOkArea(areaTags, f) { return !f || !f.area || areaTags.indexOf('浜田山全域') >= 0 || areaTags.some(function (t) { return String(t).replace(/^浜田山/, '') === String(f.area).replace(/^浜田山/, ''); }); }
/** 画像のような、人のカード。まるいアイコン・名前・できること(右にひとこと) */
function hpPerson(v) {
  var meta = [v.area ? '浜田山' + v.area : '', v.sex, v.age].filter(Boolean).map(esc).join(' ・ ');
  var msgH = v.msg ? '<div class="small" style="margin:4px 0;color:#3b1f63">💬 ' + esc(v.msg) + '</div>' : '', rows = (v.tags.length ? v.tags : ['なんでも手伝えます']).map(function (t) { return '<div class="hmw"><span>' + esc(t) + '</span><i>できます</i></div>'; }).join('');
  var ask = HP.ask && HP.ask.id === v.id ? '<div class="hpf"><div class="small" style="margin:0 0 6px"><b>どんなお願いですか?</b>(いくつでも)</div>' + hpChips('data-ak', HP.d.cats || [], HP.ask.tags, true) + '<textarea class="inp" id="hk-text" rows="3" maxlength="600" placeholder="くわしく書くとき(例: 牛乳と卵を買ってきてほしい)" style="width:100%;box-sizing:border-box;margin-top:8px">' + esc(HP.ask.text) + '</textarea>' +
      '<p class="small" style="margin:4px 0 8px">電話番号・番地は書かないでください。</p><div class="inrow"><button type="button" class="hmg" id="hk-send" style="flex:1;margin:0">この人にお願いする</button><button type="button" class="sbtn" data-hgo="pickx">やめる</button></div></div>'
    : (v.asked ? '<p class="small" style="margin:10px 0 0"><b>お願い済みです。お返事を待ちましょう。</b></p>' : '<button type="button" class="hmg" data-hask="' + esc(v.id) + '">この人にお願いする</button>');
  return '<article class="hmc"><div class="hmcl">' + av(v.icon, '', v.ph) + '</div><div class="hmr"><b>' + esc(v.name) + '</b><div class="hms">' + meta + (v.until ? ' ・ ' + esc(v.until) + 'まで' : '') + '</div>' + msgH + rows + ask + '</div></article>';
}
/* ---- 募集内容: コルクの壁に ピンで貼った カード。「行かない」を押すと、その人の画面からは 消える(この端末に覚えます) ---- */
function hpHidKey() { return 'hmd_help_hide_' + ((S.me && (S.me.id || S.me.name)) || ''); }
function hpHid() { try { var a = JSON.parse(localStorage.getItem(hpHidKey()) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return HP.hidMem || []; } }
function hpHidSet(a) { a = a.slice(-300); HP.hidMem = a; try { localStorage.setItem(hpHidKey(), JSON.stringify(a)); } catch (e) {} }
function hpHash(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
function hpDays(x) {
  if (!x.listUntil) return ''; var e = new Date(String(x.listUntil).replace(' ', 'T') + '+09:00').getTime(), d = Math.ceil((e - Date.now()) / 86400000);
  return d > 0 ? '掲載 あと' + d + '日' : '掲載おわり';
}
function hpOld(x) { return !!x.listUntil && Date.now() > new Date(String(x.listUntil).replace(' ', 'T') + '+09:00').getTime() + 5 * 86400000; }   // 掲載(5日間)のあと、さらに5日 = 掲載から10日たったら消す
function hpIsOwn(x) { return x.mine && x.kind === 'お願い'; }
function hpMark(x) {
  if (hpIsOwn(x)) return x.status === '公開' ? '<span class="mk">あなたの募集</span>' : '<span class="mk g">' + (x.status === 'キャンセル' ? 'キャンセル' : x.status === '完了' ? '完了' : (x.raisers && x.raisers.filter(function (r) { return r.st !== '候補'; }).length ? 'マッチング済' : '掲載おわり')) + '</span>';
  if (x.raised && x.myStatus === '候補') return '<span class="mk">返事待ち</span>';
  if (x.raised) return '<span class="mk b">' + (x.myStatus === '対応中' ? '対応中' : 'あなたが引き受け') + '</span>';
  return '';
}
function hpBoard(list) {
  if (!list.length) return '<div class="cork empty"><div class="cnt n0" style="--r:-1.5deg;cursor:default"><i class="pin"></i><b>いま、募集は ありません</b><span class="nb">新しい募集が出ると、ここに ピンで貼られます。</span></div></div>';
  return '<div class="cork">' + list.map(function (x) {
    var hs = hpHash(x.id), r = ((hs % 50) - 25) / 10, tags = (x.tags || []).slice(0, 3).map(function (t) { return '<span class="at">' + esc(t) + '</span>'; }).join(''), off = hpIsOwn(x) && x.status !== '公開';
    return '<button type="button" class="cnt n' + (hs % 4) + (off ? ' off' : '') + '" data-hcase="' + esc(x.id) + '" style="--r:' + r + 'deg" aria-label="募集の詳細を見る"><i class="pin"></i>' + hpMark(x) + (x.urgent && x.status === '公開' ? '<span class="nu">急募</span>' : '') + '<b>' + esc(x.by) + '</b><span class="nb">' + esc(String(x.body || '').replace(/\s+/g, ' ')) + '</span><span class="nm">募集 ' + esc(x.scale || '1人') + (x.status === '公開' ? ' ・ あと' + x.left + '人' : '') + '</span>' + (x.psex || x.page ? '<span class="nm">募集した方: ' + esc([x.psex, x.page].filter(Boolean).join(' ・ ')) + '</span>' : '') + '<span class="tgs">' + tags + '</span><span class="nd">' + esc(fmtMd(x.date)) + (hpDays(x) ? ' ・ ' + hpDays(x) : '') + '</span></button>';
  }).join('') + '</div>';
}
function hpDetail(items) {
  var x = items.filter(function (i) { return i.id === HP.det; })[0]; if (!x) { HP.det = null; return ''; }
  var tags = (x.tags || []).map(function (t) { return '<span class="at">' + esc(t) + '</span>'; }).join(''), own = hpIsOwn(x), rs = x.raisers || [], open = x.status === '公開', done = x.status === '成立';
  var b = function (op, label, cls) { return '<button type="button" class="sbtn ' + (cls || '') + '" data-hp="' + op + '|' + esc(x.id) + '" style="min-height:44px;flex:1 1 40%">' + label + '</button>'; };
  var acts = '';
  if (own) {
    var l = [];
    if (x.chatId && rs.length) l.push(b('mail', 'チャットを開く', 'fill'));
    if (open) { l.push(b('close', '募集を終了')); l.push(b('urgent', x.urgent ? '急募をはずす' : '急募にする')); }
    if ((done || x.status === 'キャンセル') && x.left > 0) l.push(b('repost', '再掲載(5日間)', 'fill'));
    if (done && rs.length) l.push(b('done', '完了しました', 'fill'));
    if (rs.length && x.status !== 'キャンセル' && x.status !== '完了') l.push(b('cancel', 'キャンセル', 'dg'));
    l.push(b('remove', '削除', 'dg'));
    acts = '<div class="inrow" style="margin-top:14px;flex-wrap:wrap">' + l.join('') + '</div>' +
      (rs.filter(function (r) { return r.st === '候補'; }).length ? '<div style="margin-top:12px"><b style="font-size:14px">「行けます」と手を挙げた方(' + rs.filter(function (r) { return r.st === '候補'; }).length + '人)</b><p class="small" style="margin:2px 0 6px">お願いしたい方を選んでください。</p>' + rs.filter(function (r) { return r.st === '候補'; }).map(function (r) { return '<div class="hpm hpcand"><div><b style="font-size:16px">' + esc(r.name) + '</b> <span class="muted" style="font-size:13px">' + esc([r.sex, r.age ? r.age + '歳' : ''].filter(Boolean).join(' ・ ')) + '</span><div class="muted" style="font-size:11px">' + esc(fmtMd(r.date)) + ' に手を挙げました</div></div><div class="inrow" style="margin-top:6px;gap:6px"><button type="button" class="sbtn fill" style="flex:1 1 0;min-height:46px" data-hcho="' + esc(x.id) + '|' + esc(r.id) + '">この方にお願い</button><button type="button" class="sbtn" style="flex:1 1 0;min-height:46px" data-hpas="' + esc(x.id) + '|' + esc(r.id) + '|' + esc(r.name) + '">別の方にお願い</button></div></div>'; }).join('') + '</div>' : '') +
      (rs.filter(function (r) { return r.st !== '候補'; }).length ? '<div style="margin-top:12px"><b style="font-size:13px">手伝ってくれる人(' + rs.filter(function (r) { return r.st !== '候補'; }).length + '人)</b>' + rs.filter(function (r) { return r.st !== '候補'; }).map(function (r) { return '<div class="hpm" style="margin-top:6px;display:flex;align-items:center;gap:8px;justify-content:space-between"><span><b style="font-size:13px">' + esc(r.name) + '</b> <span class="muted" style="font-size:11px">' + esc(fmtMd(r.date)) + '</span> <span class="tg ok" style="margin:0">' + esc(r.st === '完了' ? '完了' : r.st === '対応中' ? '対応中' : '引き受け中') + '</span></span><button type="button" class="sbtn xs" data-hp="release|' + esc(x.id) + '|' + esc(r.id) + '|' + esc(r.name) + '">この人をやめてもらう</button></div>'; }).join('') + '</div>' : '') +
      '<p class="small" style="margin:10px 0 0">掲載は5日間です(再掲載で、また5日間)。' + (hpDays(x) && open ? ' いまは ' + hpDays(x) + '。' : '') + '</p>';
  } else if (x.raised && x.myStatus === '候補') {
    acts = '<div class="hpm" style="margin-top:12px"><b style="font-size:15px">手を挙げました。お返事をお待ちください</b><p class="small" style="margin:4px 0 0">募集した方が決めると、チャットが届きます(「助け合い」のチャット)。別の方に決まった場合も、チャットでお知らせします。</p></div><div class="inrow" style="margin-top:8px"><button type="button" class="sbtn dg" data-hp="unraise|' + esc(x.id) + '" style="min-height:44px;flex:1">手を挙げるのをやめる</button></div>';
  } else if (x.raised) {
    acts = '<div style="margin-top:12px"><b style="font-size:13px">ステータス: ' + esc(x.myStatus === '対応中' ? '対応中' : '引き受け中') + '</b></div><div class="inrow" style="margin-top:8px;flex-wrap:wrap">' + (x.myStatus !== '対応中' ? b('tprog', '対応中にする') : '') + b('tdone', '完了にする(消えます)', 'fill') + '</div>' +
      '<div class="inrow" style="margin-top:8px;flex-wrap:wrap">' + (x.chatId ? b('mail', 'チャットを開く') : '') + b('unraise', 'やっぱり対応できません', 'dg') + '</div>' +
      '<p class="small" style="margin:10px 0 0">「完了にする」を押すまで、この依頼は「あなたへのタスク」に残ります。' + (open ? '' : '(募集者が募集を終えています)') + ' 「やっぱり対応できません」を押すと、この助け合いから外れます(チャットからも抜けます)。</p>';
  } else {
    acts = '<div class="inrow" style="margin-top:14px"><button type="button" class="hmg" ' + (x.kind === 'お願い' && !x.directed ? 'data-hyes2' : 'data-hyes') + '="' + esc(x.id) + '" style="flex:1;margin:0">' + (x.kind === 'お願い' ? '行けます' : '行く') + '</button><button type="button" class="hmg alt" data-hpass="' + esc(x.id) + '" style="flex:1;margin:0;background:#8a94a6;border-color:#8a94a6;color:#fff">行かない</button></div><p class="small" style="margin:8px 0 0">「行かない」を押すと、この募集は、あなたの画面から消えます。</p>';
  }
  return '<div class="hdov" data-hclose><div class="hdc n' + (hpHash(x.id) % 4) + '"><i class="pin"></i><button type="button" class="hdx" data-hclose aria-label="とじる">×</button>' + hpMark(x) +
    '<div style="display:flex;gap:10px;align-items:center;margin:6px 0 8px">' + av(x.icon, '', x.ph) + '<div><b style="font-size:17px">' + esc(x.by) + '</b>' + (x.urgent && open ? ' <span class="tk urg">急募</span>' : '') + '<div class="hms">' + esc(fmtMd(x.date)) + (x.no ? ' ・ No.' + esc(x.no) : '') + (hpDays(x) ? ' ・ ' + hpDays(x) : '') + '</div></div></div>' +
    '<div class="hmb" style="font-size:16px;line-height:1.7">' + bodyHtml(x.body) + '</div><div class="hmw"><span>募集 ' + esc(x.scale || '1人') + '</span><i>' + (open ? 'あと' + x.left + '人' : '') + '</i></div>' + (x.psex || x.page ? '<div class="hmw"><span>募集した方</span><i>' + esc([x.psex, x.page].filter(Boolean).join(' ・ ')) + '</i></div>' : '') + '<div class="tgs">' + tags + '</div>' + acts + '</div></div>';
}
function hpHidNote() { var n = hpHid().length; return n ? '<p class="small" style="text-align:center;margin:10px 0 0">「行かない」にした募集 ' + n + '件 <button type="button" class="sbtn xs" data-hunhide>すべて もどす</button></p>' : ''; }
function drawHelp() {
  var d = HP.d; if (!d) return; var items = d.items, sc = HP.scr, h = '';
  var cases = items.filter(function (x) { return x.kind === 'お願い' && x.status === '公開' && !x.mine && !x.raised && !x.directed && hpHid().indexOf(x.id) < 0; });
  var toMe = items.filter(function (x) { return x.directed && x.toMe && x.status === '公開' && !x.raised; });
  var mineL = items.filter(function (x) { return x.mine || x.raised; });
  var ownOpen = items.filter(function (x) { return hpIsOwn(x) && x.status === '公開'; }), waiting = items.filter(function (x) { return x.raised && !x.mine && x.myStatus === '候補' && x.status === '公開'; }), wall = ownOpen.concat(waiting, cases);
  var tasks = items.filter(function (x) { return x.raised && !x.mine && x.myStatus !== '完了' && x.myStatus !== '候補'; }); HP.taskN = tasks.length;
  var matched = items.filter(function (x) { return ['公開', '成立'].indexOf(x.status) >= 0 && !hpOld(x) && ((hpIsOwn(x) && x.raisers && x.raisers.filter(function (r) { return r.st !== '候補'; }).length) || (x.raised && !x.mine && x.myStatus !== '完了' && x.myStatus !== '候補')); });
  var ended = items.filter(function (x) { return hpIsOwn(x) && !(x.raisers && x.raisers.filter(function (r) { return r.st !== '候補'; }).length) && ['成立', 'キャンセル', '完了'].indexOf(x.status) >= 0 && x.status !== 'キャンセル' && x.status !== '完了' && !hpOld(x); });
  var act = matched.length;
  var back = HPBACK[sc] ? '<div style="margin:0 0 12px"><button type="button" class="sbtn" data-hback>← もどる</button></div>' : '';
  var demo = S.me && S.me.drill ? '<div class="banner advisory" style="margin-bottom:12px"><div><b>防災訓練中(デモモード)</b><div>マッチングまで試せます。そのあとのチャットは、機械の自動応答です。</div></div></div>' : '';
  var alertH = toMe.map(function (x) { return '<div class="card hpal"><b style="font-size:17px">お願いが届いています</b><p style="margin:6px 0 2px;font-size:15px"><b>' + esc(x.by) + '</b> から</p><div class="thb" style="margin:0 0 10px">' + bodyHtml(x.body) + '</div><div class="inrow"><button type="button" class="btn" data-hyes="' + esc(x.id) + '" style="flex:1">できます</button><button type="button" class="btn ghost" data-hno="' + esc(x.id) + '" style="flex:1">できません</button></div></div>'; }).join('');
  alertH = hpCandAlerts(items) + alertH;
  if (sc === 'start') {
    h = demo + alertH + hpTabs('start', act) +
      '<h2 class="hph" style="margin-top:18px">募集中案件</h2><p class="muted" style="margin:0 0 8px;font-size:15px">行ける人は、気になる案件を タップしてね!</p>' + hpBoard(ownOpen.concat(waiting, cases)) + hpHidNote();
  } else if (sc === 'home') {
    var fl = HP.flt[HP.mode].on, body = '';
    if (HP.mode === 'need') {
      var ppl = HP.pick ? HP.pick.items.filter(function (p) { return (!p.tags.length || hpOkTags(p.tags, fl)) && hpOkArea(p.area ? [p.area] : [], fl); }) : null;
      body = hpFltBox(d) + '<div class="hpl" style="margin-top:0">いま手伝える人</div><p class="muted" style="margin:0 0 4px;font-size:14px">名前は出ません。お願いしたい人を選んで、押してください。</p>' +
        (ppl === null ? '<div class="skel" style="height:160px"></div>' : ppl.length ? ppl.map(hpPerson).join('') : '<div class="card"><p style="margin:0">' + (fl ? '条件に合う人は、いません。' : 'いま「お手伝いできます」の人は、いません。') + '</p></div>') +
        '<button type="button" class="hmg wide" data-hgo="recruit">＋ みんなに募集する</button><p class="small" style="text-align:center;margin:6px 0 0">人数を決めて募集します。つぶやきにも載ります。</p>';
    } else {
      var cs = ownOpen.concat(waiting, cases.filter(function (x) { return hpOkTags(x.tags || [], fl) && hpOkArea(x.tags || [], fl); })), a2 = HP.av;
      body = '<button type="button" class="hmg wide alt" data-hgo="avail" style="margin:0 0 12px">' + (a2 && a2.on ? '今お手伝い可能(' + esc(a2.me.until) + 'まで)・変更する' : '今お手伝い可能です(押すと、お願いが届きます)') + '</button>' + hpFltBox(d) +
        '<div class="hpl" style="margin-top:0">募集内容(タップで くわしく)</div>' + (cs.length ? hpBoard(cs) : '<div class="card"><p class="muted" style="margin:0">' + (fl ? '条件に合う募集は、ありません。' : 'いま、募集中のお願いは、ありません。') + '</p></div>') + hpHidNote();
    }
    h = demo + alertH + hpTabs('home', act) +       '<div style="margin:0 0 12px"><button type="button" class="sbtn" data-hgo="start">← 最初にもどる</button> <b style="margin-left:8px">' + (HP.mode === 'need' ? '助けてほしい(検索)' : '助けに行ける') + '</b></div>' + body;
  } else if (sc === 'recruit') {
    var f = HP.rf, st = f.step || 1, NEEDS = d.needs || ['力仕事全般', '荷物運び', 'その他'], AGES = ['〜10代', '20代', '30代', '40代', '50代', '60代', '70代', '80代〜'], SCL = d.scales || ['1人', '2〜3人', '4〜10人', '11人以上'];
    var sel = function (id, list, v, ph) { return '<select class="inp" id="' + id + '" style="width:100%;font-size:17px;min-height:48px"><option value="">' + ph + '</option>' + list.map(function (o) { return '<option' + (o === v ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>'; };
    var qh = {
      1: '<p class="sq">① <b>氏名</b>を教えてください</p><input class="inp" id="rw-name" maxlength="30" value="' + esc(f.name || hpMyName()) + '" placeholder="例: 浜田 太郎" style="width:100%;font-size:17px;min-height:48px;box-sizing:border-box">',
      2: '<p class="sq">② <b>募集人数</b>を選択してください</p>' + sel('rw-scale', SCL, f.scale, '選んでください'),
      3: '<p class="sq">③ <b>手伝って欲しい内容</b>を選択してください</p>' + sel('rw-need', NEEDS, f.need, '選んでください'),
      4: '<p class="sq">④ あなたの<b>年代</b>は?</p>' + sel('rw-age', AGES, f.age, '選んでください'),
      5: '<p class="sq">⑤ あなたの<b>性別</b>は?</p>' + sel('rw-sex', ['男性', '女性'], f.sex, '選んでください'),
      6: '<p class="sq">⑥ <b>訪問先</b>は?(現在地、またはテキストで入力)</p><button type="button" class="sbtn" id="rw-loc" style="min-height:46px;width:100%">📍 いまいる場所を使う</button><div class="small" style="margin:4px 0">' + (f.lat !== null ? '✅ 現在地を入れました' : '') + '</div><input class="inp" id="rw-place" maxlength="100" value="' + esc(f.place) + '" placeholder="例: 浜田山3丁目○○の倉庫" style="width:100%;font-size:17px;min-height:48px;box-sizing:border-box">',
      7: '<p class="sq">⑦ その他、相手に伝えたい内容を記載してください(なくてもOK)</p><textarea class="inp" id="rw-note" rows="4" maxlength="300" style="width:100%;box-sizing:border-box;font-size:17px">' + esc(f.note) + '</textarea>'
    };
    h = back + '<h2 class="hph">助けてほしい</h2><div class="card hpq"><p class="small" style="margin:0 0 10px;font-size:14px;line-height:1.6;color:#3b1f63">年齢や性別地域によって行ける人の範囲が変わるのでお答えください。<b>年代・性別</b>は募集カードに出ます。<b>氏名・訪問先</b>は、マッチング後に相手にのみ公開です。</p>' + (st <= 7 ? '<div class="small" style="margin:0 0 6px">' + st + ' / 7</div>' + qh[st] : hpSuggest(f)) +
      '<div class="inrow" style="margin-top:14px">' + (st > 1 ? '<button type="button" class="sbtn" id="rw-prev" style="flex:1;min-height:48px">← もどる</button>' : '') + (st <= 7 ? '<button type="button" class="hmg" id="rw-next" style="flex:2;margin:0">' + (st < 7 ? '次へ' : '行ける人を さがす') + '</button>' : '<button type="button" class="hmg" id="rw-post" style="flex:2;margin:0">みんなに 募集を開始する</button>') + '</div>' +
      '<p class="small" style="margin:10px 0 0">電話番号は書かないでください。募集には名前は出ません(「3丁目会員様」と出ます)。</p></div>';
  } else if (sc === 'avail') {
    var a = HP.av, af = HP.af;
    h = back + '<h2 class="hph">今お手伝い可能です</h2>' + (!a ? '<div class="skel" style="height:160px"></div>' : a.on ?
      '<div class="card"><div class="banner ok" style="margin:0 0 12px"><div><b>登録中です</b><div>' + esc(a.me.until) + 'まで、「助けてほしい人」の一覧に出ます。お願いが来たら、ホームでお知らせします。</div></div></div><button type="button" class="btn ghost" id="av-off">お手伝いできなくなった(やめる)</button></div>' :
      '<div class="card hpq"><p style="margin:0 0 4px;font-size:15px">できることを選んで、押してください(名前は出ません)。</p>' +
      '<div class="hpl">あなたの性別(任意)</div>' + hpChips('data-as', a.sexes, af.sex, false) + '<div class="hpl">あなたの年代(任意)</div>' + hpChips('data-aa', a.ages, af.age, false) +
      '<div class="hpl">あなたがお手伝い可能なタグを選択してください</div>' + hpChips('data-ac', a.cats, af.tags, true) +
      '<div class="hpl">ひとこと(任意)</div><input class="inp" id="av-msg" maxlength="100" value="' + esc(af.msg || '') + '" placeholder="例: 午後なら行けます。力仕事は得意です" style="width:100%;box-sizing:border-box;font-size:17px;min-height:48px">' +
      '<p class="small" style="margin:10px 0">' + a.hours + '時間たつと、自動で終わります。</p><button type="button" class="hmg wide" id="av-on">今お手伝い可能です</button></div>');
  } else if (sc === 'mine') {
    h = hpTabs('mine', act) + '<h2 class="hph">あなたのタスク</h2><p class="muted" style="margin:0 0 10px;font-size:14px">あなたが募集した案件と、手を挙げた案件です。タップすると くわしく見られます。</p>' + (wall.filter(function (x) { return x.mine || x.raised; }).length ? hpBoard(wall.filter(function (x) { return x.mine || x.raised; })) : '<div class="card"><p class="muted" style="margin:0">まだ、ありません。「助けて欲しい人」から募集できます。</p></div>');
  }
  if (sc === 'task') {
    h = hpTabs('task', act) + '<h2 class="hph">お手伝いできます</h2><button type="button" class="hmg wide alt" data-hgo="avail" style="margin:0 0 6px">🤝 今お手伝い可能です</button><p class="small" style="margin:0 0 14px">押すと「今 行けます」が登録され、助けてほしい方に提案されます。</p><div class="hpl">あなたへのタスク</div><p class="muted" style="margin:0 0 10px;font-size:14px">あなたが引き受けた依頼です。ステータスを変更してください。<b>終わると消えます</b>(「完了」を押すまで、ずっと残ります)。</p>' + (tasks.length ? hpBoard(tasks) : '<div class="card"><p class="muted" style="margin:0">いま、引き受けている依頼は、ありません。</p></div>');
  }
  if (sc === 'done') {
    h = hpTabs('done', act) + '<h2 class="hph">助けて欲しい人</h2><button type="button" class="hmg wide" data-hgo="recruit" style="margin:0 0 6px">📢 こちらから募集</button><p class="small" style="margin:0 0 14px">募集を書くと、いま行ける方から「この方どうですか?」とご提案します。そのまま、みんなへの募集も始められます(つぶやきにも載ります)。</p><div class="hpl">マッチング済</div><p class="muted" style="margin:0 0 10px;font-size:14px">つながった助け合いです。タップすると、チャットを開いたり、キャンセルなどができます。</p>' + (matched.length ? hpBoard(matched) : '<div class="card"><p class="muted" style="margin:0">まだ、マッチングした助け合いは、ありません。</p></div>') +
      (ended.length ? '<h2 class="hph" style="margin-top:22px">掲載がおわった、じぶんの募集</h2><p class="muted" style="margin:0 0 10px;font-size:14px">「再掲載」で、また5日間 出せます。</p>' + hpBoard(ended) : '');
  }
  if (HP.det && (sc === 'mine' || sc === 'done' || sc === 'task' || (sc === 'start') || (sc === 'home' && HP.mode === 'go'))) h += hpDetail(items); else HP.det = null;
  h += hpApplyForm(items) + hpChooseForm(items);
  sub('助け合い', h);
  var q = function (sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }, go2 = function (to) { HP.scr = to; HP.ask = null; HP.det = null; window.scrollTo(0, 0); drawHelp(); };
  var keepText = function () { var a1 = $('#hr-text'); if (a1 && HP.rf) HP.rf.text = a1.value; var a2 = $('#hk-text'); if (a2 && HP.ask) HP.ask.text = a2.value; };
  q('[data-hgo]', function (b) { b.onclick = function () { var t = b.dataset.hgo; if (t === 'pickx') { HP.ask = null; drawHelp(); } else go2(t); }; });
  q('[data-hback]', function (b) { b.onclick = function () { go2(HPBACK[HP.scr] || 'home'); }; });
  q('[data-htab]', function (b) { b.onclick = function () { var t = b.dataset.htab; if (t === 'chat') { MB.pane = 'inbox'; MB.filter = 'helpchat'; go('mail'); } else go2(t === 'home' ? 'start' : t); }; });
  q('[data-hstart]', function (b) { b.onclick = function () { HP.mode = b.dataset.hstart; HP.ask = null; if (HP.mode === 'need') hpLoadPick(); go2('home'); }; });
  q('[data-hmode]', function (b) { b.onclick = function () { HP.mode = b.dataset.hmode; HP.ask = null; if (HP.mode === 'need') hpLoadPick(); drawHelp(); }; });
  q('[data-ft]', function (b) { b.onclick = function () { var f = HP.flt[HP.mode], i = f.tags.indexOf(b.dataset.ft); if (i >= 0) f.tags.splice(i, 1); else f.tags.push(b.dataset.ft); drawHelp(); }; });
  q('[data-fa]', function (b) { b.onclick = function () { var f = HP.flt[HP.mode]; f.area = f.area === b.dataset.fa ? '' : b.dataset.fa; drawHelp(); }; });
  var bt0 = function (id, fn) { var e = $(id); if (e) e.onclick = fn; };
  bt0('#hflt-go', function () { var f = HP.flt[HP.mode]; f.on = (f.tags.length || f.area) ? { tags: f.tags.slice(), area: f.area } : null; drawHelp(); });
  bt0('#hflt-clr', function () { HP.flt[HP.mode] = { tags: [], area: '', on: null }; drawHelp(); });
  var tog = function (arr, v) { var i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); else arr.push(v); };
  q('[data-as]', function (b) { b.onclick = function () { var mi = $('#av-msg'); if (mi) HP.af.msg = mi.value; HP.af.sex = HP.af.sex === b.dataset.as ? '' : b.dataset.as; drawHelp(); }; });
  q('[data-aa]', function (b) { b.onclick = function () { var mi = $('#av-msg'); if (mi) HP.af.msg = mi.value; HP.af.age = HP.af.age === b.dataset.aa ? '' : b.dataset.aa; drawHelp(); }; });
  q('[data-ac]', function (b) { b.onclick = function () { var mi = $('#av-msg'); if (mi) HP.af.msg = mi.value; tog(HP.af.tags, b.dataset.ac); drawHelp(); }; });
  q('[data-ak]', function (b) { b.onclick = function () { keepText(); tog(HP.ask.tags, b.dataset.ak); drawHelp(); }; });
  q('[data-hask]', function (b) { b.onclick = function () { HP.ask = { id: b.dataset.hask, tags: [], text: '' }; drawHelp(); }; });
  var bt = function (id, fn) { var e = $(id); if (e) e.onclick = fn; };
  bt('#hk-send', function () { keepText(); var k = HP.ask; if (!k.tags.length && !k.text.trim()) return toast('お願いしたいことを、選ぶか書いてください'); var b = $('#hk-send'); b.disabled = true;
    api('help_ask', { to: k.id, tags: k.tags, body: k.text.trim() }).then(function () { toast('お願いしました。お返事を待ちましょう'); HP.ask = null; hpLoadPick(); helpReload(); }).catch(function (e) { b.disabled = false; toast(e.message); if (e.code === 'gone') hpLoadPick(); }); });
  var rwRead = function () { var f = HP.rf, g = function (id) { var e = $(id); return e ? e.value : null; }, v;
    if ((v = g('#rw-name')) !== null) f.name = v.trim(); if ((v = g('#rw-scale')) !== null) f.scale = v; if ((v = g('#rw-need')) !== null) f.need = v; if ((v = g('#rw-age')) !== null) f.age = v;
    if ((v = g('#rw-sex')) !== null) f.sex = v; if ((v = g('#rw-place')) !== null) f.place = v.trim(); if ((v = g('#rw-note')) !== null) f.note = v; };
  bt('#rw-prev', function () { rwRead(); HP.rf.step--; drawHelp(); });
  bt('#rw-loc', function () { rwRead(); var lb = $('#rw-loc'); if (!navigator.geolocation) return toast('この端末では、現在地を取得できません。場所を文字で入れてください'); lb.disabled = true; toast('現在地を取得しています…');
    navigator.geolocation.getCurrentPosition(function (p) { HP.rf.lat = p.coords.latitude; HP.rf.lng = p.coords.longitude; drawHelp(); }, function () { lb.disabled = false; toast('現在地を取得できませんでした。場所を文字で入れてください'); }, { enableHighAccuracy: true, timeout: 10000 }); });
  bt('#rw-next', function () { rwRead(); var f = HP.rf, st = f.step || 1;
    var need = { 1: [f.name, '氏名を入れてください'], 2: [f.scale, '募集人数を選んでください'], 3: [f.need, '手伝って欲しい内容を選んでください'], 4: [f.age, 'あなたの年代を選んでください'], 5: [f.sex, 'あなたの性別を選んでください'], 6: [f.place || f.lat !== null, '訪問先を、現在地かテキストで入れてください'] }[st];
    if (need && !need[0]) return toast(need[1]);
    f.step = st + 1; window.scrollTo(0, 0); if (f.step === 8) hpLoadPick(); drawHelp(); });
  bt('#rw-post', function () { var f = HP.rf;
    cf('みんなに募集を開始します。(氏名・訪問先は出ません)。よろしいですか?', function () {
      var b = $('#rw-post'); if (b) b.disabled = true;
      var req = { kind: 'お願い', wiz: true, name: f.name, scale: f.scale, need: f.need, age: f.age, sex: f.sex, place: f.place, note: f.note }; if (f.lat !== null) { req.lat = f.lat; req.lng = f.lng; }
      api('help_post', req).then(function (r) { toast('募集しました'); HP.rf = hpRf0(); HP.scr = 'mine'; helpReload(); }).catch(function (e) { if (b) b.disabled = false; toast(e.message); });
    }); });
  q('[data-sg]', function (b) { b.onclick = function () { var f = HP.rf, nm = b.dataset.sgn;
    cf(nm + 'さんに、お願いを送ります。よろしいですか?', function () { b.disabled = true;
      var body = f.need + (f.note ? '\n' + f.note : '') + '\n(お願いする方: ' + f.sex + ' ・ ' + f.age + '。場所は、つながったら チャットでお伝えします)';
      api('help_ask', { to: b.dataset.sg, tags: [f.need], body: body }).then(function () { toast('お願いしました。お返事を待ちましょう'); HP.rf = hpRf0(); HP.scr = 'mine'; helpReload(); }).catch(function (e) { b.disabled = false; toast(e.message); if (e.code === 'gone') hpLoadPick(); });
    }); }; });
  bt('#av-on', function () { var f = HP.af, b = $('#av-on'), mi = $('#av-msg'); if (mi) f.msg = mi.value.trim(); b.disabled = true; api('help_avail_set', { on: true, sex: f.sex, age: f.age, tags: f.tags, msg: f.msg || '' }).then(function (r) { toast(r.until + 'まで、一覧に出ます'); HP.scr = 'task'; helpReload(); }).catch(function (e) { b.disabled = false; toast(e.message); }); });
  bt('#av-off', function () { cf('お手伝い可能を、やめます。よろしいですか?', function () { api('help_avail_set', { on: false }).then(function () { toast('やめました'); helpReload(); }).catch(function (e) { toast(e.message); }); }); });
  q('[data-hcase]', function (b) { b.onclick = function () { HP.det = b.dataset.hcase; var y = window.scrollY; drawHelp(); window.scrollTo(0, y); }; });
  q('[data-hclose]', function (b) { b.onclick = function (ev) { if (b.classList.contains('hdov') && ev.target !== b) return; HP.det = null; var y = window.scrollY; drawHelp(); window.scrollTo(0, y); }; });
  q('[data-hpass]', function (b) { b.onclick = function () { var a = hpHid(); if (a.indexOf(b.dataset.hpass) < 0) a.push(b.dataset.hpass); hpHidSet(a); HP.det = null; toast('この募集は、表示しないようにしました'); var y = window.scrollY; drawHelp(); window.scrollTo(0, y); }; });
  q('[data-hunhide]', function (b) { b.onclick = function () { hpHidSet([]); toast('もとに もどしました'); drawHelp(); }; });
  q('[data-hyes]', function (b) { b.onclick = function () { b.disabled = true; api('help_raise', { id: b.dataset.hyes }).then(function (r) { hpMatched(r); }).catch(function (e) { b.disabled = false; toast(e.message); helpReload(); }); }; });
  q('[data-hno]', function (b) { b.onclick = function () { cf('お断りします。よろしいですか?', function () { api('help_decline', { id: b.dataset.hno }).then(function () { toast('お断りしました'); helpReload(); }).catch(function (e) { toast(e.message); }); }); }; });
  q('[data-hyes2]', function (b) { b.onclick = function () { HP.ap = { id: b.dataset.hyes2, step: 1, name: hpMyName(), sex: '', age: '' }; HP.det = null; drawHelp(); }; });
  q('[data-hcho]', function (b) { b.onclick = function () { var p = b.dataset.hcho.split('|'), x = HP.d.items.filter(function (i) { return i.id === p[0]; })[0], r = x && (x.raisers || []).filter(function (z) { return z.id === p[1]; })[0]; if (!r) return;
    if (x.pre) { return cf(r.name + 'さんにお願いします。募集のときに答えた年代・性別・訪問先が、相手に伝わります。よろしいですか?', function () { b.disabled = true; api('help_choose', { id: p[0], helperId: p[1], pre: true }).then(function (rr) { HP.det = null; MEM.help_list = null; nt('お願いしました。ここから先の連絡は、チャットの「助け合い」でします。', function () { MB.pane = 'inbox'; MB.filter = 'helpchat'; helpReload(); go(rr && rr.chatId ? 'mail/' + rr.chatId : 'mail'); }); }).catch(function (e) { b.disabled = false; toast(e.message); helpReload(); }); }); } HP.ch = { id: p[0], helperId: p[1], name: r.name, place: '', lat: null, lng: null, note: '', sex: '', age: '' }; HP.det = null; drawHelp(); }; });
  q('[data-hpas]', function (b) { b.onclick = function () { var p = b.dataset.hpas.split('|'); cf(p[2] + 'さんには「別の方で決まりました」とお知らせして、お断りします。募集は続きます。よろしいですか?', function () { b.disabled = true; api('help_pass', { id: p[0], helperId: p[1] }).then(function () { toast('お断りしました(募集は続きます)'); helpReload(); }).catch(function (e) { b.disabled = false; toast(e.message); helpReload(); }); }); }; });
  q('[data-hcand]', function (b) { b.onclick = function () { HP.scr = 'mine'; HP.det = b.dataset.hcand; window.scrollTo(0, 0); drawHelp(); }; });
  hpApplyBind(); hpChooseBind();
  bindHelpButtons();
}
/** 自分の募集に「行けます」と手を挙げた人がいるとき、助け合いの最初の画面に出す */
function hpCandAlerts(items) {
  return items.filter(function (x) { return hpIsOwn(x) && x.status === '公開' && (x.raisers || []).some(function (r) { return r.st === '候補'; }); }).map(function (x) {
    var n = (x.raisers || []).filter(function (r) { return r.st === '候補'; }).length;
    return '<div class="card hpal"><b style="font-size:17px">「行けます」の手が挙がっています(' + n + '人)</b><p style="margin:6px 0 8px;font-size:15px">' + esc(String(x.body || '').split('\n')[0].slice(0, 30)) + '</p><button type="button" class="btn" data-hcand="' + esc(x.id) + '">確認して、お願いする</button></div>';
  }).join('');
}
function hpMyName() { try { return (S.me && (S.me.name || (S.me.member && S.me.member.name))) || ''; } catch (e) { return ''; } }
/** 「行けます」: 氏名 → 性別 → 年齢 → 確認、を1つずつ聞く */
function hpApplyForm(items) {
  var a = HP.ap; if (!a) return '';
  var x = items.filter(function (i) { return i.id === a.id; })[0], st = a.step, body = '', nx = '次へ';
  var ttl = x ? '「' + esc(String(x.body || '').split('\n')[0].slice(0, 20)) + '」に「行けます」' : '「行けます」';
  if (st === 1) body = '<p class="sq">① あなたの<b>氏名</b>を入れてください。</p><input class="inp" id="ap-name" maxlength="40" autocomplete="name" value="' + esc(a.name) + '" placeholder="例: 浜田 太郎">';
  else if (st === 2) body = '<p class="sq">② <b>性別</b>を選んでください。</p>' + hpChips('data-aps', ['男性', '女性'], a.sex, false);
  else if (st === 3) body = '<p class="sq">③ <b>年齢</b>を数字で入れてください。</p><input class="inp" id="ap-age" type="tel" inputmode="numeric" maxlength="3" value="' + esc(a.age) + '" placeholder="例: 65">';
  else { body = '<p class="sq">④ この内容で、募集した方に届けます。まちがいがなければ「送る」を押してください。</p><div class="apc"><div><span>氏名</span><b>' + esc(a.name) + '</b></div><div><span>性別</span><b>' + esc(a.sex) + '</b></div><div><span>年齢</span><b>' + esc(a.age) + '歳</b></div></div>'; nx = '送る'; }
  return '<div class="hdov"><div class="hdc n2"><button type="button" class="hdx" id="ap-x" aria-label="とじる">×</button><b>' + ttl + '</b><div class="apstep">' + st + ' / 4</div>' + body +
    '<div class="inrow" style="margin-top:12px;gap:8px">' + (st > 1 ? '<button type="button" class="sbtn" id="ap-back" style="flex:1 1 0;min-height:48px">もどる</button>' : '') + '<button type="button" class="btn" id="ap-next" style="flex:2 1 0;margin:0">' + nx + '</button></div></div></div>';
}
function hpApplyRead() { var a = HP.ap; if (!a) return; var n = $('#ap-name'), g = $('#ap-age'); if (n) a.name = n.value.trim(); if (g) a.age = g.value.trim().replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 65248); }); }
function hpApplyBind() {
  var a = HP.ap; if (!a) return;
  var x = $('#ap-x'); if (x) x.onclick = function () { HP.ap = null; drawHelp(); };
  Array.prototype.forEach.call(document.querySelectorAll('[data-aps]'), function (b) { b.onclick = function () { a.sex = b.dataset.aps; drawHelp(); }; });
  var bk = $('#ap-back'); if (bk) bk.onclick = function () { hpApplyRead(); a.step--; drawHelp(); };
  var nb = $('#ap-next'); if (nb) nb.onclick = function () {
    hpApplyRead();
    if (a.step === 1 && !a.name) return toast('氏名を入力してください');
    if (a.step === 2 && !a.sex) return toast('性別を選んでください');
    if (a.step === 3 && !(/^[0-9]{2,3}$/.test(a.age) && Number(a.age) >= 10 && Number(a.age) <= 110)) return toast('年齢を、数字で入力してください');
    if (a.step < 4) { a.step++; drawHelp(); return; }
    nb.disabled = true;
    api('help_raise', { id: a.id, name: a.name, sex: a.sex, age: a.age }).then(function () { HP.ap = null; nt('「行けます」を送りました。募集した方が決めるまで、お待ちください。決まると、チャットでお知らせします。', function () { helpReload(); }); }).catch(function (e) { nb.disabled = false; toast(e.message); if (e.code === 'full' || e.code === 'duplicate' || e.code === 'not_found') { HP.ap = null; helpReload(); } });
  };
  var f = $('#ap-name') || $('#ap-age'); if (f) { try { f.focus(); } catch (e) {} }
}
/** 募集者の「この方にお願い」: 場所(現在地かテキスト)・作業内容(任意)・自分の性別と年代 */
function hpChooseForm(items) {
  var c = HP.ch; if (!c) return '';
  var ages = ['〜10代', '20代', '30代', '40代', '50代', '60代', '70代', '80代〜'];
  return '<div class="hdov"><div class="hdc n2"><button type="button" class="hdx" id="ch-x" aria-label="とじる">×</button><b>' + esc(c.name) + 'さんにお願いする</b>' +
    '<p class="sq">① 作業の<b>場所</b>(現在地か、文字で住所)</p><button type="button" class="sbtn" id="ch-loc" style="min-height:46px;width:100%">📍 いまいる場所を使う</button><div class="small" id="ch-lt" style="margin:4px 0">' + (c.lat !== null ? '✅ 現在地を入れました' : '') + '</div><input class="inp" id="ch-place" maxlength="100" value="' + esc(c.place) + '" placeholder="例: 浜田山3-1-1 ○○ビル 1階">' +
    '<p class="sq">② 作業の<b>内容</b>(くわしく。書かなくてもOK)</p><textarea class="inp" id="ch-note" rows="3" maxlength="300" placeholder="例: 倉庫の荷物を、2階へ運びます">' + esc(c.note) + '</textarea>' +
    '<p class="sq">③ あなたの<b>性別</b>と<b>年代</b>(お願いする方に伝わります)</p>' + hpChips('data-chs', ['男性', '女性'], c.sex, false) + '<div style="height:6px"></div>' + hpChips('data-cha', ages, c.age, false) +
    '<p class="small" style="margin:8px 0 0">以降の連絡は、チャットでします。電話番号の交換は、しないでください。</p><button type="button" class="btn" id="ch-ok" style="margin-top:10px">この方にお願いする</button></div></div>';
}
function hpChooseRead() { var c = HP.ch; if (!c) return; var p = $('#ch-place'), n = $('#ch-note'); if (p) c.place = p.value.trim(); if (n) c.note = n.value; }
function hpChooseBind() {
  var c = HP.ch; if (!c) return;
  var x = $('#ch-x'); if (x) x.onclick = function () { HP.ch = null; drawHelp(); };
  Array.prototype.forEach.call(document.querySelectorAll('[data-chs]'), function (b) { b.onclick = function () { hpChooseRead(); c.sex = b.dataset.chs; drawHelp(); }; });
  Array.prototype.forEach.call(document.querySelectorAll('[data-cha]'), function (b) { b.onclick = function () { hpChooseRead(); c.age = b.dataset.cha; drawHelp(); }; });
  var lb = $('#ch-loc'); if (lb) lb.onclick = function () {
    hpChooseRead(); if (!navigator.geolocation) return toast('この端末では、現在地を取得できません。場所を文字で入れてください');
    lb.disabled = true; toast('現在地を取得しています…');
    navigator.geolocation.getCurrentPosition(function (p) { c.lat = p.coords.latitude; c.lng = p.coords.longitude; drawHelp(); }, function () { lb.disabled = false; toast('現在地を取得できませんでした。場所を文字で入れてください'); }, { enableHighAccuracy: true, timeout: 10000 });
  };
  var ok = $('#ch-ok'); if (ok) ok.onclick = function () {
    hpChooseRead();
    if (!c.place && c.lat === null) return toast('作業の場所を、現在地か文字で入れてください');
    if (!c.sex) return toast('あなたの性別を選んでください'); if (!c.age) return toast('あなたの年代を選んでください');
    ok.disabled = true;
    var req = { id: c.id, helperId: c.helperId, place: c.place, note: c.note, sex: c.sex, age: c.age }; if (c.lat !== null) { req.lat = c.lat; req.lng = c.lng; }
    api('help_choose', req).then(function (r) { HP.ch = null; MEM.help_list = null; nt('お願いしました。ここから先の連絡は、チャットの「助け合い」でします。', function () { MB.pane = 'inbox'; MB.filter = 'helpchat'; helpReload(); go(r && r.chatId ? 'mail/' + r.chatId : 'mail'); }); }).catch(function (e) { ok.disabled = false; toast(e.message); if (e.code === 'not_found' || e.code === 'full') { HP.ch = null; helpReload(); } });
  };
}
function hpSuggest(f) {
  var ppl = HP.pick ? HP.pick.items.filter(function (p) { return !p.tags.length || p.tags.indexOf(f.need) >= 0; }) : null;
  return '<p class="sq">🤝 行ける人から、この方どうですか?</p><p class="small" style="margin:0 0 8px">「' + esc(f.need) + '」に行ける方です。お願いすると、その方にだけ届きます。</p>' +
    (ppl === null ? '<div class="skel" style="height:120px"></div>' : ppl.length ? ppl.map(function (v) {
      var meta = [v.area ? '浜田山' + v.area : '', v.sex, v.age].filter(Boolean).map(esc).join(' ・ ');
      return '<article class="hmc"><div class="hmcl">' + av(v.icon, '', v.ph) + '</div><div class="hmr"><b>' + esc(v.name) + '</b><div class="hms">' + meta + (v.until ? ' ・ ' + esc(v.until) + 'まで' : '') + '</div>' + (v.msg ? '<div class="small" style="margin:4px 0;color:#3b1f63">💬 ' + esc(v.msg) + '</div>' : '') + (v.asked ? '<p class="small" style="margin:8px 0 0"><b>お願い済みです</b></p>' : '<button type="button" class="hmg" data-sg="' + esc(v.id) + '" data-sgn="' + esc(v.name) + '">この方に お願いする</button>') + '</div></article>';
    }).join('') : '<div class="card"><p class="muted" style="margin:0">いま、行ける方は いません。下の「みんなに募集を開始する」で、呼びかけましょう。</p></div>');
}
function hpLoadPick() { HP.pick = null; api('help_avail_list').then(function (r) { HP.pick = r; if ((HP.scr === 'home' && HP.mode === 'need') || (HP.scr === 'recruit' && HP.rf && HP.rf.step === 8)) drawHelp(); }).catch(function (e) { toast(e.message); }); }
function bindHelpButtons() {
  Array.prototype.forEach.call(document.querySelectorAll('[data-hl]'), function (b) {
    b.onclick = function () {
      if (b.disabled) return; b.disabled = true;
      api('react', { kind: 'help', id: b.dataset.hl, key: 'love' }).then(function (r) {
        var x = HP.d.items.filter(function (i) { return i.id === b.dataset.hl; })[0]; if (x) x.react = { counts: r.counts, mine: r.mine };
        var n = r.counts.love || 0, on = r.mine === 'love'; b.textContent = (on ? '❤️' : '🤍') + (n ? ' ' + n : ''); b.setAttribute('aria-pressed', String(on)); b.disabled = false;
      }).catch(function (e) { b.disabled = false; toast(e.message); });
    };
  });
  var after = function () { helpReload(); };
  Array.prototype.forEach.call(document.querySelectorAll('[data-hp]'), function (b) {
    b.onclick = function () {
      var x = b.dataset.hp.split('|'), id = x[1], op = x[0];
      var run = function (action, extra, ok) { b.disabled = true; return api(action, Object.assign({ id: id }, extra)).then(function (r) { if (ok) toast(ok); after(); return r; }).catch(function (e) { b.disabled = false; toast(e.message); if (e.code === 'full' || e.code === 'not_found') after(); }); };
      var itx = HP.d && HP.d.items.filter(function (i) { return i.id === id; })[0];
      if (op === 'raise' && itx && itx.kind === 'お願い' && !itx.directed) { HP.ap = { id: id, step: 1, name: hpMyName(), sex: '', age: '' }; drawHelp(); }
      else if (op === 'raise') { b.disabled = true; api('help_raise', { id: id }).then(function (r) { hpMatched(r); }).catch(function (e) { b.disabled = false; nt(e.message, after); }); }
      else if (op === 'tprog') { b.disabled = true; api('help_task', { id: id, status: '対応中' }).then(function () { toast('対応中にしました'); after(); }).catch(function (e) { b.disabled = false; toast(e.message); }); }
      else if (op === 'tdone') { cf('完了にします。この依頼は「あなたへのタスク」から消えます。よろしいですか?', function () { HP.det = null; b.disabled = true; api('help_task', { id: id, status: '完了' }).then(function () { toast('完了しました。ありがとうございました'); after(); }).catch(function (e) { b.disabled = false; toast(e.message); }); }); }
      else if (op === 'unraise') { cf('やめます。チャットからも抜けます。よろしいですか?', function () { HP.det = null; run('help_unraise', {}, 'やめました'); }); }
      else if (op === 'release') { cf(x[3] + 'さんとの助け合いを、やめます。チャットからも外れます。よろしいですか?', function () { run('help_release', { helperId: x[2] }, 'やめました'); }); }
      else if (op === 'mail') { var it0 = HP.d && HP.d.items.filter(function (i) { return i.id === id; })[0]; MB.pane = 'inbox'; MB.filter = 'helpchat'; go(it0 && it0.chatId ? 'mail/' + it0.chatId : 'mail'); }
      else if (op === 'done') { cf('完了にします。よろしいですか?', function () { run('help_status', { op: 'done' }, '完了しました。ありがとうございました'); }); }
      else if (op === 'urgent') run('help_status', { op: 'urgent' }, '');
      else if (op === 'close') { cf('募集を終了します。よろしいですか?', function () { run('help_status', { op: 'close' }, '募集を終了しました'); }); }
      else if (op === 'reopen') run('help_status', { op: 'reopen' }, '追加で募集します');
      else if (op === 'repost') { cf('もう一度、募集します(また5日間)。よろしいですか?', function () { run('help_status', { op: 'repost' }, '再掲載しました'); }); }
      else if (op === 'cancel') { cf('この投稿をキャンセルします。よろしいですか?', function () { run('help_status', { op: 'cancel' }, 'キャンセルしました'); }); }
      else if (op === 'remove') { cf('この投稿を削除します。よろしいですか?', function () { HP.det = null; run('help_status', { op: 'remove' }, '削除しました'); }); }
    };
  });
}
function helpNewView() { go('help'); }

/* ---------- 管理者: 災害モード・書類の更新 ---------- */
var DM = { kind: '', note: '', drill: false };
var DLINK = { '大雨 レベル5特別警報': 'https://www.jma.go.jp/jma/kishou/know/tokubetsu-keiho/', '大雨 レベル4危険警報': 'https://www.jma.go.jp/jma/kishou/know/bosai/warning.html', '大雨 レベル3警報': 'https://www.jma.go.jp/jma/kishou/know/bosai/warning.html' };
function disasterView() {
  sub('災害モード', '<div class="skel" style="height:200px"></div>', 'officer');
  api('a_disaster_get').then(function (d) {
    DM.kind = d.kind || ''; DM.note = d.note || ''; DM.drill = !!d.drill;
    function draw() {
      var st = d.on ? (d.drill ? '防災訓練中(デモモード)' : '災害モード ON' + (d.kind ? '(' + (d.kind === 'その他' && d.note ? d.note : d.kind) + ')' : '')) : '平常(OFF)';
      var ch = function (k) { return '<button type="button" class="ch' + (DM.kind === k && !DM.drill ? ' on' : '') + '" data-dk="' + esc(k) + '" aria-pressed="' + (DM.kind === k && !DM.drill) + '"' + (DM.drill ? ' disabled' : '') + '>' + esc(k) + '</button>'; };
      var groups = d.kinds.map(function (g) { return '<div class="small" style="margin:10px 2px 4px"><b>' + esc(g[0]) + '</b></div><div class="brw">' + g[1].map(ch).join('') + '</div>' + (g[0] === '大雨' ? '<p class="small" style="margin:4px 2px 0">目安(気象庁): <a href="' + DLINK['大雨 レベル5特別警報'] + '" target="_blank" rel="noopener">レベル5特別警報</a> ・ <a href="' + DLINK['大雨 レベル4危険警報'] + '" target="_blank" rel="noopener">レベル4危険警報</a> ・ <a href="' + DLINK['大雨 レベル3警報'] + '" target="_blank" rel="noopener">レベル3警報</a></p>' : ''); }).join('');
      sub('災害モード', '<div class="card"><h2>いまの状態</h2><div class="banner ' + (d.on ? 'warning' : 'ok') + '" style="margin:0"><div><b>' + esc(st) + '</b><div>' + (d.on ? '「助け合い」が使えます。' + (d.since ? '(' + esc(fmtMd(d.since)) + ' から)' : '') : '「助け合い」はグレーで、使えません。') + '</div></div></div></div>' +
        '<div class="card"><h2>' + (d.on ? '内容を変える' : '発令する') + '</h2><label style="display:flex;gap:8px;align-items:center;font-weight:700"><input type="checkbox" id="dd"' + (DM.drill ? ' checked' : '') + '> 訓練(デモモード)にする</label>' +
        '<p class="small" style="margin:2px 0 0">訓練中は、助け合いでマッチングまでできますが、そのあとのチャットは機械の自動応答になります(本物の会員どうしのやりとりは起きません)。ホームには「防災訓練中です」と出ます。</p>' +
        '<div id="dkinds" style="' + (DM.drill ? 'opacity:.45' : '') + '">' + groups + '<div id="dnote" class="field" style="margin-top:8px' + (DM.kind === 'その他' && !DM.drill ? '' : ';display:none') + '"><input class="inp" id="dnt" maxlength="40" placeholder="災害の名前(空でもOK)" aria-label="その他の災害の名前" value="' + esc(DM.note) + '"></div></div>' +
        '<div style="height:14px"></div><button class="btn red" id="dm">' + (d.on ? 'この内容に変える' : (DM.drill ? '訓練を始める' : '災害モードにする(助け合いをONにする)')) + '</button>' + (d.on ? '<div style="height:8px"></div><button class="btn ghost" id="doff">終了する(OFF)</button>' : '') +
        '<p class="small" style="margin:10px 0 0">ONにすると、会員のメニューの「助け合い」が使えるようになり、ホームの上に知らせが出ます。OFFにすると、助け合いは見えなくなります(投稿は残ります)。本番と訓練の投稿は、混ざりません。</p></div>', 'officer');
      $('#dd').onchange = function () { DM.drill = $('#dd').checked; draw(); };
      Array.prototype.forEach.call(document.querySelectorAll('[data-dk]'), function (b) { b.onclick = function () { DM.kind = b.dataset.dk; DM.note = ($('#dnt') || {}).value || DM.note; draw(); }; });
      $('#dm').onclick = function () {
        if ($('#dnt')) DM.note = $('#dnt').value;
        if (!DM.drill && !DM.kind) return toast('災害の種類を選んでください');
        cf(DM.drill ? '訓練(デモモード)を始めます。会員全員のホームに「防災訓練中です」と出ます。よろしいですか?' : '災害モードにします(' + (DM.kind === 'その他' && DM.note ? DM.note : DM.kind) + ')。会員全員のホームに知らせが出て、「助け合い」が使えるようになります。よろしいですか?', function () {
        $('#dm').disabled = true; api('a_disaster_set', { on: true, drill: DM.drill, kind: DM.drill ? '' : DM.kind, note: DM.note }).then(function () { toast(DM.drill ? '訓練を始めました' : '災害モードにしました'); loadMe().then(function () { disasterView(); }); }).catch(function (e) { $('#dm').disabled = false; toast(e.message); });
        });
      };
      var off = $('#doff'); if (off) off.onclick = function () {
        cf('終了します。助け合いが使えなくなります。よろしいですか?', function () {
        off.disabled = true; api('a_disaster_set', { on: false }).then(function () { toast('終了しました'); loadMe().then(function () { disasterView(); }); }).catch(function (e) { off.disabled = false; toast(e.message); });
        });
      };
    }
    draw();
  }).catch(function (e) { offErr('災害モード', e, 'officer'); });
}
function docsAdminView() {
  sub('書類の更新', '<div class="skel" style="height:200px"></div>', 'officer');
  api('a_docs_info').then(function (d) {
    sub('書類の更新', '<div class="card"><h2>格納書類の一覧</h2><dl class="kv"><dt>最後の更新</dt><dd>' + (d.at ? esc(fmtMd(d.at)) : 'まだ更新していません') + '</dd><dt>書類の数</dt><dd>' + d.count + '件</dd><dt>読み込めなかった</dt><dd>' + d.skipped + '件(ファイル名の形式が違うもの)</dd></dl>' +
      '<button class="btn" id="ds">Googleドライブから読み込み直す</button><p class="small" style="margin:10px 0 0">1丁目〜4丁目のフォルダを読みます。ファイルを追加・名前変更したあとに押してください(数分かかることがあります)。</p></div>', 'officer');
    $('#ds').onclick = function () {
      var b = $('#ds'); b.disabled = true; b.textContent = '読み込み中…しばらくお待ちください';
      api('a_docs_sync').then(function (r) { toast(r.count + '件を読み込みました'); docsAdminView(); }).catch(function (e) { b.disabled = false; b.textContent = 'Googleドライブから読み込み直す'; toast(e.message); });
    };
  }).catch(function (e) { offErr('書類の更新', e, 'officer'); });
}

var EA = {}, EM = {};
function eventAdminView() {
  sub('イベント登録', '<div class="skel" style="height:240px"></div>', 'officer');
  api('a_event_get').then(function (d) {
    var Y = d.year, mn = Y + '-04-01', mx = (Y + 1) + '-03-31', plc = d.places || [];
    var tl = function (v) { return v ? String(v).replace(' ', 'T') : ''; };
    sub('イベント登録', '<p class="muted" style="margin:0 4px 12px">' + esc(Y) + '年度(年度は自動です)。ここで入れた内容が、会員の「イベント」の画面に出ます。</p>' + d.events.map(function (ev, i) {
      var tm = /^(\d{1,2}:\d{2})\s*[〜~\-ー]\s*(\d{1,2}:\d{2})$/.exec(ev.ntTime || ''), t1 = tm ? tm[1].replace(/^(\d):/, '0$1:') : '', t2 = tm ? tm[2].replace(/^(\d):/, '0$1:') : '';
      var pl = plc.slice(); if (ev.ntPlace && pl.indexOf(ev.ntPlace) < 0) pl.push(ev.ntPlace);
      var lab = function (t) { return '<span class="l" style="display:block;font-weight:700;margin:0 0 6px">' + t + '</span>'; };
      return '<div class="card" data-e="' + i + '"><h2>' + esc(ev.name) + '</h2><span class="tg ' + (ev.open ? 'ok' : '') + '">いま: ' + esc(ev.state || '未設定') + (ev.open ? '(受付中)' : '') + '</span>' +
        '<div class="field" style="margin-top:10px">' + lab('予約') + '<div class="chips" id="es' + i + '"><button data-s="予約開始" aria-pressed="false">予約 開始</button><button data-s="予約終了" aria-pressed="false">予約 終了</button></div><p class="hint">「開始」にすると、下の予約可能期間のあいだ、会員がLINEから申し込めます。</p></div>' +
        '<div class="field">' + lab('予約可能期間') + '<div class="chips" id="em' + i + '"><button data-m="now" aria-pressed="false">即時</button><button data-m="at" aria-pressed="false">日時指定</button></div>' +
        '<div id="ers' + i + '" style="margin-top:8px"><input type="datetime-local" class="inp" id="ers_v' + i + '" value="' + esc(tl(ev.rsvStart)) + '" aria-label="予約の開始日時"></div>' +
        '<div style="margin-top:8px"><span class="muted" style="display:block;margin:0 0 4px">終了予定日時(空なら、イベント開始日の前日まで)</span><input type="datetime-local" class="inp" id="ere' + i + '" value="' + esc(tl(ev.rsvEnd)) + '" aria-label="予約の終了予定日時"></div></div>' +
        '<div class="field">' + lab('イベント開始日 📅') + '<input type="date" class="inp" id="ed' + i + '" min="' + mn + '" max="' + mx + '" value="' + esc(ev.date || '') + '"><p class="hint">' + Y + '年4月1日〜' + (Y + 1) + '年3月31日の間で選びます。この日より前は「イベント前」、この日以降は「イベント終了」と表示します。</p></div>' +
        '<div class="field" style="background:#fff8d6;border-radius:12px;padding:10px">' + lab('🤖 通知案内(会員の画面に、ロボットが案内します)') +
        '<span class="muted" style="display:block;margin:0 0 4px">📅 日付(空なら、イベント開始日)</span><input type="date" class="inp" id="nd' + i + '" min="' + mn + '" max="' + mx + '" value="' + esc(ev.ntDate && ev.ntDate !== ev.date ? ev.ntDate : '') + '">' +
        '<span class="muted" style="display:block;margin:8px 0 4px">時間</span><div class="inrow" style="gap:6px;align-items:center"><input type="time" class="inp" id="nt1' + i + '" value="' + t1 + '"><span>〜</span><input type="time" class="inp" id="nt2' + i + '" value="' + t2 + '"></div>' +
        '<span class="muted" style="display:block;margin:8px 0 4px">場所</span><select class="inp" id="np' + i + '"><option value="">--</option>' + pl.map(function (p) { return '<option value="' + esc(p) + '"' + (ev.ntPlace === p ? ' selected' : '') + '>' + esc(p) + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label class="l" for="en' + i + '">会員への案内文(任意)</label><textarea class="inp" id="en' + i + '" maxlength="600" style="min-height:90px">' + esc(ev.note) + '</textarea></div>' +
        '<button class="btn" data-sv="' + i + '">保存する</button></div>';
    }).join(''), 'officer');
    var paintM = function (i) { Array.prototype.forEach.call(document.querySelectorAll('#em' + i + ' button'), function (x) { x.setAttribute('aria-pressed', x.dataset.m === EM[i] ? 'true' : 'false'); }); $('#ers' + i).style.display = EM[i] === 'at' ? '' : 'none'; };
    d.events.forEach(function (ev, i) {
      EA[i] = ev.status === '予約開始' || ev.status === '予約終了' ? ev.status : ''; EM[i] = ev.rsvStart ? 'at' : 'now';
      var paintS = function () { Array.prototype.forEach.call(document.querySelectorAll('#es' + i + ' button'), function (x) { x.setAttribute('aria-pressed', x.dataset.s === EA[i] ? 'true' : 'false'); }); };
      paintS(); paintM(i);
      Array.prototype.forEach.call(document.querySelectorAll('#es' + i + ' button'), function (b) { b.onclick = function () { EA[i] = b.dataset.s; paintS(); }; });
      Array.prototype.forEach.call(document.querySelectorAll('#em' + i + ' button'), function (b) { b.onclick = function () { EM[i] = b.dataset.m; paintM(i); }; });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-sv]'), function (b) {
      b.onclick = function () {
        var i = +b.dataset.sv, ev = d.events[i], t1 = $('#nt1' + i).value, t2 = $('#nt2' + i).value;
        var rs = EM[i] === 'at' ? $('#ers_v' + i).value.replace('T', ' ') : '', re = $('#ere' + i).value.replace('T', ' ');
        if (EM[i] === 'at' && !rs) return toast('予約の開始日時を選んでください(すぐ始めるなら「即時」)');
        if ((t1 || t2) && !(t1 && t2)) return toast('時間は、開始と終了をそろえて入れてください');
        b.disabled = true;
        api('a_event_set', { event: ev.name, year: Y, status: EA[i] || '', date: $('#ed' + i).value, rsvStart: rs, rsvEnd: re, ntDate: $('#nd' + i).value, ntTime: t1 ? t1 + '〜' + t2 : '', ntPlace: $('#np' + i).value, note: $('#en' + i).value }).then(function () { toast('保存しました'); eventAdminView(); }).catch(function (e) { b.disabled = false; toast(e.message); });
      };
    });
  }).catch(function (e) { offErr('イベント登録', e, 'officer'); });
}
var MM = { kind: 'kanban' };
var MM_AREAS = ['1丁目', '2丁目', '3丁目', '4丁目', '永福町'];
/* 役員メニュー「スナックママ」: 入店ボタンを押すと、ママのLINEが開いて、会員コード入りの申請が自動で書き込まれる */
var MAMA_IMG = "data:image/webp;base64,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";
function mamaEnterView() {
  sub('スナックママ', '<div class="skel" style="height:200px"></div>', 'officer');
  api('o_mama_info').then(function (d) {
    sub('スナックママ', '<div style="text-align:center;margin:4px 0 0"><img src="' + (d.imgData || MAMA_IMG) + '" alt="ママ" style="width:68%;max-width:260px;height:auto;display:block;margin:0 auto"></div>' +
      '<div class="card" style="text-align:center"><div class="sj" style="font-size:20px">いらっしゃい❤️</div>' +
      '<p style="margin:10px 0">あなたの秘書のママよん🤭<br>ここでは、チャットであなたの知りたいことを教えるわよ〜</p>' +
      '<p style="margin:10px 0">「まま」って言うと相談にものるから、<br>ワタシになんでも聞いてちょうだい。<br>答えられないこと？ 年齢よ。</p>' +
      (d.again ? '<p class="small" style="margin:12px 0 10px;text-align:left">「入店」を押すと、ママのLINEが開きます。<b>文字を送らなくて大丈夫</b>です。開いたら、「ママ」と話しかけてください。</p>' : '<p class="small" style="margin:12px 0 10px;text-align:left">「入店」を押すとママのLINEが開きます。あなたの情報が入った申請の文章が入力されているので、<b>そのまま送信</b>してください。事務局が承認すると、ママからお知らせが届きます。</p>') +
      (d.preview ? '<p class="small" style="margin:0 0 10px;color:#b00020;text-align:left">※管理者だけ、公開日の前でも見えています。</p>' : '') +
      '<button class="btn" id="mmenter">入店</button>' + (d.dbg ? '<p class="small" style="margin:10px 0 0;color:#888;text-align:left">(管理者だけに見える確認: ' + esc(d.dbg) + ')</p>' : '') + '</div>' +
      '<div class="card"><p class="small" style="margin:0">2回目からは、ママのLINEで「ママ」と話しかけるだけで入れます。LINEの通知の月の上限があるため、ママの人数は20名までです。</p></div>', 'officer');
    $('#mmenter').onclick = function () { openExternal(d.url); };
  }).catch(function (e) { offErr('スナックママ', e, 'officer'); });
}
var MM_DEMOS = [['kanban', '捨て看板の発注'], ['pending', '承認待ちが溜まった'], ['circ', '回覧元の変更'], ['chat', '会員からのチャット'], ['pendold', '承認待ち2日以上(管理者宛)'], ['noticeAll', '役員全員宛の連絡'], ['noticeMe', '個人宛の連絡'], ['test', 'テスト']];
var MM_NOTIF = ['承認', '問い合わせ', '祭礼', '演芸会'];
function mamaAdminView() {
  sub('ママ管理', '<div class="skel" style="height:240px"></div>', 'officer');
  api('a_mama_list').then(function (d) {
    if (document.getElementById('mmk')) MM.kind = $('#mmk').value;
    var act = d.users.filter(function (u) { return u.status === '有効'; }).length;
    var rows = d.users.map(function (u, i) {
      var b = (u.status === '申請中' || u.status === '名前待ち') ? '<button class="btn" data-i="' + i + '" data-v="approve">承認する</button><div style="height:6px"></div><button class="btn ghost" data-i="' + i + '" data-v="reject">却下</button>'
        : u.status === '有効' ? '<button class="btn ghost" data-i="' + i + '" data-v="demo">この人にデモ送信</button><div style="height:6px"></div><button class="btn ghost" data-i="' + i + '" data-v="stop">停止</button>'
        : '<button class="btn ghost" data-i="' + i + '" data-v="resume">有効にする</button>';
      return '<div class="card"><div class="sj">' + esc(u.name || '(名前未入力)') + ' <span class="small">' + esc(u.status) + '</span></div><div class="small" style="margin:4px 0 10px">役員名簿: ' + (u.officer ? '○' : 'なし(LINE会員の役員・管理者に、お名前が見つかりません)') + (u.used ? ' ・ 最終 ' + esc(String(u.used).slice(0, 16)) : '') + '</div>' + (u.status === '有効' ? '<div class="small" style="margin:0 0 6px">担当丁(何も選ばない=全丁): ' + MM_AREAS.map(function (a) { return '<label style="white-space:nowrap;margin-right:8px"><input type="checkbox" class="mmar" data-i="' + i + '" value="' + a + '"' + ((u.areas || []).indexOf(a) >= 0 ? ' checked' : '') + '> ' + a + '</label>'; }).join('') + ' <button class="btn ghost" data-i="' + i + '" data-v="areas" style="margin-top:6px">担当丁を保存</button></div>' + '<div class="small" style="margin:0 0 6px">呼び方(あだ名): <input class="inp mmnk" data-i="' + i + '" maxlength="12" value="' + esc(u.nick || '') + '" placeholder="空=ふつうの呼び方" style="width:9em;display:inline-block;min-height:36px"> <select class="inp mmsf" data-i="' + i + '" style="width:5.5em;display:inline-block;min-height:36px">' + ['さん', 'ちゃん', 'くん', '様', 'なし'].map(function (x) { return '<option' + (x === (u.suf || 'さん') ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select> <button class="btn ghost" data-i="' + i + '" data-v="nick" style="margin-top:6px">呼び方を保存</button></div>' +
        '<div class="small" style="margin:0 0 6px">ママLINEで受け取る通知: ' + MM_NOTIF.map(function (k) { return '<label style="white-space:nowrap;margin-right:8px"><input type="checkbox" class="mmnt" data-i="' + i + '" value="' + k + '"' + ((u.notif || []).indexOf(k) >= 0 ? ' checked' : '') + '> ' + k + '</label>'; }).join('') + ' <button class="btn ghost" data-i="' + i + '" data-v="notif" style="margin-top:6px">通知を保存</button></div>' : '') + b + '</div>';
    }).join('');
    sub('ママ管理', '<div class="card"><p style="margin:0">使える人 <b>' + act + ' / ' + d.max + '</b>名<br>今月のプッシュ通知 <b>' + d.pushUsed + ' / ' + d.pushLimit + '</b>通</p><p class="small" style="margin:6px 0 0">LINE無料枠は月200通(1人に送ると1通)</p></div>' + (rows || '<div class="card"><p class="muted" style="margin:0">まだ誰も申し込んでいません。LINEで「ママ」に話しかけてもらってください。</p></div>') +
      '<div class="card"><div class="sj">ママから送る(本番)</div><p class="small" style="margin:4px 0 10px">未クローズのタスクを選んで送る/メッセージを添える/文章だけ送る、のどれもできます。<b>本当に届きます</b>(通数を使います)。</p><select class="inp" id="mmtk"><option value="">(選ばない = 文章だけ送る)</option>' + (d.tasks || []).map(function (t) { return '<option value="' + esc(t.id) + '">【' + esc(t.label) + '】' + esc(String(t.title).slice(0, 36)) + '</option>'; }).join('') + '</select><div style="height:8px"></div><textarea class="inp" id="mmt" maxlength="1000" style="min-height:90px" placeholder="メッセージ(タスクを選んだときは、空でもそのまま送れます)"></textarea><label class="small" style="display:block;margin:8px 0"><input type="checkbox" id="mms" checked> ママの口調の前置きをつける</label>' +
      '<div class="chips" id="mmw"><button data-w="all" aria-pressed="true">使える人全員</button><button data-w="pick" aria-pressed="false">指定する</button></div><div id="mmp" style="display:none;margin:8px 0">' + d.users.filter(function (u) { return u.status === '有効'; }).map(function (u) { return '<label class="small" style="display:block;margin:4px 0"><input type="checkbox" class="mmpk" value="' + esc(u.id) + '"> ' + esc(u.name) + '</label>'; }).join('') + '</div><div style="height:10px"></div><button class="btn" id="mmsend">この内容で送る</button></div>' +
      '<div class="card"><div class="sj">デモ送信(プッシュ通知)</div><p class="small" style="margin:4px 0 10px">文頭に【デモです】が付きます。全員に送ると、人数ぶん通数を使います。</p><select class="inp" id="mmk">' + MM_DEMOS.map(function (k) { return '<option value="' + k[0] + '"' + (MM.kind === k[0] ? ' selected' : '') + '>' + k[1] + '</option>'; }).join('') + '</select><div style="height:10px"></div><button class="btn" id="mmall">全員にデモ送信</button></div>', 'officer');
    var done = function (p) { return p.then(function (r) { toast(r.message || (r.ok ? '完了しました' : '失敗しました')); mamaAdminView(); }).catch(function (e) { toast(e.message || '失敗しました'); mamaAdminView(); }); };
    Array.prototype.forEach.call(document.querySelectorAll('button[data-v]'), function (b) {
      b.onclick = function () {
        var u = d.users[+b.dataset.i], v = b.dataset.v; MM.kind = $('#mmk').value;
        if (v === 'areas') return done(api('a_mama_areas', { uid: u.id, areas: [].slice.call(document.querySelectorAll('.mmar')).filter(function (x) { return +x.dataset.i === +b.dataset.i && x.checked; }).map(function (x) { return x.value; }) }));
        if (v === 'nick') return done(api('a_mama_nick', { uid: u.id, nick: document.querySelector('.mmnk[data-i="' + b.dataset.i + '"]').value, suf: document.querySelector('.mmsf[data-i="' + b.dataset.i + '"]').value }));
        if (v === 'notif') return done(api('a_mama_notif', { uid: u.id, kinds: [].slice.call(document.querySelectorAll('.mmnt')).filter(function (x) { return +x.dataset.i === +b.dataset.i && x.checked; }).map(function (x) { return x.value; }) }));
        if (v === 'demo') return done(api('a_mama_demo', { kind: MM.kind, uid: u.id }));
        if (v === 'stop' || v === 'reject') return askChoice(v === 'stop' ? u.name + ' さんを停止します' : '申請を却下します', [v === 'stop' ? '停止する' : '却下する'], v === 'stop' ? 'ママのプッシュ通知も止まります。' : '').then(function (x) { if (x) done(api('a_mama_decide', { uid: u.id, act: v })); });
        done(api('a_mama_decide', { uid: u.id, act: v }));
      };
    });
    var mmWho = 'all';
    Array.prototype.forEach.call(document.querySelectorAll('#mmw button'), function (b) { b.onclick = function () { mmWho = b.dataset.w; Array.prototype.forEach.call(document.querySelectorAll('#mmw button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); $('#mmp').style.display = mmWho === 'pick' ? 'block' : 'none'; }; });
    $('#mmsend').onclick = function () {
      var tx = $('#mmt').value.trim(), ids = mmWho === 'pick' ? [].slice.call(document.querySelectorAll('.mmpk:checked')).map(function (x) { return x.value; }) : [];
      var tk = $('#mmtk').value; if (!tx && !tk) return toast('タスクを選ぶか、送る文章を入れてください'); if (mmWho === 'pick' && !ids.length) return toast('送る人を選んでください');
      askChoice((mmWho === 'pick' ? '選んだ' + ids.length + '名' : '使える人全員') + 'に、本当に送ります', ['送る'], tx.slice(0, 120)).then(function (x) { if (x) done(api('a_mama_send', { text: tx, taskId: tk, to: ids, style: $('#mms').checked })); });
    };
    $('#mmall').onclick = function () { MM.kind = $('#mmk').value; askChoice('使える人全員に、デモの通知を送ります', ['送る'], '通数を使います。').then(function (x) { if (x) done(api('a_mama_demo', { kind: MM.kind, uid: '' })); }); };
  }).catch(function (e) { offErr('ママ管理', e, 'officer'); });
}
var NA = { list: [] };
function noticeAdminView() {
  sub('掲示板更新', '<div class="skel" style="height:240px"></div>', 'officer');
  api('a_notice_list').then(function (d) {
    NA.today = d.today; NA.list = d.notices;
    sub('掲示板更新', '<button class="btn" id="nnew">＋ 新しいお知らせ</button><div style="height:12px"></div>' + (d.notices.length ? d.notices.map(function (n) {
      return '<button class="ml" data-id="' + esc(n.id) + '"><div class="sj">' + esc(n.title) + '</div><div class="mt">' + esc(n.from || '') + (n.to ? ' 〜 ' + esc(n.to) : ' 〜') + ' ・ ' + esc(n.audience) + '</div>' + (n.published ? '' : '<span class="tg warn">非公開</span>') + (n.to && n.to < d.today ? '<span class="tg">終了</span>' : '') + '</button>';
    }).join('') : '<div class="card"><p class="muted" style="margin:0">お知らせはまだありません。</p></div>') + '<p class="small" style="margin:8px 4px">ここで作ったお知らせは、みんなのメニューの「掲示板」(町会からのお知らせ」に出ます(新しいものは赤バッジ)。</p>', 'officer');
    $('#nnew').onclick = function () { noticeEditView(null); };
    Array.prototype.forEach.call(document.querySelectorAll('.ml[data-id]'), function (b) { b.onclick = function () { noticeEditView(NA.list.filter(function (x) { return x.id === b.dataset.id; })[0]); }; });
  }).catch(function (e) { offErr('掲示板更新', e, 'officer'); });
}
function noticeEditView(n) {
  n = n || { id: '', title: '', body: '', audience: 'すべて', from: NA.today, to: '', published: true };
  sub(n.id ? 'お知らせを直す' : '新しいお知らせ', '<div class="card"><div class="field"><label class="l" for="nt">タイトル<span class="req">必須</span></label><input class="inp" id="nt" maxlength="80" value="' + esc(n.title) + '"></div>' +
    '<div class="field"><label class="l" for="nb">本文<span class="req">必須</span></label><textarea class="inp" id="nb" maxlength="3000" style="min-height:160px">' + esc(n.body) + '</textarea></div>' +
    '<div class="field"><span class="l" style="display:block;font-weight:700;margin-bottom:6px">見られる人</span><div class="chips" id="na">' + ['すべて', '役員以上'].map(function (a) { return '<button data-a="' + a + '" aria-pressed="' + (a === n.audience) + '">' + a + '</button>'; }).join('') + '</div></div>' +
    '<div class="field"><label class="l" for="nf">公開開始(2026-10-26 の形)</label><input class="inp" id="nf" maxlength="10" value="' + esc(n.from) + '"></div>' +
    '<div class="field"><label class="l" for="ne">公開終了(空なら、ずっと)</label><input class="inp" id="ne" maxlength="10" value="' + esc(n.to) + '"></div>' +
    '<div class="field"><span class="l" style="display:block;font-weight:700;margin-bottom:6px">公開</span><div class="chips" id="np">' + [['公開する', true], ['非公開(下書き)', false]].map(function (a) { return '<button data-p="' + a[1] + '" aria-pressed="' + (a[1] === n.published) + '">' + a[0] + '</button>'; }).join('') + '</div></div>' +
    '<button class="btn" id="nsv">保存する</button>' + (n.id ? '<div style="height:10px"></div><button class="btn ghost" id="ndl">このお知らせを削除する</button>' : '') + '</div>', 'a_notice');
  var aud = n.audience, pub = n.published;
  function chips(id, set) { Array.prototype.forEach.call(document.querySelectorAll('#' + id + ' button'), function (b) { b.onclick = function () { set(b); Array.prototype.forEach.call(document.querySelectorAll('#' + id + ' button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); }; }); }
  chips('na', function (b) { aud = b.dataset.a; }); chips('np', function (b) { pub = b.dataset.p === 'true'; });
  $('#nsv').onclick = function () { var b = $('#nsv'); b.disabled = true; api('a_notice_save', { id: n.id, title: $('#nt').value, body: $('#nb').value, audience: aud, from: $('#nf').value, to: $('#ne').value, published: pub }).then(function () { toast('保存しました'); go('a_notice'); noticeAdminView(); }).catch(function (e) { b.disabled = false; toast(e.message); }); };
  if (n.id) $('#ndl').onclick = function () { askChoice('このお知らせを削除します', ['削除する'], '元に戻せません。').then(function (v) { if (!v) return; api('a_notice_delete', { id: n.id }).then(function () { toast('削除しました'); go('a_notice'); noticeAdminView(); }).catch(function (e) { toast(e.message); }); }); };
}


/* ---------- 管理者メニュー: 承認申請 / 書類の格納 / イベントチラシ(管理システムと同じ機能) ---------- */
var AP = { d: null, sel: {} };
function apSel_(it) { return AP.sel[it.id] || (AP.sel[it.id] = { no: it.preNo || '', roles: String(it.role || '会員(一般)').split('+'), jobs: [] }); }
function approveView() {
  sub('承認申請', '<div class="skel" style="height:240px"></div>', 'officer');
  Promise.all([api('a_approve_list'), api('a_notif_list')]).then(function (rs) { AP.d = rs[0]; AP.n = rs[1]; if (S.me) S.me.notifN = AP.n.n || 0; apDraw(); }).catch(function (e) { offErr('承認申請', e, 'officer'); });
}
function apExtra_() {
  var n = AP.n || { relink: [], other: [], mama: [], mamaErr: '' }, h = '';
  h += '<div class="ntc' + (n.mama.length ? ' red' : '') + '"><h3>ママLINEの入店申請 ' + n.mama.length + '件</h3>' + (n.mamaErr ? '<p class="small" style="margin:0">ママに聞けませんでした(' + esc(n.mamaErr) + ')</p>' : n.mama.length ? n.mama.map(function (x, i) { return '<div class="ml"><div class="sj">' + esc(x.name) + ' さん</div><div class="mt">' + esc(x.status) + ' ・ ' + esc(String(x.at || '').slice(0, 16)) + '</div><div class="chips" style="margin-top:6px"><button class="sbtn ntm" data-a="approve" data-i="' + i + '">承認する</button><button class="sbtn ntm" data-a="reject" data-i="' + i + '">却下する</button></div></div>'; }).join('') : '<p class="small" style="margin:0">ありません。</p>') + '</div>';
  if (n.relink.length || n.other.length) {
    h += '<div class="ntc red"><h3>再連携 ' + (n.relink.length + n.other.length) + '件</h3>' + (n.relink.length ? '<p class="small" style="margin:0 0 6px">新しいLINEで開いた方を、以前の登録に結びつけます。お名前が一致した方です。</p>' + n.relink.map(function (x, i) { return '<div class="ml"><div class="sj">' + esc(x.name) + ' → ' + esc(x.oldName) + (x.no ? '(' + esc(x.no) + ')' : '') + '</div><div class="mt">最後に開いた ' + esc(String(x.last || '').slice(0, 16)) + '</div><div class="chips" style="margin-top:6px"><button class="sbtn ntrl" data-i="' + i + '">結びつける</button><button class="sbtn ntrd" data-n="' + esc(x.newId) + '">一覧から外す</button></div></div>'; }).join('') : '') + (n.other.length ? '<p class="small" style="margin:8px 0 4px">以前の登録が1人に絞れなかった方(' + n.other.length + '件)。管理システムの「再連携」で結びつけてください。</p>' + n.other.map(function (x) { return '<div class="ml"><div class="sj">' + esc(x.name) + '</div><div class="mt">最後に開いた ' + esc(String(x.last || '').slice(0, 16)) + '</div><div class="chips" style="margin-top:6px"><button class="sbtn ntrd" data-n="' + esc(x.newId) + '">一覧から外す</button></div></div>'; }).join('') : '') + '</div>';
  }
  return h + '<h2 style="margin:14px 4px 8px;font-size:16px">LINE会員の登録申請 ' + AP.d.items.length + '件</h2>';
}
function apBindExtra_() {
  var n = AP.n; if (!n) return;
  Array.prototype.forEach.call(document.querySelectorAll('.ntrl'), function (b) { b.onclick = function () { var x = n.relink[+b.dataset.i]; cf(x.name + ' さんを、以前の登録(' + x.oldName + ')に結びつけます。よろしいですか?', function () { b.disabled = true; api('a_notif_relink', { act: 'apply', newId: x.newId, oldId: x.oldId }).then(function (r) { toast(r.message || '結びつけました'); approveView(); }).catch(function (e) { b.disabled = false; toast(e.message); }); }); }; });
  Array.prototype.forEach.call(document.querySelectorAll('.ntrd'), function (b) { b.onclick = function () { cf('この方を、再連携の一覧から外します。よろしいですか?', function () { api('a_notif_relink', { act: 'dismiss', newId: b.dataset.n }).then(function (r) { toast(r.message || '外しました'); approveView(); }).catch(function (e) { toast(e.message); }); }); }; });
  Array.prototype.forEach.call(document.querySelectorAll('.ntm'), function (b) { b.onclick = function () { var x = n.mama[+b.dataset.i], ap = b.dataset.a === 'approve'; cf(x.name + ' さんを、ママLINEに' + (ap ? '入店させます' : '入れません(却下)') + '。よろしいですか?', function () { b.disabled = true; api('a_notif_mama', { id: x.id, act: b.dataset.a }).then(function (r) { toast(r.message || '処理しました'); approveView(); }).catch(function (e) { b.disabled = false; toast(e.message); }); }); }; });
}
function apDraw() {
  var d = AP.d, h = d.items.length ? d.items.map(function (it, i) {
    var st = apSel_(it), off = st.roles.indexOf('役員') >= 0 || st.roles.indexOf('管理者') >= 0;
    return '<div class="card" data-i="' + i + '"><h2 style="margin:0 0 4px">' + esc(it.name) + ' さん</h2><p class="small" style="margin:0 0 8px">LINE名: ' + esc(it.disp || '') + ' ・ 申請 ' + esc(String(it.at || '').slice(0, 16)) + '</p>' +
      '<dl class="kv"><dt>納入者名</dt><dd>' + esc(it.payer) + '</dd><dt>住所</dt><dd>' + esc(it.address) + '</dd><dt>関係</dt><dd>' + esc(it.rel) + (it.relFree ? '(' + esc(it.relFree) + ')' : '') + '</dd></dl>' +
      '<div class="small" style="font-weight:700;margin:8px 0 4px">名簿の会員と紐づけ(町会費の状況を本人の画面に出します)</div>' +
      it.cands.map(function (c) { return '<label class="ml" style="display:block;cursor:pointer"><input type="radio" name="c' + i + '" class="apc" value="' + esc(c.no) + '"' + (st.no === c.no ? ' checked' : '') + '> <b>' + esc(c.name) + '</b>(' + esc(c.no) + ') <span class="small">' + esc(c.district) + ' ' + esc(c.group) + '班 ' + esc(c.address) + (c.status === '退会' ? ' ・退会' : '') + '</span></label>'; }).join('') +
      '<label class="ml" style="display:block;cursor:pointer"><input type="radio" name="c' + i + '" class="apc" value=""' + (st.no === '' ? ' checked' : '') + '> 紐づけない / 後で決める</label>' +
      '<div class="small" style="font-weight:700;margin:10px 0 4px">ステータス(複数選べます。会員(一般)・会員(家族)は単独)</div><div class="chips">' + d.roles.map(function (r) { return '<button type="button" class="apr" data-r="' + esc(r) + '" aria-pressed="' + (st.roles.indexOf(r) >= 0) + '">' + esc(r) + '</button>'; }).join('') + '</div>' +
      (off ? '<div class="small" style="font-weight:700;margin:10px 0 4px">職務(役員は必須・兼部は複数)</div><div class="chips">' + d.jobs.map(function (j) { return '<button type="button" class="apj" data-j="' + esc(j) + '" aria-pressed="' + (st.jobs.indexOf(j) >= 0) + '">' + esc(j) + '</button>'; }).join('') + '</div>' : '') +
      '<div style="height:12px"></div><button class="btn apok" type="button">承認する</button><div style="height:8px"></div><button class="btn ghost aprj" type="button">否決する</button></div>';
  }).join('') : '<div class="card"><p class="muted" style="margin:0">承認待ちの申請は、ありません。</p></div>';
  sub('承認申請', apExtra_() + h + '<p class="small" style="margin:8px 4px">管理システムの「承認待ち」(LINE登録・再連携・ママ入店)と同じ承認・否決です。</p>', 'officer');
  apBindExtra_();
  Array.prototype.forEach.call(document.querySelectorAll('.card[data-i]'), function (box) {
    var it = d.items[+box.dataset.i], st = apSel_(it);
    Array.prototype.forEach.call(box.querySelectorAll('.apc'), function (r) { r.onchange = function () { st.no = r.value; }; });
    Array.prototype.forEach.call(box.querySelectorAll('.apr'), function (b) { b.onclick = function () {
      var r = b.dataset.r, on = st.roles.indexOf(r) < 0;
      if (on) { if (r === '会員(一般)' || r === '会員(家族)') st.roles = [r]; else { st.roles = st.roles.filter(function (x) { return x !== '会員(一般)' && x !== '会員(家族)' && !(r === '管理者' && x === '役員') && !(r === '役員' && x === '管理者'); }); st.roles.push(r); } }
      else st.roles = st.roles.filter(function (x) { return x !== r; });
      apDraw(); }; });
    Array.prototype.forEach.call(box.querySelectorAll('.apj'), function (b) { b.onclick = function () { var j = b.dataset.j, k = st.jobs.indexOf(j); if (k >= 0) st.jobs.splice(k, 1); else st.jobs.push(j); apDraw(); }; });
    box.querySelector('.apok').onclick = function (ev) {
      if (!st.roles.length) return toast('ステータスを選んでください');
      var b = ev.currentTarget; b.disabled = true;
      api('a_approve_do', { id: it.id, act: 'approve', memberNo: st.no, role: d.roles.filter(function (r) { return st.roles.indexOf(r) >= 0; }).join('+'), job: st.jobs.join(',') }).then(function (r) { toast(r.message); approveView(); }).catch(function (e) { b.disabled = false; toast(e.message); });
    };
    box.querySelector('.aprj').onclick = function () { askText('否決の理由(申請者の画面に表示されます)', '例: 名簿に見つかりません').then(function (v) { if (!v || !v.trim()) return; api('a_approve_do', { id: it.id, act: 'reject', reason: v.trim() }).then(function (r) { toast(r.message); approveView(); }).catch(function (e) { toast(e.message); }); }); };
  });
}
var ST = { d: null, mode: 'group', gi: -1, nos: [], q: '' };
function storeView() {
  sub('書類の格納', '<div class="skel" style="height:240px"></div>', 'officer');
  api('a_store_info').then(function (d) { ST.d = d; ST.gi = -1; ST.nos = []; ST.q = ''; stDraw(); }).catch(function (e) { offErr('書類の格納', e, 'officer'); });
}
function stDraw() {
  var d = ST.d, byNo = {}; d.members.forEach(function (m) { byNo[m.no] = m; });
  var pick = ST.mode === 'group' ? '<div class="small" style="margin:6px 0">格納する回覧元(班)を選んでください</div>' + d.groups.map(function (g, i) { return '<button type="button" class="ml stg" data-i="' + i + '" style="' + (ST.gi === i ? 'border:2px solid var(--navy)' : '') + '"><div class="sj">' + esc(g.dist) + ' ' + esc(g.group) + '班 ' + (ST.gi === i ? '✓' : '') + '</div><div class="mt">回覧元: ' + esc(g.head || '(未設定)') + ' ・ ' + g.nos.length + '人</div></button>'; }).join('') :
    '<div class="field"><label class="l" for="stq">会員を探す(名前・住所・会員番号)</label><input class="inp" id="stq" value="' + esc(ST.q) + '" autocomplete="off"></div><div id="strs">' + (ST.q ? stFind_().map(function (m) { return '<button type="button" class="ml stm" data-n="' + esc(m.no) + '"><div class="sj">' + esc(m.name) + '(' + esc(m.no) + ')</div><div class="mt">' + esc(m.dist) + ' ' + esc(m.group) + '班 ' + esc(m.addr) + '</div></button>'; }).join('') : '') + '</div>' +
    '<div class="small" style="margin:8px 0 4px">選んだ会員(40人まで・同じ書類を一緒に格納します)</div><div class="chips">' + (ST.nos.length ? ST.nos.map(function (n) { return '<button type="button" class="stx" data-n="' + esc(n) + '">' + esc((byNo[n] || {}).name || n) + ' ×</button>'; }).join('') : '<span class="small">まだ選んでいません</span>') + '</div>';
  var nos = ST.mode === 'group' ? (ST.gi >= 0 ? d.groups[ST.gi].nos : []) : ST.nos;
  sub('書類の格納', '<div class="card"><div class="chips" id="stm"><button type="button" data-m="group" aria-pressed="' + (ST.mode === 'group') + '">回覧元別</button><button type="button" data-m="member" aria-pressed="' + (ST.mode === 'member') + '">会員別</button></div>' + pick +
    '<div class="field" style="margin-top:12px"><label class="l" for="sty">年</label><input class="inp" id="sty" inputmode="numeric" maxlength="4" value="' + esc(d.year) + '"></div>' +
    '<div class="field"><label class="l" for="stf">書類(画像かPDF・9MBまで)</label><input type="file" id="stf" accept="image/*,application/pdf"></div>' +
    '<button class="btn" id="stgo" type="button"' + (nos.length ? '' : ' disabled') + '>格納する(' + nos.length + '人分)</button></div>' +
    '<p class="small" style="margin:8px 4px">管理システムの「書類の格納」と同じ名前・フォルダに保存され、会員の「格納書類」に出ます。</p>', 'officer');
  Array.prototype.forEach.call(document.querySelectorAll('#stm button'), function (b) { b.onclick = function () { ST.mode = b.dataset.m; stDraw(); }; });
  Array.prototype.forEach.call(document.querySelectorAll('.stg'), function (b) { b.onclick = function () { ST.gi = +b.dataset.i; stDraw(); }; });
  var q = $('#stq'); if (q) { q.oninput = function () { ST.q = q.value; var box = $('#strs'); box.innerHTML = ST.q ? stFind_().map(function (m) { return '<button type="button" class="ml stm" data-n="' + esc(m.no) + '"><div class="sj">' + esc(m.name) + '(' + esc(m.no) + ')</div><div class="mt">' + esc(m.dist) + ' ' + esc(m.group) + '班 ' + esc(m.addr) + '</div></button>'; }).join('') : ''; stBind_(); }; stBind_(); }
  Array.prototype.forEach.call(document.querySelectorAll('.stx'), function (b) { b.onclick = function () { ST.nos = ST.nos.filter(function (n) { return n !== b.dataset.n; }); stDraw(); }; });
  $('#stgo').onclick = function () {
    var f = $('#stf').files[0], y = $('#sty').value.trim(); if (!f) return toast('書類を選んでください'); if (!/^\d{4}$/.test(y)) return toast('年は4けたで入れてください');
    var b = $('#stgo'); b.disabled = true; b.textContent = '送っています…';
    var rd = /^image\//.test(f.type) ? shrinkImage(f, 2000) : new Promise(function (ok, ng) { if (f.size > 9000000) return ng(new Error('大きすぎます(9MBまで)')); var r = new FileReader(); r.onload = function () { ok(r.result); }; r.onerror = function () { ng(new Error('読めませんでした')); }; r.readAsDataURL(f); });
    rd.then(function (data) { return api('a_store_upload', { nos: nos, year: y, name: /^image\//.test(f.type) ? f.name.replace(/\.[^.]+$/, '') + '.jpg' : f.name, data: data }); })
      .then(function (r) { toast('格納しました: ' + r.head + ' ' + r.seq + '枚目(' + r.count + '人分)'); ST.nos = []; ST.gi = -1; stDraw(); }).catch(function (e) { b.disabled = false; b.textContent = '格納する'; toast(e.message); });
  };
}
function stFind_() { var k = ST.q.normalize('NFKC').replace(/\s+/g, '').toLowerCase(); return ST.d.members.filter(function (m) { return (m.name + m.no + m.addr + m.group).normalize('NFKC').replace(/\s+/g, '').toLowerCase().indexOf(k) >= 0; }).slice(0, 8); }
function stBind_() { Array.prototype.forEach.call(document.querySelectorAll('.stm'), function (b) { b.onclick = function () { if (ST.nos.indexOf(b.dataset.n) < 0 && ST.nos.length < 40) ST.nos.push(b.dataset.n); ST.q = ''; stDraw(); }; }); }
var FA = { d: null };
function flyerAdminView() {
  sub('イベントチラシ', '<div class="skel" style="height:240px"></div>', 'officer');
  api('a_flyer_list').then(function (d) { FA.d = d; faDraw(); }).catch(function (e) { offErr('イベントチラシ', e, 'officer'); });
}
function faDraw() {
  var l = FA.d.list;
  sub('イベントチラシ', '<button class="btn" id="fnew" type="button">＋ 新しいチラシ</button><div style="height:12px"></div>' + (l.length ? l.map(function (f) {
    return '<button class="ml fal" data-id="' + esc(f.id) + '" type="button" style="display:flex;gap:10px;align-items:center;text-align:left">' + (f.thumb ? '<img src="' + esc(f.thumb) + '" alt="" style="width:64px;height:64px;object-fit:cover;border-radius:8px;flex:none">' : '') + '<span><span class="sj">' + esc(f.title) + '</span><br><span class="mt">' + esc(f.date) + (f.time ? ' ' + esc(f.time) : '') + (f.place ? ' ・ ' + esc(f.place) : '') + '</span>' + (f.notified ? ' <span class="tg">通知ずみ</span>' : f.notify ? ' <span class="tg w">通知 3日前に送る</span>' : '') + (f.sched ? ' <span class="tg w">公開予定 ' + esc(f.pub) + '</span>' : f.past ? ' <span class="tg">過去</span>' : '') + '</span></button>';
  }).join('') : '<div class="card"><p class="muted" style="margin:0">チラシは、まだありません。</p></div>') + '<p class="small" style="margin:8px 4px">管理システムの「LINE管理 → イベントチラシ」と同じです。登録すると、会員の「イベントチラシ」ボタンが薄い赤になります。</p>', 'officer');
  $('#fnew').onclick = function () { faEdit(null); };
  Array.prototype.forEach.call(document.querySelectorAll('.fal'), function (b) { b.onclick = function () { faEdit(l.filter(function (x) { return x.id === b.dataset.id; })[0]); }; });
}
function faEdit(f) {
  var n = !f; f = f || { id: '', title: '', date: '', time: '', place: '', note: '', pub: '' }; var mode = f.sched ? 'at' : 'now';
  sub(n ? '新しいチラシ' : 'チラシを直す', '<div class="card"><div class="field"><label class="l" for="ft">タイトル<span class="req">必須</span></label><input class="inp" id="ft" maxlength="60" value="' + esc(f.title) + '"></div>' +
    '<div class="field"><label class="l" for="fd">開催日<span class="req">必須</span>(すぎると「過去投稿」へ)</label><input class="inp" type="date" id="fd" value="' + esc(f.date) + '"></div>' +
    '<div class="field"><label class="l" for="ftm">時間</label><input class="inp" id="ftm" maxlength="40" value="' + esc(f.time) + '"></div>' +
    '<div class="field"><label class="l" for="fp">場所</label><input class="inp" id="fp" maxlength="80" value="' + esc(f.place) + '"></div>' +
    '<div class="field"><label class="l" for="fn">備考</label><textarea class="inp" id="fn" maxlength="600" style="min-height:90px">' + esc(f.note) + '</textarea></div>' +
    (n ? '<div class="field"><label class="l" for="ff">チラシの写真(なしでもOK)</label><input type="file" id="ff" accept="image/*"></div>' : '') +
    '<div class="field"><span class="l" style="display:block;font-weight:700;margin-bottom:6px">公開</span><div class="chips" id="fm"><button type="button" data-m="now" aria-pressed="' + (mode === 'now') + '">すぐ公開</button><button type="button" data-m="at" aria-pressed="' + (mode === 'at') + '">日時を決める</button></div><input class="inp" type="datetime-local" id="fa" style="margin-top:8px;' + (mode === 'at' ? '' : 'display:none') + '" value="' + esc(String(f.pub || '').replace(' ', 'T')) + '"></div>' +
    '<div class="field"><label style="display:flex;gap:10px;align-items:flex-start;cursor:pointer"><input type="checkbox" id="fnt"' + (f.notify ? ' checked' : '') + ' style="width:22px;height:22px;margin-top:2px;flex:none"><span><b>通知</b><br><span class="small">チェックすると、開催の3日前に、会員全員(本人・家族・回覧元)のチャットへ「イベントのお知らせ」を1回出します。返信はできません。ホームにも「イベントのお知らせ通知です」と出ます。' + (f.notified ? '<br><b>' + esc(f.notified.slice(5, 10).replace('-', '/')) + ' に送信ずみです(もう一度は送りません)。</b>' : '') + '</span></span></label></div>' +
    '<button class="btn" id="fsv" type="button">' + (n ? '登録する' : '保存する') + '</button>' + (n ? '' : '<div style="height:10px"></div><button class="btn ghost" id="fdl" type="button">このチラシを削除する</button>') + '</div>', 'a_flyer');
  Array.prototype.forEach.call(document.querySelectorAll('#fm button'), function (b) { b.onclick = function () { mode = b.dataset.m; Array.prototype.forEach.call(document.querySelectorAll('#fm button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); $('#fa').style.display = mode === 'at' ? '' : 'none'; }; });
  $('#fsv').onclick = function () {
    var b = $('#fsv'), req = { id: f.id, title: $('#ft').value, date: $('#fd').value, time: $('#ftm').value, place: $('#fp').value, note: $('#fn').value, mode: mode, pubAt: $('#fa').value, notify: $('#fnt').checked }, file = n && $('#ff').files[0];
    b.disabled = true;
    (file ? shrinkImage(file, 1600) : Promise.resolve('')).then(function (data) { if (data) req.data = data; return api('a_flyer_save', req); }).then(function (r) { toast(r.message); FA.d = r; faDraw(); }).catch(function (e) { b.disabled = false; toast(e.message); });
  };
  if (!n) $('#fdl').onclick = function () { askChoice('このチラシを削除します', ['削除する'], '写真も消えます。元に戻せません。').then(function (v) { if (!v) return; api('a_flyer_delete', { id: f.id }).then(function (r) { toast(r.message); FA.d = r; faDraw(); }).catch(function (e) { toast(e.message); }); }); };
}

/* ---------- ルーティング ---------- */
function loadMe(fresh) { return api('me', fresh ? { fresh: 1 } : undefined).then(function (me) { S.me = me; return me; }); }
function route() {
  var me = S.me; if (!me) return;
  if (me.state !== 'approved') return me.state === 'none' ? noneView() : statusView();
  var full = (location.hash || '').replace('#', ''), h = full.split('/')[0];
  var officerOnly = /^(officer|o_sum|o_unpaid|o_circ|o_chg|o_roster|o_scan|o_scanrun|o_search|o_desk|o_sched|o_report|o_sokai|o_kanban|o_kuchi|o_docs|o_doc|o_mama|o_supporter)$/.test(h);
  if ((officerOnly && !isOfficer()) || (/^(a_img|a_disaster|a_docs|a_notice|a_mama|a_event|a_sched|a_approve|a_store|a_flyer|a_num|a_paper)$/.test(h) && !isAdmin())) h = '';
  renderNav(h);
  if (h && h !== 'home' && h !== 'o_chg') { if (S.lastH && S.lastH !== full && S.lastH.split('/')[0] !== h) { S.prevH = S.lastH; lsSet_('hmtPrev', S.prevH); } S.lastH = full; try { localStorage.setItem('hmtLast', full); } catch (e) { /* なくても動く */ } }   // 「前回画面」ボタン用(ホーム以外で、最後に開いていた画面)
  var seg = full.split('/')[1];
  if (h === 'mail' && seg) return mailDetailView(seg);
  if (h === 'board' && seg) return boardDetailView(seg);
  if (h === 'bosaiedit' && seg) return bosaiEditView(seg);
  if (h === 'bosai') return bosaiView();
  if (h === 'profile') return profileView();
  if (h === 'evguardian') return evGuardianView();
  if (h === 'evapply' && seg) return evApplyView(decodeURIComponent(seg));
  if (h === 'evperson' && seg) return evPersonView(seg);
  if (h === 'evreg' && seg) return evRegView(decodeURIComponent(seg));
  if (h === 'o_sokai' && seg) return sokaiDocView(decodeURIComponent(seg));
  if (h === 'manual' && seg) return manualView(decodeURIComponent(seg));
  if (h === 'o_docs' && seg) return docsView(decodeURIComponent(seg));
  ({ tset: tsetView, a_num: numView, a_paper: paperView, postbox: postboxView, o_kuchi: kuchiView, flyer: flyerView, supporter: supView, o_supporter: supView, manual: manualView, o_report: reportView, o_sokai: sokaiView, o_kanban: function () { KBV.step = 'list'; KBV.list = null; kanbanView(); }, o_sched: schedView, a_sched: schedAdminView, o_desk: deskView, o_scanrun: scanView, o_search: searchView, card: cardView, dash: dashView, suginami: suginamiView, weather: weatherView, mail: mailView, mailnew: mailNewView, icon: iconView, event: eventView, tips: tipsView, board: boardView, boardnew: boardNewView, help: helpView, helpnew: helpNewView, mystery: mysteryView, a_img: imgAdminView, a_disaster: disasterView, a_docs: docsAdminView, a_approve: approveView, a_store: storeView, a_flyer: flyerAdminView, a_notice: noticeAdminView, a_mama: mamaAdminView, o_mama: mamaEnterView, a_event: eventAdminView, officer: officerView, headchg: headchgView, o_sum: sumView, o_unpaid: unpaidView, o_circ: circView, o_chg: chgView, o_roster: rosterView, o_scan: qrHubView }[h] || homeView)();
}
window.addEventListener('hashchange', route);

function boot() {
  var p;
  if (CFG.ALLOW_PREVIEW && /[?&]preview=/.test(location.search)) {
    var s = document.createElement('script'); s.src = 'preview.js';
    p = new Promise(function (ok, ng) { s.onload = ok; s.onerror = function () { ng(new Error('preview.js がありません')); }; document.head.appendChild(s); });
  } else {
    if (!window.liff) return fatal(new Error('LINEの機能を読み込めませんでした。通信状況をご確認ください。'));
    if (!CFG.LIFF_ID || !CFG.API_URL) return fatal(new Error('設定(config.js)が未完了です。'));
    p = liff.init({ liffId: CFG.LIFF_ID }).then(function () {
      if (!liff.isLoggedIn()) { liff.login({ redirectUri: location.href }); return new Promise(function () {}); }
    });
  }
  p.then(startMe).catch(fatal);
}

/* ---------- 起動を速くする: 前回の画面を先に出し、最新は裏で取る ---------- */
var ME_KEY = 'hmt_me_';
function meSub() { try { var t = window.liff && !window.__previewApi && liff.getDecodedIDToken(); return t && t.sub || ''; } catch (e) { return ''; } }
function saveMe(me) {
  try {
    var sub = meSub(); if (!sub || !me || me.state !== 'approved') return;
    var c = JSON.parse(JSON.stringify(me)); c.profile = { lineName: me.profile && me.profile.lineName };   // 住所などは保存しない
    localStorage.setItem(ME_KEY + sub, JSON.stringify(c));
  } catch (e) { /* 保存できなくても動く */ }
}
function cachedMe() {
  try { var sub = meSub(); if (!sub) return null; var c = JSON.parse(localStorage.getItem(ME_KEY + sub) || 'null'); return c && c.state === 'approved' && c.menu && c.profile ? c : null; } catch (e) { return null; }
}
function curHash() { return (location.hash || '').replace('#', '').split('/')[0]; }
function startMe() {
  var cached = cachedMe();
  if (cached) { S.me = cached; route(); }
  var bp = api('badges').catch(function () { return null; });
  return api('me', { nobadge: true }).catch(function (e) { if (cached && e && e.code === 'network') { toast(e.message); return null; } throw e; }).then(function (me) {
    if (!me) return bp;
    if (S.me && S.me.badges) me.badges = S.me.badges;   // 新しいバッジが届くまで、前の値のまま
    var same = cached && cached.state === me.state && JSON.stringify([cached.role, cached.menu, cached.disaster, cached.drill, cached.disasterKind, cached.tasks || []]) === JSON.stringify([me.role, me.menu, me.disaster, me.drill, me.disasterKind, me.tasks || []]);
    S.me = me;
    if (!same) route();
    saveMe(me);
    return bp;
  }).then(function (b) {
    if (!b || !S.me || S.me.state !== 'approved') return;
    if (curHash() === 'dash') b.dashboard = 0;
    var before = JSON.stringify(S.me.badges || {}); S.me.badges = b; saveMe(S.me);
    if (JSON.stringify(b) === before) return;
    var h = curHash();
    if ((h === '' || h === 'home') && window.scrollY < 40) homeView();
    renderNav(h);
  });
}
boot();
})();
</script>
</body>
</html>
