// 회사소개서 PDF 생성기 — 홈페이지(home/render.js)의 데이터와 색·서체를 씁니다.
// 방향: 장식 없는 읽기 쉬운 글자, 사진은 크게. 행사 기획·운영을 산업별로 보여 줍니다.
// 사용: FONT_DIR=<node_modules 경로> node tools/brochure.js
//   (fonts: npm i pretendard@1.3.9 @fontsource/space-grotesk)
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
const pad = n => String(n).padStart(2, '0');

// 사진은 JPEG로 바꿔 넣는다 (Chromium은 JPEG를 재인코딩 없이 넣어 PDF가 가벼움)
const JPG_DIR = path.join(require('os').tmpdir(), 'girr-brochure-img2');
fs.mkdirSync(JPG_DIR, { recursive: true });
const img = key => {
  const w = IMG[key].w; const pick = w.filter(x => x <= 1600).pop() || w[0];
  const src = path.join(ROOT, `static/img/home/${key}-${pick}.webp`), out = path.join(JPG_DIR, `${key}.jpg`);
  if (!fs.existsSync(out)) require('child_process').execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],quality=84,optimize=True,progressive=True)', src, out]);
  return 'file://' + out;
};
const logoSrc = key => 'file://' + path.join(ROOT, `static/img/logos/${key}.webp`);
function logoTile(key, name) {
  const m = LOGOS[key];
  if (!m) return `<span class="lg lg-t">${name}</span>`;
  const ar = m[0] / m[1];
  let h = Math.sqrt(3000 / ar), w = ar * h;
  if (h > 46) { h = 46; w = ar * h; }
  if (w > 112) { w = 112; h = w / ar; }
  return `<span class="lg"><img src="${logoSrc(key)}" style="width:${w.toFixed(1)}px;height:${h.toFixed(1)}px" alt="${name}"></span>`;
}

const TOTAL = 13;
function page(no, label, body, cls = '') {
  return `<section class="pg ${cls}">
  <header class="pg-top"><span class="brand">GIRR<span class="acc">/</span></span><span class="lab">${label}</span></header>
  <div class="pg-body">${body}</div>
  <footer class="pg-foot"><span>주식회사 기르 회사소개서 2026</span><span>${pad(no)} / ${pad(TOTAL)}</span></footer>
</section>`;
}
const head = (no, title, lead = '') => `<div class="hd"><div><p class="kick"><b>${no}</b></p><h2>${title}</h2></div>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;

// ── 산업별 수행 사례 (홈페이지·기존 회사소개서에 있던 사실만 사용) ──
const SECTORS = [
  {
    no: '01', name: '공공·지자체 기념행사', photos: ['kids', 'gender', 'social'],
    caps: ['제104회 어린이날 기념행사 · 인천광역시', '인천광역시 양성평등의 날 기념행사', '지역사회보장협의체 10주년 기념행사'],
    lead: '수천에서 수만 명이 모이는 지자체 기념행사를 기획하고, 의전·동선·안전까지 현장을 책임집니다.',
    cases: [
      ['제104회 어린이날 기념행사', '인천광역시 · 2026.05.05', '2.5만 명', '예상 1만 명 대비 · 안전사고 0건 · 운영 인력 60+'],
      ['인천광역시 양성평등의 날 기념행사', '인천광역시 · 2025.09.03', '500명', '기르 단독 기획·운영 · 체험 부스 10개 · 국악×무용 오프닝'],
      ['지역사회보장협의체 10주년 기념행사', '인천광역시 · 2025.06.10', '600명', '시장급 VIP 의전 · 동선·현장 총괄'],
    ],
  },
  {
    no: '02', name: 'MICE · 포럼 · 투자 IR', photos: ['forum', 'jobs', 'group'],
    caps: ['2026 연세 미래 INVEST FORUM', '2025 제2회 대한민국 일자리 포럼', 'WAVE OF GSC 글로벌 밋업'],
    lead: '포럼과 컨퍼런스, 투자 IR 행사를 기획부터 설치·운영까지 맡습니다. 해외 현장 행사도 운영합니다.',
    cases: [
      ['2026 연세 미래 INVEST FORUM', '연세대학교 미래캠퍼스 · 2026.11.18', '200명', '투자사 6개사 참여 · 기업별 IR·투자사 매칭 · 기획·운영·설치'],
      ['Korea Startup IR Day · KOR-UZ Ignite', '대전창조경제혁신센터 · 2026.11.17 · 우즈베키스탄 타슈켄트', '50명', '해외 현지 IR 행사 운영'],
      ['2025 제2회 대한민국 일자리 포럼', '인천광역시 · 2025.09.11–12', '200명', '2일간 · 17개 시·도 · 유학생 취업박람회 연계'],
      ['WAVE OF GSC 글로벌 밋업', '창업진흥원 산하 GSC · 2026.09.16', '80명', '기르 단독 수행 · 타일러 라쉬 특강 · 기획·모객·운영'],
    ],
  },
  {
    no: '03', name: '박람회 · 전시 부스', photos: ['booth', 'expo', 'naenara'],
    caps: ['제41회 서울국제관광전 인천관', '제6회 대한민국 대표 축제박람회 인천관', '제23회 내나라 여행박람회 인천관'],
    lead: '지자체관 부스를 기획하고, 관람객이 머물고 참여하는 프로그램으로 운영합니다.',
    cases: [
      ['제41회 서울국제관광전 인천관', '서울국제관광전조직위 · 2026.06.04–07', '최우수 부스운영상', '방문 5,300명 · 평균 체류 2분'],
      ['제6회 대한민국 대표 축제박람회 인천관', '한국지방신문협회 · 2026.04.17–19', '2,100명', '참여율 87% · 일 평균 이벤트 8회'],
      ['제23회 내나라 여행박람회 인천관', '문화체육관광부 · 2026.03.19–22', '특별상', '방문 3,500명 · 참여율 91%'],
    ],
  },
  {
    no: '04', name: '호텔 · 브랜드 · 대학 글로벌 프로그램', photos: ['dragon', 'hero'],
    caps: ['기르 × 서울드래곤시티 글로벌 밋업', 'WAVE OF GSC 글로벌 밋업 · 외국인 참가자'],
    lead: '호텔과 브랜드, 대학이 외국인 고객·학생을 만나는 행사를 만들고, 판로개척 사업을 대행합니다.',
    cases: [
      ['기르 × 서울드래곤시티 글로벌 밋업', '서울드래곤시티호텔 · 2025.09.18', '28개국', '100명+ · 당일 매출 500만 원+ · SNS 콘텐츠 60건+'],
      ['경희대학교 × 아모레퍼시픽 글로벌 직무역량 강화 워크숍', '경희대학교 · 2026.11.06', '', ''],
      ['2026 글로벌 청년 이노베이션 마케터스 경진대회 & 유학생 유치설명회', '대덕대학교 앵커사업단 · 2026.11.30', '200명', '한-베트남 공동 진행'],
      ['2026 맞춤형 기업지원(ALL SET) 판로개척 대행', '배재대학교(베트남) · 한밭대학교 산학협력단 · 2026.11.30', '각 50개사', ''],
    ],
  },
  {
    no: '05', name: '관광 · 지역 실증 사업', photos: ['danyang', 'cheorwon', 'buyeo'],
    caps: ['단양 · 한국관광공사 Better里', '철원 · 2026 인바운드 실증', '부여 · 대전충남관광공사 실증'],
    lead: '한국관광공사 Better里를 3년 연속 수행했습니다. 지역 자원으로 외국인 대상 투어를 만들고 지자체 실증 사업을 운영합니다.',
    cases: [
      ['한국관광공사 Better里 (단양·제천·김제)', '한국관광공사 · 2024–2026, 3년 연속', '480명', '누적 참가 28개국 · 평균 만족도 92.2% · 재참여율 최대 35%'],
      ['2026 인바운드 로컬 관광 실증 사업 (6회)', '철원군청 · 2026.11–12', '200명', '6회 누적'],
      ['철원군 야간관광 실증 사업', '강원창조경제혁신센터 · 2026.09–10', '', ''],
      ['인바운드 관광활성화 실증 사업 · 부여', '대전충남관광공사 · 2026', '', ''],
    ],
  },
];

const SECT = [1, 0, 2, 3, 4].map((k, i) => ({ ...SECTORS[k], no: pad(i + 1) }));

// 실적 표: MICE·포럼을 맨 위에, 분야별로 묶고 분야 안에서는 최신순
const KIND = [
  ['MICE·포럼', n => /FORUM|포럼|IR Day|WAVE OF GSC/.test(n)],
  ['공공 기념행사', n => /기념행사/.test(n)],
  ['박람회', n => /박람회|관광전/.test(n)],
  ['글로벌 프로그램', n => /드래곤시티|경희대|경진대회/.test(n)],
  ['판로개척', n => /ALL SET/.test(n)],
  ['관광·지역', n => /관광 실증|야간관광/.test(n)],
];
const kindOf = n => { const i = KIND.findIndex(([, re]) => re(n)); return i < 0 ? KIND.length : i; };
const ROWS = EVENTS.map((e, i) => ({ e, n: t.ev[i][0], c: t.ev[i][1], k: kindOf(t.ev[i][0]), i }))
  .sort((a, b) => a.k - b.k || a.i - b.i);

const pages = [];

// 01 표지 — 사진 크게
pages.push(`<section class="pg cover">
  <img class="cv-img" src="${img('forum')}" alt="">
  <div class="cv-shade"></div>
  <div class="cv-top"><span class="brand">GIRR<span class="acc">/</span></span><span>COMPANY PROFILE 2026</span></div>
  <div class="cv-text">
    <p class="cv-k">MICE · 공공행사 · 글로벌 행사 기획·운영</p>
    <h1>함성과 박수가 가득한<br>울림있는 글로벌 행사 파트너</h1>
    <p class="cv-p">공공기관·지자체·호텔·브랜드·대학의 행사를 기획부터 현장 운영, 결과 리포트까지 한 팀으로 수행합니다.</p>
    <p class="cv-co">주식회사 기르 (GIRR Inc.) · www.girr.co.kr</p>
  </div>
</section>`);

// 02 회사 개요
pages.push(page(2, '회사 개요', `
  ${head('회사 개요', '외국인이 함께하는 행사를<br>처음부터 끝까지 운영합니다.', t.numP)}
  <div class="nums">${t.stats.map(s => `<div><p class="n">${s.u === 'K' ? '1.9<small>만</small>' : `${s.n}<small>${s.u}</small>`}</p><p class="nt">${s.t}</p><p class="ns">${s.s}</p></div>`).join('')}</div>
  <div class="two">
    <dl class="facts">${t.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${k === '예약 플랫폼' ? '코잼컨 (KOGEMCON)' : v}</dd></div>`).join('')}</dl>
    <div class="svc">${t.services.map((s, i) => `<div><p class="sv-n">${pad(i + 1)}</p><div><h3>${s.t}</h3><p>${s.d}</p></div></div>`).join('')}</div>
  </div>
`));

// 03 기획·운영 방식
pages.push(page(3, '기획·운영 방식', `
  ${head('기획·운영 방식', '한 번의 계약으로<br>기획부터 결과 리포트까지.', t.eP)}
  <div class="proc">
    <div class="steps">${t.steps.map(([h, d], i) => `<div><p class="st-n${i === 3 ? ' acc' : ''}">${pad(i + 1)}</p><h3>${h}</h3><p>${d}</p></div>`).join('')}</div>
    <div class="proc-ph"><img src="${img('gimje2')}" alt=""><p class="cap">2026 배터리 투어 김제 · 현장 운영</p></div>
  </div>
  <div class="ops">
    ${t.ops.map(([h, d]) => `<div><h4>${h}</h4><p>${d}</p></div>`).join('')}
    <div class="safe"><h4>안전 관리 · ${t.safeT}</h4><p>${t.safety.map(([h]) => h).join(' · ')}</p></div>
  </div>
`));

// 04 실적 표
pages.push(page(4, '수행 실적', `
  ${head('수행 실적', `주요 행사 수행 실적 ${EVENTS.length}건`, 'MICE·포럼부터 공공 기념행사, 박람회, 글로벌 프로그램, 관광 실증까지 분야별로 정리했습니다.')}
  <table class="ev"><thead><tr><th>분야</th><th>일시</th><th>행사명</th><th>주최·발주</th><th class="r">규모</th></tr></thead>
  <tbody>${ROWS.map((r, j) => `<tr class="${j && ROWS[j - 1].k !== r.k ? 'gs' : ''}"><td class="g">${j && ROWS[j - 1].k === r.k ? '' : (KIND[r.k] || ['기타'])[0]}</td><td class="d">${r.e.date}</td><td class="nm">${r.n}</td><td class="c">${r.c}</td><td class="r">${r.e.scale ? `${r.e.scale}${r.e.unit === 'co' ? '개사' : '명'}` : '—'}</td></tr>`).join('')}</tbody></table>
`));

// 04–08 산업별
SECT.forEach((s, i) => {
  pages.push(page(5 + i, `산업별 수행 사례 ${s.no}`, `
  <div class="sec">
    <div class="sec-t">
      <p class="kick"><b>산업별 수행 사례 ${s.no}</b></p>
      <h2>${s.name}</h2>
      <p class="lead">${s.lead}</p>
      <ol class="cases">${s.cases.map(([n, m, big, d]) => `<li><h3>${n}</h3><p class="cm">${m}</p>${big || d ? `<p class="cd">${big ? `<b>${big}</b>` : ''}${big && d ? ' · ' : ''}${d}</p>` : ''}</li>`).join('')}</ol>
    </div>
    <div class="sec-ph${s.photos.length === 2 ? ' two' : ''}">${s.photos.map((k, j) => `<figure class="ph-${'abc'[j]}"><img src="${img(k)}" alt=""><figcaption>${s.caps[j]}</figcaption></figure>`).join('')}</div>
  </div>`, 'sector'));
});

// 10 파트너
pages.push(page(10, '파트너', `
  ${head('파트너', '행사를 맡겨주신 귀한 파트너', '공공기관·지자체, 호텔, 브랜드, 대학과 함께 일했습니다.')}
  <div class="prt">${t.partners.map(([g, n, list]) => `<div class="prow"><p class="pl"><b>${g}</b><span>${Number(n)}곳</span></p><div class="tiles">${list.map(([k, name]) => logoTile(k, name)).join('')}</div></div>`).join('')}</div>
`));

// 11 대표·언론
pages.push(page(11, '대표 · 언론 보도', `
  <div class="tm">
    <div class="ceo"><img src="${img('ceo')}" alt=""></div>
    <div class="tm-t">
      <p class="kick"><b>대표</b></p>
      <h2>이미현 <span>대표이사 · Founder &amp; CEO</span></h2>
      <dl class="facts sm">${t.ceo.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <p class="quote">“${t.quote}”</p>
      <p class="langs">${t.langs}</p>
    </div>
    <div class="md">
      <p class="kick"><b>언론 보도</b></p>
      <ol>${t.media.map(([o, d, h]) => `<li><p class="cm">${o} · ${d}</p><p>${h}</p></li>`).join('')}</ol>
    </div>
  </div>
`));

// 12 팀
pages.push(page(12, '팀', `
  ${head('팀', '유동적이고 빠른 전문가 집단, 기르', t.tmP)}
  <div class="leads">${t.team.map(([r, c, d], i) => `<div class="ld${i === 2 ? ' wide' : ''}"><p class="kick"><b>${r}</b></p><h3>${c}</h3><p>${d}</p></div>`).join('')}</div>
`, 'teampg'));

// 13 문의 — 로고로 마무리
pages.push(`<section class="pg back">
  <div class="bk-logo" aria-hidden="true">GIRR<span class="acc">/</span></div>
  <div class="cv-top"><span>COMPANY PROFILE 2026</span><span>${pad(TOTAL)} / ${pad(TOTAL)}</span></div>
  <div class="bk">
    <h2>함성과 박수가 가득한 현장,<br>기르가 함께 만들겠습니다.</h2>
    <div class="bk-g">
      <dl>
        <div><dt>이메일</dt><dd>girr.official@gmail.com</dd></div>
        <div><dt>홈페이지</dt><dd>www.girr.co.kr</dd></div>
        <div><dt>인스타그램</dt><dd>@girr_official_</dd></div>
        <div><dt>주소</dt><dd>${t.addr}</dd></div>
      </dl>
      <div class="aud">${[
        ['행사 운영 용역', '공공기관·지자체의 기념행사, 포럼, 박람회 부스를 기획부터 의전·현장 운영, 결과 보고까지 용역으로 수행합니다.'],
        ['기업 · 창업 행사', '투자사·기업 매칭, IR, 네트워킹처럼 참가 기업에 실질적인 성과가 남는 행사를 연출하고 운영합니다.'],
        ['호텔 · 베뉴 · 브랜드', t.aud[1][1]],
      ].map(([h, d]) => `<div><b>${h}</b><span>${d}</span></div>`).join('')}</div>
    </div>
    <p class="cv-co">주식회사 기르 (GIRR Inc.) · 대표이사 이미현 · 사업자등록번호 406-81-07423</p>
  </div>
</section>`);

const css = `
@font-face{font-family:'Pretendard Variable';src:url('${f('pretendard/dist/public/variable/PretendardVariable.ttf')}') format('truetype');font-weight:45 920}
@font-face{font-family:'Space Grotesk';src:url('${f('@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2')}');font-weight:700}
@page{size:297mm 210mm;margin:0}
:root{--ink:#0a0a0a;--mute:#555;--soft:#f4f4f2;--line:#dcdcd8;--acc:#2F5BFF;--P:44px}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Pretendard Variable',sans-serif;color:var(--ink);word-break:keep-all;-webkit-font-smoothing:antialiased;font-size:15.7px;line-height:1.6;-webkit-print-color-adjust:exact;print-color-adjust:exact;background:#888}
img{display:block}
.acc{color:var(--acc)}
.pg{width:1123px;height:794px;overflow:hidden;position:relative;background:#fff;display:flex;flex-direction:column;break-after:page}
.pg:last-child{break-after:auto}
.brand{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:19.7px;letter-spacing:-.03em}
.pg-top{display:flex;justify-content:space-between;align-items:center;height:50px;margin:0 var(--P);border-bottom:2px solid var(--ink);font-size:14.7px;font-weight:600}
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
.cv-text{position:absolute;left:var(--P);right:var(--P);bottom:40px;color:#fff}
.cv-k{font-size:17.7px;font-weight:600;opacity:.9}
.cover h1{margin-top:12px;font-size:58.7px;font-weight:800;letter-spacing:-.04em;line-height:1.18}
.cv-p{margin-top:16px;font-size:19.7px;line-height:1.6;max-width:46ch;opacity:.92}
.cv-co{margin-top:26px;padding-top:14px;border-top:1px solid rgba(255,255,255,.5);font-size:14.7px;opacity:.85}

/* 개요 */
.nums{display:grid;grid-template-columns:repeat(4,1fr);border-top:2px solid var(--ink);border-bottom:1px solid var(--line)}
.nums>div{padding:18px 18px 20px 0}
.nums .n{font-family:'Space Grotesk',sans-serif;font-size:54.7px;font-weight:700;letter-spacing:-.04em;line-height:1.05}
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
.sv-n{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:22.7px;color:var(--acc)}
.svc h3{font-size:19.7px;font-weight:800}
.svc p{margin-top:3px;color:var(--mute);font-size:15.7px}

/* 프로세스 */
.proc{display:grid;grid-template-columns:1fr 470px;gap:30px;flex:1;min-height:0}
.steps{display:grid;grid-template-columns:1fr 1fr;gap:0 26px;align-content:start}
.steps>div{padding:14px 0 16px;border-top:2px solid var(--ink)}
.st-n{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:36.7px;line-height:1}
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
.cases{list-style:none;margin-top:18px;border-top:2px solid var(--ink)}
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
.ev th{text-align:left;font-weight:600;color:var(--mute);font-size:14.2px;padding:0 12px 7px 0;border-bottom:2px solid var(--ink)}
.ev td{padding:0 12px 0 0;height:29px;border-bottom:1px solid var(--line)}
.ev .d{white-space:nowrap;color:var(--mute);width:96px}
.ev .nm{font-weight:700}
.ev .g{white-space:nowrap;color:var(--acc);font-weight:700;width:120px}
.ev tr.gs td{border-top:2px solid var(--ink)}
.ev .c{color:var(--mute);width:200px}
.ev .r{text-align:right;padding-right:0;font-weight:800;white-space:nowrap;width:70px}

/* 파트너 */
.prt{border-top:2px solid var(--ink)}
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
.tm-t .facts{margin-top:12px;border-top:2px solid var(--ink)}
.quote{margin-top:10px;font-size:17.7px;font-weight:700;line-height:1.6}
.team{display:grid;grid-template-columns:repeat(3,1fr);gap:2px 16px;margin-top:10px}
.team>div{padding:5px 0;border-top:1px solid var(--line)}
.team h4{font-size:16.2px;font-weight:800}
.team p{font-size:13px;line-height:1.45;color:var(--mute)}
.langs{margin-top:8px;font-size:14.7px;color:var(--mute)}
.md ol{list-style:none;margin-top:10px;border-top:2px solid var(--ink)}
.md li{padding:9px 0;border-bottom:1px solid var(--line)}
.md li p:last-child{font-size:15.7px;font-weight:700;line-height:1.45;margin-top:2px}

/* 뒤표지 */
.back{background:var(--ink)}
.bk-logo{position:absolute;left:30px;top:40px;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:400px;line-height:.9;letter-spacing:-.06em;color:#fff;opacity:.16;white-space:nowrap}
.back .cv-shade{background:linear-gradient(180deg,rgba(0,0,0,.35) 0%,rgba(0,0,0,.1) 25%,rgba(0,0,0,.82) 70%,rgba(0,0,0,.9) 100%)}
.bk{position:absolute;left:var(--P);right:var(--P);bottom:34px;color:#fff}
.bk h2{font-size:42.7px}
.bk-g{display:grid;grid-template-columns:1fr 1.2fr;gap:44px;margin-top:22px}
.bk dl>div{display:grid;grid-template-columns:90px 1fr;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.3);font-size:16.7px}
.bk dt{opacity:.75}.bk dd{font-weight:700}
.aud>div{display:grid;grid-template-columns:140px 1fr;gap:12px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.3);font-size:15.2px}
.aud span{opacity:.85}

/* 팀 페이지 */
.leads{display:grid;grid-template-columns:1fr 1fr;gap:0 36px;border-top:2px solid var(--ink)}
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
    const els = await p.$$('.pg');
    for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(process.env.SHOTS, `p${pad(i + 1)}.png`) });
  }
  await p.pdf({ path: OUT, width: '297mm', height: '210mm', printBackground: true, preferCSSPageSize: true });
  await b.close();
  fs.unlinkSync(tmp);
  console.log('wrote', path.relative(ROOT, OUT));
})();
