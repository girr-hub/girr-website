// 대학 협력 포트폴리오 PDF 생성기 — 회사소개서에서 대학·창업 관련 실적만 모으고, 정책 배경과 제안 프로그램을 더합니다.
// 사용: FONT_DIR=<node_modules 경로> node tools/university-portfolio.js
// 결과: static/files/girr-university-portfolio-2026.pdf (A4 가로)
'use strict';
const fs = require('fs');
const path = require('path');
const { T, IMG } = require('../home/render.js');

const ROOT = path.join(__dirname, '..');
const FONT_DIR = process.env.FONT_DIR || '/home/claude/brochure/node_modules';
const OUT = path.join(ROOT, 'static/files/girr-university-portfolio-2026.pdf');
const LOGOS = JSON.parse(fs.readFileSync(path.join(ROOT, 'home/logos.json'), 'utf8'));
const t = T.ko;
const f = p => 'file://' + path.join(FONT_DIR, p);
const pad = n => String(n).padStart(2, '0');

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
const uimg = k => 'file://' + path.join(ROOT, `static/img/univ/${k}.jpg`);
const page = (no, label, body, cls = '') => `<section class="pg ${cls}">
  <header class="pg-top"><span class="brand">GIRR<span class="acc">/</span></span><span class="lab">${label}</span></header>
  <div class="pg-body">${body}</div>
  <footer class="pg-foot"><span>주식회사 기르 대학 협력 포트폴리오 2026</span><span>${pad(no)} / ${pad(TOTAL)}</span></footer>
</section>`;
const head = (k, title, lead = '') => `<div class="hd"><div><p class="kick"><b>${k}</b></p><h2>${title}</h2></div>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;
const src = s => `<p class="srcl">출처: ${s}</p>`;

const pages = [];

// 01 표지
pages.push(`<section class="pg cover">
  <img class="cv-img" src="${img('group')}" alt="">
  <div class="cv-shade"></div>
  <div class="cv-top"><span class="brand">GIRR<span class="acc">/</span></span><span>UNIVERSITY PORTFOLIO 2026</span></div>
  <div class="cv-text">
    <p class="cv-k">대학 앵커사업단 · 산학협력단 · 국제처 · 창업지원단을 위한 포트폴리오</p>
    <h1>유학생 유치부터 창업·정주까지,<br>대학의 글로벌 행사 파트너</h1>
    <p class="cv-p">유학생 유치설명회, 창업 경진대회·IR, 해외 판로개척, 기업 연계 워크숍을 기획부터 결과 보고까지 한 팀으로 수행합니다.</p>
    <p class="cv-co">주식회사 기르 (GIRR Inc.) · www.girr.co.kr</p>
  </div>
</section>`);

// 02 정책 배경 01 앵커
pages.push(page(2, '정책 배경 01 대학 앵커 체계', `
  ${head('정책 배경 01', '대학은 이제 지역의 인재가<br>취·창업하고 정주하는 허브입니다', '2025년 출범한 지역혁신중심 대학지원체계(RISE)는 2026년 「지역성장 인재양성체계(앵커)」로 재구조화됐습니다. 대학 사업단의 이름도 RISE 사업단에서 앵커사업단으로 바뀌고 있습니다.')}
  <div class="pol">
    <div><p class="pn">01</p><h3>지역인재 육성 → 취·창업 → 정주</h3><p>지방정부·대학·산업계가 협력해 대학을 지역혁신의 허브로 키우고, 지역 안에서 인재 육성과 취·창업, 정주가 이어지는 선순환을 만드는 것이 목표입니다.</p></div>
    <div><p class="pn">02</p><h3>Born Global 창업</h3><p>앵커 추진방안은 대학·기업의 국제 경쟁력을 높이고, 처음부터 해외 시장을 겨냥하는 Born Global 창업 기업 육성을 과제로 담았습니다.</p></div>
    <div><p class="pn">03</p><h3>2026년은 '성과의 해'</h3><p>대전시는 13개 대학과 함께 교육·취업·창업·정주 환경을 잇는 2026년 시행계획을 확정하고, "2026년은 가시적 성과를 내야 할 때"라고 밝혔습니다. 국립한밭대 앵커사업단은 1차연도 성과평가에서 A등급을 받았습니다.</p></div>
    <div><p class="pn">04</p><h3>대학 창업 육성이 핵심 과제로</h3><p>서울 RISE는 글로벌 대학 경쟁력 강화와 함께 '대학창업 육성'을 5대 프로젝트 중 하나로 두고 35개 대학을 지원합니다.</p></div>
  </div>
  <div class="need"><b>기르가 읽는 수요</b><span>사업단에 필요한 것은 행사 그 자체가 아니라, 학생이 기업·투자자·지역을 직접 만나 <em>취업·창업·정주의 성과지표</em>로 이어지는 프로그램입니다.</span></div>
  ${src('교육부 「지역성장 인재양성체계(앵커) 추진방안」(2026.4) · 아시아경제(2026.1.22) · 대학저널(2026.7.23) · 서울특별시(2025.5)')}
`));

// 03 정책 배경 02 유학생·창업
pages.push(page(3, '정책 배경 02 유학생·대학생 창업', `
  ${head('정책 배경 02', '유학생 40만 명 시대,<br>정책은 \'유치\'에서 \'성장\'으로', '법무부는 2026년 10월 유학생을 이민정책의 최우선 전략 그룹으로 정하고, 비자정책을 유치 중심에서 학생의 성장을 지원하는 방향으로 바꾸겠다고 발표했습니다.')}
  <div class="nums3">
    <div><p class="n">35<small>만 명</small></p><p class="nt">국내 외국인 유학생</p><p class="ns">2004년 1만 7천 명 → 2026년 8월, 법무부</p></div>
    <div><p class="n">2<small>배</small></p><p class="nt">기술창업비자(D-8-4) 체류자</p><p class="ns">2023년 127명 → 2026년 4월 253명</p></div>
    <div><p class="n">104<small>건</small></p><p class="nt">D-8-4 신규 발급 (2025)</p><p class="ns">2023년 46건 → 2024년 77건 → 2025년 104건</p></div>
  </div>
  <div class="pol two2">
    <div><p class="pn">01</p><h3>재학 중 창업을 대학에서</h3><p>법무부는 재학 중 기술창업(D-8-4)을 돕기 위해 창업이민 인재양성 프로그램(OASIS) 연계 과정을 대학에 신설하겠다고 밝혔습니다. 기술창업 비자 점수제 면제 대상도 넓혔습니다.</p></div>
    <div><p class="pn">02</p><h3>졸업 후 정주까지 이어지는 경로</h3><p>구직비자(D-10) 기간 차등화, 이공계 유학생의 숙련기능인력 전환, 지역특화 비자 재정비 등 '유학생 비자 성장 사다리'가 추진됩니다.</p></div>
    <div><p class="pn">03</p><h3>현장의 장벽은 '정보와 연결'</h3><p>유학생은 재학 중 사업자 등록이 어렵고 창업 비자 제도 자체를 잘 모르는 경우가 많다는 지적이 나옵니다. 제도를 알려 주고 사람을 이어 주는 프로그램이 필요합니다.</p></div>
  </div>
  ${src('법무부 「외국인 유학생 비자제도 개선 협의회 결과」(2026.10.7) · 법무부 출입국·이민정책 혁신 성과(2026.6.8) · 머니투데이(2026.6.12, 법무부·중기부 자료) · 전자신문(2025.11.4)')}
`));

// 04 대학·창업 수행 실적
const UNIV = [
  ['2026.11.30–12.04', '2026 한-베 글로벌 청년 이노베이션 마케터즈 경진대회 (호치민)', '대산협 주최 · 대덕대 앵커사업단 주관', '200명', '한국 10개교 + 호치민경제대'],
  ['2026.11.30', '2026 맞춤형 기업지원(ALL SET) 판로개척(베트남) 대행', '배재대학교 산학협력단', '50개사', ''],
  ['2026.11.30', '2026 맞춤형 기업지원(ALL SET) 판로개척 대행', '한밭대학교 산학협력단', '50개사', ''],
  ['2026.11.27–28', '2026년 11월 ANCHOR 취업 및 정주 캠프 (강릉 1박 2일)', '서울과학기술대학교', '—', '취업·비자 특강'],
  ['2026.11.18', '2026 연세 미래 INVEST FORUM', '연세대 미래기술지주 · 앵커사업단', '200명', '스타트업 6개사 · 투자사 8곳'],
  ['2026.11.17', 'Korea Startup IR Day · KOR-UZ Ignite (우즈베키스탄 타슈켄트)', '대전창조경제혁신센터', '50명', '해외 현지 IR'],
  ['2026.11.06', '경희대학교 × 아모레퍼시픽 글로벌 직무역량 강화 워크숍', '경희대학교', '—', '유학생 직무·기업 연계'],
  ['2026.09.16', 'WAVE OF GSC (인바운드 창업활성화 포럼)', '창업진흥원 글로벌스타트업센터', '80명', '외국인 유학생·창업가'],
  ['2025.11.28', '외국인 유학생 채용박람회', '부산외대 · 경성대 (중기부 주최)', '—', '유학생 채용 연계'],
  ['2025.09.11–12', '2025 제2회 대한민국 일자리 포럼', '인천광역시', '200명', '유학생 취업박람회 연계'],
  ['2024–2026', '한국관광공사 Better里 외국인 유학생 로컬 정주 프로그램', '한국관광공사', '480명', 'MBC 「오늘N」 방영'],
];
const campus = t.partners.find(p => p[0] === '대학');
pages.push(page(4, '대학·창업 수행 실적', `
  ${head('수행 실적', '대학·창업 분야 주요 수행 실적', '대학 사업단·산학협력단, 창업 지원기관과 함께한 행사입니다.')}
  <table class="ev uv"><thead><tr><th>일시</th><th>행사명</th><th>주최·발주</th><th>특징</th><th class="r">규모</th></tr></thead>
  <tbody>${UNIV.map(([d, n, c, s, x]) => `<tr><td class="d">${d}</td><td class="nm">${n}</td><td class="c">${c}</td><td class="x">${x}</td><td class="r">${s}</td></tr>`).join('')}</tbody></table>
  <div class="campus"><p class="pl"><b>함께한 대학</b><span>${Number(campus[1])}곳</span></p><div class="tiles">${campus[2].map(([k, name]) => logoTile(k, name)).join('')}</div></div>
`, 'univ4'));

// 05 WAVE OF GSC
pages.push(page(5, '대표 사례 01 WAVE OF GSC', `
  <div class="sec">
    <div class="sec-t">
      <p class="kick"><b>대표 사례 01 외국인 유학생 창업</b></p>
      <h2>WAVE OF GSC<br><span class="sub">인바운드 창업활성화 포럼</span></h2>
      <p class="lead">창업진흥원 글로벌스타트업센터(GSC)의 외국인 창업 활성화 행사를 기르가 단독으로 기획·모객·운영했습니다. 외국인 대학생과 노마드 워커가 한국 창업 생태계를 처음 만나는 자리였습니다.</p>
      <ol class="cases">
        <li><h3>2026.09.16 · 서울</h3><p class="cd"><b>80명</b> · 외국인 유학생·창업가</p></li>
        <li><h3>연사 · 방송인 타일러 라쉬</h3><p class="cm">한국 스타트업의 글로벌화와 외국인 창업 시스템을 주제로 강연</p></li>
        <li><h3>프로그램</h3><p class="cm">강연 → 창업 문제풀이 세션 → 설명회·질의 → 1:1 개별 상담</p></li>
        <li><h3>운영</h3><p class="cm">온라인 모집 페이지 개설, QR 체크인, 다국어 현장 운영, 결과 보고</p></li>
      </ol>
    </div>
    <div class="sec-ph two"><figure class="ph-a"><img src="${img('group')}" alt=""><figcaption>WAVE OF GSC 현장</figcaption></figure><figure class="ph-b"><img src="${img('hero')}" alt=""><figcaption>외국인 참가자 네트워킹</figcaption></figure></div>
  </div>
`, 'sector'));

// 06 연세 INVEST FORUM + 대덕대 한-베 경진대회
pages.push(page(6, '대표 사례 02 대학 창업·글로벌 인재', `
  <div class="sec">
    <div class="sec-t">
      <p class="kick"><b>대표 사례 02 앵커사업단 연계</b></p>
      <h2>투자 포럼부터<br>해외 현지 경진대회까지</h2>
      <ol class="cases">
        <li><h3>2026 연세 미래 INVEST FORUM</h3><p class="cm">2026.11.18 · 연세대학교 미래캠퍼스 컨버전스홀 · 2026 WAVE STARTUP FESTA</p><p class="cm">교육부 · 연세대 미래기술지주회사 · 미래산학협력단 · 미래캠퍼스 앵커사업단</p><p class="cd"><b>200명</b> · 1부 기술지주 설명회, 2부 IR데이(스타트업 6개사 · 투자사 8곳) · 투자상담</p></li>
        <li><h3>2026 한-베 글로벌 청년 이노베이션 마케터즈 경진대회</h3><p class="cm">2026.11.30–12.04 (4박 5일) · 베트남 호치민 · 대전권대학 산학협의체 주최 · 대덕대학교 앵커사업단 주관</p><p class="cd"><b>한국 10개교 + 호치민경제대(UEH)</b> · 대전 기업의 베트남 현지 마케팅 전략 도출, 한-베 학생 팀 활동·기업 멘토링, 현지 기업 탐방, 산학협력 MOU</p><p class="cm">참여: 건양대 · 국립한밭대 · 대덕대 · 대전과학기술대 · 대전대 · 대전보건대 · 목원대 · 배재대 · 우송대 · 한남대</p></li>
      </ol>
    </div>
    <div class="sec-ph two poster"><figure class="ph-a"><img src="${uimg('yonsei-poster')}" alt=""><figcaption>2026 미래 INVEST FORUM 포스터</figcaption></figure><figure class="ph-b"><img src="${img('forum')}" alt=""><figcaption>IR데이 현장</figcaption></figure></div>
  </div>
`, 'sector'));

// 07 판로개척·해외 IR·기업 연계·채용
pages.push(page(7, '대표 사례 03 글로벌 진출·기업 연계', `
  ${head('대표 사례 03', '학생과 기업을 해외 시장·기업 현장과 잇습니다', '앵커 체계가 강조하는 Born Global 창업과 취업 연계를 대학·창업 지원기관과 함께 운영했습니다.')}
  <div class="grid4">
    <div class="gc"><img src="${uimg('tashkent')}" alt=""><div><p class="kick"><b>해외 현지 IR</b></p><h3>Korea Startup IR Day · KOR-UZ Ignite</h3><p class="cm">대전창조경제혁신센터 · 2026.11.17 · 우즈베키스탄 타슈켄트 · 50명</p></div></div>
    <div class="gc"><img src="${uimg('amore')}" alt="" style="object-position:center 70%"><div><p class="kick"><b>기업 연계 · 직무역량</b></p><h3>경희대학교 × 아모레퍼시픽 글로벌 직무역량 강화 워크숍</h3><p class="cm">경희대학교 · 2026.11.06 · 아모레퍼시픽 본사 탐방</p></div></div>
    <div class="gc"><img src="${uimg('bufs')}" alt=""><div><p class="kick"><b>유학생 채용</b></p><h3>외국인 유학생 채용박람회</h3><p class="cm">2025.11.28 · 부산외국어대학교 · 중소벤처기업부 주최, 중소벤처기업진흥공단·부산외대·경성대 주관</p></div></div>
    <div class="gc txt"><div><p class="kick"><b>해외 판로개척</b></p><h3>맞춤형 기업지원 ALL SET 판로개척 대행</h3><p class="cm">배재대학교 산학협력단(베트남) · 한밭대학교 산학협력단 · 2026.11.30</p><p class="big">각 50개사</p><p class="cm">대학이 지원하는 기업의 해외 판로개척을 대행했습니다.</p></div></div>
  </div>
`));

// 08 유학생 로컬 정주 프로그램 (Better里, MBC 방영)
pages.push(page(8, '대표 사례 04 유학생 로컬 정주 프로그램', `
  <div class="sec">
    <div class="sec-t">
      <p class="kick"><b>대표 사례 04 지역 정주</b></p>
      <h2>외국인 유학생,<br>지역을 '내 동네'로 만나다</h2>
      <p class="lead">유학생이 졸업 뒤에도 한국에 머물 이유를 현장에서 만듭니다. 한국관광공사 Better里 로컬 프로그램과 서울과학기술대학교 ANCHOR 취업 및 정주 캠프를 운영했습니다.</p>
      <ol class="cases">
        <li><h3>한국관광공사 Better里 · 3년 연속 수행</h3><p class="cd"><b>480명</b> · 누적 참가 28개국 · MBC 「오늘N」 방영(김제)</p></li>
        <li><h3>서울과학기술대학교 ANCHOR 취업 및 정주 캠프 · 강릉 1박 2일</h3><p class="cm">2026.11.27–28 · 국내 취업 특강(대표 직접 강연)과 비자 특강, 숙소·버스·보험·식사·체험, 전 일정 인솔까지 기르가 맡았습니다.</p></li>
        <li><h3>참여자 반응 (Better里)</h3><p class="cd"><b>92.2%</b> 평균 만족도 · 재참여율 최대 35%</p></li>
        <li><h3>대학 연계 포인트</h3><p class="cm">유학생의 지역 정주 경험을 만들고, 지역 기업·지자체와 연결하는 앵커사업단 정주 과제와 바로 이어집니다.</p></li>
      </ol>
    </div>
    <div class="sec-ph four"><figure class="ph-a"><img src="${uimg('anchor-camp')}" alt="" style="object-position:center 60%"><figcaption>ANCHOR 취업 및 정주 캠프 · 강릉 선교장</figcaption></figure><figure class="ph-d"><img src="${uimg('gangneung')}" alt="" style="object-position:center 62%"><figcaption>ANCHOR 취업 및 정주 캠프 · 강릉</figcaption></figure><figure class="ph-b"><img src="${uimg('mbc-1')}" alt=""><figcaption>MBC 「오늘N」 · 김제</figcaption></figure><figure class="ph-c"><img src="${uimg('mbc-2')}" alt=""><figcaption>MBC 「오늘N」 · 김제</figcaption></figure></div>
  </div>
`, 'sector'));

// 08 제안 가능한 프로그램
const PROGRAMS = [
  ['A', '해외 현지 경진대회 · 유학생 유치설명회', '해외 대학과 공동 운영하는 경진대회·설명회, 재학생 유학생 연사, 지역 정주 정보 연계', '한-베 글로벌 청년 이노베이션 마케터즈(호치민)'],
  ['B', '유학생·대학생 창업 경진대회 · 해커톤 · IR 데이', '팀 빌딩부터 멘토링, 발표·심사, 투자사·기업 매칭까지. OASIS 등 창업 비자 제도 안내 세션 결합 가능', 'WAVE OF GSC · 연세 INVEST FORUM · 연세대·고려대 연합 해커톤(팀장 경력)'],
  ['C', '해외 판로개척 · Born Global 프로그램', '대학 지원 기업의 해외 바이어 매칭, 현지 IR·쇼케이스, 해외 진출 대행', 'ALL SET 판로개척(배재대·한밭대) · 타슈켄트 IR'],
  ['D', '기업탐방 · 직무역량 워크숍', '유학생 대상 국내 기업 현장 방문, 직무 특강, 채용 연계 네트워킹', '경희대 × 아모레퍼시픽 · 부산외대 유학생 채용박람회'],
  ['E', '지역 정주 체험 · 로컬 프로그램', '유학생이 지역을 직접 경험하는 1일·1박 프로그램, 지역 기업·지자체 연계', 'Better里 유학생 로컬 프로그램(MBC 「오늘N」 방영) · 서울과기대 ANCHOR 취업 및 정주 캠프 · 철원군 실증 6회'],
  ['F', '글로벌 밋업 · 유학생 네트워킹', '유학생·창업가·기업 실무자가 만나는 밋업, 동문·선후배 연결', 'WAVE OF GSC · 서울드래곤시티 글로벌 밋업'],
];
pages.push(page(9, '제안 가능한 프로그램', `
  ${head('제안 가능한 프로그램', '사업단 과제에 맞춰 제안하는<br>여섯 가지 프로그램', '단독 행사로도, 연간 프로그램으로도 운영할 수 있습니다. 모든 프로그램은 기획·모객·다국어 운영·결과 보고와 정산까지 포함합니다.')}
  <div class="progs">${PROGRAMS.map(([k, n, d, r]) => `<div><p class="pk">${k}</p><div><h3>${n}</h3><p>${d}</p><p class="ref">수행 경험 · ${r}</p></div></div>`).join('')}</div>
`, 'progpg'));

// 10 취업·창업 교육 · 부트캠프 · 해커톤
const FORMATS = [
  ['1 DAY', '데일리 특강 · 워크숍', '3~6시간', [
    ['특강', '취업 또는 창업 주제 핵심 강의'],
    ['실습', '이력서 초안, 사업 아이디어 시트 작성'],
    ['상담', '1:1 개별 상담, 다음 단계 안내']],
    '이력서 초안 · 아이디어 시트 · 만족도 조사',
    '서울과기대 ANCHOR 취업 및 정주 캠프 취업 특강(대표 직접 강연) · 단국대 창업지원단 교양 강의'],
  ['1 WEEK', '5일 부트캠프', '취업 트랙 · 창업 트랙', [
    ['1일차', '역량 진단, 팀 빌딩'],
    ['2~3일차', '취업: 한국형 이력서·면접 / 창업: 고객 검증·비즈니스 모델'],
    ['4일차', '기업 탐방, 현직자·창업가 멘토링'],
    ['5일차', '모의면접 또는 데모데이, 수료식']],
    '포트폴리오 · 피치덱 · 수료증 · 사전·사후 역량 진단',
    '용산·노원여성인력개발센터 AI·콘텐츠 마케팅 전문교육과정 강의 · 경희대×아모레퍼시픽 워크숍'],
  ['3 DAYS', 'IT 해커톤', '유학생·내국인 혼합 팀', [
    ['1일차', '기업·지역 과제 발표, 문제 정의, 팀 빌딩'],
    ['2일차', '개발 집중, 기획·디자인·개발 멘토링'],
    ['3일차', '데모·심사·시상, 투자사·기업 연결']],
    'MVP 프로토타입 · 발표 자료 · 심사 결과',
    '연세대·고려대 연합 해커톤 기획·운영(MICE 팀장) · 풀스택 개발 팀장 기술 멘토링'],
];
pages.push(page(10, '취업·창업 교육 프로그램', `
  ${head('교육 프로그램', '취업 교육, 창업 교육,<br>하루부터 일주일까지 맡습니다', '1일 특강부터 5일 부트캠프, 3일 IT 해커톤까지 사업단 일정과 예산에 맞춰 운영합니다. 교육 기획, 강사 섭외, 모객, 장소·숙박, 결과 보고까지 기르가 진행합니다.')}
  <div class="fmt">${FORMATS.map(([en, n, sub, rows, out, ref]) => `<div>
    <p class="fe">${en}</p><h3>${n}</h3><p class="fs">${sub}</p>
    <dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <p class="fo"><b>결과물</b>${out}</p>
    <p class="fr"><b>수행 근거</b>${ref}</p>
  </div>`).join('')}</div>
  <div class="trk">
    <div><b>취업 교육</b><span>한국 취업 시장과 비자(E-7 등) 이해 · 한국형 이력서·자기소개서 · 모의면접 · 기업 탐방 · 채용 연계</span></div>
    <div><b>창업 교육</b><span>아이디어 검증 · 비즈니스 모델 · AI 활용 마케팅 · 피칭·IR · 창업비자(D-8-4)·OASIS 안내</span></div>
  </div>
`, 'edupg'));

// 11 사업단 기대효과
const EFFECTS = [
  ['01', '성과지표 증빙이 바로 나옵니다', '참여 인원, 출석·수료율, 만족도, 사전·사후 역량 변화, 취·창업 연계 건수를 정리한 결과보고서를 드립니다. 연차 평가 자료로 바로 쓸 수 있습니다.'],
  ['02', '유학생 취업·정주 성과로 이어집니다', '교육에서 끝나지 않고 기업 탐방, 현직자 멘토링, 채용 연계까지 이어집니다. 앵커사업단의 지역 취업·정주 과제에 직접 연결됩니다.'],
  ['03', '창업 파이프라인이 생깁니다', '부트캠프와 해커톤에서 나온 팀을 창업동아리, 예비창업 지원, IR 데이로 연결합니다. Born Global 창업 기업 발굴의 첫 단계가 됩니다.'],
  ['04', '지역 기업과의 산학 연결', '지역 기업이 해커톤 과제를 내고, 멘토와 심사위원으로 참여하고, 탐방 현장을 엽니다. 기업 참여가 산학협력 실적으로 남습니다.'],
  ['05', '담당자 행정 부담이 줄어듭니다', '강사 섭외, 모객, 장소·숙박·버스·보험, 정산 증빙, 결과 보고를 한 번의 계약으로 맡깁니다. 담당자는 성과 관리에만 집중하면 됩니다.'],
  ['06', '대학 홍보와 유학생 유치', '현장 사진·영상과 다국어 SNS 콘텐츠를 함께 제작합니다. 기르 프로그램이 MBC 「오늘N」에 방영된 것처럼 대외 홍보 소재로도 쓰입니다.'],
];
pages.push(page(11, '사업단 기대효과', `
  ${head('기대효과', '사업단이 얻는 것은<br>행사가 아니라 성과입니다', '취업 교육, 창업 교육, 해커톤을 기르와 함께 운영하면 사업단 과제와 평가 지표에 바로 연결되는 결과가 남습니다.')}
  <div class="eff">${EFFECTS.map(([n, h, d]) => `<div><p class="pn">${n}</p><h3>${h}</h3><p>${d}</p></div>`).join('')}</div>
  <div class="need"><b>결과 보고 패키지</b><span>참가자 명단·출석부 · 사전·사후 설문과 분석 · 사진·영상 기록 · 성과 요약 보고서 · 정산 증빙 서류</span></div>
`, 'effpg'));

// 09 운영 역량
pages.push(page(12, '기르의 운영 역량', `
  ${head('운영 역량', '외국인 학생을 모으고,<br>끝까지 몰입하게 만듭니다', t.tmP)}
  <div class="caps">
    <div><p class="n">1.9<small>만</small></p><p class="nt">외국인 커뮤니티</p><p class="ns">자체 채널 기반 타깃 모객</p></div>
    <div><p class="n">18.3<small>%</small></p><p class="nt">유학생회 협력 전환율</p><p class="ns">자체 채널 8.2% 대비 2배 이상</p></div>
    <div><p class="n">${Number(campus[1])}<small>곳</small></p><p class="nt">함께한 대학</p><p class="ns">국제처·유학생회 네트워크</p></div>
    <div><p class="n">5<small>개 언어</small></p><p class="nt">현장 운영</p><p class="ns">한·영·중·일·말레이</p></div>
  </div>
  <div class="leads">${t.team.filter((_, i) => [0, 2, 3, 5].includes(i)).map(([r, c, d]) => `<div class="ld"><p class="kick"><b>${r}</b></p><h3>${c}</h3><p>${d}</p></div>`).join('')}</div>
`, 'teampg'));

// 10 뒤표지
pages.push(`<section class="pg back">
  <div class="bk-logo" aria-hidden="true">GIRR<span class="acc">/</span></div>
  <div class="cv-top"><span>UNIVERSITY PORTFOLIO 2026</span><span>${pad(TOTAL)} / ${pad(TOTAL)}</span></div>
  <div class="bk">
    <h2>대학의 다음 성과지표,<br>기르가 현장에서 함께 만들겠습니다.</h2>
    <div class="bk-g">
      <dl>
        <div><dt>이메일</dt><dd>girr.official@gmail.com</dd></div>
        <div><dt>홈페이지</dt><dd>www.girr.co.kr</dd></div>
        <div><dt>인스타그램</dt><dd>@girr_official_</dd></div>
        <div><dt>주소</dt><dd>${t.addr}</dd></div>
      </dl>
      <div class="aud">${[
        ['앵커사업단', '유학생 유치·정주, 창업 육성, 지역 연계 프로그램'],
        ['산학협력단', '판로개척 대행, 기업 매칭, IR·쇼케이스'],
        ['국제처 · 창업지원단', '유학생 행사, 창업 경진대회·해커톤, 기업탐방'],
      ].map(([h, d]) => `<div><b>${h}</b><span>${d}</span></div>`).join('')}</div>
    </div>
    <p class="cv-co">주식회사 기르 (GIRR Inc.) · 대표이사 이미현 · 사업자등록번호 406-81-07423</p>
  </div>
</section>`);

const extra = `
.srcl{margin-top:auto;padding:10px 0 12px;font-size:12.5px;color:var(--mute);line-height:1.5}
.pol{display:grid;grid-template-columns:1fr 1fr;gap:0 36px;border-top:2px solid var(--ink)}
.pol.two2{grid-template-columns:repeat(3,1fr);margin-top:18px}
.pol>div{padding:12px 0 13px;border-bottom:1px solid var(--line)}
.pn{font-family:'Space Grotesk',sans-serif;font-weight:700;color:var(--acc);font-size:18px}
.pol h3{font-size:18.5px;font-weight:800;margin-top:2px}
.pol p:last-child{font-size:14.7px;color:var(--mute);line-height:1.6;margin-top:3px}
.need{margin-top:16px;padding:14px 18px;background:var(--soft);display:flex;gap:18px;align-items:baseline;font-size:15.7px}
.need b{color:var(--acc);white-space:nowrap}.need em{font-style:normal;font-weight:800}
.nums3{display:grid;grid-template-columns:repeat(3,1fr);border-top:2px solid var(--ink);border-bottom:1px solid var(--line)}
.nums3>div{padding:12px 18px 14px 0}
.nums3 .n,.caps .n{font-family:'Space Grotesk',sans-serif;font-size:46px;font-weight:700;letter-spacing:-.04em;line-height:1.05}
.nums3>div:first-child .n,.caps>div:first-child .n{color:var(--acc)}
.nums3 small,.caps small{font-family:'Pretendard Variable';font-size:20px;font-weight:700;margin-left:3px}
.univ4 .hd{margin-bottom:16px}
.ev.uv .x{color:var(--mute);font-size:14px;width:200px}
.ev.uv td{height:30px;padding-top:4px;padding-bottom:4px}
.ev.uv .c{width:250px}
.campus{display:flex;margin-top:10px;padding-top:10px;border-top:1px solid var(--line)}
.campus .lg{width:118px;height:46px}
.campus .tiles{gap:6px}
.sub{font-size:22px;font-weight:700;color:var(--mute);letter-spacing:-.02em}
.note2{margin-top:14px;font-size:15px;font-weight:700}
.cards3{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-bottom:22px}
.cards3>div{border-top:2px solid var(--ink);padding-top:14px;display:flex;flex-direction:column}
.cards3 h3{margin-top:4px;font-size:19px;font-weight:800;line-height:1.4}
.cards3 .big{margin-top:14px;padding-top:14px;border-top:1px solid var(--line);font-family:'Space Grotesk','Pretendard Variable',sans-serif;font-size:40px;font-weight:700;color:var(--acc);letter-spacing:-.03em}
.cards3 p:last-child{font-size:15.5px;color:var(--mute);margin-top:6px;line-height:1.6}
.grid4{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:16px 24px;flex:1;min-height:0;margin-bottom:20px}
.gc{display:grid;grid-template-columns:1fr 1fr;gap:14px;min-height:0;border-top:2px solid var(--ink);padding-top:10px}
.gc img{width:100%;height:100%;object-fit:cover;min-height:0}
.gc h3{font-size:17px;font-weight:800;line-height:1.4;margin-top:2px}
.gc.txt{grid-template-columns:1fr}
.gc .big{font-family:'Space Grotesk','Pretendard Variable',sans-serif;font-size:34px;font-weight:700;color:var(--acc);margin:8px 0 2px}
.sec-ph.poster{grid-template-columns:.72fr 1fr}
.sec-ph.poster .ph-a img{object-fit:contain;background:#1b2a55}
.sec-ph.four{grid-template-rows:1fr 1fr}.sec-ph.four .ph-a{grid-column:auto}
.sec-ph.vert{grid-template-columns:1fr;grid-template-rows:1fr 1fr}
.flow{margin-top:8px;padding:16px 20px;background:var(--soft);display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.flow b{display:block;color:var(--acc);font-size:15px}.flow span{font-size:14.5px;color:var(--mute)}
.progpg .hd{margin-bottom:16px}
.fmt{display:grid;grid-template-columns:repeat(3,1fr);gap:0 28px;border-top:2px solid var(--ink)}
.fmt>div{padding:12px 0 0;display:flex;flex-direction:column}
.fe{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:15px;color:var(--acc);letter-spacing:.04em}
.fmt h3{font-size:21px;font-weight:800;margin-top:2px}
.fs{font-size:14px;color:var(--mute);margin-top:1px}
.fmt dl{margin-top:9px;border-top:1px solid var(--line)}
.fmt dl>div{display:grid;grid-template-columns:62px 1fr;gap:8px;padding:6px 0;border-bottom:1px solid var(--line);font-size:14.2px;line-height:1.5}
.fmt dt{font-weight:700}.fmt dd{color:var(--mute)}
.fo,.fr{font-size:13.6px;line-height:1.5;margin-top:8px}.fo b,.fr b{display:block;font-size:12.6px;color:var(--acc);font-weight:700}
.fr{color:var(--mute)}
.trk{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}
.trk>div{background:var(--soft);padding:11px 16px;font-size:14.4px;line-height:1.55}
.trk b{display:block;font-size:15.5px;font-weight:800;color:var(--acc)}
.eff{display:grid;grid-template-columns:repeat(3,1fr);gap:0 30px;border-top:2px solid var(--ink)}
.eff>div{padding:12px 0 14px;border-bottom:1px solid var(--line)}
.eff h3{font-size:18.5px;font-weight:800;margin-top:2px}
.eff p:last-child{font-size:14.6px;color:var(--mute);line-height:1.6;margin-top:4px}
.progs{display:grid;grid-template-columns:1fr 1fr;gap:0 34px;border-top:2px solid var(--ink)}
.progs>div{display:grid;grid-template-columns:40px 1fr;padding:11px 0 12px;border-bottom:1px solid var(--line)}
.pk{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:24px;color:var(--acc);line-height:1.1}
.progs h3{font-size:18px;font-weight:800}
.progs p{font-size:14.2px;color:var(--mute);line-height:1.55;margin-top:2px}
.progs .ref{color:var(--ink);font-weight:600;font-size:13.5px;margin-top:5px}
.caps{display:grid;grid-template-columns:repeat(4,1fr);border-top:2px solid var(--ink);border-bottom:1px solid var(--line);margin-bottom:12px}
.caps>div{padding:10px 18px 12px 0}
.teampg .ld:last-child{grid-column:auto}
`;
const css = require('./brochure-style.js')(f) + extra;
const html = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>주식회사 기르 대학 협력 포트폴리오 2026</title><style>${css}</style></head><body>${pages.join('\n')}</body></html>`;

(async () => {
  const { chromium } = require('playwright');
  const tmp = path.join(ROOT, 'tools', '.portfolio.html');
  fs.writeFileSync(tmp, html);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1123, height: 794 } });
  await p.goto('file://' + tmp, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  if (process.env.SHOTS) {
    const els = await p.$$('.pg');
    for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(process.env.SHOTS, `u${pad(i + 1)}.png`) });
  }
  await p.pdf({ path: OUT, width: '297mm', height: '210mm', printBackground: true, preferCSSPageSize: true });
  await b.close();
  fs.unlinkSync(tmp);
  console.log('wrote', path.relative(ROOT, OUT));
})();
