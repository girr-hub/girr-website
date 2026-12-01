// 회사소개서 PDF 생성기 — 홈페이지(home/render.js)와 같은 데이터·디자인 문법을 씁니다.
// 사용: FONT_DIR=<node_modules 경로> node tools/brochure.js
//   (fonts: npm i pretendard@1.3.9 @fontsource-variable/inter-tight @fontsource/space-grotesk @fontsource/jetbrains-mono)
// 결과: static/files/girr-company-profile-2026.pdf (A4 가로)
'use strict';
const fs = require('fs');
const path = require('path');
const { T, IMG, EVENTS } = require('../home/render.js');

const ROOT = path.join(__dirname, '..');
const FONT_DIR = process.env.FONT_DIR || '/home/claude/brochure/node_modules';
const OUT = path.join(ROOT, 'static/files/girr-company-profile-2026.pdf');
const LOGOS = JSON.parse(fs.readFileSync(path.join(ROOT, 'home/logos.json'), 'utf8'));
const t = T.ko;

const f = p => 'file://' + path.join(FONT_DIR, p);
// PDF 용량을 줄이려고 사진은 JPEG로 바꿔서 넣는다 (Chromium은 JPEG를 재인코딩 없이 그대로 넣음)
const JPG_DIR = path.join(require('os').tmpdir(), 'girr-brochure-img');
fs.mkdirSync(JPG_DIR, { recursive: true });
const img = key => {
  const w = IMG[key].w; const pick = w.filter(x => x <= 1200).pop() || w[0];
  const src = path.join(ROOT, `static/img/home/${key}-${pick}.webp`), out = path.join(JPG_DIR, `${key}.jpg`);
  if (!fs.existsSync(out)) require('child_process').execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],quality=82,optimize=True,progressive=True)', src, out]);
  return 'file://' + out;
};
const strip3 = keys => `<div class="strip">${keys.map(k => `<div><img src="${img(k)}" alt=""></div>`).join('')}</div>`;
const logoSrc = key => 'file://' + path.join(ROOT, `static/img/logos/${key}.webp`);
const pad = n => String(n).padStart(2, '0');
const strip = s => String(s).replace(/<br>/g, ' ');

const CAT = Object.fromEntries(t.filters);
const TOTAL = 13;

// ── 공통 프레임 ────────────────────────────────────────────────
function page(no, sec, body, { dark = false, cls = '' } = {}) {
  return `<section class="pg${dark ? ' dk' : ''} ${cls}">
  <div class="pg-top mono"><span class="brand">GIRR<span class="dot">/</span> <span class="k">글로벌 행사 파트너</span></span><span>${sec}</span></div>
  <div class="pg-body">${body}</div>
  <div class="pg-foot mono"><span>주식회사 기르 (GIRR Inc.) 회사소개서 2026</span><span class="sg">${pad(no)} <span class="mut">/ ${pad(TOTAL)}</span></span></div>
</section>`;
}
const eyebrow = s => `<p class="eyebrow mono k"><i></i>${s}</p>`;

function logoTile(key, name) {
  const m = LOGOS[key];
  if (!m) return `<span class="lg lg-t">${name}</span>`;
  const ar = m[0] / m[1];
  let h = Math.sqrt(3000 / ar), w = ar * h;
  if (h > 46) { h = 46; w = ar * h; }
  if (w > 112) { w = 112; h = w / ar; }
  return `<span class="lg"><img src="${logoSrc(key)}" style="width:${w.toFixed(1)}px;height:${h.toFixed(1)}px" alt="${name}"></span>`;
}

// ── 페이지 ─────────────────────────────────────────────────────
const pages = [];

// 01 표지
pages.push(`<section class="pg cover">
  <div class="cv-l">
    <div class="pg-top mono"><span class="brand">GIRR<span class="dot">/</span> <span class="k">글로벌 행사 파트너</span></span></div>
    <div class="cv-main">
      ${eyebrow(t.eyebrow)}
      <h1><span>${t.h1[0]}</span><br><span class="out">${t.h1[1]}</span><br><span class="acc">${t.h1[2]}</span><span class="caret"></span></h1>
      <p class="cv-p">${t.heroP}</p>
    </div>
    <div class="cv-meta">${t.meta.map(([k, v]) => `<div><p class="mono k mut">${k}</p><p class="v">${v}</p></div>`).join('')}</div>
  </div>
  <div class="cv-r">
    <img src="${img('hero')}" alt="">
    <span class="tag mono"><b>Featured</b> ${t.featuredT}</span>
    <div class="cv-title"><p class="mono">Company Profile</p><p class="sg yr">2026</p><p class="mono">www.girr.co.kr</p></div>
  </div>
  <div class="cv-band sg"><span>MICE</span><i>■</i><span class="out">Global meetup</span><i>■</i><span>Expo booth</span><i>■</i><span class="out">Public event</span><i>■</i><span>Local tour</span></div>
</section>`);

// 02 숫자 + 회사 개요
pages.push(page(2, '(00) 숫자로 보는 기르', `
  <div class="head">
    <div>${eyebrow('(00) 숫자로 보는 기르')}<h2 class="h2">${t.numH}</h2></div>
    <p class="lead">${t.numP}</p>
  </div>
  <div class="stats">${t.stats.map((s, i) => `<div class="stat${s.a ? ' a' : ''}">
    <div class="st-top mono"><span>(${pad(i + 1)})</span><span>${s.k}</span></div>
    <p class="st-n sg">${s.n}<small>${s.u}</small></p>
    <p class="st-t">${s.t}</p><p class="st-s">${s.s}</p>
  </div>`).join('')}</div>
  <div class="facts">
    <p class="mono k mut fh">(10) 회사 개요</p>
    <dl>${t.facts.map(([k, v]) => `<div><dt class="mono k">${k}</dt><dd>${k === '예약 플랫폼' ? '코잼컨 KOGEMCON · kojaemcon.vercel.app' : v}</dd></div>`).join('')}</dl>
  </div>
  ${strip3(['forum', 'kids', 'booth', 'dragon'])}
`));

// 03 사업 + 미션
pages.push(page(3, '(03) 기르가 하는 일', `
  <div class="head">
    <div>${eyebrow(t.sEy)}<h2 class="h2">${t.sH}</h2></div>
    <p class="lead">행사 운영, 외국인 모객, 지역 투어가 한 회사 안에서 맞물려 돌아가기 때문에 외국인이 오는 행사를 처음부터 끝까지 책임질 수 있습니다.</p>
  </div>
  <div class="svc">${t.services.map((s, i) => `<div>
    <div class="st-top mono"><span class="sg big">${pad(i + 1)}</span><span>${s.k}</span></div>
    <h3>${s.t}</h3><p>${s.d}</p>
    <div class="tags">${s.tags.map(g => `<span class="mono k">${g}</span>`).join('')}</div>
  </div>`).join('')}</div>
  <div class="mission dk">
    <p class="mono k mut">(09) 미션 · 슬로건 — ${t.ftTag}</p>
    <div>${t.mission.map(([h, d], i) => `<div><p class="mono mut">(${['I', 'II', 'III', 'IV'][i]})</p><h4>${h}</h4><p>${d}</p></div>`).join('')}</div>
  </div>
`));

// 04 E2E
pages.push(page(4, '(04) MICE End-to-End', `
  <div class="head">
    <div>${eyebrow(t.eEy)}<h2 class="h2">${t.eH}</h2></div>
    <p class="lead">${t.eP}</p>
  </div>
  <div class="steps">${t.steps.map(([h, d], i) => `<div class="${i === 3 ? 'a' : ''}">
    <div class="st-top mono"><span>${t.stepWord} ${pad(i + 1)}</span><span>→</span></div>
    <p class="sg sn">${pad(i + 1)}</p><h4>${h}</h4><p>${d}</p>
  </div>`).join('')}</div>
  <div class="loop"><i></i><p class="k">↻ ${t.loop}</p></div>
  <div class="ops">${t.ops.map(([h, d], i) => `<div><p class="mono mut">${'ABC'[i]}</p><h4>${h}</h4><p>${d}</p></div>`).join('')}</div>
  ${strip3(['jobs', 'naenara', 'gender'])}
  <div class="client"><span class="mono">Client · 발주처</span><b>1회 계약</b><span class="mut">창구는 하나, 책임도 하나입니다.</span></div>
`));

// 05 실적 표
pages.push(page(5, '(01) 주요 행사 수행 실적', `
  <div class="head tight">
    <div>${eyebrow(t.workEy)}<h2 class="h2 sm">규모는 달라도 기준은 같습니다<span class="dot">.</span></h2></div>
    <p class="lead sm">공공 기념행사, 해외 판로·IR, 로컬 투어, 박람회 부스, 글로벌 밋업까지 ${EVENTS.length}건.</p>
  </div>
  <table class="ev">
    <thead><tr><th>No.</th><th>일시</th><th>행사명</th><th>분류</th><th>주최·발주</th><th class="r">규모</th></tr></thead>
    <tbody>${EVENTS.map((e, i) => `<tr>
      <td class="mono mut">${pad(i + 1)}</td><td class="sg">${e.date}</td><td class="nm">${t.ev[i][0]}</td>
      <td><span class="cat mono k">${CAT[e.cat]}</span></td><td class="mut">${t.ev[i][1]}</td>
      <td class="r sg">${e.scale ? `${e.scale}<small>${e.unit === 'co' ? t.coUnit : t.pax}</small>` : '<span class="mut">—</span>'}</td>
    </tr>`).join('')}</tbody>
  </table>
`));

// 06·07 케이스
const caseCard = (c, i) => `<article class="case">
  <div class="ph"><img src="${img(c.img)}" alt=""><span class="badge${c.a ? ' a' : ''}">${c.big}</span><span class="no mono">${pad(i + 1)} / ${pad(t.cases.length)}</span></div>
  <div class="cb"><p class="mono k acc">${c.k}</p><h3>${c.n}</h3><p class="mut">${c.s}</p><p class="cf mono k">${c.f}</p></div>
</article>`;
pages.push(page(6, 'Case files ① 포럼 · 공공 · 밋업', `
  <div class="head tight"><div>${eyebrow('Case files ①')}<h2 class="h2 sm">포럼과 공공행사, <span class="out">글로벌 밋업.</span></h2></div></div>
  <div class="cases">${[0, 3, 1].map(i => caseCard(t.cases[i], i)).join('')}</div>
`));
pages.push(page(7, 'Case files ② 박람회 · 호텔 · MICE', `
  <div class="head tight"><div>${eyebrow('Case files ②')}<h2 class="h2 sm">박람회 부스, 호텔 밋업, <span class="out">MICE 포럼.</span></h2></div></div>
  <div class="cases">${[2, 4, 5].map(i => caseCard(t.cases[i], i)).join('')}</div>
`));

// 08 로컬 투어
pages.push(page(8, '(08) 로컬 투어', `
  <div class="head tight">
    <div>${eyebrow(t.tEy)}<h2 class="h2 sm">${t.tH}</h2></div>
    <p class="lead sm">${t.tP}</p>
  </div>
  <div class="rail">${t.regions.map(([n, s, c]) => `<div class="${c}"><i></i><b>${n}</b><span class="mono k mut">${s}</span></div>`).join('')}</div>
  <div class="tstats">${t.tStats.map(([n, s]) => `<div><p class="sg">${n}</p><p class="mono k mut">${s}</p></div>`).join('')}</div>
  <div class="tours">${t.tours.map(([k, c, n, s]) => `<figure><div class="ph"><img src="${img(k)}" alt=""><span class="no mono">${c}</span></div><figcaption><b>${n}</b><span class="mut">${s}</span></figcaption></figure>`).join('')}</div>
  <p class="note mono k mut">${t.rNote}</p>
`));

// 09 자체 채널 + 관계형 관광 지표 (다크)
pages.push(page(9, '(07) 자체 채널', `
  <div class="head tight">
    <div>${eyebrow(t.cEy)}<h2 class="h2 sm">${t.cH}</h2></div>
    <p class="lead sm">${t.cP}</p>
  </div>
  <div class="chs">
    <div class="ch"><div class="ch-top mono"><span>${t.ig.k}</span><span>${t.ig.h}</span></div>
      <div class="ch-in"><img class="shot" src="${img('instagram')}" alt=""><div>
        <div class="figs">${t.ig.figs.map(([n, s]) => `<div><p class="sg">${n}</p><p class="mono k mut">${s}</p></div>`).join('')}</div>
        <p class="mut">${t.ig.d}</p></div></div></div>
    <div class="ch"><div class="ch-top mono"><span>${t.kg.k}</span><span>${t.kg.h}</span></div>
      <div class="ch-in"><img class="shot" src="${img('kogemcon')}" alt=""><div>
        <div class="tags dk">${t.kg.tags.map((g, i) => `<span class="mono${i === 5 ? ' a' : ''}">${g}</span>`).join('')}</div>
        <p class="mut">${t.kg.d}</p></div></div></div>
  </div>
  <div class="rel">${t.rel.map(([k, n, s, a]) => `<div><p class="mono k mut">${k}</p><p class="sg${a ? ' acc' : ''}">${n}</p><p class="k">${s}</p></div>`).join('')}</div>
`, { dark: true }));

// 10 차별성·안전
pages.push(page(10, '(06) 차별성 · 안전', `
  <div class="head tight">
    <div>${eyebrow(t.dEy)}<h2 class="h2 sm">${t.dH}</h2></div>
    <p class="lead sm">외국인을 모으는 회사와 행사를 안전하게 끝내는 회사가 따로 있지 않습니다. 기르는 두 가지를 한 팀으로 책임집니다.</p>
  </div>
  <div class="dif">
    <table class="cmp"><thead><tr>${t.cmpCols.map((c, i) => `<th class="${i ? 'c' : ''}${i === 2 ? ' g' : ''}">${c}</th>`).join('')}</tr></thead>
      <tbody>${t.cmp.map(([k, v]) => `<tr><td>${k}</td><td class="c mut">${v}</td><td class="c g"><span class="chk">✓</span> ${t.yes}</td></tr>`).join('')}</tbody></table>
    <div class="safe">
      <div class="sf-top"><p class="mono">${t.safeK}</p><p class="sg sf-n">100<span class="acc">%</span></p><p class="k">${t.safeT}</p></div>
      <ol>${t.safety.map(([h, d], i) => `<li><span class="mono acc">${pad(i + 1)}</span><div><b>${h}</b><span class="mut">${d}</span></div></li>`).join('')}</ol>
    </div>
  </div>
`));

// 11 파트너 (다크)
pages.push(page(11, '(02) 파트너', `
  <div class="head tight">
    <div>${eyebrow(t.pEy)}<h2 class="h2 sm">${t.pH}</h2></div>
    <p class="lead sm">${t.pP}</p>
  </div>
  <div class="prt">${t.partners.map(([g, n, list]) => `<div class="prow"><div class="lab mono k"><span>${g}</span><b>${n}</b></div><div class="tiles">${list.map(([k, name]) => logoTile(k, name)).join('')}</div></div>`).join('')}</div>
`, { dark: true }));

// 12 리더십·팀
pages.push(page(12, '(11) 리더십 · 팀', `
  <div class="head tight"><div>${eyebrow(t.tmEy)}<h2 class="h2 sm">${t.tmH}</h2></div></div>
  <div class="lead-blk">
    <div class="ceo"><img src="${img('ceo')}" alt=""><span class="mono">${t.ceoRole}</span></div>
    <div class="ceo-t">
      <h3>${t.ceoName} <span class="mono mut">Lee Mihyun</span></h3>
      <dl>${t.ceo.map(([k, v]) => `<div><dt class="mono k mut">${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <blockquote><span class="acc">“</span>${t.quote}</blockquote>
    </div>
  </div>
  <div class="team">${t.team.map(([h, d], i) => `<div><p class="mono mut">T${i + 1}</p><h4>${h}</h4><p class="mut">${d}</p></div>`).join('')}</div>
  <p class="mono k mut langs">${t.langs}</p>
`));

// 13 언론 + 문의
pages.push(page(13, '(12) 언론 보도 · (15) 문의', `
  <div class="last">
    <div>
      ${eyebrow(t.meEy)}<h2 class="h2 sm">${t.meH}</h2>
      <ol class="media">${t.media.map(([o, d, h]) => `<li><span class="mono k mut">${o} · ${d}</span><b>${h}</b></li>`).join('')}</ol>
      ${strip3(['social', 'group'])}
    </div>
    <div class="ct dk">
      <p class="eyebrow mono k"><i></i>${t.ctEy}</p>
      <h2 class="h2 sm">${t.ctH}</h2>
      <div class="aud">${t.aud.map(([h, d]) => `<div><b>${h}</b><span>${d}</span></div>`).join('')}</div>
      <dl class="cinfo">
        <div><dt class="mono">Email</dt><dd>girr.official@gmail.com</dd></div>
        <div><dt class="mono">Web</dt><dd>www.girr.co.kr</dd></div>
        <div><dt class="mono">Instagram</dt><dd>@girr_official_</dd></div>
        <div><dt class="mono">Address</dt><dd>${t.addr}</dd></div>
      </dl>
      <p class="ct-big sg">GIRR<span class="dot">/</span> <span class="out">Global event partner</span></p>
      <p class="mono k mut co">주식회사 기르 (GIRR Inc.) · 대표이사 이미현 · 사업자등록번호 406-81-07423</p>
    </div>
  </div>
`));

// ── 스타일 (home.css 문법: 잉크/페이퍼, 포인트 블루, 2px 룰, 모노 라벨, 아웃라인 타이포) ──
const css = `
@font-face{font-family:'Pretendard Variable';src:url('${f('pretendard/dist/public/variable/PretendardVariable.ttf')}') format('truetype');font-weight:45 920}
@font-face{font-family:'Inter Tight';src:url('${f('@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2')}') format('woff2');font-weight:100 900}
@font-face{font-family:'Space Grotesk';src:url('${f('@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff2')}');font-weight:500}
@font-face{font-family:'Space Grotesk';src:url('${f('@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2')}');font-weight:700}
@font-face{font-family:'JetBrains Mono';src:url('${f('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2')}');font-weight:400}
@font-face{font-family:'JetBrains Mono';src:url('${f('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2')}');font-weight:500}
@page{size:297mm 210mm;margin:0}
:root{--ink:#0a0a0a;--paper:#fff;--mute:#5b5b5b;--soft:#f4f4f2;--line:#d9d9d6;--acc:#2F5BFF;--dk-line:#2a2a2a;--P:40px}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#888}
body{font-family:'Pretendard Variable','Inter Tight',sans-serif;color:var(--ink);word-break:keep-all;-webkit-font-smoothing:antialiased;font-size:13px;line-height:1.55;-webkit-print-color-adjust:exact;print-color-adjust:exact}
img{display:block;max-width:100%}
.pg{width:1123px;height:794px;overflow:hidden;position:relative;background:var(--paper);display:flex;flex-direction:column;page-break-after:always;break-after:page}
.pg:last-child{page-break-after:auto;break-after:auto}
.dk{background:var(--ink);color:#fff}
.mono{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.06em;text-transform:uppercase;font-weight:500}
.mono.k{font-family:'Pretendard Variable',sans-serif;letter-spacing:.02em;font-size:11px;font-weight:600;text-transform:none}
.sg{font-family:'Space Grotesk',sans-serif;font-feature-settings:'tnum'}
.mut{color:var(--mute)}.dk .mut{color:#9a9a9a}
.acc{color:var(--acc)}.dot{color:var(--acc)}
.out{color:transparent;-webkit-text-stroke:1.3px var(--ink)}.dk .out{-webkit-text-stroke-color:#fff}
.eyebrow{display:flex;align-items:center;gap:10px}
.eyebrow i{width:24px;height:2px;background:var(--acc);flex:none}
.h2{margin-top:14px;font-weight:800;font-size:46px;letter-spacing:-.045em;line-height:1.08}
.h2.sm{font-size:36px}
.lead{font-size:14px;line-height:1.65;color:var(--mute);max-width:44ch}
.lead.sm{font-size:13px;max-width:52ch}
.dk .lead{color:#aaa}
.head{display:flex;justify-content:space-between;align-items:end;gap:40px}
.head.tight{margin-bottom:22px}

.pg-top{display:flex;justify-content:space-between;align-items:center;height:46px;padding:0 var(--P);border-bottom:2px solid var(--ink)}
.dk .pg-top{border-color:#fff}
.brand{font-family:'Inter Tight',sans-serif;font-size:15px;font-weight:900;letter-spacing:-.04em;text-transform:none}
.brand .k{font-family:'Pretendard Variable';font-size:10px;font-weight:600;letter-spacing:.02em;color:var(--mute);margin-left:4px}
.dk .brand .k{color:#9a9a9a}
.pg-body{flex:1;padding:26px var(--P) 0;display:flex;flex-direction:column;min-height:0}
.pg-foot{display:flex;justify-content:space-between;align-items:center;height:38px;margin:0 var(--P);border-top:1px solid var(--line)}
.dk .pg-foot{border-color:var(--dk-line)}
.pg-foot .sg{font-size:12px;letter-spacing:0}

/* 표지 */
.cover{display:grid;grid-template-columns:1fr 470px;grid-template-rows:1fr 78px}
.cv-l{display:flex;flex-direction:column;border-right:2px solid var(--ink)}
.cv-l .pg-top{border-bottom:2px solid var(--ink)}
.cv-main{flex:1;padding:40px var(--P) 0}
.cover h1{margin-top:22px;font-weight:800;font-size:92px;letter-spacing:-.05em;line-height:1.02}
.caret{display:inline-block;width:.08em;height:.74em;background:var(--acc);margin-left:.06em;vertical-align:-.02em}
.cv-p{margin-top:26px;font-size:15px;line-height:1.7;max-width:46ch}
.cv-meta{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:0 var(--P) 26px}
.cv-meta>div{border-top:1px solid var(--ink);padding-top:10px}
.cv-meta .v{margin-top:6px;font-size:18px;font-weight:800;letter-spacing:-.02em}
.cv-r{position:relative;overflow:hidden}
.cv-r>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cv-r .tag{position:absolute;left:0;top:0;background:#fff;color:var(--ink);padding:9px 12px}
.cv-r .tag b{background:var(--acc);color:#fff;padding:3px 6px;margin-right:8px;font-weight:500}
.cv-title{position:absolute;right:0;bottom:0;background:var(--acc);color:#fff;padding:18px 22px 16px;text-align:right}
.cv-title .yr{font-size:64px;font-weight:700;line-height:.95;letter-spacing:-.04em;margin:4px 0}
.cv-band{grid-column:1/-1;background:var(--ink);color:#fff;display:flex;align-items:center;gap:22px;padding:0 var(--P);font-size:50px;font-weight:700;letter-spacing:-.04em;white-space:nowrap;overflow:hidden}
.cv-band i{font-style:normal;color:var(--acc);font-size:26px}
.cv-band .out{-webkit-text-stroke:1.3px #fff}

/* 숫자 */
.stats{display:grid;grid-template-columns:repeat(4,1fr);border:2px solid var(--ink);margin-top:30px}
.stat{padding:16px 18px 18px;border-right:1px solid var(--ink)}
.stat:last-child{border-right:0}
.st-top{display:flex;justify-content:space-between;color:var(--mute)}
.st-n{margin-top:18px;font-size:64px;font-weight:700;letter-spacing:-.05em;line-height:1}
.st-n small{font-family:'Pretendard Variable';font-size:24px;font-weight:700;margin-left:2px;letter-spacing:-.02em}
.stat.a .st-n{color:var(--acc)}
.st-t{margin-top:14px;font-weight:800;font-size:14px}
.st-s{margin-top:3px;font-size:11px;color:var(--mute)}
.facts{margin-top:26px;display:grid;grid-template-columns:200px 1fr;gap:24px;border-top:2px solid var(--ink);padding-top:14px}
.facts dl{display:grid;grid-template-columns:1fr 1fr;column-gap:40px}
.facts dl>div{display:grid;grid-template-columns:90px 1fr;padding:9px 0;border-bottom:1px solid var(--line)}
.facts dt{color:var(--mute)}.facts dd{font-weight:600}

/* 사업 */
.svc{display:grid;grid-template-columns:repeat(3,1fr);border:2px solid var(--ink);margin-top:24px}
.svc>div{padding:16px 20px 20px;border-right:1px solid var(--ink)}
.svc>div:last-child{border-right:0}
.svc .big{font-size:40px;font-weight:700;color:var(--ink);letter-spacing:-.04em;line-height:1}
.svc .st-top{align-items:start}
.svc h3{margin-top:18px;font-size:21px;font-weight:800;letter-spacing:-.03em}
.svc p{margin-top:8px;color:var(--mute);font-size:12.5px;line-height:1.65}
.tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:14px}
.tags span{border:1px solid var(--ink);padding:3px 7px;font-size:10px}
.tags.dk{background:none}
.tags.dk span{border-color:#fff}
.tags span.a{background:var(--acc);border-color:var(--acc);color:#fff}
.mission{margin:22px calc(var(--P) * -1) 0;padding:16px var(--P) 20px;flex:1}
.mission>div{display:grid;grid-template-columns:repeat(4,1fr);gap:22px;margin-top:12px}
.mission h4{margin-top:4px;font-size:26px;font-weight:800;letter-spacing:-.04em}
.mission p:not(.mono){margin-top:6px;color:#aaa;font-size:12px;line-height:1.6}

/* E2E */
.steps{display:grid;grid-template-columns:repeat(4,1fr);border:2px solid var(--ink);margin-top:28px}
.steps>div{padding:14px 18px 18px;border-right:1px solid var(--ink)}
.steps>div:last-child{border-right:0}
.steps .sn{margin-top:12px;font-size:48px;font-weight:700;letter-spacing:-.05em;line-height:1}
.steps .a .sn{color:var(--acc)}
.steps h4{margin-top:10px;font-size:17px;font-weight:800}
.steps p:not(.sn){margin-top:4px;color:var(--mute);font-size:12px}
.loop i{display:block;height:6px;background:var(--acc)}
.loop p{margin-top:10px;font-weight:700;font-size:12px}
.ops{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:26px}
.ops>div{border-top:2px solid var(--ink);padding-top:10px}
.ops h4{margin-top:8px;font-size:16px;font-weight:800}
.ops p:not(.mono){margin-top:4px;color:var(--mute);font-size:12px}
.client{margin-top:14px;margin-bottom:18px;display:flex;align-items:center;gap:16px;border:2px solid var(--ink);padding:12px 18px}
.client b{font-size:18px;font-weight:800}

/* 실적 표 */
.ev{width:100%;border-collapse:collapse;font-size:11.5px}
.ev th{text-align:left;font-family:'Pretendard Variable';font-size:10px;font-weight:600;color:var(--mute);padding:0 10px 6px 0;border-bottom:2px solid var(--ink)}
.ev td{padding:0 10px 0 0;height:31px;border-bottom:1px solid var(--line);vertical-align:middle}
.ev tr:last-child td{border-bottom:2px solid var(--ink)}
.ev td.sg{font-size:11px;white-space:nowrap}
.ev .nm{font-weight:700;font-size:12px;letter-spacing:-.02em;max-width:400px}
.ev .r{text-align:right;padding-right:0;white-space:nowrap}
.ev td.r{font-weight:700;font-size:13px}
.ev small{font-family:'Pretendard Variable';font-size:10px;color:var(--mute);margin-left:2px;font-weight:600}
.cat{border:1px solid var(--ink);padding:2px 6px;font-size:9.5px;white-space:nowrap}

/* 케이스 */
.cases{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:2px solid var(--ink);flex:1;margin-bottom:18px}
.case{display:flex;flex-direction:column;border-right:1px solid var(--ink)}
.case:last-child{border-right:0}
.case .ph{position:relative;flex:1;min-height:0;overflow:hidden;border-bottom:1px solid var(--ink)}
.case .ph img{width:100%;height:100%;object-fit:cover}
.badge{position:absolute;left:0;top:0;background:var(--ink);color:#fff;padding:7px 11px;font-weight:800;font-size:15px;letter-spacing:-.02em}
.badge.a{background:var(--acc)}
.ph .no{position:absolute;right:0;top:0;background:#fff;padding:6px 8px}
.cb{padding:16px 18px 16px;display:flex;flex-direction:column;height:178px}
.cb h3{margin-top:8px;font-size:19px;font-weight:800;letter-spacing:-.03em;line-height:1.3}
.cb .mut{margin-top:6px;font-size:12px}
.cf{margin-top:auto;padding-top:12px;border-top:1px solid var(--line)}

/* 투어 */
.rail{display:grid;grid-template-columns:repeat(5,1fr);border-top:2px solid var(--ink);margin-top:4px}
.rail>div{position:relative;padding-top:14px}
.rail i{position:absolute;top:-7px;left:0;width:12px;height:12px;background:#fff;border:2px solid var(--ink)}
.rail .k i{background:var(--ink)}.rail .a i{background:var(--acc);border-color:var(--acc)}
.rail b{display:block;font-size:17px;font-weight:800}
.tstats{display:grid;grid-template-columns:repeat(5,1fr);border:2px solid var(--ink);margin-top:16px}
.tstats>div{padding:10px 14px;border-right:1px solid var(--ink)}
.tstats>div:last-child{border-right:0}
.tstats .sg{font-size:28px;font-weight:700;letter-spacing:-.04em}
.tours{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:16px;flex:1;min-height:0}
.tours figure{display:flex;flex-direction:column;min-height:0}
.tours .ph{position:relative;flex:1;min-height:0;border:2px solid var(--ink);overflow:hidden}
.tours img{width:100%;height:100%;object-fit:cover}
.tours .no{position:absolute;left:0;top:0;right:auto;background:var(--ink);color:#fff;padding:5px 8px}
.tours figcaption{padding-top:8px}
.tours b{display:block;font-size:13.5px;font-weight:800}
.tours figcaption span{font-size:11px}
.note{margin:10px 0 12px}

/* 채널 (다크) */
.chs{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.ch{border:2px solid #fff}
.ch-top{display:flex;justify-content:space-between;padding:10px 14px;border-bottom:1px solid #fff}
.ch-in{display:grid;grid-template-columns:150px 1fr;gap:18px;padding:16px}
.ch .shot{width:150px;height:280px;object-fit:cover;object-position:top;border:2px solid #fff;border-radius:16px}
.figs{display:flex;gap:26px}
.figs .sg{font-size:32px;font-weight:700;letter-spacing:-.04em}
.ch-in p.mut{margin-top:16px;font-size:12px;line-height:1.7}
.rel{display:grid;grid-template-columns:repeat(4,1fr);border:2px solid #fff;margin-top:18px}
.rel>div{padding:12px 16px 14px;border-right:1px solid #fff}
.rel>div:last-child{border-right:0}
.rel .sg{margin-top:6px;font-size:40px;font-weight:700;letter-spacing:-.05em;line-height:1.05}
.rel p.k{margin-top:4px;font-size:12px;font-weight:600}

/* 차별성 */
.dif{display:grid;grid-template-columns:1fr 330px;gap:28px;flex:1;margin-bottom:18px}
.cmp{width:100%;border-collapse:collapse;font-size:13.5px}
.cmp th{text-align:left;font-size:11px;font-weight:600;color:var(--mute);padding:10px 12px;border-bottom:2px solid var(--ink)}
.cmp td{padding:0 12px;height:58px;border-bottom:1px solid var(--line);font-weight:700}
.cmp .c{text-align:center;width:130px}
.cmp .g{background:var(--ink);color:#fff}
.cmp th.g{color:#fff}
.chk{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--acc);font-size:11px;margin-right:4px}
.safe{border:2px solid var(--ink);display:flex;flex-direction:column}
.sf-top{background:var(--soft);padding:16px 18px;border-bottom:2px solid var(--ink)}
.sf-n{font-size:76px;font-weight:700;letter-spacing:-.06em;line-height:1}
.sf-top p.k{font-weight:800;font-size:14px}
.safe ol{list-style:none}
.safe li{display:flex;gap:12px;padding:11px 18px;border-bottom:1px solid var(--line)}
.safe li:last-child{border-bottom:0}
.safe li b{display:block;font-size:13px}
.safe li span.mut{font-size:11.5px}

/* 파트너 (다크) */
.prt{border-top:1px solid var(--dk-line)}
.prow{display:flex;border-bottom:1px solid var(--dk-line);padding:12px 0}
.prow .lab{width:150px;flex:none;display:flex;justify-content:space-between;padding:6px 18px 0 0;color:#9a9a9a}
.prow .lab b{color:var(--acc);font-weight:500}
.tiles{display:flex;flex-wrap:wrap;gap:7px;flex:1}
.lg{display:grid;place-items:center;width:140px;height:66px;padding:0 10px;background:#fff;color:var(--ink);text-align:center}
.lg img{max-width:none;object-fit:contain}
.lg-t{font-size:11px;font-weight:800;line-height:1.35}

/* 팀 */
.lead-blk{display:grid;grid-template-columns:230px 1fr;gap:30px}
.ceo{position:relative;border:2px solid var(--ink);height:330px;overflow:hidden}
.ceo img{width:100%;height:100%;object-fit:cover;object-position:top}
.ceo span{position:absolute;left:0;bottom:0;background:var(--acc);color:#fff;padding:6px 9px}
.ceo-t h3{font-size:34px;font-weight:800;letter-spacing:-.04em}
.ceo-t h3 .mono{font-size:11px;margin-left:8px;letter-spacing:.06em}
.ceo-t dl{margin-top:12px;border-top:2px solid var(--ink)}
.ceo-t dl>div{display:grid;grid-template-columns:90px 1fr;padding:10px 0;border-bottom:1px solid var(--line)}
.ceo-t dd{font-weight:600}
.ceo-t blockquote{margin-top:18px;font-size:18px;font-weight:700;letter-spacing:-.02em;line-height:1.55}
.ceo-t blockquote .acc{font-size:32px;line-height:0;vertical-align:-.35em;margin-right:4px}
.team{display:grid;grid-template-columns:repeat(5,1fr);border:2px solid var(--ink);margin-top:22px}
.team>div{padding:16px 14px 20px;border-right:1px solid var(--ink)}
.team>div:last-child{border-right:0}
.team h4{margin-top:6px;font-size:15px;font-weight:800}
.team p.mut{margin-top:4px;font-size:11px;line-height:1.55}
.langs{margin-top:10px}

/* 언론·문의 */
.last{display:grid;grid-template-columns:1fr 470px;gap:30px;flex:1;margin-bottom:18px}
.media{list-style:none;margin-top:18px;border-top:2px solid var(--ink)}
.media li{padding:11px 0;border-bottom:1px solid var(--line)}
.media b{display:block;margin-top:3px;font-size:14px;letter-spacing:-.02em}
.ct{padding:20px 22px;display:flex;flex-direction:column;overflow:hidden}
.ct .h2.sm{font-size:28px}
.aud{margin-top:16px;border-top:1px solid #444}
.aud>div{display:grid;grid-template-columns:120px 1fr;gap:10px;padding:9px 0;border-bottom:1px solid #333;font-size:11.5px}
.aud span{color:#aaa}
.cinfo{margin-top:14px}
.cinfo>div{display:grid;grid-template-columns:90px 1fr;padding:5px 0}
.cinfo dt{color:#9a9a9a}
.cinfo dd{font-weight:700}
.ct-big{margin-top:auto;font-size:44px;font-weight:700;letter-spacing:-.04em;line-height:1;white-space:nowrap}
.ct .co{padding-top:12px;font-size:10px}
.last>div:first-child{display:flex;flex-direction:column}
.media li{padding:9px 0}
.strip{display:flex;gap:10px;flex:1;min-height:0;margin:18px 0 18px}
.strip>div{flex:1;border:2px solid var(--ink);overflow:hidden;min-height:0}
.strip img{width:100%;height:100%;object-fit:cover}
`;

const html = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>주식회사 기르 회사소개서 2026</title><style>${css}</style></head><body>${pages.join('\n')}</body></html>`;

(async () => {
  const { chromium } = require('playwright');
  const tmp = path.join(ROOT, 'tools', '.brochure.html');
  fs.writeFileSync(tmp, html);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1123, height: 794 } });
  await p.goto('file://' + tmp, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  if (process.env.SHOTS) {
    const n = await p.$$eval('.pg', els => els.length);
    for (let i = 0; i < n; i++) {
      const el = (await p.$$('.pg'))[i];
      await el.screenshot({ path: path.join(process.env.SHOTS, `p${String(i + 1).padStart(2, '0')}.png`) });
    }
  }
  await p.pdf({ path: OUT, width: '297mm', height: '210mm', printBackground: true, preferCSSPageSize: true });
  await b.close();
  fs.unlinkSync(tmp);
  console.log('wrote', path.relative(ROOT, OUT));
})();
