// 회사소개서·포트폴리오 PDF 공용 스타일. f(경로) → 폰트 file:// URL
'use strict';
module.exports = function css(f) {
  return `
@font-face{font-family:'Pretendard Variable';src:url('${f('pretendard/dist/public/variable/PretendardVariable.ttf')}') format('truetype');font-weight:45 920}
@font-face{font-family:'Space Grotesk';src:url('${f('@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2')}');font-weight:700}
@page{size:297mm 210mm;margin:0}
:root{--ink:#191f28;--mute:#6b7684;--soft:#f2f4f6;--g50:#f9fafb;--line:#e5e8eb;--acc:#3182f6;--P:44px}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Pretendard Variable',sans-serif;color:var(--ink);word-break:keep-all;-webkit-font-smoothing:antialiased;font-size:15.7px;line-height:1.6;-webkit-print-color-adjust:exact;print-color-adjust:exact;background:#888}
img{display:block}
.acc{color:var(--acc)}
.pg{width:1123px;height:794px;overflow:hidden;position:relative;background:#fff;display:flex;flex-direction:column;break-after:page}
.pg:last-child{break-after:auto}
.brand{font-family:'Pretendard Variable',sans-serif;font-weight:700;font-size:19.7px;letter-spacing:-.03em}
.pg-top{display:flex;justify-content:space-between;align-items:center;height:50px;margin:0 var(--P);border-bottom:1px solid var(--line);font-size:14.7px;font-weight:600}
.pg-top .lab{color:var(--mute)}
.pg-body{flex:1;min-height:0;padding:28px var(--P) 0;display:flex;flex-direction:column}
.pg-foot{display:flex;justify-content:space-between;align-items:center;height:40px;margin:0 var(--P);border-top:1px solid var(--line);font-size:13.7px;color:var(--mute)}
.kick{font-size:15.7px;color:var(--acc)}.kick b{font-weight:700}
.hd{display:flex;justify-content:space-between;align-items:end;gap:40px;margin-bottom:26px}
h2{margin-top:8px;font-size:36.7px;font-weight:800;letter-spacing:-.035em;line-height:1.25}
.lead{font-size:16.7px;line-height:1.7;color:var(--mute);max-width:46ch}

/* 표지·뒤표지 */
.cv-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cv-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.4) 0%,rgba(0,0,0,0) 20%,rgba(0,0,0,.15) 38%,rgba(0,0,0,.82) 62%,rgba(0,0,0,.9) 100%)}
.cv-top{position:absolute;left:var(--P);right:var(--P);top:26px;display:flex;justify-content:space-between;color:#fff;font-size:14.7px;font-weight:600;letter-spacing:.04em}
.cv-top .brand{font-size:24.7px;letter-spacing:-.03em}
.brand .gl{display:block;height:19px;width:auto}.cv-top .brand .gl{height:26px}
.bk-logo .gl{display:block;height:330px;width:auto}
.cv-text{position:absolute;left:var(--P);right:var(--P);bottom:40px;color:#fff}
.cv-k{font-size:17.7px;font-weight:600;opacity:.9}
.cover h1{margin-top:12px;font-size:58.7px;font-weight:800;letter-spacing:-.04em;line-height:1.18}
.cv-p{margin-top:16px;font-size:19.7px;line-height:1.6;max-width:46ch;opacity:.92}
.cv-co{margin-top:26px;padding-top:14px;border-top:1px solid rgba(255,255,255,.5);font-size:14.7px;opacity:.85}

/* 개요 */
.nums{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.nums>div{padding:18px 18px 20px 0}
.nums .n{font-family:'Pretendard Variable',sans-serif;font-size:54.7px;font-weight:700;letter-spacing:-.04em;line-height:1.05}
.nums>div:first-child .n{color:var(--acc)}
.nums small{font-family:'Pretendard Variable';font-size:24.7px;font-weight:700;margin-left:3px}
.nt{margin-top:8px;font-size:17.7px;font-weight:700}
.ns{font-size:14.7px;color:var(--mute)}
.two{display:grid;grid-template-columns:1fr 1.15fr;gap:44px;margin-top:20px}
.facts>div:last-child,.svc>div:last-child{border-bottom:0}
.facts>div{display:grid;grid-template-columns:96px 1fr;padding:9px 0;border-bottom:1px solid var(--line);font-size:16.2px}
.facts dt{color:var(--mute)}.facts dd{font-weight:600}
.facts.sm>div{grid-template-columns:70px 1fr;font-size:14.5px;padding:6px 0;line-height:1.5}
.svc>div{display:grid;grid-template-columns:44px 1fr;padding:11px 0;border-bottom:1px solid var(--line)}
.svc>div:first-child{padding-top:4px}
.sv-n{font-family:'Pretendard Variable',sans-serif;font-weight:700;font-size:22.7px;color:var(--acc)}
.svc h3{font-size:19.7px;font-weight:800}
.svc p{margin-top:3px;color:var(--mute);font-size:15.7px}

/* 프로세스 */
.proc{display:grid;grid-template-columns:1fr 470px;gap:30px;flex:1;min-height:0}
.steps{display:grid;grid-template-columns:1fr 1fr;gap:0 26px;align-content:start}
.steps>div{padding:14px 0 16px;border-top:1px solid var(--line)}
.st-n{font-family:'Pretendard Variable',sans-serif;font-weight:700;font-size:36.7px;line-height:1}
.steps h3{margin-top:8px;font-size:20.7px;font-weight:800}
.steps p{color:var(--mute);font-size:15.7px}
.proc-ph{display:flex;flex-direction:column;min-height:0}
.proc-ph img{flex:1;min-height:0;width:100%;object-fit:cover}
.cap,figcaption{margin-top:6px;font-size:14.2px;color:var(--mute)}
.ops{display:grid;grid-template-columns:1fr 1fr 1fr 1.4fr;gap:22px;margin:20px 0 20px;padding-top:14px;border-top:1px solid var(--line)}
.ops h4{font-size:17.2px;font-weight:800}
.ops p{font-size:15.2px;color:var(--mute);margin-top:2px}
.safe h4{color:var(--acc)}

/* 산업별 */
.sector .pg-body{padding-top:24px}
.sec{display:grid;grid-template-columns:360px 1fr;gap:32px;flex:1;min-height:0;padding-bottom:20px}
.sec-t h2{font-size:33.7px}
.sec-t .lead{margin-top:10px;font-size:16.2px}
.cases{list-style:none;margin-top:18px;border-top:1px solid var(--line)}
.cases li{padding:11px 0 12px;border-bottom:1px solid var(--line)}
.cases h3{font-size:17.7px;font-weight:800;line-height:1.4;letter-spacing:-.01em}
.cm{font-size:14.7px;color:var(--mute);margin-top:2px}
.cd{font-size:15.2px;margin-top:4px}
.cd b{color:var(--acc);font-weight:800;font-size:16.7px}
.sec-ph{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1.55fr 1fr;gap:12px 12px;min-height:0}
.sec-ph figure{display:flex;flex-direction:column;min-height:0}
.sec-ph img{flex:1;min-height:0;width:100%;object-fit:cover}
.ph-a{grid-column:1/-1}
.sec-ph.two{grid-template-columns:1fr 1fr;grid-template-rows:1fr}
.sec-ph.two .ph-a{grid-column:auto}
.wide{flex:1;min-height:0;display:flex;flex-direction:column;margin:22px 0 18px}
.wide img{flex:1;min-height:0;width:100%;object-fit:cover;object-position:center 40%}

/* 실적 표 */
.ev{width:100%;border-collapse:collapse;font-size:15.2px}
.ev th{text-align:left;font-weight:600;color:var(--mute);font-size:14.2px;padding:0 12px 7px 0;border-bottom:1px solid var(--line)}
.ev td{padding:0 12px 0 0;height:26.5px;border-bottom:1px solid var(--line)}
.ev .d{white-space:nowrap;color:var(--mute);width:96px}
.ev .nm{font-weight:700}
.ev .g{white-space:nowrap;color:var(--acc);font-weight:700;width:120px}
.ev tr.gs td{border-top:1px solid var(--line)}
.ev .c{color:var(--mute);width:230px}
.ev .r{text-align:right;padding-right:0;font-weight:800;white-space:nowrap;width:70px}

/* 파트너 */
.prt{border-top:1px solid var(--line)}
.prow{display:flex;padding:12px 0;border-bottom:1px solid var(--line)}
.pl{width:150px;flex:none;padding-top:6px}
.pl b{display:block;font-size:17.7px}.pl span{font-size:14.7px;color:var(--mute)}
.tiles{display:flex;flex-wrap:wrap;gap:8px;flex:1}
.lg{display:grid;place-items:center;width:140px;height:64px;padding:0 10px;border:1px solid var(--line);background:#fff;text-align:center}
.lg img{object-fit:contain}
.lg-t{font-size:14.7px;font-weight:700;line-height:1.35}

/* 팀 */
.tm{display:grid;grid-template-columns:250px 1fr 270px;gap:30px;flex:1;min-height:0;padding-bottom:22px}
.ceo img{width:100%;height:100%;object-fit:cover;object-position:top}
.ceo{min-height:0;overflow:hidden}
.tm-t h2 span{font-size:16.7px;font-weight:600;color:var(--mute);margin-left:8px;letter-spacing:0}
.tm-t .facts{margin-top:12px;border-top:1px solid var(--line)}
.quote{margin-top:10px;font-size:17.7px;font-weight:700;line-height:1.6}
.team{display:grid;grid-template-columns:repeat(3,1fr);gap:2px 16px;margin-top:10px}
.team>div{padding:5px 0;border-top:1px solid var(--line)}
.team h4{font-size:16.2px;font-weight:800}
.team p{font-size:13px;line-height:1.45;color:var(--mute)}
.langs{margin-top:8px;font-size:14.7px;color:var(--mute)}
.md ol{list-style:none;margin-top:10px;border-top:1px solid var(--line)}
.md li{padding:9px 0;border-bottom:1px solid var(--line)}
.md li p:last-child{font-size:15.7px;font-weight:700;line-height:1.45;margin-top:2px}

/* 뒤표지 */
.back{background:var(--ink)}
.bk-logo{position:absolute;left:30px;top:40px;font-family:'Pretendard Variable',sans-serif;font-weight:700;font-size:400px;line-height:.9;letter-spacing:-.06em;color:#fff;opacity:.16;white-space:nowrap}
.back .cv-shade{background:linear-gradient(180deg,rgba(0,0,0,.35) 0%,rgba(0,0,0,.1) 25%,rgba(0,0,0,.82) 70%,rgba(0,0,0,.9) 100%)}
.bk{position:absolute;left:var(--P);right:var(--P);bottom:34px;color:#fff}
.bk h2{font-size:42.7px}
.bk-g{display:grid;grid-template-columns:1fr 1.2fr;gap:44px;margin-top:22px}
.bk dl>div{display:grid;grid-template-columns:90px 1fr;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.3);font-size:16.7px}
.bk dt{opacity:.75}.bk dd{font-weight:700}
.aud>div{display:grid;grid-template-columns:140px 1fr;gap:12px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.3);font-size:15.2px}
.aud span{opacity:.85}

/* 팀 페이지 */
.leads{display:grid;grid-template-columns:1fr 1fr;gap:0 36px;border-top:1px solid var(--line)}
.ld{padding:8px 0 9px;border-bottom:1px solid var(--line)}
.ld.wide{grid-column:1/-1;grid-row:1}
.ld:last-child{grid-column:1/-1}
.ld h3{margin-top:2px;font-size:18.5px;font-weight:800;letter-spacing:-.02em;line-height:1.4}
.ld p:last-child{margin-top:4px;font-size:14.5px;color:var(--mute);line-height:1.6}
.teampg .hd{margin-bottom:14px}
.teampg .hd h2{font-size:32px}
.teampg .lead{font-size:14.5px;line-height:1.6;max-width:52ch}
.teampg .pg-body{padding-top:20px}
.teampg .ld p:last-child{font-size:14px;line-height:1.55}
/* ---- Toss 톤 ---- */
body{letter-spacing:-.01em}
.kick{font-weight:700}
h2{letter-spacing:-.04em}
.pg-top{border-bottom:1px solid var(--soft)}
.pg-foot{border-top:0;color:#8b95a1}
body .nums,body .nums3,body .caps{border:0;gap:10px}
body .nums>div,body .nums3>div,body .caps>div{background:var(--g50);border-radius:16px;padding:14px 18px 16px}
body .nums .n,body .nums3 .n,body .caps .n{font-weight:800}
body .sec-ph img,body .proc-ph img,body .wide img,body .gc img,body .grid4 img{border-radius:14px}
body .ceo{border-radius:18px}
body .lg{border:0;background:var(--g50);border-radius:12px}
body .need,body .flow,body .trk>div{border-radius:14px;background:var(--g50)}
body .ev th{border-bottom:1px solid var(--line);color:#8b95a1}
body .ev tr.gs td{border-top:1px solid #d1d6db}
body .ev .g,body .cd b,body .pn,body .pk,body .fe,body .sv-n{color:var(--acc)}
body .cases,body .pol,body .fmt,body .eff,body .progs,body .leads,body .prt,body .md ol,body .tm-t .facts{border-top:0}
body .steps>div,body .cards3>div,body .gc{border-top:1px solid var(--line)}
body .back{background:#191f28}
body .cv-co{border-top-color:rgba(255,255,255,.3)}
body .nums>div{padding:10px 16px 12px}
body .nums .n{font-size:44px}
body .nums .ns{line-height:1.45}
body .two{margin-top:14px}
body .svc>div{padding:7px 0}
body .svc p{font-size:14.6px;line-height:1.5}
body .facts>div{padding:7px 0}
`;
};
