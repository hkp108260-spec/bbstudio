# 별별스튜디오 공식 소개 홈페이지 (`bbstudio.kr`)

별별스튜디오(Byeolbyeol Studio)의 공식 브랜드 소개 사이트입니다. **순수 정적 HTML/CSS/JS**로만 만들었고, 외부 CDN·폰트·API 요청은 0건입니다. 방문 통계 분석용 **Google Analytics 4(GA4 · `G-R2QB28SVJ1`)** 만 `ga-init.js`·`gtag.js`로 불러옵니다(개인식별 정보·입력값 전송 없음 · 2026-12-28).

- 공식 도메인: `bbstudio.kr` (`CNAME`)
- 대표자: 박희경
- 문의 메일: `help.bbstudio@gmail.com`
- 고객센터(업무폰): `010-8082-9466` (EN `+82-10-8082-9466`)
- 저장소: 이 폴더(`bbstudio-web`)를 GitHub Pages 등 정적 호스팅에 올리면 바로 동작합니다.

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 랜딩 페이지 본문. CSP·referrer·OG 메타, SVG 파비콘(data URI), 인라인 SVG 워드마크/일러스트/아이콘 |
| `styles.css` | 웜 아이보리(`#FAF8F4`) · 미드나잇 네이비(`#171C28`) · 샴페인 골드(`#C49A45`) 디자인 시스템, 반응형, `가+ 큰 글씨` 모드 |
| `app.js` | 한국어/English 전환(사전 내장 · 부팅 언어 자동 감지), `가+ 큰 글씨` 토글, 메일 주소 복사 + 토스트. `localStorage` 저장 |
| `ga-init.js` | Google Analytics 4(GA4 · `G-R2QB28SVJ1`) 초기화 — CSP가 인라인 스크립트를 막아 로컬 파일로 분리. `gtag.js` 로더는 `index.html` `<head>` |
| `CNAME` | GitHub Pages 커스텀 도메인 `bbstudio.kr` |
| `robots.txt` | 전체 허용 + `sitemap.xml` 위치 · `index.html`에 Google 소유확인 메타태그 (2026-12-27 검색 등록) |
| `sitemap.xml` | `https://bbstudio.kr/` 등록 (`lastmod` 2026-12-26) |
| `README.md` | 이 문서 |

## 로컬 미리보기

```bash
cd bbstudio-web   # 또는 압축을 푼 폴더
python3 -m http.server 8080
# http://127.0.0.1:8080/
```

## 섹션 구성

1. **히어로** — "별처럼 다른 오늘을, 더 가볍고 따뜻하게." + 별자리 SVG 아트 + 핵심 수치 4개(브랜드 3, 4개 언어, 990원~, 저장 안 함 — 손금 사진 분석 후 바로 삭제)
2. **브랜드(BRANDS)** — 3열 그리드(모바일 1열). 카드 헤더는 사각 아이콘 오른쪽에 eyebrow(`SAJU` 등)와 제목을 나란히 두고, 상태 배지 없이 하단 `바로 가기 ↗` 버튼만 링크 역할을 합니다. 태그 칩은 모바일 390px·360px에서도 한 줄.
   - 별별사주 — `https://bbsaju.com`
   - 별별타로 — `https://tarot.bbsaju.com`
   - 별별손금 — `https://songeum.bbsaju.com`
3. **핵심 가치(VALUES)** — 가볍고 투명한 가격 / 안심 보안·프라이버시 / 글로벌 확장
4. **로드맵(ROADMAP)** — 타임라인 3줄: 2026년 12월 서비스 공개 테스트 → 2027년 1월 정식 오픈 목표 → 글로벌 버전 순차 확대
5. **문의(CONTACT)** — `help.bbstudio@gmail.com` · `주소 복사` 버튼(토스트) · `mailto:` 링크
6. **푸터** — 상호·대표자·사업자등록번호·통신판매업 신고번호·사업장 주소·문의 메일·고객센터 번호·공식 도메인

## 2026-12-28 사업자정보 반영 현황

| 위치 | 필드 | 값 |
| --- | --- | --- |
| 푸터 `data-biz-field="bizReg"` | 사업자등록번호 | `882-25-02271` |
| 푸터 `data-biz-field="salesReg"` | 통신판매업 신고번호 | `발급 후 기재 예정` (통신판매업 신고 후 `footer.tbd` 대신 숫자로 교체) |
| 푸터 `footer.addr` | 사업장 주소 | KO `인천광역시 연수구 앵고개로 262, 801호/802호(동춘동, 동경프라자)` · EN `801/802, Donggyeong Plaza, 262 Aenggogae-ro, Yeonsu-gu, Incheon, Republic of Korea` |
| 푸터 `#footerPhone` (`footer.tel`) | 고객센터 전화 | KO `010-8082-9466` (`tel:010-8082-9466`) · EN `+82-10-8082-9466` (`tel:+821080829466`) |

사업자등록번호는 언어와 관계없는 숫자라 `data-i18n` 속성을 두지 않았고 `placeholder` 클래스도 뗐습니다. 통신판매업 신고번호만 `data-i18n="footer.tbd"`로 남아 있습니다. 지어낸 번호는 절대 넣지 않습니다.

## 기능 메모

- **언어 전환**: 헤더의 `EN` / `한국어` 버튼. `html[lang]`, `<title>`, description, OG/twitter 메타, 모든 `[data-i18n]` 텍스트, `[data-i18n-aria-label]` 접근성 라벨을 함께 바꿉니다. 저장 키: `localStorage['bbstudio_lang']` (`ko` | `en`).
- **부팅 언어 자동 감지**: ① URL `?lang=ko|en` (적용 후 `localStorage`에 저장) → ② `localStorage['bbstudio_lang']` → ③ `navigator.languages` / `navigator.language` (첫 방문 시 `ko*`면 `ko`, 그 외 모든 언어는 `en`).
- **앱 링크 언어 전환**: 영어 모드에서 3개 앱 카드 링크가 자동으로 `/en/`(`bbsaju.com/en/` · `tarot.bbsaju.com/en/` · `songeum.bbsaju.com/en/`)으로 바뀌고, 한국어 모드에서는 루트(`/`)로 돌아갑니다(`[data-app-link]`).
- **큰 글씨**: 헤더의 `가+ 큰 글씨` 버튼(`aria-pressed`). `html.large-text`에서 루트 글자 크기를 16px → 19.5px(약 1.22배)로 올립니다. 저장 키: `localStorage['bbstudio_large_text']` (`1` | `0`).
- **메일 주소 복사**: `#copyEmailBtn` → `navigator.clipboard.writeText('help.bbstudio@gmail.com')`, 실패 시 `execCommand('copy')` 폴백 → 하단 토스트(`#toast`, `role="status"`) 2.6초 표시.
- **모션 최소화**: `prefers-reduced-motion`에서 스크롤·전환 애니메이션을 끕니다.
- **확대경계**: `html { overflow-x: clip }` 없이도 390px·1280px에서 가로 스크롤이 생기지 않도록 구성했습니다. 긴 이메일 주소는 `overflow-wrap: anywhere`로 줄바꿈됩니다.

## 보안

`index.html`의 CSP(`<meta http-equiv="Content-Security-Policy">`):

```
default-src 'self'; script-src 'self' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com; font-src 'self'; connect-src https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; object-src 'none'; frame-src 'none'; base-uri 'self'; form-action 'self'
```

- 외부 리소스는 Google Analytics 4(`G-R2QB28SVJ1`)의 `https://www.googletagmanager.com/gtag/js` 1개뿐이며, 스타일·폰트·이미지는 전부 같은 출처(파비콘은 data URI)입니다. 시스템 폰트 스택만 사용합니다.
- 인라인 `<script>`와 `onclick` 등 인라인 이벤트 핸들러 0건. 모든 동작은 `app.js`의 `addEventListener`이고, GA4 초기화도 CSP 때문에 로컬 `ga-init.js`로 분리했습니다.
- `connect-src`는 GA4 수집 도메인(`*.google-analytics.com` · `*.analytics.google.com` · `*.googletagmanager.com`)만 허용합니다 — 그 밖의 네트워크 요청은 없습니다. (외부로 나가는 링크는 사용자가 직접 누를 때만 열리는 `target="_blank" rel="noopener noreferrer"` 앵커입니다: `bbsaju.com`, `tarot.bbsaju.com`, `songeum.bbsaju.com`.)
- `<meta name="referrer" content="strict-origin-when-cross-origin">`
- 파비콘도 외부 파일 요청이 없는 SVG data URI입니다.

참고: `frame-ancestors`는 `<meta>` CSP에서 무시되므로 넣지 않았습니다. 클릭재킹 방어가 필요하면 GitHub Pages 뒤의 CDN/호스팅 응답 헤더(`Content-Security-Policy: frame-ancestors 'none'`)로 추가하세요.

## 배포 메모 (이번 작업 범위 밖)

이번 작업은 로컬 제작·검증·zip 빌드까지입니다. GitHub 푸시와 DNS 변경은 하지 않았습니다.

1. `bbstudio-web` 폴더(또는 `bbstudio-web.zip` 압축 해제본)를 GitHub 저장소 루트에 올리고 GitHub Pages를 켭니다.
2. `CNAME`이 `bbstudio.kr`로 들어가 있으므로 Pages 커스텀 도메인에 `bbstudio.kr`를 지정하고, DNS에는 GitHub Pages 안내 레코드(Apex A 레코드 4개 + `www` CNAME)를 설정합니다.
3. HTTPS 인증서 발급 후 `https://bbstudio.kr/`로 확인합니다.
4. Search Console·네이버 서치어드바이저에 `https://bbstudio.kr/sitemap.xml`을 제출합니다.

## 검증 결과 (2026-12-26, Playwright + Chromium headless)

검증 스크립트: `/workspace/tmp_bbstudio_verify/verify_bbstudio.py`, 원본 결과: `/workspace/tmp_bbstudio_verify/verify_result.json`, 로그: `/workspace/tmp_bbstudio_verify/verify_log.txt`

- **체크 141개 전부 통과 (141 / 141, 실패 0)**
- 모바일 `390×844` (1x, 풀페이지 캡처): KO 기본 · `가+ 큰 글씨` ON(`16px → 19.5px`) / OFF · English 전환(새로고침 후 유지) · EN+큰 글씨 조합 · 이메일 복사 토스트
  - 가로 스크롤 0 (모든 상태에서 `scrollWidth 390 ≤ 390`, 뷰포트 밖 요소 0)
  - CSP 위반 0, 콘솔/페이지 에러 0, 실패 요청 0, **외부 요청 0** (총 9요청 전부 same-origin: `/`, `/styles.css`, `/app.js`)
  - 이메일 복사: 클립보드 == `help.bbstudio@gmail.com`, 토스트 표시 후 2.6초 뒤 자동 숨김
  - 헤더 한 줄 배치, 브랜드 카드 1열 스택, 푸터 문의 메일 한 줄 표시 확인
- 데스크톱 `1280×800` (1x, 풀페이지 캡처): 브랜드 2×2 그리드 · 가치 3열 · 히어로 2열 · 큰 글씨 ON · EN 전환 · 복사 토스트
  - 가로 스크롤 0, CSP 위반 0, 콘솔/페이지 에러 0, 외부 요청 0 (총 3요청)
- 번역 사전: `[data-i18n]` 102개 키 전부 EN 번역 존재(미반영 0), `[data-i18n-aria-label]` 누락/미반영 0
- 스크린샷
  - `/workspace/downloads/bbstudio_home_mobile.png` — 390×5523 (full_page, 390px 폭)
  - `/workspace/downloads/bbstudio_home_desktop.png` — 1280×3969 (full_page, 1280px 폭)
- `/workspace/bbstudio-web.zip` — 7개 파일, `zipfile.testzip()` 결과 `None`(손상 0), 원본과 SHA-256 일치

