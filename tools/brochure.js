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
  <header class="pg-top"><span class="brand">${LOGO()}</span><span class="lab">${label}</span></header>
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
      ['2026 한-베 글로벌 청년 이노베이션 마케터즈 경진대회', '대전권대학 산학협의체 주최 · 대덕대학교 앵커사업단 주관 · 2026.11.30–12.04 · 베트남 호치민', '200명', '한국 10개교 + 호치민경제대(UEH)'],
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
  ['박람회', n => /(?<!채용)박람회|관광전/.test(n)],
  ['글로벌 프로그램', n => /드래곤시티|경희대|경진대회|정주 캠프|채용박람회/.test(n)],
  ['판로개척', n => /ALL SET/.test(n)],
  ['관광·지역', n => /관광 실증|야간관광|Better里/.test(n)],
];
const kindOf = n => { const i = KIND.findIndex(([, re]) => re(n)); return i < 0 ? KIND.length : i; };
const SHORT = s => s
  .replace('연세대학교 미래기술지주회사 · 미래캠퍼스 앵커사업단', '연세대 미래기술지주 · 앵커사업단')
  .replace('대전권대학 산학협의체 · 대덕대학교 앵커사업단', '대산협 · 대덕대 앵커사업단')
  .replace('부산외국어대학교 · 경성대학교 (중소벤처기업부 주최)', '부산외대 · 경성대')
  .replace(' (베트남 호치민, 4박 5일)', ' (호치민)')
  .replace(' (제천·단양·김제, MBC 「오늘N」 방영)', ' (MBC 「오늘N」 방영)');
const ROWS = EVENTS.map((e, i) => ({ e, n: SHORT(t.ev[i][0]), c: SHORT(t.ev[i][1]), k: kindOf(t.ev[i][0]), i }))
  .sort((a, b) => a.k - b.k || a.i - b.i);

const LOGO = require('../home/logo.js');
const pages = [];

// 01 표지 — 사진 크게
pages.push(`<section class="pg cover">
  <img class="cv-img" src="${img('forum')}" alt="">
  <div class="cv-shade"></div>
  <div class="cv-top"><span class="brand">${LOGO()}</span><span>COMPANY PROFILE 2026</span></div>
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
      <ol>${[['아주경제 · 아시아경제 외 6개 매체', '2026.11', '한국관광공사 관광벤처 데모데이·Better里 성과공유회, 기르 김제 실증 성과 소개'], ...t.media.slice(0, 6).slice(1).reverse()].map(([o, d, h]) => `<li><p class="cm">${o} · ${d}</p><p>${h}</p></li>`).join('')}</ol>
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
  <div class="bk-logo" aria-hidden="true">${LOGO()}</div>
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

const css = require('./brochure-style.js')(f);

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
