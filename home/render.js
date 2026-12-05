// 홈페이지(한국어 기본 / 영문) 생성기. build.js 가 dist/index.html(한국어), dist/en/index.html(영문)로 씁니다.
'use strict';
const fs = require('fs');
const path = require('path');

const SITE = 'https://www.girr.co.kr';
const IMG = JSON.parse(fs.readFileSync(path.join(__dirname, 'images.json'), 'utf8'));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// 반응형 사진: /img/home/<key>-<w>.webp
// 파트너 로고 (static/img/logos/<key>.webp, 면적 기준으로 시각적 크기 맞춤)
const LOGOS = require('./logos.json');
const LOGO = require('./logo.js');
function logo(key, name, dup) {
  const m = LOGOS[key];
  if (!m) return `<span class="lg lg-t"${dup ? ' aria-hidden="true"' : ''}>${name}</span>`;
  const ar = m[0] / m[1];
  let h = Math.sqrt(3800 / ar); let w = ar * h;
  if (h > 62) { h = 62; w = ar * h; }
  if (w > 158) { w = 158; h = w / ar; }
  return `<span class="lg"><img src="/img/logos/${key}.webp" width="${Math.round(w)}" height="${Math.round(h)}" style="width:${Math.round(w)}px;height:${Math.round(h)}px" alt="${dup ? '' : name}" loading="lazy" decoding="async"></span>`;
}

function pic(key, alt, { sizes = '(max-width: 900px) 100vw, 50vw', cls = '', eager = false, style = '' } = {}) {
  const m = IMG[key];
  if (!m) throw new Error('사진 없음: ' + key);
  const srcset = m.w.map(w => `/img/home/${key}-${w}.webp ${w}w`).join(', ');
  const def = m.w.find(w => w >= 1200) || m.w[m.w.length - 1];
  return `<img src="/img/home/${key}-${def}.webp" srcset="${srcset}" sizes="${sizes}" width="${m.width}" height="${m.height}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}${cls ? ` class="${cls}"` : ''}${style ? ` style="${style}"` : ''}>`;
}

const LINKS = {
  instagram: 'https://www.instagram.com/girr_official_/',
  kogemcon: 'https://kojaemcon.vercel.app',
  press: [
    'https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=03322646642301104',
    'https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=04372246642337512',
    'https://plus.hankyung.com/apps/newsinside.view?aid=202510304327d&category=&sns=y',
    'https://www.newsis.com/view/NISX20260429_0003611932',
    'https://news.mtn.co.kr/news-detail/2026082411273484165',
    'https://www.venturesquare.net/1114724/',
    'https://www.ajunews.com/view/20261111083301934',
    'https://view.asiae.co.kr/article/2026111108532576038',
    'https://www.asiatoday.co.kr/kn/view.php?key=20261111010004189',
    'https://www.gukjenews.com/news/articleView.html?idxno=3748953',
    'https://www.pinpointnews.co.kr/news/articleView.html?idxno=502934',
    'https://www.discoverynews.kr/news/articleView.html?idxno=1106419',
    'https://www.traveldaily.co.kr/news/articleView.html?idxno=72658',
    'https://www.sukbakmagazine.com/news/articleView.html?idxno=69945',
  ],
};
// 검색엔진용 회사 정보(홈·인사이트 공통). 이름·로고·채널을 한곳에서 관리해 '기르' 브랜드 신호를 통일한다.
const ORG = {
  '@type': 'Organization', '@id': SITE + '/#organization', name: '주식회사 기르', alternateName: ['기르', 'GIRR', '기르 GIRR', 'GIRR Inc.', 'Girr'],
  url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/img/girr-logo-512.png', width: 512, height: 512 }, image: SITE + '/og.jpg', email: 'girr.official@gmail.com',
  description: '함성과 박수가 가득한 울림있는 글로벌 행사 파트너. MICE·공공행사 운영, 외국인 모객, 지역 연계 로컬 투어.',
  address: { '@type': 'PostalAddress', streetAddress: '테헤란로114길 20, 6층', addressLocality: '강남구', addressRegion: '서울특별시', addressCountry: 'KR' },
  foundingDate: '2025-08-05', founder: { '@type': 'Person', name: '이미현', alternateName: ['Lee Mihyun', 'Sophia Lee'] },
  sameAs: [LINKS.instagram, 'https://www.tiktok.com/@girr.official', LINKS.kogemcon],
};


// 행사 실적 (공통 데이터)
const EVENTS = [
  { cat: 'univ', date: '2026.11.30', img: '', scale: '50', unit: 'co' },
  { cat: 'univ', date: '2026.11.30', img: '', scale: '50', unit: 'co' },
  { cat: 'univ', date: '2026.11.30–12.04', img: '', scale: '200' },
  { cat: 'gov', date: '2026.11–12', img: 'cheorwon', scale: '200' },
  { cat: 'univ', date: '2026.11.27–28', img: '', scale: '' },
  { cat: 'univ', date: '2026.11.18', img: 'forum', scale: '200' },
  { cat: 'startup', date: '2026.11.17', img: '', scale: '50' },
  { cat: 'univ', date: '2026.11.06', img: '', scale: '' },
  { cat: 'gov', date: '2026.09–10', img: '', scale: '' },
  { cat: 'startup', date: '2026.09.16', img: 'group', scale: '80' },
  { cat: 'gov', date: '2026.06.04–07', img: 'booth', scale: '5,300' },
  { cat: 'gov', date: '2026.05.05', img: 'kids', scale: '25,000' },
  { cat: 'gov', date: '2026.04.17–19', img: 'expo', scale: '2,100' },
  { cat: 'gov', date: '2026.03.19–22', img: 'naenara', scale: '3,500' },
  { cat: 'univ', date: '2025.11.28', img: '', scale: '' },
  { cat: 'biz', date: '2025.09.18', img: 'dragon', scale: '100+' },
  { cat: 'gov', date: '2025.09.11–12', img: 'jobs', scale: '200' },
  { cat: 'gov', date: '2025.09.03', img: 'gender', scale: '500' },
  { cat: 'gov', date: '2025.06.10', img: 'social', scale: '600' },
  { cat: 'gov', date: '2024.10–2026', img: '', scale: '480' },
];

const T = {
  en: {
    lang: 'en', locale: 'en_US', path: '/en/',
    title: 'GIRR | Global Event Partner — MICE, International Audience & Local Tours in Korea',
    desc: 'GIRR is a Seoul-based global event partner. MICE and public events, international audience recruitment from a 19K foreign-resident community, multilingual operations and regional local tours — with one team.',
    skip: 'Skip to content',
    top: 'Now planning the 2027 season — public, hotel & brand events', kst: 'Seoul · KST',
    tagline: 'Global event partner',
    nav: [['#work', 'Work'], ['#services', 'Services'], ['#strengths', 'Strengths'], ['#about', 'About'], ['/insights/', 'Insights'], ['/careers.html', 'Careers']],
    menu: 'Menu', cta: 'Start a project',
    eyebrow: 'MICE &amp; global events · Seoul, since 2025',
    h1: ['Cheers.', 'Applause.', 'Resonance'],
    heroP: 'The global event partner that fills every room with cheers and applause — <span class="mut">concept, international audience, multilingual operations and the final report, with one team.</span>',
    profileBtn: 'Company profile',
    meta: [['Est.', 'Aug 2025'], ['Delivered', '120 events'], ['In one room', '28 nationalities']],
    scroll: 'Scroll',
    featured: 'Highlights', featuredT: 'Event highlights · 2025–2026', reelAlt: 'Montage of GIRR forums, public festivals, expo booths, global meetups and university programs',
    heroAlt: 'International participants at the WAVE OF GSC Global Meetup with Tyler Rasch',
    marquee: ['MICE', 'Global meetup', 'Expo booth', 'Public event', 'Forum', 'Local tour'],
    numEy: '(00) GIRR in numbers', numH: 'Fifteen months.<br><span class="out">No pause.</span>',
    numP: 'Since incorporating in August 2025 we have run public ceremonies, expos, forums, global meetups and regional tour pilots back to back.',
    stats: [
      { k: 'Events', n: 120, u: '', t: 'Events delivered', s: '2025–2026, in one year', h: 120, a: true },
      { k: 'KTO', n: 3, u: 'yrs', t: 'Better里 official operator', s: 'Korea Tourism Organization, three years running', h: 56 },
      { k: 'Community', n: 19, u: 'K', t: 'Instagram followers', s: 'Our own foreign-resident community', h: 96 },
      { k: 'Reach', n: 28, u: '', t: 'Nationalities', s: 'At a single global meetup', h: 76 },
    ],
    workEy: '(01) Track record', workH: 'Different scale.<br>Same standard<span class="dot">.</span>',
    filters: [['all', 'All'], ['gov', 'Public sector &amp; local gov'], ['univ', 'Universities &amp; anchor projects'], ['startup', 'Startup &amp; business support'], ['biz', 'Hotels &amp; brands']],
    filterLabel: 'Filter events',
    cols: ['No.', 'Date', 'Event', 'Client', 'Attendance'], pax: 'pax', coUnit: 'companies',
    ev: [
      ['ALL SET Market Expansion Program (Vietnam)', 'Pai Chai University Industry-Academic Cooperation Foundation'],
      ['ALL SET Market Expansion Program', 'Hanbat National University Industry-Academic Cooperation Foundation'],
      ['2026 Korea–Vietnam Global Youth Innovation Marketers Competition (Ho Chi Minh City, 5 days)', 'Daejeon University-Industry Council · run by Daeduk University Anchor Project Group'],
      ['2026 Inbound Local Tourism Pilot, Cheorwon (6 tours)', 'Cheorwon County Office'],
      ['ANCHOR Employment &amp; Settlement Camp, Nov 2026 — Gangneung, 2 days', 'Seoul National University of Science and Technology'],
      ['2026 Yonsei Future INVEST FORUM', 'Yonsei Future Technology Holdings · Mirae Campus Anchor Project'],
      ['Korea Startup IR Day &amp; KOR-UZ Ignite — Tashkent, Uzbekistan', 'Daejeon Center for Creative Economy &amp; Innovation'],
      ['Kyung Hee × Amorepacific Global Career Workshop', 'Kyung Hee University'],
      ['Night Tourism Pilot, Cheorwon', 'Gangwon Center for Creative Economy &amp; Innovation'],
      ['WAVE OF GSC Global Meetup', 'Global Startup Center (KISED)'],
      ['41st Seoul International Tourism Fair — Incheon Pavilion', 'SITF Organizing Committee'],
      ['104th Children’s Day Celebration', 'Incheon Metropolitan City'],
      ['6th Korea Festival Expo — Incheon Pavilion', 'Korea Local Newspaper Association'],
      ['23rd Naenara Travel Fair — Incheon Pavilion', 'Ministry of Culture, Sports and Tourism'],
      ['International Student Job Fair', 'Busan Univ. of Foreign Studies · Kyungsung Univ. (Ministry of SMEs and Startups)'],
      ['GIRR × Seoul Dragon City Global Meetup', 'Seoul Dragon City Hotel'],
      ['2nd Korea Jobs Forum 2025', 'Incheon Metropolitan City'],
      ['Incheon Gender Equality Day Ceremony', 'Incheon Metropolitan City'],
      ['10th Anniversary, Community Social Security Council', 'Incheon Metropolitan City'],
      ['Better里 local program for international students (Jecheon, Danyang, Gimje; aired on MBC)', 'Korea Tourism Organization'],
    ],
    casesEy: 'Case files', allEvents: 'Talk to us about yours →',
    cases: [
      { img: 'forum', alt: 'Investor presentation at the Future INVEST FORUM, Yonsei University', big: '200 attendees', k: 'MICE · Investment forum · 2026.11', n: '2026 Yonsei Future INVEST FORUM', s: 'Yonsei Mirae Campus Anchor Project · 6 startups pitched to 8 investors', f: 'IR × investor matching · Plan, run, install' },
      { img: 'group', alt: 'Group photo of WAVE OF GSC Global Meetup participants', big: '80 attendees', k: 'MICE · Global meetup · 2026.09', n: 'WAVE OF GSC Global Meetup', s: 'Hosted by GSC under KISED · Delivered solely by GIRR', f: 'Talk by Tyler Rasch · Plan, audience, run' },
      { img: 'booth', alt: 'Lucky-ball event at the Incheon booth', big: 'Best Booth Award', a: true, k: 'Expo · Booth · 2026.06', n: 'Seoul International Tourism Fair — Incheon', s: '41st edition · SITF Organizing Committee', f: '5,300 visitors · 2-min average dwell' },
      { img: 'kids', alt: 'Families filling the Children’s Day venue', big: '25,000 · 2.5× forecast', k: 'Public · Festival · 2026.05', n: '104th Children’s Day Celebration', s: 'Hosted by Incheon Metropolitan City', f: 'Zero safety incidents · 60+ staff' },
      { img: 'dragon', alt: 'Rooftop global meetup at Seoul Dragon City', big: '28 nationalities', k: 'Private · Hotel meetup · 2025.09', n: 'GIRR × Seoul Dragon City Global Meetup', s: 'Seoul Dragon City Hotel, pocha34', f: 'KRW 5M+ same-day sales · 60+ posts' },
      { img: 'jobs', alt: 'Ballroom at the Korea Jobs Forum', big: '17 provinces', k: 'Public · MICE forum · 2025.09', n: '2nd Korea Jobs Forum 2025', s: 'Incheon · Korea Regional Employment Association', f: '200 people · 2 days · Student job fair' },
    ],
    pEy: '(02) Partner network', pH: 'From city halls<br>to <span class="acc">global brands</span>.', pP: 'Public institutions, hotels, brands and universities that trust us with their rooms.',
    partners: [
      ['Public', '10', [['kto','Korea Tourism Organization'],['incheon','Incheon Metropolitan City'],['danyang','Danyang County'],['jecheon','Jecheon City'],['gimje','Gimje City'],['kised','KISED'],['gsc','Global Startup Center'],['ccei-daejeon','Daejeon Center for Creative Economy &amp; Innovation'],['ccei-gangwon','Gangwon Center for Creative Economy &amp; Innovation'],['ccei-incheon','Incheon Center for Creative Economy &amp; Innovation']]],
      ['Hotels', '04', [['dragoncity','Seoul Dragon City'],['inspire','INSPIRE'],['paradise','Paradise'],['skypark','Hotel Skypark']]],
      ['Brands', '04', [['amorepacific','Amorepacific'],['paparecipe','Papa Recipe'],['egattoc','egattoc'],['elbeauty','EL Beauty &amp; Bio']]],
      ['Campus', '13', [['snu','Seoul National University'],['hanyang','Hanyang University'],['hufs','Hankuk University of Foreign Studies'],['sejong','Sejong University'],['dku','Dankook University'],['yonsei','Yonsei University'],['khu','Kyung Hee University'],['paichai','Pai Chai University'],['hanbat','Hanbat National University'],['daeduk','Daeduk University'],['','Seoul National University of Science and Technology'],['dongduk','Dongduk Women’s University'],['','International Student Council · 8 countries']]],
    ],
    sEy: '(03) What we do', sH: 'Whoever commissions it,<br>one team sees it through<span class="dot">.</span>', sP: 'Each kind of client needs a different event. We plan, recruit international participants, run the day in several languages and report back, shaped around the brief of each of four client groups.', sRef: 'Track record',
    services: [
      { k: 'Public sector · Local gov', t: 'Public events &amp; tourism pilots', d: 'Ceremonies, expo booths and forums through to regional tourism pilots for foreign visitors, with protocol, safety and settlement paperwork to public-tender standard.', tags: ['Ceremonies', 'Expo booths', 'Forums', 'Local tours'], ref: 'Incheon Children’s Day, 25,000 · Best Booth, Seoul Int’l Travel Fair · KTO Better里, 3 years' },
      { k: 'Universities · Anchor projects', t: 'Student jobs, startups &amp; settlement', d: 'Overseas competitions, career and startup training (one-day classes, five-day bootcamps), three-day IT hackathons, settlement camps and company visits — built around each project’s KPIs.', tags: ['Overseas competitions', 'Career &amp; startup training', 'IT hackathons', 'Settlement camps', 'Company visits'], ref: 'Daeduk HCMC competition · SeoulTech ANCHOR camp · Kyung Hee × Amorepacific' },
      { k: 'Startup &amp; business support', t: 'Investor IR, export &amp; global meetups', d: 'Startup IR days and investment forums, overseas market entry for supported companies and meetups for foreign founders — from planning through investor and buyer matching.', tags: ['IR days', 'Investment forums', 'Market entry', 'Global meetups'], ref: 'Yonsei Future INVEST FORUM · Tashkent IR · ALL SET · WAVE OF GSC' },
      { k: 'Hotels · Brands', t: 'International audiences &amp; brand events', d: 'Our 19K community and KOGEMCON bring in participants by nationality and interest; we then run hotel meetups and brand experiences.', tags: ['Audience recruitment', 'Hotel meetups', 'Brand experiences', 'KOGEMCON'], ref: 'Seoul Dragon City meetup, 28 nationalities · INSPIRE · Amorepacific' },
    ],
    eEy: '(04) MICE, end to end', eH: 'One contract.<br><span class="out">Plan to archive.</span>', eP: 'One point of contact. One point of accountability. Results loop back into the next plan.',
    stepWord: 'Step',
    steps: [['Plan &amp; design', 'Event identity, space and visual branding.'], ['International audience', 'Targeted recruitment from our own 19K community.'], ['Multilingual operations', 'Incident-free operations and protocol with EN · ZH · JA staff.'], ['Results archive', 'Data report and UGC amplification.']],
    loop: 'Results feed straight into the next event plan',
    ops: [['Risk management', 'Separate decision lines cut the chance of incidents at every stage.'], ['Parallel delivery', 'Independent decision lines let us run several events at once.'], ['Real-time improvement', 'Participant insights are analysed on site and applied immediately.']],
    rEy: '(05) Relational tourism', rH: 'Regions, meet foreigners.<br><span class="out">Found with data.</span>',
    rel: [['Hyper-local tours', '92.2%', 'Average satisfaction'], ['Hyper-local tours', '35%', 'Repeat participation (tours, max.)'], ['Audience marketing', '8.2%', 'Conversion on our own channels', true], ['Audience marketing', '18.3%', 'Conversion via student associations', true]],
    rNote: '* Measured on site at Korea Tourism Organization Better里 regional pilot tours.',
    rCap: 'Danyang · Better里 · Winter', rAlt: 'Foreign participants on a winter tour in Danyang',
    dEy: '(06) Differentiation &amp; safety', dH: 'Audience <span class="acc">and</span> safety.<br><span class="out">We own both.</span>',
    cmpCap: 'Core capabilities compared', cmpCols: ['Capability', 'Typical agency', 'GIRR'], yes: 'Yes',
    cmp: [['Expertise in Korea’s foreign residents', 'Partial'], ['Own recruitment channels &amp; platform', 'None'], ['In-house multilingual operations', 'Partial'], ['Understanding of public governance', 'Partial'], ['Data-driven results reports', 'Partial']],
    safeK: 'Safety record', safeT: '70,000 attendees. Zero incidents.',
    safety: [['Pre-event health check', 'Participant condition confirmed before the event.'], ['Multilingual safety manual', 'English, Chinese and Japanese guidance on site.'], ['24/7 emergency line', 'A live contact system throughout the event.'], ['Event liability insurance', 'Coverage for unexpected incidents.']],
    cEy: '(07) Our channels', cH: 'Agencies make events.<br><span class="acc">We bring the people.</span>', cP: 'Our own 19K community and booking platform recruit international participants directly — no paid media required.',
    ig: { k: 'Instagram', h: '@girr_official_', figs: [['19K', 'Followers'], ['84', 'Posts'], ['50K', 'Top poster views']], d: 'Tours, socials, conventions and event promotion — where Korea’s foreign-resident community meets GIRR first.', b: 'Open Instagram', alt: 'GIRR Instagram profile' },
    kg: { k: 'KOGEMCON', h: 'Event booking platform', tags: ['Party', 'Tour', 'Meetup', 'Language', 'Social', 'Culture'], d: 'Our own platform where foreign residents find, book and pay for events and tours in Korea — straight from our Instagram content.', b: 'Open KOGEMCON', alt: 'KOGEMCON app home screen' },
    tEy: '(08) Local tour · Oct 2024 — now', tH: 'Korea’s small towns,<br><span class="out">lived first-hand.</span>',
    tP: 'Korea Tourism Organization Better里 tours in Jecheon, Danyang and Gimje — cauldron tofu, kimchi-making, mission shopping and a local cooking contest. Residents meet foreigners, and the visit turns into local spending. 30–35 people per tour.',
    regions: [['Danyang', 'Better里 · 2024 · 2025', 'k'], ['Jecheon', 'Better里 · 2025', 'k'], ['Gimje', 'Better里 · 2026', 'a'], ['Cheorwon', 'Inbound pilot · 2026', ''], ['Buyeo', 'DJ–Chungnam Tourism · 2026', '']],
    tStats: [['480', 'Participants from 28 countries'], ['92.2%', 'Average satisfaction'], ['80+', 'Participant UGC per tour'], ['35%', 'Repeat participation (max.)'], ['50K', 'Views per poster (max.), no ads']],
    tours: [['gimje', 'Case 01', 'Better里 Gimje 2026', 'Mystery content tour for international students', 'Mystery tour participants in front of a modern building in Gimje'], ['cheorwon', 'Case 02', 'Cheorwon Pilot 2026', 'Inbound tourism pilot · Gangwon', 'Pilot tour participants at a market in Cheorwon'], ['gimje2', 'Case 03', 'Better里 Gimje 2026', 'Local experience tour for international students', 'Local experience tour participants in Gimje'], ['buyeo', 'Case 04', 'DJ–Chungnam Tourism 2026', 'Inbound tourism pilot · Buyeo', 'Participants at the BUYEO sculpture']],
    mEy: '(09) Mission', mH: 'We design the moment<br>a crowd <span class="acc">reacts out loud</span>.',
    mission: [['Cheers &amp; applause', 'We plan flow, stage and participation around the moment people clap and react.'], ['Resonance', 'On-site data and reviews confirm results — and shape the next event.'], ['Global', 'Multilingual staff and our community bring Koreans and foreigners into one room.'], ['Event partner', 'One team owns planning, audience, operations and the final report.']],
    coEy: '(10) Company', coH: 'A data-driven<br>global event company.',
    facts: [['Company', 'GIRR Inc. (주식회사 기르)'], ['Founded', 'August 5, 2025'], ['CEO', 'Lee Mihyun'], ['HQ', '6F, 20 Teheran-ro 114-gil, Gangnam-gu, Seoul'], ['Business', 'Exhibition, convention &amp; event agency / Domestic travel agency'], ['Platform', '<a class="ul" href="https://kojaemcon.vercel.app" target="_blank" rel="noopener">KOGEMCON ↗</a>']],
    tmEy: '(11) Leadership &amp; team', tmH: 'A fast, flexible<br><span class="out">team of specialists.</span>',
    tmP: 'Each lead owns one discipline — event planning, visual design, MICE, development, on-site operations and business support — and we recombine them quickly for every project. Every team member works in English, and our CEO works directly with overseas partners in English and Japanese.',
    ceoRole: 'Founder &amp; CEO', ceoName: 'Lee Mihyun', ceoAlt: 'Lee Mihyun, Founder and CEO of GIRR',
    ceo: [['Education', 'Political Science &amp; Diplomacy, Dankook University'], ['Protocol &amp; planning', 'Former National Assembly secretary; event flow and VIP protocol'], ['Global', 'Former sales director for global beauty and F&amp;B brands'], ['Teaching', 'Former lecturer, “How to Cross the Age of Pirates” (liberal arts), Dankook University Startup Support Foundation<br>Former lecturer, AI marketing professional course, Yongsan Women’s Resources Development Center<br>Former lecturer, content marketing professional course, Nowon Women’s Resources Development Center']],
    quote: 'Different nationalities, cheering at the same moment. We design global events for that one scene.',
    team: [
      ['Event planning lead', 'Public-sector events for Korea Tourism Organization and others — 30,000 participants in total', 'An event specialist who has delivered events for Korea Tourism Organization and other public bodies, with participants across those projects adding up to 30,000. Reads the core of every brief and builds budget, schedule and staffing that lock together — proving results to the client on paper and on the floor.'],
      ['Visual design lead', 'MA in Visual Design, Hongik University', 'Owns the design of every event from the first impression to the last photo. Builds identity, key visuals, posters, signage and spatial graphics as one system so the whole event reads as a single brand — eye-catching commercial design for brand events, and public design that meets clarity, legibility and institutional identity rules for government clients.'],
      ['MICE planning lead', 'Yonsei–Korea University joint hackathon, IT startup events, global meetups', 'A MICE planner who has planned and run the Yonsei–Korea University joint hackathon, IT startup events and global meetups. Strongest at content-driven events where software meets hardware — where participants build, demo and get judged. Recruits students and founders, forms teams, and designs programs that keep attention from pitches to judging to networking. Skilled at aligning schools, institutions and companies, and carries projects to the finish line through business support — contracts, settlement and final reporting.'],
      ['Development lead · full-stack', 'Event software and a community app for foreign residents', 'A full-stack developer who builds end to end — front end, back end and deployment. Built and runs our registration and booking system and community app for foreign residents, so the features an event needs get built and fixed on schedule. It is why GIRR can handle events and data together.'],
      ['On-site operations lead', '200+ events on the ground', 'Directs event day with instincts built over more than 200 events. Plans every on-site variable in advance — staffing, flow, protocol, safety and incident response — and resolves problems before participants notice.'],
      ['Business support lead', 'Contracts, settlement, insurance and final reporting', 'Owns the administration behind every event — contracts, settlement, insurance and safety paperwork, final reports and KPI reporting. Prepares the evidence and documents public-sector contracts require, to standard and on time, so planning and on-site teams can focus on the event itself.'],
    ],
    langs: 'Every team member works in English · CEO speaks English and Japanese · On-site languages KO · EN · ZH · JA · MS',
    meEy: '(12) Media', meH: 'In the press<span class="dot">.</span>', meNote: '14 articles · 2025 — 2026',
    media: [['Edaily', '2025.09.17', 'GIRR and Encowithus complete a foreigner-only local tour in Jecheon'], ['Edaily', '2025.10.28', 'GIRR and Encowithus complete the foreigner-only “Danyang Running Tour”'], ['Hankyung', '2025.10.30', 'GIRR offers travel, social networking and living info for international students'], ['Newsis', '2026.04.29', 'Reviving regions through tourism: KTO runs “Better里” in Gimje and Gangjin'], ['MTN', '2026.08.24', 'Gimje completes mystery tour “Arirang, the Unfinished Song”'], ['Venture Square', '2026.09', 'GSC and Tyler Rasch introduce the K-startup ecosystem to foreign founders'], ['Aju Business Daily', '2026.11.11', 'KTO backs tourism ventures with demo day and BETTER里 results session'], ['Asia Economy', '2026.11.11', 'Writer stays in Gangjin, run-stays in Gimje: ventures test regional tourism'], ['Asia Today', '2026.11.11', 'Demo day and BETTER里: will tourism ventures take off?'], ['Gukje News', '2026.11', 'KTO holds 2026 Tourism Venture Final Demo Day: 14 companies pitch'], ['Pinpoint News', '2026.11', 'KTO selects six tourism ventures and links them to investors'], ['Discovery News', '2026.11', 'KTO demo day shares investor links and regional pilot results'], ['Travel Daily', '2026.11', 'KTO gives tourism ventures room to grow'], ['Sukbak Magazine', '2026.11', 'Tourism venture demo day leads to 40 follow-up investor meetings']],
    kr: ' <span class="mono" style="opacity:.6">(KR)</span>',
    caEy: '(13) Careers', caH: 'Help us design<br>the <span class="out">roar</span> of the crowd.', caP: 'Join us across events, tours and our platform. If you have taken an event all the way from plan to finish, we want to hear from you.',
    jobPills: ['Always open', 'Gangnam, Seoul', 'Full-time'], jobT: 'Event &amp; Tour Planning–Operations Manager',
    jobL: ['MICE, public events and global meetups — planning, on-site operations, reporting', 'Local tours with local governments and tourism organisations', 'Proposals and public bids; KOGEMCON event content'],
    lookK: 'What we look for',
    look: [['Project planning', 'Top priority', 'You have aligned stakeholders and budget to deliver an event end to end.', true], ['Program design', 'Plus', 'An eye for raising one program’s quality and creating moments people react to.'], ['Business thinking', 'Growth signal', 'You want to design structures that repeat and scale.']],
    process: ['Application', 'Assignment', 'Interview', 'Join'], rolesBtn: 'View open roles',
    prEy: '(14) Company profile', prH: 'The GIRR<br>profile, <span class="out">in 13 pages.</span>', prP: 'Leave your email and download the PDF instantly — ready for proposal reviews and internal reports.',
    toc: ['Company overview &amp; how we run events', '17 selected events', 'MICE, forums &amp; investor IR', 'Public ceremonies &amp; expo booths', 'Hotels, brands &amp; universities; tourism pilots', 'Partners, team and press'],
    pdfMeta: 'PDF · 13 pages · Korean · Dec 2026',
    bEmail: 'Work email *', bOrg: 'Organization', bEmailPh: 'name@organization.com', bOrgPh: 'Organization or company',
    bAgree: '<b>[Required]</b> I agree to the collection and use of my email and organization name to receive the company profile and respond to business inquiries. Kept for one year from collection, then deleted. (<a class="ul" href="/privacy.html" target="_blank" rel="noopener" style="font-weight:700">Privacy policy</a>)',
    bMkt: '<b>[Optional]</b> Send me GIRR event and service news by email.', bBtn: 'Download PDF',
    ctEy: '(15) Contact', ctH: 'Let’s make<br><span class="acc">some noise.</span>',
    aud: [['Public sector &amp; local governments', 'Hit foreign-visitor targets in numbers and raise regional awareness with multilingual UGC.'], ['Hotels, venues &amp; brands', 'Grow revenue with precisely targeted audiences and keep the experience as brand data.'], ['Tourism foundations &amp; associations', 'Build relational tourism models from regional assets, with accountable network results.']],
    email: 'Email', address: 'Address', addr: '6F, 20 Teheran-ro 114-gil,<br>Gangnam-gu, Seoul, Korea', copy: 'Copy',
    formH: 'Event &amp; partnership inquiry', typeL: 'Inquiry type *',
    types: ['Event planning &amp; ops', 'International audience', 'Local tours', 'Partnership &amp; other'],
    f: { name: 'Name *', org: 'Organization *', email: 'Email *', tel: 'Phone', date: 'Preferred date', datePh: 'e.g. May 2027', size: 'Expected attendance', sizeOpts: ['Select', 'Under 100', '100–500', '500–3,000', '3,000+', 'Not sure yet'], msg: 'Tell us about the event *', msgPh: 'Goals, audience, venue, budget range…' },
    cAgree: 'I agree to the collection and use of my name, phone and email to answer this inquiry. Deleted without delay once the inquiry is resolved. (<a class="ul" href="/privacy.html" target="_blank" rel="noopener" style="font-weight:700">Privacy policy</a>)',
    cBtn: 'Send inquiry', cNote: 'Opens your mail app with the details filled in.',
    ftTag: 'The global event partner that fills every room with cheers and applause.',
    ftMenu: 'Menu', ftCh: 'Channels', ftCo: 'Company', contactL: 'Contact',
    co: 'CEO Lee Mihyun<br>Business reg. 406-81-07423<br>6F, 20 Teheran-ro 114-gil, Gangnam-gu, Seoul',
    privacy: 'Privacy policy', biz: 'Exhibition, convention &amp; event agency / Domestic travel agency', toTop: 'Back to top ↑',
    other: { code: 'KR', href: '/', label: '한국어' },
  },
  ko: {
    lang: 'ko', locale: 'ko_KR', path: '/',
    title: '기르 GIRR | 글로벌 행사·MICE 전문 기업 — 외국인 모객·로컬 투어',
    desc: '기르(GIRR)는 외국인 행사·투어·MICE 전문 기업입니다. 함성과 박수가 가득한 울림있는 글로벌 행사 파트너. MICE·공공행사 운영, 1.9만 외국인 커뮤니티 기반 모객, 다국어 운영, 지역 연계 로컬 투어.',
    skip: '본문 바로가기',
    top: '2027 시즌 행사를 준비하고 있습니다 — 공공·호텔·브랜드 행사', kst: 'Seoul · KST',
    tagline: '글로벌 행사 파트너',
    nav: [['#work', '레퍼런스'], ['#services', '사업'], ['#strengths', '강점'], ['#about', '회사소개'], ['/insights/', '인사이트'], ['/careers.html', '채용']],
    menu: '메뉴', cta: '행사 문의',
    eyebrow: 'MICE · 글로벌 행사 · 서울, 2025년부터',
    h1: ['함성과', '박수가 가득한', '울림'],
    heroP: '함성과 박수가 가득한 울림있는 글로벌 행사 파트너. <span class="mut">기획부터 외국인 모객, 다국어 현장 운영, 결과 리포트까지 한 팀으로 수행합니다.</span>',
    profileBtn: '회사소개서 받기',
    meta: [['설립', '2025년 8월'], ['누적 수행', '행사 120회'], ['한 자리에', '28개국']],
    scroll: 'Scroll',
    featured: 'Highlights', featuredT: '주요 행사 하이라이트 · 2025–2026', reelAlt: '기르가 운영한 포럼, 공공 축제, 박람회 부스, 글로벌 밋업, 대학 프로그램 현장 사진 모음',
    heroAlt: '타일러 라쉬와 함께한 WAVE OF GSC 글로벌 밋업의 외국인 참가자들',
    marquee: ['MICE', 'Global meetup', 'Expo booth', 'Public event', 'Forum', 'Local tour'],
    numEy: '(00) 숫자로 보는 기르', numH: '15개월,<br><span class="out">쉬지 않았습니다.</span>',
    numP: '2025년 8월 법인 설립 이후 공공 기념행사, 박람회, 포럼, 글로벌 밋업, 지역 실증 투어를 쉬지 않고 운영해 왔습니다.',
    stats: [
      { k: 'Events', n: 120, u: '회', t: '누적 행사 수행', s: '2025~2026년, 1년 기준', h: 120, a: true },
      { k: 'KTO', n: 3, u: '년', t: 'Better里 공식 수행사', s: '한국관광공사 지역 관광 사업, 3년 연속', h: 56 },
      { k: 'Community', n: 19, u: 'K', t: '인스타그램 팔로워', s: '재한 외국인 중심 자체 커뮤니티', h: 96 },
      { k: 'Reach', n: 28, u: '개국', t: '밋업 참가자 국적', s: '서울드래곤시티 글로벌 밋업 기준', h: 76 },
    ],
    workEy: '(01) 주요 행사 수행 사례', workH: '규모는 달라도<br>기준은 같습니다<span class="dot">.</span>',
    filters: [['all', '전체'], ['gov', '공공기관·지자체'], ['univ', '대학·앵커사업단'], ['startup', '창업·기업 지원기관'], ['biz', '호텔·브랜드']],
    filterLabel: '행사 분류',
    cols: ['No.', '일시', '행사명', '주최·발주', '규모'], pax: '명', coUnit: '개사',
    ev: [
      ['2026 맞춤형 기업지원(ALL SET) 판로개척(베트남) 대행', '배재대학교 산학협력단'],
      ['2026 맞춤형 기업지원(ALL SET) 판로개척 대행', '한밭대학교 산학협력단'],
      ['2026 한-베 글로벌 청년 이노베이션 마케터즈 경진대회 (베트남 호치민, 4박 5일)', '대전권대학 산학협의체 · 대덕대학교 앵커사업단'],
      ['2026 인바운드 로컬 관광 실증 사업 운영 (6회)', '철원군청'],
      ['2026년 11월 ANCHOR 취업 및 정주 캠프 (강릉 1박 2일)', '서울과학기술대학교'],
      ['2026 연세 미래 INVEST FORUM', '연세대학교 미래기술지주회사 · 미래캠퍼스 앵커사업단'],
      ['Korea Startup IR Day · KOR-UZ Ignite (우즈베키스탄 타슈켄트)', '대전창조경제혁신센터'],
      ['경희대학교 × 아모레퍼시픽 글로벌 직무역량 강화 워크숍', '경희대학교'],
      ['철원군 야간관광 실증 사업 운영', '강원창조경제혁신센터'],
      ['WAVE OF GSC 글로벌 밋업', '창업진흥원 산하 GSC'],
      ['제41회 서울국제관광전 인천관', '서울국제관광전조직위'],
      ['제104회 어린이날 기념행사', '인천광역시'],
      ['제6회 대한민국 대표 축제박람회 인천관', '한국지방신문협회'],
      ['제23회 내나라 여행박람회 인천관', '문화체육관광부'],
      ['외국인 유학생 채용박람회', '부산외국어대학교 · 경성대학교 (중소벤처기업부 주최)'],
      ['기르 × 서울드래곤시티 글로벌 밋업', '서울드래곤시티호텔'],
      ['2025 제2회 대한민국 일자리 포럼', '인천광역시'],
      ['인천광역시 양성평등의 날 기념행사', '인천광역시'],
      ['지역사회보장협의체 10주년 기념행사', '인천광역시'],
      ['Better里 외국인 유학생 로컬 프로그램 (제천·단양·김제, MBC 「오늘N」 방영)', '한국관광공사'],
    ],
    casesEy: 'Case files', allEvents: '우리 행사 상담하기 →',
    cases: [
      { img: 'forum', alt: '연세대 미래캠퍼스 컨버전스홀에서 열린 미래 INVEST FORUM 발표 현장', big: '200명', k: 'MICE · 투자 포럼 · 2026.11', n: '2026 연세 미래 INVEST FORUM', s: '연세대학교 미래캠퍼스 앵커사업단 · 스타트업 6개사 IR, 투자사 8곳', f: '기업별 IR·투자사 매칭 · 기획·운영·설치' },
      { img: 'group', alt: 'WAVE OF GSC 글로벌 밋업 참가자 단체 사진', big: '80명', k: 'MICE · 글로벌 밋업 · 2026.09', n: 'WAVE OF GSC 글로벌 밋업', s: '창업진흥원 산하 GSC 주최 · 기르 단독 수행', f: '타일러 라쉬 특강 · 기획·모객·운영' },
      { img: 'booth', alt: '서울국제관광전 인천관 부스 럭키볼 이벤트', big: '최우수 부스운영상', a: true, k: 'EXPO · 부스 운영 · 2026.06', n: '제41회 서울국제관광전 인천관', s: '서울국제관광전조직위 주최', f: '방문 5,300 · 평균 체류 2분' },
      { img: 'kids', alt: '어린이날 행사장을 메운 가족 방문객', big: '2.5만 명 (예상 1만)', k: 'PUBLIC · 축제 운영 · 2026.05', n: '제104회 어린이날 기념행사', s: '인천광역시 주최·주관', f: '안전사고 0건 · 운영 인력 60+' },
      { img: 'dragon', alt: '서울드래곤시티 루프탑 글로벌 밋업', big: '28개국', k: 'PRIVATE · 호텔 밋업 · 2025.09', n: '기르 × 서울드래곤시티 글로벌 밋업', s: '서울드래곤시티호텔 pocha34', f: '당일 매출 500만원+ · SNS 콘텐츠 60건+' },
      { img: 'jobs', alt: '홀리데이 인 볼룸 일자리 포럼 전경', big: '17개 시·도', k: 'PUBLIC · MICE 포럼 · 2025.09', n: '2025 제2회 대한민국 일자리 포럼', s: '인천광역시 주최 · 한국지역고용학회 추계학술대회', f: '200명 · 2일 · 유학생 취업박람회' },
    ],
    pEy: '(02) 파트너', pH: '공공기관부터<br><span class="acc">글로벌 브랜드</span>까지.', pP: '행사장을 맡겨 주신 공공기관, 호텔, 브랜드, 대학입니다.',
    partners: [
      ['공공·지자체', '10', [['kto','한국관광공사'],['incheon','인천광역시'],['danyang','단양군'],['jecheon','제천시'],['gimje','김제시'],['kised','창업진흥원'],['gsc','글로벌스타트업센터'],['ccei-daejeon','대전창조경제혁신센터'],['ccei-gangwon','강원창조경제혁신센터'],['ccei-incheon','인천창조경제혁신센터']]],
      ['호텔·베뉴', '04', [['dragoncity','서울드래곤시티'],['inspire','인스파이어'],['paradise','파라다이스'],['skypark','스카이파크 호텔']]],
      ['뷰티·브랜드', '04', [['amorepacific','아모레퍼시픽'],['paparecipe','파파레시피'],['egattoc','에가톳'],['elbeauty','이엘뷰티엔바이오']]],
      ['대학', '13', [['snu','서울대학교'],['hanyang','한양대학교'],['hufs','한국외국어대학교'],['sejong','세종대학교'],['dku','단국대학교'],['yonsei','연세대학교'],['khu','경희대학교'],['paichai','배재대학교'],['hanbat','한밭대학교'],['daeduk','대덕대학교'],['','서울과학기술대학교'],['dongduk','동덕여자대학교'],['','8개국 국제유학생협의회']]],
    ],
    sEy: '(03) 기르가 하는 일', sH: '누가 맡기든,<br>한 팀이 끝까지<span class="dot">.</span>', sP: '발주하는 곳에 따라 필요한 행사가 다릅니다. 기르는 네 고객군의 과제에 맞춰 기획, 외국인 모객, 다국어 운영, 결과 보고까지 한 번에 맡습니다.', sRef: '대표 실적',
    services: [
      { k: '공공기관 · 지자체', t: '공공 행사 · 관광 실증', d: '기념행사, 박람회 부스, 포럼부터 외국인 대상 지역 관광 실증까지 운영합니다. 의전, 안전, 정산 증빙을 공공 용역 기준에 맞춥니다.', tags: ['기념행사', '박람회 부스', '포럼', '로컬 투어'], ref: '인천 어린이날 2.5만 명 · 서울국제관광전 최우수 부스운영상 · 한국관광공사 Better里 3년' },
      { k: '대학 · 앵커사업단', t: '유학생 취·창업 · 정주 프로그램', d: '해외 경진대회, 취업·창업 교육(1일 특강, 5일 부트캠프), 3일 IT 해커톤, 정주 캠프, 기업 탐방을 사업단 과제와 성과지표에 맞춰 운영합니다.', tags: ['해외 경진대회', '취·창업 교육', 'IT 해커톤', '정주 캠프', '기업 탐방'], ref: '대덕대 앵커사업단 호치민 경진대회 · 서울과기대 ANCHOR 캠프 · 경희대×아모레퍼시픽' },
      { k: '창업 · 기업 지원기관', t: '투자 IR · 해외 판로 · 글로벌 밋업', d: '스타트업 IR 데이와 투자 포럼, 지원 기업의 해외 판로개척, 외국인 창업가 밋업을 기획부터 투자사·바이어 매칭까지 맡습니다.', tags: ['IR 데이', '투자 포럼', '해외 판로개척', '글로벌 밋업'], ref: '연세 미래 INVEST FORUM · 타슈켄트 IR · ALL SET 판로개척 · WAVE OF GSC' },
      { k: '호텔 · 브랜드', t: '외국인 모객 · 브랜드 행사', d: '1.9만 외국인 커뮤니티와 예약 플랫폼 코잼컨으로 원하는 국적과 관심사의 참가자를 모으고, 호텔 밋업과 브랜드 체험 행사를 운영합니다.', tags: ['외국인 모객', '호텔 밋업', '브랜드 체험', '코잼컨'], ref: '서울드래곤시티 글로벌 밋업 28개국 · 인스파이어 · 아모레퍼시픽' },
    ],
    eEy: '(04) MICE End-to-End', eH: '한 번의 계약으로<br><span class="out">기획부터 아카이빙까지.</span>', eP: '창구는 하나, 책임도 하나입니다. 결과 데이터는 다음 행사 기획에 반영합니다.',
    stepWord: 'Step',
    steps: [['기획·디자인', '행사 아이덴티티, 공간·비주얼 브랜딩 연출'], ['외국인 유치', '자체 1.9만 커뮤니티에서 타깃별 모객'], ['다국어 운영', '영·중·일 상근 인력의 무사고 운영과 의전'], ['성과 아카이빙', '데이터 결과 리포트와 UGC 확산']],
    loop: '결과 데이터를 다음 행사 기획에 반영합니다',
    ops: [['리스크 관리', '의사결정 라인을 나눠 단계별 사고 가능성을 낮춥니다.'], ['동시 다발 대응', '결정 라인이 분리돼 여러 행사를 동시에 진행합니다.'], ['실시간 개선', '참가자 인사이트를 현장에서 분석해 바로 반영합니다.']],
    rEy: '(05) 관계형 관광', rH: '지역과 외국인을 잇고,<br><span class="out">데이터로 타깃을 찾습니다.</span>',
    rel: [['하이퍼 로컬 투어', '92.2%', '평균 만족도'], ['하이퍼 로컬 투어', '35%', '재참여율 (투어 행사 분야, 최대)'], ['외국인 모객 마케팅', '8.2%', '자체 채널 전환율', true], ['외국인 모객 마케팅', '18.3%', '유학생회 협력 전환율', true]],
    rNote: '* 수치는 한국관광공사 배터리(Better里) 지역 실증 투어 현장 집계입니다.',
    rCap: '단양 · Better里 · 겨울', rAlt: '겨울 단양 투어 외국인 참가자 단체 사진',
    dEy: '(06) 차별성 · 안전', dH: '모객<span class="acc">과</span> 안전,<br><span class="out">둘 다 책임집니다.</span>',
    cmpCap: '핵심 역량 비교', cmpCols: ['핵심 역량', '일반 대행사', 'GIRR'], yes: '보유',
    cmp: [['재한 외국인 타깃 전문성', '일부'], ['자체 모객 채널·플랫폼 보유', '없음'], ['다국어 현장 운영 내재화', '일부'], ['공공 거버넌스 이해도', '일부'], ['데이터 기반 성과 리포트', '일부']],
    safeK: 'Safety record', safeT: '누적 7만 명 무사고 운영',
    safety: [['사전 건강 상태 조사', '참가자 상태를 행사 전에 확인'], ['다국어 안전 매뉴얼', '영·중·일 안내로 현장 혼선 방지'], ['24시간 비상 연락망', '행사 중 상시 연락 체계'], ['행사배상보험 가입', '돌발 사고 대비 보험']],
    cEy: '(07) 자체 채널', cH: '대행사는 행사를 만들고,<br><span class="acc">기르는 사람까지 데려옵니다.</span>', cP: '1.9만 커뮤니티와 예약 플랫폼으로 외국인 참가자를 직접 모읍니다.',
    ig: { k: 'Instagram', h: '@girr_official_', figs: [['1.9만', '팔로워'], ['84', '게시물'], ['5만', '포스터 최대 조회']], d: '투어·소셜·컨벤션 소식과 행사 홍보물을 올리는 기르 공식 계정입니다. 재한 외국인 커뮤니티가 가장 먼저 기르를 만나는 곳입니다.', b: '인스타그램 바로가기', alt: '기르 인스타그램 계정 프로필 화면' },
    kg: { k: 'KOGEMCON · 코잼컨', h: '외국인 행사 예약 플랫폼', tags: ['Party', 'Tour', 'Meetup', 'Language', 'Social', 'Culture'], d: '재한 외국인이 한국의 행사와 투어를 찾고 신청·결제까지 마치는 기르 자체 플랫폼입니다. 인스타그램 콘텐츠를 보고 넘어와 바로 예약합니다.', b: '코잼컨 바로가기', alt: '코잼컨 앱 홈 화면' },
    tEy: '(08) 로컬 투어 · 2024.10 — 현재', tH: '한국관광공사 Better里<br><span class="out">제천 · 단양 · 김제</span>',
    tP: '재한 외국인이 소도시를 직접 경험하는 로컬 투어입니다. 가마솥 두부 만들기, 김장 담그기, 미션 장보기, 향토음식 요리대회로 주민과 외국인이 만나고, 체험이 지역 소비로 이어집니다. 회당 30~35명.',
    regions: [['단양', 'Better里 · 2024 · 2025', 'k'], ['제천', 'Better里 · 2025', 'k'], ['김제', 'Better里 · 2026', 'a'], ['철원', '인바운드 실증 · 2026', ''], ['부여', '대전충남관광공사 · 2026', '']],
    tStats: [['480명', '누적 참가 · 28개국'], ['92.2%', '평균 만족도'], ['80건+', '투어당 참가자 UGC'], ['35%', '재참여율 (최대)'], ['5만 회', '포스터당 조회수 (최대) · 광고 없이']],
    tours: [['gimje', 'Case 01', '2026 배터리 투어 김제', '외국인 유학생 대상 미스터리 콘텐츠 투어 · 김제시', '김제 근대 건축물 앞 미스터리 투어 참가자'], ['cheorwon', 'Case 02', '2026 철원군 실증사업', '인바운드 관광활성화 실증사업 · 강원 철원군', '철원 시장 앞 실증 투어 참가자'], ['gimje2', 'Case 03', '2026 배터리 투어 김제', '외국인 유학생 대상 로컬 체험 투어 · 김제시', '김제 로컬 체험 투어 참가자'], ['buyeo', 'Case 04', '2026 대전충남관광공사', '인바운드 관광활성화 실증사업 · 충남 부여군', '부여 BUYEO 조형물 앞 참가자들']],
    mEy: '(09) 미션 · 슬로건', mH: '관객이 <span class="acc">소리 내어 반응하는</span><br>순간을 처음부터 연출합니다.',
    mission: [['함성과 박수', '관객이 반응하고 손뼉 치는 장면을 기준으로 동선, 무대, 참여 프로그램을 짭니다.'], ['울림', '현장 데이터와 후기 콘텐츠로 성과를 확인하고, 다음 행사 기획에 반영합니다.'], ['글로벌', '영·중·일 운영 인력과 재한 외국인 커뮤니티로 한국인과 외국인이 한자리에서 어울리게 합니다.'], ['행사 파트너', '기획, 모객, 운영, 결과 리포트를 한 팀이 끝까지 책임집니다.']],
    coEy: '(10) 회사 개요', coH: '데이터로 연출하는<br>글로벌 행사 전문 기업.',
    facts: [['회사명', '주식회사 기르 (GIRR Inc.)'], ['설립일', '2025년 8월 5일 (전 여행의목적 포괄 양수도)'], ['대표이사', '이미현 (Lee Mihyun)'], ['본사', '서울특별시 강남구 테헤란로114길 20, 6층'], ['업종', '전시·컨벤션 및 행사 대행 / 국내여행업'], ['예약 플랫폼', '<a class="ul" href="https://kojaemcon.vercel.app" target="_blank" rel="noopener">코잼컨 ↗</a>']],
    tmEy: '(11) 리더십 · 팀', tmH: '유동적이고 빠른<br><span class="out">전문가 집단, 기르.</span>',
    tmP: '분야별 팀장이 행사 기획, 시각 디자인, MICE, 개발, 현장 운영, 경영지원을 각자 책임지고, 프로젝트마다 필요한 조합으로 빠르게 움직입니다. 전 직원이 영어로 소통하고, 대표는 영어·일본어로 해외 파트너와 직접 일합니다.',
    ceoRole: 'Founder &amp; CEO', ceoName: '이미현', ceoAlt: '주식회사 기르 이미현 대표',
    ceo: [['학력', '단국대학교 정치외교학 전공'], ['의전·기획', '국회 비서 출신의 의전·행사 기획 전문가. 행사 동선과 의전 운영에 강점'], ['글로벌', '글로벌 브랜드(뷰티·F&amp;B) 세일즈 디렉터 출신'], ['강의', '전) 단국대학교 창업지원단 교양 강의 ‘해적의 시대를 건너는 방법’ 강사<br>전) 용산여성인력개발센터 AI 마케팅 전문교육과정 강사<br>전) 노원여성인력개발센터 콘텐츠 마케팅 전문교육과정 강사']],
    quote: '국적이 달라도 같은 순간 함께 환호하는 현장. 그 한 장면을 위해 글로벌 행사를 연출합니다.',
    team: [
      ['행사 기획 팀장', '한국관광공사·공공기관 행사, 역대 합산 참가 인원 3만 명', '한국관광공사를 비롯한 공공기관 행사를 맡아 온 행사 전문 기획자입니다. 역대 수행 프로젝트의 참가 인원을 합산하면 3만 명에 이릅니다. 과업의 핵심을 읽어내는 눈과 예산·일정·인력을 맞물리게 짜는 연출력으로, 발주처가 원하는 결과를 서류와 현장 모두에서 증명합니다.'],
      ['시각디자인 팀장', '홍익대학교 시각디자인 석사', '행사의 첫인상부터 마지막 사진 한 장까지 디자인으로 책임집니다. 아이덴티티, 키비주얼, 포스터, 사이니지, 공간 그래픽을 한 흐름으로 연출해 행사 전체가 하나의 브랜드처럼 보이게 만듭니다. 브랜드 행사에는 시선을 붙잡는 상업 디자인을, 공공기관 행사에는 정보 전달·가독성·기관 표기 규정을 지키는 공공 디자인을 정확하게 구현합니다.'],
      ['MICE 기획 팀장', '연세대·고려대 연합 해커톤, IT 창업 행사, 글로벌 밋업 기획·운영', '연세대·고려대 연합 해커톤을 비롯해 IT 창업 행사와 글로벌 밋업을 기획·운영해 온 MICE 기획자입니다. 소프트웨어와 하드웨어가 결합된 콘텐츠 중심 행사, 즉 참가자가 직접 만들고 시연하고 평가받는 행사에 가장 강합니다. 대학생과 창업가를 모으고 팀을 꾸려, 발표와 심사, 네트워킹까지 몰입이 끊기지 않도록 프로그램을 연출합니다. 학교·기관·기업 사이의 이해관계를 조율하는 데 능하고, 기획에서 그치지 않고 계약·정산·결과 보고 등 경영지원까지 맡아 프로젝트를 처음부터 끝까지 닫습니다.'],
      ['개발 팀장 · 풀스택', '행사 소프트웨어 · 외국인 커뮤니티 앱 개발', '프론트엔드부터 백엔드, 배포까지 끝까지 직접 만드는 풀스택 개발자입니다. 행사 신청·예약 시스템과 외국인 커뮤니티 앱을 직접 개발해 운영하고 있어, 행사에 필요한 기능을 일정 안에 바로 만들고 고칩니다. 기르가 행사와 데이터를 함께 다룰 수 있는 이유입니다.'],
      ['현장 운영 팀장', '현장 경험 200회 이상', '200회가 넘는 현장에서 쌓은 감각으로 행사 당일을 지휘합니다. 인력 배치와 동선, 의전, 안전 관리, 돌발 상황 대응까지 현장의 변수를 미리 계산해 두고, 문제가 생기면 참가자가 알아채기 전에 정리합니다.'],
      ['경영지원 팀장', '계약·정산·보험·결과 보고 전담', '계약과 정산, 보험·안전 서류, 결과 보고서와 KPI 리포트까지 행사의 행정을 전담합니다. 공공기관 용역이 요구하는 증빙과 서류를 기준에 맞춰 빈틈없이 준비해, 기획과 현장 팀이 행사에만 집중할 수 있도록 뒤를 받칩니다.'],
    ],
    langs: '전 직원 영어 소통 가능 · 대표 영어·일본어 · 현장 운영 언어 한·영·중·일·말레이',
    meEy: '(12) 언론 보도', meH: '언론에 소개된 기르<span class="dot">.</span>', meNote: '기사 14건 · 2025 — 2026',
    media: [['이데일리', '2025.09.17', '기르·엔코위더스, 외국인 전용 제천 로컬 관광 성료'], ['이데일리', '2025.10.28', '기르, 엔코위더스와 외국인 전용 ‘단양 러닝 투어’ 성료'], ['한경', '2025.10.30', '외국인 유학생 여행·소셜 네트워킹·생활정보 서비스를 제공하는 기르'], ['뉴시스', '2026.04.29', '관광으로 지역 살린다, 관광공사 김제·강진서 ‘배터리’ 추진'], ['MTN', '2026.08.24', '김제시, 미스터리 투어 ‘아리랑, 끝나지 않은 노래’ 성료'], ['벤처스퀘어', '2026.09', 'GSC, 타일러 라쉬와 함께 외국인 창업가에게 K-스타트업 생태계 소개'], ['아주경제', '2026.11.11', '관광공사, 관광벤처 투자·지역 상생 돕는다…데모데이·성과공유회 개최'], ['아시아경제', '2026.11.11', '강진에서 ‘작가 체류’, 김제에선 ‘런스테이’…지역관광 실험 나선 벤처들'], ['아시아투데이', '2026.11.11', '‘데모데이’·‘BETTER里’, 관광벤처 날개 달까'], ['국제뉴스', '2026.11', '한국관광공사, ‘2026 관광벤처 파이널 데모데이’ 개최…14개사 IR 피칭'], ['핀포인트뉴스', '2026.11', '관광공사, 관광벤처 6곳 선정…투자 연계 추진'], ['디스커버리뉴스', '2026.11', '한국관광공사, 관광벤처 파이널 데모데이…투자 연계·지역 상생 실증 성과 공유'], ['트래블데일리', '2026.11', '한국관광공사, 관광벤처기업에 성장 날개 단다'], ['숙박매거진', '2026.11', '관광벤처 데모데이 개최…투자사와 교류·후속 상담 40건']],
    kr: '',
    caEy: '(13) 채용', caH: '현장의 <span class="out">함성</span>을<br>함께 연출할 사람.', caP: '행사, 투어, 플랫폼까지 기르의 기획과 운영 전반을 함께할 동료를 모십니다. 한 번의 행사를 끝까지 책임져 본 경험이 있다면 지원해 주세요.',
    jobPills: ['상시 채용', '서울 강남', '정규직'], jobT: '행사·투어 기획운영 매니저',
    jobL: ['MICE·공공행사·글로벌 밋업의 기획부터 현장 운영, 결과 리포트까지', '지자체·관광공사 연계 로컬 투어 기획과 운영', '제안서·입찰 대응, 코잼컨 행사 콘텐츠 운영'],
    lookK: 'What we look for',
    look: [['프로젝트 기획', '최우선', '여러 이해관계자와 예산을 조율해 하나의 행사를 끝까지 완결해 본 경험', true], ['프로그램 기획', '가점', '단일 콘텐츠의 완성도를 끌어올리는 감각, 참가자가 반응하는 장면을 만드는 힘'], ['사업 기획', '성장 시그널', '반복되고 확장되는 구조를 만들어 내려는 사고']],
    process: ['서류 접수', '실무 과제', '인터뷰', '합류'], rolesBtn: '진행 중인 공고 보기',
    prEy: '(14) 회사소개서', prH: '기르 회사소개서,<br><span class="out">13쪽으로.</span>', prP: '이메일을 남기면 바로 PDF를 내려받을 수 있습니다. 제안 검토나 내부 보고에 그대로 쓰실 수 있도록 정리했습니다.',
    toc: ['회사 개요와 기획·운영 방식', '주요 행사 수행 실적 20건', 'MICE·포럼·투자 IR', '공공 기념행사·박람회 부스', '호텔·브랜드·대학, 관광·지역 실증', '파트너·팀·언론 보도'],
    pdfMeta: 'PDF · 13쪽 · 2026년 12월 기준',
    bEmail: '이메일 *', bOrg: '기관·회사명', bEmailPh: 'name@organization.com', bOrgPh: '기관 또는 회사명',
    bAgree: '<b>[필수]</b> 회사소개서 제공과 사업 문의 응대를 위한 이메일, 기관·회사명 수집·이용에 동의합니다. 수집일로부터 1년간 보관 후 파기합니다. (<a class="ul" href="/privacy.html" target="_blank" rel="noopener" style="font-weight:700">개인정보처리방침</a>)',
    bMkt: '<b>[선택]</b> 기르의 행사·서비스 소식을 이메일로 받겠습니다.', bBtn: 'PDF 다운로드',
    ctEy: '(15) 문의하기', ctH: '함성과 박수가 가득한 현장,<br><span class="acc">기르가 함께 만들겠습니다.</span>',
    aud: [['공공 · 지자체', '외국인 방문객 목표를 수치로 달성하고, 다국어 UGC로 지역 인지도를 높입니다.'], ['호텔 · 베뉴 · 브랜드', '타깃별 정밀 모객으로 매출을 올리고, 행사 경험을 브랜드 데이터로 남깁니다.'], ['관광 재단 · 협회', '지역 자원 기반 관계형 관광 모델을 만들고, 글로벌 네트워크 확장 성과를 책임집니다.']],
    email: 'Email', address: 'Address', addr: '서울 강남구 테헤란로114길 20, 6층', copy: '복사',
    formH: '행사·제휴 문의', typeL: '문의 유형 *',
    types: ['행사 기획·운영', '외국인 모객·마케팅', '로컬 투어', '제휴·기타'],
    f: { name: '담당자명 *', org: '기관·회사명 *', email: '이메일 *', tel: '연락처', date: '희망 일정', datePh: '예: 2027년 3월 중', size: '예상 규모', sizeOpts: ['선택', '100명 미만', '100~500명', '500~3,000명', '3,000명 이상', '미정'], msg: '문의 내용 *', msgPh: '행사 목적, 대상, 예산 범위 등을 적어주시면 검토 후 연락드립니다.' },
    cAgree: '문의 응대를 위한 개인정보(이름, 연락처, 이메일) 수집·이용에 동의합니다. 수집 정보는 문의 처리 후 지체 없이 파기합니다. (<a class="ul" href="/privacy.html" target="_blank" rel="noopener" style="font-weight:700">개인정보처리방침</a>)',
    cBtn: '문의 메일 보내기', cNote: '메일 앱에 문의 내용이 채워진 채로 열립니다.',
    ftTag: '함성과 박수가 가득한 울림있는 글로벌 행사 파트너',
    ftMenu: 'Menu', ftCh: 'Channels', ftCo: 'Company', contactL: '문의하기',
    co: '주식회사 기르 (GIRR Inc.)<br>대표이사 이미현<br>사업자등록번호 406-81-07423<br>서울특별시 강남구 테헤란로114길 20, 6층',
    privacy: '개인정보처리방침', biz: '전시·컨벤션 및 행사 대행 / 국내여행업', toTop: '맨 위로 ↑',
    other: { code: 'EN', href: '/en/', label: 'English' },
  },
};

const pad = n => String(n).padStart(2, '0');

// 공통 상단(탑바·헤더)과 하단(푸터). 인사이트 페이지도 같이 쓴다.
// opts.base: 같은 페이지 앵커 대신 붙일 경로 (예: '/'), opts.current: 현재 메뉴 href
function chromeTop(lang, opts = {}) {
  const t = T[lang];
  const en = lang === 'en';
  const base = opts.base || '';
  const fix = h => (h.startsWith('#') ? base + h : h);
  const navHtml = t.nav.map(([h, l]) => `<a class="ul${opts.current === h ? ' on' : ''}" href="${fix(h)}"${opts.current === h ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  return `<div class="dk wrap topbar mono">
  <span class="now"><i class="live" aria-hidden="true"></i>${t.top}</span>
  <span class="k2">${t.kst} <span id="kst">--:--</span></span>
</div>

<header class="hdr">
  <div class="wrap hdr-in">
    <a class="logo" href="${t.path}" aria-label="GIRR ${en ? 'home' : '홈'}"><b>${LOGO()}</b><span class="mono">${t.tagline}</span></a>
    <nav class="nav" id="nav" aria-label="${en ? 'Main' : '주 메뉴'}">${navHtml}<a class="btn sm pri m-cta" href="${fix('#contact')}">${t.cta} <span class="ar">→</span></a></nav>
    <div class="hdr-r">
      <div class="lang mono" role="group" aria-label="Language"><a href="/en/" ${en ? 'aria-current="true"' : ''} hreflang="en" lang="en">EN</a><a href="/" ${en ? '' : 'aria-current="true"'} hreflang="ko" lang="ko">KR</a></div>
      <a class="btn sm pri" href="${fix('#contact')}">${t.cta} <span class="ar">→</span></a>
      <button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="${t.menu}"><i></i><i></i><i></i></button>
    </div>
  </div>
  <div class="prog" id="prog" aria-hidden="true"></div>
</header>`;
}
function chromeFoot(lang, opts = {}) {
  const t = T[lang];
  const en = lang === 'en';
  const base = opts.base || '';
  const fix = h => (h.startsWith('#') ? base + h : h);
  return `<footer>
  <div class="ft-big mq sg" aria-hidden="true"><div class="l slow"><span style="padding-right:48px">${LOGO()} <span class="out">Global event partner</span> </span><span style="padding-right:48px">${LOGO()} <span class="out">Global event partner</span> </span></div></div>
  <div class="wrap ft-grid">
    <div><p style="font-weight:800;font-size:18px;letter-spacing:-.02em;margin-bottom:10px">GIRR Inc. · 주식회사 기르</p><p class="mut" style="max-width:30ch">${t.ftTag}</p></div>
    <nav aria-label="Footer"><p class="mono mut" style="margin-bottom:12px">${t.ftMenu}</p><div class="ft-menu">${t.nav.map(([h, l]) => `<a class="ul" href="${fix(h)}">${l}</a>`).join('')}<a class="ul" href="${fix('#contact')}">${t.contactL}</a><a class="ul" href="${t.other.href}" lang="${en ? 'ko' : 'en'}">${t.other.label}</a></div></nav>
    <div><p class="mono mut" style="margin-bottom:12px">${t.ftCh}</p><a class="ul" href="${LINKS.instagram}" target="_blank" rel="noopener">Instagram ↗</a><br><a class="ul" href="${LINKS.kogemcon}" target="_blank" rel="noopener">KOGEMCON ↗</a><br><a class="ul" href="/insights/">${en ? 'Insights (KR)' : '인사이트'}</a></div>
    <div class="mut"><p class="mono" style="margin-bottom:12px">${t.ftCo}</p><p>${t.co}<br><a class="ul" href="mailto:girr.official@gmail.com" style="color:var(--ink)">girr.official@gmail.com</a></p></div>
  </div>
  <div class="wrap ft-bot mono k"><span>© 2026 GIRR Inc. All rights reserved. · <a class="ul" href="/privacy.html">${t.privacy}</a></span><span>${t.biz}</span><a class="ul" href="${fix('#top')}" style="color:var(--ink)">${t.toTop}</a></div>
</footer>`;
}


function render(lang) {
  const t = T[lang];
  const en = lang === 'en';
  const url = SITE + t.path;
  const counts = { all: EVENTS.length };
  EVENTS.forEach(e => { counts[e.cat] = (counts[e.cat] || 0) + 1; });
  const marq = t.marquee.map((w, i) => (i % 2 ? `<span class="out">${w}</span>` : w) + ' <span class="dot">■</span> ').join('');
  const navHtml = t.nav.map(([h, l]) => `<a class="ul" href="${h}">${l}</a>`).join('');
  const orgLd = { '@context': 'https://schema.org', ...ORG, description: en ? 'Global event partner in Seoul: MICE and public events, international audience recruitment, multilingual operations and regional local tours.' : ORG.description };
  const siteLd = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE + '/#website', publisher: { '@id': SITE + '/#organization' }, name: en ? 'GIRR' : '기르', alternateName: ['기르', 'GIRR', '기르 GIRR', '주식회사 기르'], url: SITE + '/', inLanguage: en ? 'en' : 'ko' };

  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="naver-site-verification" content="6086b2f69a45e16ba9d64433afea0ab64a4a8e97">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE}/en/">
<link rel="alternate" hreflang="ko" href="${SITE}/">
<link rel="alternate" hreflang="x-default" href="${SITE}/">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="keywords" content="기르, 주식회사 기르, GIRR, GIRR Inc., global event, MICE Korea, 글로벌 행사, MICE, 행사 대행, 외국인 모객, 외국인 행사, 로컬 투어, 코잼컨, KOGEMCON">
<meta name="theme-color" content="#0a0a0a">
<meta property="og:type" content="website">
<meta property="og:site_name" content="기르 GIRR">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:image" content="${SITE}/og.jpg">
<meta property="og:locale" content="${t.locale}">
<meta property="og:locale:alternate" content="${en ? 'ko_KR' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,500&family=Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="preload" as="image" href="/img/home/hero-1600.webp" imagesrcset="${IMG.hero.w.map(w => `/img/home/hero-${w}.webp ${w}w`).join(', ')}" imagesizes="(max-width: 900px) 100vw, 40vw">
<link rel="stylesheet" href="/home.css?v=${IMG.__v}">
<script type="application/ld+json">${JSON.stringify(orgLd)}</script>
<script type="application/ld+json">${JSON.stringify(siteLd)}</script>
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>

${chromeTop(lang)}

<main id="main">
<section id="top" class="hero grid-bg">
  <div class="wrap hero-l">
    <p class="eyebrow mono k"><i></i>${t.eyebrow}</p>
    <h1><span class="sr">${en ? 'GIRR (기르) — ' : '기르 GIRR — '}</span><span class="flip"><span>${t.h1[0]}</span></span><br><span class="flip f2"><span class="out">${t.h1[1]}</span></span><br><span class="flip f3"><span class="acc">${t.h1[2]}</span></span><span class="caret" aria-hidden="true"></span></h1>
    <p class="hero-p">${t.heroP}</p>
    <div class="hero-ctas">
      <a class="btn pri" href="#contact">${t.cta} <span class="ar">→</span></a>
      <a class="btn" href="#profile">${t.profileBtn} <span class="ar">↓</span></a>
    </div>
    <div class="hero-meta">
      ${t.meta.map(([k, v]) => `<div><p class="mono k mut">${k}</p><p class="sg">${v}</p></div>`).join('')}
      <a class="scroll" href="#numbers"><span class="mono">${t.scroll}</span><span class="cue" aria-hidden="true"></span></a>
    </div>
  </div>
  <div class="hero-r">
    <figure class="wipe">${pic('hero', t.heroAlt, { sizes: '(max-width: 900px) 100vw, 40vw', eager: true })}<video class="reel" src="/media/hero-reel-${t.lang}.mp4" poster="/img/home/hero-800.webp" autoplay muted loop playsinline preload="auto" aria-label="${t.reelAlt}"></video></figure>
    <div class="tag"><span class="mono">${t.featured}</span><b>${t.featuredT}</b></div>
    <div class="badge" aria-hidden="true">
      <svg class="spin" viewBox="0 0 200 200"><defs><path id="circ" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"/></defs><circle cx="100" cy="100" r="98" fill="#2F5BFF"/><text><textPath href="#circ">GLOBAL EVENT PARTNER • SINCE 2025 • SEOUL •</textPath></text></svg>
      <span class="sg">↗</span>
    </div>
  </div>
</section>

<section class="dk marq mq sg bb" aria-label="${en ? 'What we do' : '행사 분야'}">
  <div class="l"><span style="padding-right:44px">${marq}</span><span aria-hidden="true" style="padding-right:44px">${marq}</span></div>
</section>

<section id="numbers" class="bb">
  <div class="wrap head" style="padding-top:clamp(72px,8vw,104px)">
    <div><p class="eyebrow mono k"><i></i>${t.numEy}</p><h2 class="h2 rv">${t.numH}</h2></div>
    <p class="lead rv">${t.numP}</p>
  </div>
  <div class="stats">
    ${t.stats.map((s, i) => `<div class="wrap stat">
      <div class="top mono"><span>(${pad(i + 1)})</span><span class="mut">${s.k}</span></div>
      <div class="fig"><div class="bar vt" style="height:${s.h}px${s.a ? ';background:var(--acc)' : ''}"></div><p class="num sg"><span class="count" style="--num:${s.n}"></span><small>${s.u}</small></p></div>
      <div><h3>${s.t}</h3><p>${s.s}</p></div>
    </div>`).join('')}
  </div>
</section>

<section id="work" class="wrap sec bb">
  <p class="eyebrow mono k"><i></i>${t.workEy}</p>
  <div class="head">
    <h2 class="h2 rv">${t.workH}</h2>
    <div class="chips" role="group" aria-label="${t.filterLabel}">
      ${t.filters.map(([id, l], i) => `<button class="chip" type="button" data-filter="${id}" aria-pressed="${i === 0}">${l} <sup>${pad(counts[id])}</sup></button>`).join('')}
    </div>
  </div>
  <div class="tbl" id="events">
    <div class="th mono" aria-hidden="true"><span class="c-no">${t.cols[0]}</span><span class="c-date">${t.cols[1]}</span><span class="c-name" style="font-size:12px">${t.cols[2]}</span><span class="c-cl">${t.cols[3]}</span><span class="c-sc" style="font-size:12px">${t.cols[4]}</span><span class="c-go" style="opacity:1"></span></div>
    ${EVENTS.map((e, i) => `<div class="tr" data-cat="${e.cat}">
      <span class="c-no mono">${pad(i + 1)}</span><span class="c-date sg">${e.date}</span><span class="c-name">${t.ev[i][0]}</span><span class="c-cl">${t.ev[i][1]}</span><span class="c-sc sg">${e.scale ? `${e.scale}<span class="mono">${e.unit === 'co' ? t.coUnit : t.pax}</span>` : '<span class="mut">—</span>'}</span><span class="c-go sg" aria-hidden="true">→</span>
      ${e.img ? pic(e.img, '', { sizes: '220px', cls: 'thumb' }) : ''}
    </div>`).join('')}
  </div>
  <div class="head" style="margin-top:96px"><p class="eyebrow mono"><i></i>${t.casesEy}</p><a class="ul sg" href="#contact" style="font-weight:700;font-size:16px">${t.allEvents}</a></div>
  <div class="cards">
    ${t.cases.map((c, i) => `<article class="card">
      <div class="im">${pic(c.img, c.alt, { sizes: '(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw' })}<span class="big sg${c.a ? ' a' : ''}">${c.big}</span><span class="no mono">${pad(i + 1)} / ${pad(t.cases.length)}</span></div>
      <div class="bd"><p class="k mono k">${c.k}</p><h3>${c.n}</h3><p class="sub">${c.s}</p><div class="ft"><p>${c.f}</p><span class="cor sg" aria-hidden="true">↗</span></div></div>
    </article>`).join('')}
  </div>
</section>

<section class="dk sec bb" aria-labelledby="partners-h">
  <div class="wrap head">
    <div><p class="eyebrow mono k"><i></i>${t.pEy}</p><h2 class="h2 rv" id="partners-h">${t.pH}</h2></div>
    <p class="lead rv">${t.pP}</p>
  </div>
  <div style="margin-top:64px;border-top:1px solid var(--dk-line)">
    ${t.partners.map(([g, n, list], i) => { const set = []; while (set.length < 10) set.push(...list); const run = (hide) => `<span class="lg-run"${hide ? ' aria-hidden="true"' : ''}>${set.map(([k, name], j) => logo(k, name, hide || j >= list.length)).join('')}</span>`; return `<div class="prow mq"><div class="wrap lab mono k"><span>${g}</span><b>${n}</b></div><div class="belt"><div class="${i % 2 ? 'r' : 'l'}">${run(false)}${run(true)}</div></div></div>`; }).join('')}
  </div>
</section>

<section id="services" class="bb">
  <div class="wrap sec" style="padding-bottom:56px"><p class="eyebrow mono k"><i></i>${t.sEy}</p><div class="head"><h2 class="h2 rv">${t.sH}</h2><p class="lead rv">${t.sP}</p></div></div>
  <div class="tiles">
    ${t.services.map((s, i) => `<a class="wrap tile" href="#contact">
      <div style="display:flex;justify-content:space-between;align-items:start"><span class="n sg">${pad(i + 1)}</span><span class="mono">${s.k}</span></div>
      <span class="t">${s.t}</span><span class="d">${s.d}</span>
      <ul class="mono k">${s.tags.map(x => `<li>${x}</li>`).join('')}</ul>
      <span class="rf"><b class="mono">${t.sRef}</b>${s.ref}</span>
      <span class="ar sg" aria-hidden="true">↗</span>
    </a>`).join('')}
  </div>
</section>

<section class="wrap sec bb">
  <p class="eyebrow mono k"><i></i>${t.eEy}</p>
  <div class="head"><h2 class="h2 rv">${t.eH}</h2><p class="lead rv">${t.eP}</p></div>
  <ol class="steps" style="list-style:none;padding:0">
    ${t.steps.map(([b, d], i) => `<li class="step"><div style="display:flex;justify-content:space-between"><span class="mono mut">${t.stepWord} ${pad(i + 1)}</span><span class="sg${i === 3 ? ' acc' : ''}" aria-hidden="true">→</span></div><span class="n sg${i === 3 ? ' acc' : ''}">${pad(i + 1)}</span><b>${b}</b><span class="d">${d}</span></li>`).join('')}
  </ol>
  <div class="track" aria-hidden="true"><i class="barx vt"></i></div>
  <p class="mono k" style="margin:16px 0 0;display:flex;gap:10px;align-items:center"><span class="sg acc" style="font-size:18px">↻</span>${t.loop}</p>
  <div class="ops">${t.ops.map(([h, p], i) => `<div><p class="mono acc" style="margin:0">${'ABC'[i]}</p><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
</section>

<section class="split bb">
  <div class="wrap main sec" style="border-right:2px solid var(--ink)">
    <p class="eyebrow mono k"><i></i>${t.rEy}</p>
    <h2 class="h2 rv" style="font-size:clamp(34px,4.4vw,66px)">${t.rH}</h2>
    <div class="boxes" style="grid-template-columns:repeat(auto-fit,minmax(230px,1fr));margin-top:56px">
      ${t.rel.map(([g, v, l, a]) => `<div><p class="mono k mut" style="margin:0">${g}</p><p class="v sg${a ? ' acc' : ''}">${v}</p><p class="t">${l}</p></div>`).join('')}
    </div>
    <p class="mut" style="margin:18px 0 0;font-size:13px">${t.rNote}</p>
  </div>
  <figure class="side-photo zoomable">${pic('danyang', t.rAlt, { sizes: '(max-width: 900px) 100vw, 40vw' })}<figcaption class="mono k">${t.rCap}</figcaption></figure>
</section>

<section id="strengths" class="wrap sec bb">
  <p class="eyebrow mono k"><i></i>${t.dEy}</p>
  <h2 class="h2 rv">${t.dH}</h2>
  <div style="display:flex;flex-wrap:wrap;gap:48px;margin-top:64px">
    <div class="cmp-wrap">
      <table class="cmp">
        <caption class="mono k">${t.cmpCap}</caption>
        <thead><tr class="mono k"><th scope="col">${t.cmpCols[0]}</th><th scope="col" style="width:150px">${t.cmpCols[1]}</th><th scope="col" class="g">${t.cmpCols[2]}</th></tr></thead>
        <tbody>${t.cmp.map(([k, a]) => `<tr><th scope="row">${k}</th><td><span class="mono k">${a}</span></td><td class="g"><svg width="22" height="22" viewBox="0 0 22 22" role="img" aria-label="${t.yes}"><circle cx="11" cy="11" r="10" fill="#2F5BFF"/><path d="M6.5 11.2l3 3 6-6.4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="square"/></svg></td></tr>`).join('')}</tbody>
      </table>
    </div>
    <div class="safety">
      <div class="hd"><p class="mono mut" style="margin:0">${t.safeK}</p><p class="big sg"><span class="count" style="--num:100"></span><span class="acc">%</span></p><p style="margin:14px 0 0;font-size:19px;font-weight:800;letter-spacing:-.02em">${t.safeT}</p></div>
      ${t.safety.map(([b, s], i) => `<div class="it"><span class="mono acc" style="padding-top:3px">${pad(i + 1)}</span><p><b>${b}</b><small>${s}</small></p></div>`).join('')}
    </div>
  </div>
</section>

<section class="dk sec bb">
  <div class="wrap">
    <p class="eyebrow mono k"><i></i>${t.cEy}</p>
    <h2 class="h2 rv">${t.cH}</h2>
    <p class="lead rv" style="margin-top:24px;max-width:46ch">${t.cP}</p>
  </div>
  <div class="wrap chs">
    <article class="ch">
      <div class="hd"><span class="mono">${t.ig.k}</span><span class="mono mut">${t.ig.h}</span></div>
      <div class="body"><div class="shot">${pic('instagram', t.ig.alt, { sizes: '132px' })}</div><div class="figs">${t.ig.figs.map(([v, l]) => `<div><p class="sg">${v}</p><p class="mono k">${l}</p></div>`).join('')}</div></div>
      <p class="desc">${t.ig.d}</p>
      <div class="cta"><a class="btn inv sm" href="${LINKS.instagram}" target="_blank" rel="noopener">${t.ig.b} <span class="ar">↗</span></a></div>
    </article>
    <article class="ch">
      <div class="hd"><span class="mono">${t.kg.k}</span><span class="mono k mut">${t.kg.h}</span></div>
      <div class="body"><div class="shot">${pic('kogemcon', t.kg.alt, { sizes: '132px' })}</div><div class="tags mono">${t.kg.tags.map((x, i) => `<span${i === 5 ? ' class="a"' : ''}>${x}</span>`).join('')}</div></div>
      <p class="desc">${t.kg.d}</p>
      <div class="cta"><a class="btn inv sm" href="${LINKS.kogemcon}" target="_blank" rel="noopener">${t.kg.b} <span class="ar">↗</span></a></div>
    </article>
  </div>
</section>

<section id="tour" class="wrap sec bb">
  <p class="eyebrow mono k"><i></i>${t.tEy}</p>
  <h2 class="h2 rv">${t.tH}</h2>
  <p class="lead rv" style="margin-top:28px;max-width:60ch">${t.tP}</p>
  <div class="timeline"><ol>${t.regions.map(([n, y, c]) => `<li><i class="${c}"></i><b class="sg">${n}</b><span class="mono k">${y}</span></li>`).join('')}</ol></div>
  <div class="boxes" style="grid-template-columns:repeat(auto-fit,minmax(180px,1fr));margin-top:64px">
    ${t.tStats.map(([v, l]) => `<div style="padding:26px 24px"><p class="sg" style="margin:0;font-size:52px;font-weight:700;letter-spacing:-.05em;line-height:1">${v}</p><p class="mut" style="margin:10px 0 0;font-size:14px;line-height:1.45">${l}</p></div>`).join('')}
  </div>
  <div class="tours">
    ${t.tours.map(([k, c, n, s, alt]) => `<figure class="zoomable"><div class="im">${pic(k, alt, { sizes: '(max-width: 700px) 100vw, 25vw' })}<span class="mono">${c}</span></div><figcaption><b>${n}</b><span>${s}</span></figcaption></figure>`).join('')}
  </div>
</section>

<section id="about" class="dk bb">
  <div class="wrap sec" style="padding-bottom:56px"><p class="eyebrow mono k"><i></i>${t.mEy}</p><h2 class="h2 rv">${t.mH}</h2></div>
  <div style="border-top:1px solid var(--dk-line)">
    ${t.mission.map(([w, d], i) => `<div class="wrap mrow"><span class="mono">(${['i', 'ii', 'iii', 'iv'][i]})</span><b>${w}</b><span>${d}</span></div>`).join('')}
  </div>
</section>

<section class="split bb">
  <div class="wrap sec" style="flex:1 1 420px;border-right:2px solid var(--ink)">
    <p class="eyebrow mono k"><i></i>${t.coEy}</p>
    <h2 class="h2 rv" style="font-size:clamp(32px,3.6vw,54px)">${t.coH}</h2>
    <dl class="facts">${t.facts.map(([k, v]) => `<dt class="mono k">${k}</dt><dd>${v}</dd>`).join('')}</dl>
  </div>
  <div class="wrap sec main" id="team">
    <p class="eyebrow mono k"><i></i>${t.tmEy}</p>
    <h2 class="h2 rv" style="font-size:clamp(32px,3.6vw,54px)">${t.tmH}</h2>
    <p class="lead rv" style="margin-top:20px;max-width:60ch">${t.tmP}</p>
    <div class="ceo">
      <figure>${pic('ceo', t.ceoAlt, { sizes: '(max-width: 900px) 320px, 240px' })}<figcaption class="mono">${t.ceoRole}</figcaption></figure>
      <div class="info">
        <p class="name">${t.ceoName}</p>
        <dl>${t.ceo.map(([k, v]) => `<div><dt class="mono k">${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        <blockquote><span class="q sg">“</span>${t.quote}</blockquote>
      </div>
    </div>
    <div class="boxes team">${t.team.map(([r, c, d], i) => `<div><p class="mono acc" style="margin:0">T${i + 1} · ${r}</p><b>${c}</b><p>${d}</p></div>`).join('')}</div>
    <p class="mono k mut" style="margin:16px 0 0">${t.langs}</p>
  </div>
</section>

<section class="wrap sec bb media">
  <div class="head"><div><p class="eyebrow mono k"><i></i>${t.meEy}</p><h2 class="h2 rv">${t.meH}</h2></div><p class="mono k mut" style="margin:0">${t.meNote}</p></div>
  <div style="margin-top:56px;border-top:2px solid var(--ink)">
    ${t.media.map(([o, d, ti], i) => `<a class="tr" href="${LINKS.press[i]}" target="_blank" rel="noopener"><span class="m-o sg">${o}</span><span class="m-d mono">${d}</span><span class="m-t">${ti}${t.kr}</span><span class="c-go sg" aria-hidden="true" style="width:auto">↗</span></a>`).join('')}
  </div>
</section>

<section id="careers" class="dk sec bb">
  <div class="wrap">
    <p class="eyebrow mono k"><i></i>${t.caEy}</p>
    <h2 class="h2 rv">${t.caH}</h2>
    <p class="lead rv" style="margin-top:24px;max-width:52ch">${t.caP}</p>
    <div class="job">
      <div>
        <div class="pills mono k">${t.jobPills.map((p, i) => `<span${i === 0 ? ' class="a"' : ''}>${p}</span>`).join('')}</div>
        <h3>${t.jobT}</h3>
        <ul>${t.jobL.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>
      <div>
        <p class="mono mut" style="margin:0 0 12px">${t.lookK}</p>
        ${t.look.map(([b, k, d, a]) => `<div class="crit"><div class="row"><b>${b}</b><span class="mono k" style="color:${a ? 'var(--acc)' : '#9a9a9a'}">${k}</span></div><p>${d}</p></div>`).join('')}
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:space-between;margin-top:32px">
      <ol class="process mono k">${t.process.map((p, i) => `<li${i === 3 ? ' class="a"' : ''}><i>${i + 1}</i>${p}</li>`).join('')}</ol>
      <a class="btn inv" href="/careers.html">${t.rolesBtn} <span class="ar">→</span></a>
    </div>
  </div>
</section>

<section id="profile" class="split bb">
  <div class="wrap sec" style="flex:1 1 460px;border-right:2px solid var(--ink)">
    <p class="eyebrow mono k"><i></i>${t.prEy}</p>
    <h2 class="h2 rv">${t.prH}</h2>
    <p class="lead" style="margin:24px 0 32px;max-width:42ch">${t.prP}</p>
    <ol class="toc">${t.toc.map((x, i) => `<li><span class="mono">${pad(i + 1)}</span>${x}</li>`).join('')}</ol>
    <p class="mono k mut" style="margin:18px 0 0">${t.pdfMeta}</p>
  </div>
  <form class="pf-form" id="bform" novalidate aria-label="${t.prEy}">
    <label class="field"><span>${t.bEmail}</span><input class="inp" id="b-email" type="email" placeholder="${t.bEmailPh}" autocomplete="email" required></label>
    <label class="field"><span>${t.bOrg}</span><input class="inp" id="b-org" type="text" placeholder="${t.bOrgPh}" autocomplete="organization"></label>
    <input class="hp" id="b-web" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <label class="cb"><input type="checkbox" id="b-agree" required><span>${t.bAgree}</span></label>
    <label class="cb"><input type="checkbox" id="b-mkt"><span>${t.bMkt}</span></label>
    <button class="btn pri wide" id="b-btn" type="submit" style="font-size:18px;padding:22px 28px">${t.bBtn} <span class="ar">↓</span></button>
    <p class="msg" id="b-msg" role="status" aria-live="polite"></p>
  </form>
</section>

<section id="contact" class="dk">
  <div class="wrap sec" style="padding-bottom:64px">
    <p class="eyebrow mono k"><i></i>${t.ctEy}</p>
    <h2 style="margin:24px 0 0;font-weight:900;font-size:${en ? 'clamp(56px,9vw,150px);letter-spacing:-.07em;line-height:.88' : 'clamp(40px,6vw,96px);letter-spacing:-.05em;line-height:1.05'}">${t.ctH}</h2>
  </div>
  <div class="aud">${t.aud.map(([b, p], i) => `<div class="wrap"><p class="mono acc" style="margin:0">${pad(i + 1)}</p><b>${b}</b><p>${p}</p></div>`).join('')}</div>
  <div class="ct">
    <div class="wrap ct-l">
      <div><p class="mono">${t.email}</p><p style="margin-top:8px;display:flex;gap:12px;align-items:center;flex-wrap:wrap"><a class="ul" href="mailto:girr.official@gmail.com" style="font-size:24px;font-weight:700;letter-spacing:-.02em">girr.official@gmail.com</a><button class="copy" type="button" data-copy="girr.official@gmail.com">${t.copy}</button></p></div>
      <div><p class="mono">${t.address}</p><p style="margin-top:8px;font-size:18px;line-height:1.55">${t.addr}</p></div>
      <div><p class="mono">Instagram</p><p style="margin-top:8px;font-size:18px"><a class="ul" href="${LINKS.instagram}" target="_blank" rel="noopener">@girr_official_ ↗</a></p></div>
    </div>
    <div class="wrap ct-r">
      <form class="cf" id="cform" novalidate aria-label="${t.formH}">
        <fieldset class="full"><legend class="field"><span>${t.typeL}</span></legend>
          <div class="chips" role="radiogroup" aria-label="${t.typeL}">${t.types.map((x, i) => `<label class="chip"><input type="radio" name="type" value="${x.replace(/&amp;/g, '&')}"${i === 0 ? ' checked' : ''}>${x}</label>`).join('')}</div>
        </fieldset>
        <label class="field"><span>${t.f.name}</span><input class="inp" id="f-name" autocomplete="name" required></label>
        <label class="field"><span>${t.f.org}</span><input class="inp" id="f-org" autocomplete="organization" required></label>
        <label class="field"><span>${t.f.email}</span><input class="inp" id="f-email" type="email" autocomplete="email" required></label>
        <label class="field"><span>${t.f.tel}</span><input class="inp" id="f-tel" type="tel" autocomplete="tel"></label>
        <label class="field"><span>${t.f.date}</span><input class="inp" id="f-date" placeholder="${t.f.datePh}"></label>
        <label class="field"><span>${t.f.size}</span><select class="inp" id="f-size">${t.f.sizeOpts.map((o, i) => `<option${i === 0 ? ' value=""' : ''}>${o}</option>`).join('')}</select></label>
        <label class="field full"><span>${t.f.msg}</span><textarea class="inp" id="f-msg" rows="4" placeholder="${t.f.msgPh}" required></textarea></label>
        <label class="cb full" style="color:#ccc"><input type="checkbox" id="f-agree" required><span>${t.cAgree}</span></label>
        <div class="full"><button class="btn pri wide" type="submit" style="font-size:19px;padding:24px 30px">${t.cBtn} <span class="ar">→</span></button><p class="mono k mut" style="margin:12px 0 0;text-transform:none;letter-spacing:.02em">${t.cNote}</p><p class="msg" id="c-msg" role="status" aria-live="polite" style="margin-top:8px"></p></div>
      </form>
    </div>
  </div>
</section>
</main>

${chromeFoot(lang)}

<script src="/config.js"></script>
<script src="/home.js?v=${IMG.__v}" defer></script>
</body>
</html>
`;
}

module.exports = { ORG, render, chromeTop, chromeFoot, T, IMG, EVENTS };
