/* =========================================================
   별별스튜디오 (Byeolbyeol Studio) — bbstudiokr
   Language toggle (KO/EN) · Large text toggle · Email copy
   No external requests. No inline handlers.
   ========================================================= */
(function () {
  'use strict';

  var KEY_LANG = 'bbstudio_lang';
  var KEY_BIG = 'bbstudio_large_text';
  var EMAIL = 'help.bbstudio@gmail.com';

  var DICT = {
    ko: {
      'meta.title': '별별스튜디오 | 사주·타로·손금을 만드는 디지털 콘텐츠 스튜디오',
      'meta.desc': '별별스튜디오는 전통 명리학과 AI를 잇는 사주·타로·손금 서비스를 만듭니다. 별별사주, 별별타로, 별별손금.',

      'a11y.skip': '본문 바로가기',
      'a11y.brandHome': '별별스튜디오 홈',
      'a11y.topNav': '주요 메뉴',
      'a11y.bigTextAria': '가+ 큰 글씨 모드',
      'a11y.glyph': '가+',
      'a11y.bigText': '큰 글씨',

      'nav.brands': '브랜드',
      'nav.values': '가치',
      'nav.roadmap': '로드맵',
      'nav.contact': '문의',

      'hero.eyebrow': '별별스튜디오 · 디지털 콘텐츠 스튜디오',
      'hero.title1': '별처럼 다른 오늘을,',
      'hero.title2': '더 가볍고 따뜻하게.',
      'hero.lead': '별별스튜디오는 전통 명리학과 AI를 잇는 사주·타로·손금 서비스를 만듭니다. 누구나 부담 없이, 안심하고 볼 수 있도록.',
      'hero.cta1': '서비스 둘러보기',
      'hero.cta2': '문의하기',
      'hero.chipTitle': '별별사주 · 별별타로',
      'hero.chipSub': '지금 미리보기로 만나보세요',

      'facts.v1': '3',
      'facts.l1': '브랜드 라인',
      'facts.v2': '4개 언어',
      'facts.l2': '한·영·일·중 지원',
      'facts.v3': '990원~',
      'facts.l3': '가볍고 투명한 가격',
      'facts.v4': '저장 안 함',
      'facts.l4': '손금 사진 분석 후 바로 삭제',

      'brands.eyebrow': 'BRANDS · 브랜드',
      'brands.title': '세 가지 별, 하나의 스튜디오',
      'brands.sub': '각자의 자리에서 오늘을 읽는 세 가지 서비스. 별별사주·별별타로·별별손금을 지금 만나볼 수 있습니다.',

      'b.open': '바로 가기',

      'b.saju.name': '별별사주',
      'b.saju.desc': '전통 명리학 기반 AI 사주·궁합·신년운세. 오늘의 운세부터 펫궁합까지 한곳에서.',
      'b.saju.t1': '오늘의 운세',
      'b.saju.t2': '연애·궁합',
      'b.saju.t3': '신년운세',
      'b.saju.t4': '펫궁합',
      'b.saju.openAria': '별별사주 열기 (새 창)',

      'b.tarot.name': '별별타로',
      'b.tarot.desc': '7모드 7덱(정통 RWS·레노먼드·주역 등) 감성 AI 타로.',
      'b.tarot.t1': '7모드 7덱',
      'b.tarot.t2': '정통 RWS 78장',
      'b.tarot.t3': '레노먼드 36장',
      'b.tarot.t4': '주역 64괘',
      'b.tarot.openAria': '별별타로 열기 (새 창)',

      'b.palm.name': '별별손금',
      'b.palm.desc': '손금 사진 저장 안 함 원칙의 정밀 손금 풀이 앱. 사진은 분석 후 바로 삭제돼요.',
      'b.palm.t1': '정밀 손금 · 4선 심층',
      'b.palm.t2': '사진 저장 안 함',
      'b.palm.t3': '결과 카드',
      'b.palm.openAria': '별별손금 열기 (새 창)',

      'values.eyebrow': 'VALUES · 핵심 가치',
      'values.title': '우리가 지키는 세 가지',
      'values.sub': '좋은 운세 콘텐츠는 가격도, 보안도, 경험도 가벼워야 한다고 믿습니다.',

      'v1.title': '가볍고 투명한 가격',
      'v1.desc': '부담 없는 990원부터. 누구나 쉽게 볼 수 있도록 ‘가+ 큰 글씨’ 모드도 함께 지원합니다.',
      'v1.c1': '990원부터',
      'v1.c2': '가+ 큰 글씨',

      'v2.title': '안심 보안·프라이버시',
      'v2.desc': '손금 사진은 분석 후 바로 삭제합니다. 엄격한 웹 보안 정책과 투명한 약관으로 안심하고 이용할 수 있습니다.',
      'v2.c1': '분석 후 바로 삭제',
      'v2.c2': '엄격한 웹 보안 정책',
      'v2.c3': '투명한 약관',

      'v3.title': '글로벌 확장',
      'v3.desc': '한국어·영어·일본어·중국어를 지원하고, 해외 분리 출시를 준비하고 있습니다.',
      'v3.c1': '한국어·영어·일본어·중국어',
      'v3.c2': '해외 분리 출시 준비',

      'road.eyebrow': 'ROADMAP · 오픈 소식',
      'road.title': '차근차근, 별을 밝히는 중',
      'road.sub': '공개 테스트부터 정식 오픈, 글로벌 버전까지 순서대로 준비하고 있습니다.',

      'r1.date': '2026년 12월',
      'r1.title': '서비스 공개 테스트',
      'r1.state': '지금',
      'r1.desc': '별별사주 · 별별타로를 미리보기로 먼저 공개했어요.',

      'r2.date': '2027년 1월',
      'r2.title': '정식 오픈 목표',
      'r2.state': '다음',
      'r2.desc': '결제와 정식 서비스를 준비하고 있어요.',

      'r3.date': '글로벌',
      'r3.title': '글로벌 버전 순차 확대',
      'r3.state': '이후',
      'r3.desc': '영어·일본어·중국어권을 위한 해외 분리 출시를 준비해요.',

      'contact.eyebrow': 'CONTACT · 문의',
      'contact.title': '궁금한 점이 있으신가요?',
      'contact.lead': '서비스 이용, 광고·제휴, 협업 제안 등 어떤 이야기든 편하게 메일 주세요.',
      'contact.copyAria': '메일 주소 복사',
      'contact.copy': '주소 복사',
      'contact.mail': '메일 보내기',
      'contact.note': '버튼을 누르면 메일 주소가 복사됩니다.',

      'toast.copied': '메일 주소를 복사했어요',
      'toast.copyFail': '주소를 선택했어요 — 직접 복사해 주세요',

      'footer.tagline': '별처럼 다른 오늘을, 더 가볍고 따뜻하게.',
      'footer.bizTitle': '사업자 정보',
      'footer.nameLabel': '상호',
      'footer.nameVal': '별별스튜디오 (Byeolbyeol Studio)',
      'footer.ceoLabel': '대표자',
      'footer.ceo': '박희경',
      'footer.regLabel': '사업자등록번호',
      'footer.salesLabel': '통신판매업 신고번호',
      'footer.tbd': '발급 후 기재 예정',
      'footer.addrLabel': '사업장 주소',
      'footer.addr': '인천광역시 연수구 앵고개로 262, 801호/802호(동춘동, 동경프라자)',
      'footer.mailLabel': '문의 메일',
      'footer.telLabel': '고객센터',
      'footer.tel': '010-8082-9466',
      'footer.domainLabel': '공식 도메인',
      'footer.rights': '© 2026 별별스튜디오 Byeolbyeol Studio.',
      'footer.gaNote': '방문 통계 분석을 위해 Google 애널리틱스(GA4)를 사용하며, 개인을 식별하는 정보나 입력 데이터는 전송되지 않습니다.',
      'footer.navAria': '푸터 메뉴'
    },

    en: {
      'meta.title': 'Byeolbyeol Studio | Saju, Tarot & Palm Reading Services',
      'meta.desc': 'Byeolbyeol Studio is a digital content studio crafting Saju, tarot, and palm reading services — warm, private, and open to the world.',

      'a11y.skip': 'Skip to content',
      'a11y.brandHome': 'Byeolbyeol Studio home',
      'a11y.topNav': 'Main menu',
      'a11y.bigTextAria': 'A+ Larger text mode',
      'a11y.glyph': 'A+',
      'a11y.bigText': 'Larger text',

      'nav.brands': 'Brands',
      'nav.values': 'Values',
      'nav.roadmap': 'Roadmap',
      'nav.contact': 'Contact',

      'hero.eyebrow': 'Byeolbyeol Studio · Digital Content Studio',
      'hero.title1': 'Every day has its own star,',
      'hero.title2': 'made lighter and warmer.',
      'hero.lead': 'Byeolbyeol Studio blends traditional wisdom with AI to craft Saju, tarot, and palm reading services — approachable, private, and easy for everyone.',
      'hero.cta1': 'Explore our brands',
      'hero.cta2': 'Get in touch',
      'hero.chipTitle': 'Byeolbyeol Saju · Tarot',
      'hero.chipSub': 'Open now in preview',

      'facts.v1': '3',
      'facts.l1': 'Brand lines',
      'facts.v2': '4 languages',
      'facts.l2': 'KO · EN · JA · ZH',
      'facts.v3': '$0.99~',
      'facts.l3': 'Fair, transparent pricing',
      'facts.v4': 'Not stored',
      'facts.l4': 'Palm photos deleted after reading',

      'brands.eyebrow': 'BRANDS',
      'brands.title': 'Three stars, one studio',
      'brands.sub': 'Three services, each reading the day from its own place — all three are open now in preview.',

      'b.open': 'Visit site',

      'b.saju.name': 'Byeolbyeol Saju',
      'b.saju.desc': 'AI Saju, compatibility, and new-year readings rooted in traditional myeongri learning — from today’s fortune to pet compatibility, all in one place.',
      'b.saju.t1': 'Daily fortune',
      'b.saju.t2': 'Love & compatibility',
      'b.saju.t3': 'New year',
      'b.saju.t4': 'Pet compatibility',
      'b.saju.openAria': 'Open Byeolbyeol Saju (new tab)',

      'b.tarot.name': 'Byeolbyeol Tarot',
      'b.tarot.desc': 'A soulful AI tarot with 7 modes and 7 decks — classic RWS, Lenormand, I Ching, and more.',
      'b.tarot.t1': '7 modes · 7 decks',
      'b.tarot.t2': 'Classic RWS 78',
      'b.tarot.t3': 'Lenormand 36',
      'b.tarot.t4': 'I Ching 64',
      'b.tarot.openAria': 'Open Byeolbyeol Tarot (new tab)',

      'b.palm.name': 'Byeolbyeol Palm',
      'b.palm.desc': 'A precise palm reading app built on a no-photo-storage rule — your photo is deleted right after the reading.',
      'b.palm.t1': 'Detailed palm · 4-line deep read',
      'b.palm.t2': 'No photos stored',
      'b.palm.t3': 'Share cards',
      'b.palm.openAria': 'Open Byeolbyeol Palm (new tab)',

      'values.eyebrow': 'VALUES',
      'values.title': 'Three things we hold to',
      'values.sub': 'We believe good fortune content should stay light in price, strict in privacy, and open to the world.',

      'v1.title': 'Fair, transparent pricing',
      'v1.desc': 'From just $0.99. A Larger text mode is built in, so anyone can read comfortably.',
      'v1.c1': 'From $0.99',
      'v1.c2': 'Larger text mode',

      'v2.title': 'Privacy you can trust',
      'v2.desc': 'Palm photos are deleted immediately after analysis. Strict web security and transparent terms keep you protected.',
      'v2.c1': 'Deleted after analysis',
      'v2.c2': 'Strict web security',
      'v2.c3': 'Clear terms',

      'v3.title': 'Going global',
      'v3.desc': 'Available in Korean, English, Japanese, and Chinese — with separate overseas launches in preparation.',
      'v3.c1': 'KO · EN · JA · ZH',
      'v3.c2': 'Overseas launches in prep',

      'road.eyebrow': 'ROADMAP',
      'road.title': 'Lighting the stars, step by step',
      'road.sub': 'From public beta to official launch and global versions — one careful step at a time.',

      'r1.date': 'Dec 2026',
      'r1.title': 'Public beta',
      'r1.state': 'Now',
      'r1.desc': 'Byeolbyeol Saju and Tarot are open now in preview.',

      'r2.date': 'Jan 2027',
      'r2.title': 'Official launch target',
      'r2.state': 'Next',
      'r2.desc': 'Preparing payments and the full service.',

      'r3.date': 'Global',
      'r3.title': 'Global versions, rolled out',
      'r3.state': 'Later',
      'r3.desc': 'Separate overseas releases for English, Japanese, and Chinese readers.',

      'contact.eyebrow': 'CONTACT',
      'contact.title': 'Have a question?',
      'contact.lead': 'Questions about our services, advertising, partnerships, or collaborations — feel free to email us anytime.',
      'contact.copyAria': 'Copy email address',
      'contact.copy': 'Copy address',
      'contact.mail': 'Send email',
      'contact.note': 'Press the button to copy the email address.',

      'toast.copied': 'Email address copied',
      'toast.copyFail': 'Address selected — please copy it',

      'footer.tagline': 'Every day has its own star — made lighter and warmer.',
      'footer.bizTitle': 'Business information',
      'footer.nameLabel': 'Brand',
      'footer.nameVal': 'Byeolbyeol Studio (별별스튜디오)',
      'footer.ceoLabel': 'CEO',
      'footer.ceo': 'Heekyoung Park',
      'footer.regLabel': 'Business registration No.',
      'footer.salesLabel': 'Mail-order sales No.',
      'footer.tbd': 'To be updated after issuance',
      'footer.addrLabel': 'Business address',
      'footer.addr': '801/802, Donggyeong Plaza, 262 Aenggogae-ro, Yeonsu-gu, Incheon, Republic of Korea',
      'footer.mailLabel': 'Contact',
      'footer.telLabel': 'Customer center',
      'footer.tel': '+82-10-8082-9466',
      'footer.domainLabel': 'Official domain',
      'footer.rights': '© 2026 Byeolbyeol Studio.',
      'footer.gaNote': 'We use Google Analytics (GA4) to understand aggregate visits. No personally identifiable information or reading inputs are sent.',
      'footer.navAria': 'Footer menu'
    }
  };

  /* 🌐 앱 링크 — 영어 모드에서는 3개 앱 모두 /en/ 으로 자동 전환 */
  var APP_LINKS = {
    ko: {
      saju: 'https://bbsaju.com/',
      tarot: 'https://tarot.bbsaju.com/',
      palm: 'https://songeum.bbsaju.com/'
    },
    en: {
      saju: 'https://bbsaju.com/en/',
      tarot: 'https://tarot.bbsaju.com/en/',
      palm: 'https://songeum.bbsaju.com/en/'
    }
  };

  /* 🌐 부팅 언어 우선순위: ① URL ?lang= ② 저장된 선택(localStorage) ③ 브라우저 언어(첫 방문, ko* → ko · 그 외 전부 → en) */
  function normalizeLang(v) {
    var s = String(v == null ? '' : v).trim().toLowerCase().replace(/_/g, '-');
    if (!s) return '';
    var base = s.split('-')[0];
    if (base === 'ko') return 'ko';
    if (base === 'en') return 'en';
    return '';
  }

  function detectBrowserLang() {
    var list = [];
    try {
      if (navigator && Array.isArray(navigator.languages) && navigator.languages.length) list = navigator.languages.slice();
      else if (navigator && navigator.language) list = [navigator.language];
    } catch (e) {
      /* ignore */
    }
    if (!list.length) return 'ko';
    var primary = String(list[0] || '').trim().toLowerCase().split(/[-_]/)[0];
    return primary === 'ko' ? 'ko' : 'en';
  }

  function resolveBootLang() {
    var urlLang = '';
    try {
      urlLang = normalizeLang(new URLSearchParams(window.location.search).get('lang'));
    } catch (e) {
      /* ignore */
    }
    if (urlLang) return { lang: urlLang, persist: true };
    var saved = '';
    try {
      saved = normalizeLang(localStorage.getItem(KEY_LANG));
    } catch (e) {
      /* ignore */
    }
    if (saved) return { lang: saved, persist: false };
    return { lang: detectBrowserLang(), persist: false };
  }

  var boot = resolveBootLang();
  var lang = boot.lang;
  var big = false;

  try {
    big = localStorage.getItem(KEY_BIG) === '1';
  } catch (e) {
    /* storage unavailable: keep defaults */
  }

  function $(id) {
    return document.getElementById(id);
  }

  function has(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function setMeta(attr, key, value) {
    var el = document.head.querySelector('meta[' + attr + '="' + key + '"]');
    if (el) el.setAttribute('content', value);
  }

  function t(key) {
    var d = DICT[lang] || DICT.ko;
    if (has(d, key)) return d[key];
    if (has(DICT.ko, key)) return DICT.ko[key];
    return '';
  }

  function applyLang(next, persist) {
    lang = next === 'en' ? 'en' : 'ko';
    var d = DICT[lang];

    document.documentElement.setAttribute('lang', lang);
    document.title = d['meta.title'];
    setMeta('name', 'description', d['meta.desc']);
    setMeta('name', 'twitter:title', d['meta.title']);
    setMeta('name', 'twitter:description', d['meta.desc']);
    setMeta('property', 'og:title', d['meta.title']);
    setMeta('property', 'og:description', d['meta.desc']);
    setMeta('property', 'og:locale', lang === 'en' ? 'en_US' : 'ko_KR');
    setMeta('property', 'og:locale:alternate', lang === 'en' ? 'ko_KR' : 'en_US');

    var appLinks = APP_LINKS[lang] || APP_LINKS.ko;
    var linkNodes = document.querySelectorAll('[data-app-link]');
    for (var k = 0; k < linkNodes.length; k++) {
      var appKey = linkNodes[k].getAttribute('data-app-link');
      if (has(appLinks, appKey)) linkNodes[k].setAttribute('href', appLinks[appKey]);
    }

    var textNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textNodes.length; i++) {
      var key = textNodes[i].getAttribute('data-i18n');
      if (has(d, key)) textNodes[i].textContent = d[key];
    }

    var phoneLink = $('footerPhone');
    if (phoneLink) phoneLink.setAttribute('href', lang === 'en' ? 'tel:+821080829466' : 'tel:010-8082-9466');

    var ariaNodes = document.querySelectorAll('[data-i18n-aria-label]');
    for (var j = 0; j < ariaNodes.length; j++) {
      var ariaKey = ariaNodes[j].getAttribute('data-i18n-aria-label');
      if (has(d, ariaKey)) ariaNodes[j].setAttribute('aria-label', d[ariaKey]);
    }

    var langLabel = $('langLabel');
    var langBtn = $('langBtn');
    if (langLabel && langBtn) {
      langLabel.textContent = lang === 'ko' ? 'EN' : '한국어';
      langLabel.setAttribute('lang', lang === 'ko' ? 'en' : 'ko');
      langBtn.setAttribute('aria-label', lang === 'ko' ? 'Switch to English' : '한국어로 보기');
    }

    if (persist !== false) {
      try {
        localStorage.setItem(KEY_LANG, lang);
      } catch (e) {
        /* ignore */
      }
    }
  }

  function applyBig(on, persist) {
    big = !!on;
    document.documentElement.classList.toggle('large-text', big);
    var btn = $('bigTextBtn');
    if (btn) btn.setAttribute('aria-pressed', big ? 'true' : 'false');
    if (persist !== false) {
      try {
        localStorage.setItem(KEY_BIG, big ? '1' : '0');
      } catch (e) {
        /* ignore */
      }
    }
  }

  var toastTimer = null;

  function showToast(message) {
    var el = $('toast');
    if (!el) return;

    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }

    el.textContent = message;
    el.removeAttribute('hidden');
    // Restart the CSS transition if a toast is already visible.
    void el.offsetWidth;
    el.classList.add('show');

    toastTimer = setTimeout(function () {
      el.classList.remove('show');
      toastTimer = setTimeout(function () {
        el.setAttribute('hidden', '');
        toastTimer = null;
      }, 280);
    }, 2600);
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.setAttribute('aria-hidden', 'true');
      ta.className = 'sr-only';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function copyEmail() {
    var done = function (ok) {
      showToast(t(ok ? 'toast.copied' : 'toast.copyFail'));
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(EMAIL).then(
        function () {
          done(true);
        },
        function () {
          done(legacyCopy(EMAIL));
        }
      );
    } else {
      done(legacyCopy(EMAIL));
    }
  }

  function init() {
    var bigBtn = $('bigTextBtn');
    var langBtn = $('langBtn');
    var copyBtn = $('copyEmailBtn');

    if (bigBtn) {
      bigBtn.addEventListener('click', function () {
        applyBig(!big, true);
      });
    }

    if (langBtn) {
      langBtn.addEventListener('click', function () {
        applyLang(lang === 'ko' ? 'en' : 'ko', true);
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', copyEmail);
    }

    applyBig(big, false);
    applyLang(lang, boot.persist);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
