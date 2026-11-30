// 기르 홈페이지 동작: 메뉴, 시계, 필터, 폼, 복사, 스크롤 표시
(function () {
  var L = document.documentElement.lang === 'ko' ? 'ko' : 'en';
  var T = {
    en: { copy: 'Copy', copied: 'Copied ✓', selected: 'Selected', bEmail: 'Please check your email address.', bAgree: 'Please agree to the required item to download.', bWait: 'Preparing your PDF…', bOk: 'Download started. If it didn’t, <a href="{pdf}" download>download it here</a>.', bErr: 'Something went wrong. Please try again, or email girr.official@gmail.com.', cMiss: 'Please check: ', cName: 'name', cOrg: 'organization', cEmail: 'a valid email', cMsg: 'message', cAgree: 'privacy consent', cOk: 'Your mail app is ready with the inquiry. If it didn’t open, write to girr.official@gmail.com.', subj: '[GIRR inquiry] ', pdfName: 'GIRR_Company_Profile_2026.pdf', fields: ['Type', 'Name', 'Organization', 'Email', 'Phone', 'Preferred date', 'Expected attendance', 'Message'] },
    ko: { copy: '복사', copied: '복사됨 ✓', selected: '선택됨', bEmail: '이메일 주소를 확인해 주세요.', bAgree: '필수 항목(개인정보 수집·이용)에 동의해 주세요.', bWait: '준비 중입니다…', bOk: '다운로드를 시작했습니다. 시작되지 않으면 <a href="{pdf}" download>여기를 눌러 주세요</a>.', bErr: '잠시 후 다시 시도해 주세요. 계속 안 되면 girr.official@gmail.com 으로 요청해 주세요.', cMiss: '다음 항목을 확인해 주세요: ', cName: '담당자명', cOrg: '기관·회사명', cEmail: '올바른 이메일', cMsg: '문의 내용', cAgree: '개인정보 수집 동의', cOk: '메일 앱에 문의 내용을 채워 두었습니다. 메일 앱이 열리지 않으면 girr.official@gmail.com 으로 직접 보내주세요.', subj: '[기르 문의] ', pdfName: '기르_GIRR_회사소개서_2026.pdf', fields: ['문의 유형', '담당자', '기관·회사', '이메일', '연락처', '희망 일정', '예상 규모', '문의 내용'] }
  }[L];
  function $(id) { return document.getElementById(id); }

  // 예전 사이트가 남긴 서비스워커와 캐시 제거
  try {
    if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistrations().then(function (rs) { rs.forEach(function (r) { r.unregister(); }); });
    if (window.caches && caches.keys) caches.keys().then(function (ks) { ks.forEach(function (k) { caches.delete(k); }); });
  } catch (e) {}

  // 서울 시각
  var clock = $('kst');
  function tick() { try { clock.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit' }); } catch (e) {} }
  if (clock) { tick(); setInterval(tick, 15000); }

  // 모바일 메뉴
  var burger = $('burger'), nav = $('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () { var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.focus(); } });
  }

  // 스크롤 진행바 (CSS scroll-timeline 미지원 브라우저용) + 현재 메뉴 표시
  var prog = $('prog');
  var cssScroll = window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()');
  var links = [].slice.call(document.querySelectorAll('#nav a[href^="#"]'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function onScroll() {
    var h = document.documentElement, max = h.scrollHeight - innerHeight;
    if (prog && !cssScroll) prog.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
    var cur = -1; secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < innerHeight * .35) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // 숫자 카운트 (화면에 들어올 때 한 번)
  var cnt = [].slice.call(document.querySelectorAll('.count'));
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var co = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('run'); co.unobserve(e.target); } }); }, { threshold: .4 });
    cnt.forEach(function (el) { co.observe(el); });
  }

  // 수행 실적 필터
  var chips = [].slice.call(document.querySelectorAll('[data-filter]'));
  chips.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.dataset.filter, n = 0;
      chips.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      document.querySelectorAll('#events .tr').forEach(function (r) {
        var show = f === 'all' || r.dataset.cat === f; r.classList.toggle('hide', !show);
        if (show) { n++; r.querySelector('.c-no').textContent = (n < 10 ? '0' : '') + n; }
      });
    });
  });

  // 이메일 복사
  document.querySelectorAll('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.dataset.copy;
      function done() { b.textContent = T.copied; setTimeout(function () { b.textContent = T.copy; }, 1600); }
      try { navigator.clipboard.writeText(t).then(done, function () { b.textContent = T.selected; }); } catch (e) { b.textContent = T.selected; }
    });
  });

  // 회사소개서 신청 → Supabase 기록 후 PDF 다운로드
  var bf = $('bform');
  if (bf) {
    var PDF = '/files/girr-company-profile-2026.pdf', busy = false;
    var dl = function () { var a = document.createElement('a'); a.href = PDF; a.download = T.pdfName; document.body.appendChild(a); a.click(); a.remove(); };
    bf.addEventListener('submit', function (e) {
      e.preventDefault(); if (busy) return;
      var m = $('b-msg'); m.className = 'msg';
      if ($('b-web').value) return;
      var email = $('b-email').value.trim(), org = $('b-org').value.trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { m.className = 'msg err'; m.textContent = T.bEmail; $('b-email').focus(); return; }
      if (!$('b-agree').checked) { m.className = 'msg err'; m.textContent = T.bAgree; return; }
      busy = true; $('b-btn').disabled = true; m.textContent = T.bWait;
      fetch(window.GIRR_SUPABASE_URL + '/rest/v1/brochure_requests', {
        method: 'POST',
        headers: { apikey: window.GIRR_SUPABASE_ANON_KEY, Authorization: 'Bearer ' + window.GIRR_SUPABASE_ANON_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ email: email, company: org || null, marketing_opt_in: $('b-mkt').checked, consent_at: new Date().toISOString() })
      })
        .then(function (r) { if (!r.ok) throw new Error(r.status); dl(); m.className = 'msg ok'; m.innerHTML = T.bOk.replace('{pdf}', PDF); bf.reset(); })
        .catch(function () { m.className = 'msg err'; m.textContent = T.bErr; })
        .then(function () { busy = false; $('b-btn').disabled = false; });
    });
  }

  // 문의 → 메일 앱으로 내용 채우기
  var cf = $('cform');
  if (cf) {
    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      var g = function (id) { return $(id).value.trim(); }, msg = $('c-msg'), miss = [];
      if (!g('f-name')) miss.push(T.cName);
      if (!g('f-org')) miss.push(T.cOrg);
      var em = g('f-email'); if (!/^\S+@\S+\.\S+$/.test(em)) miss.push(T.cEmail);
      if (!g('f-msg')) miss.push(T.cMsg);
      if (!$('f-agree').checked) miss.push(T.cAgree);
      if (miss.length) { msg.className = 'msg err'; msg.textContent = T.cMiss + miss.join(', '); return; }
      var type = (cf.querySelector('input[name=type]:checked') || {}).value || '';
      var F = T.fields, v = [type, g('f-name'), g('f-org'), em, g('f-tel') || '-', g('f-date') || '-', g('f-size') || '-'];
      var body = F.slice(0, 7).map(function (k, i) { return k + ': ' + v[i]; }).concat(['', F[7] + ':', g('f-msg')]).join('\n');
      location.href = 'mailto:girr.official@gmail.com?subject=' + encodeURIComponent(T.subj + type + ' · ' + g('f-org')) + '&body=' + encodeURIComponent(body);
      msg.className = 'msg ok'; msg.textContent = T.cOk;
    });
  }
})();
