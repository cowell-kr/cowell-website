# 주식회사 코웰솔루션 — 홈페이지 (Light Edition v3)

정적 기업 홈페이지입니다. 빌드 도구 없이 HTML / CSS / JavaScript만으로 동작하며, GitHub Pages에 그대로 올릴 수 있습니다.

- **도메인:** www.co-well.co.kr (`CNAME`)
- **언어:** 한국어 / English 토글 (상단 `KR · EN`, 선택값은 브라우저에 저장)
- **문의:** jhlee@co-well.co.kr (문의 폼 → 메일 앱 연결, 필요 시 Formspree 연동)
- **채용:** `#careers` 섹션에서 4개 포지션 상시 접수 (메일 지원 / 문의 폼 지원)

## 폴더 구조

```
cowell-website/
├── index.html                 메인 원페이지
│   ├── #top                   히어로 + 4 Pillar 허브 + 핵심 지표
│   ├── #solutions             4대 핵심 사업
│   ├── #track-record          주요 수행 이력 (카테고리 필터)
│   ├── #team                  전문가 그룹
│   ├── #careers               인재채용 (포지션 4개 · 문화 · 지원 CTA)
│   └── #contact               문의 폼 + 연락처
├── css/
│   └── style.css              브랜드 토큰, 히어로/도트 모티프, 내비게이션,
│                              반응형 보정(360px~), 접근성, 인쇄 스타일
├── js/
│   └── main.js                KR/EN 사전 + setLang/toggleLang, 모바일 메뉴,
│                              수행 이력 필터, 문의 폼, 채용 지원 핸들러
├── assets/
│   ├── cowell-logo.svg        공식 CI (헤더·푸터)
│   ├── favicon.svg            파비콘 (SVG)
│   ├── favicon-192.png        파비콘 (PNG 192px)
│   ├── apple-touch-icon.png   iOS 홈 화면 아이콘
│   └── og-image.png           공유 썸네일 1200×630
├── 404.html                   없는 페이지 안내
├── CNAME                      www.co-well.co.kr
├── robots.txt / sitemap.xml / .nojekyll
└── README.md
```

## 기술 메모

- **CSS:** Tailwind CDN(유틸리티) + `css/style.css`(커스텀). 오프라인/사내망에서도 동작하도록 커스텀 스타일은 별도 파일로 분리되어 있습니다.
  운영 시 Tailwind를 빌드해 정적 CSS로 바꾸려면 `index.html`의 `cdn.tailwindcss.com` 스크립트와 `tailwind.config`를 빌드 결과로 교체하면 됩니다.
- **폰트:** Pretendard (jsDelivr CDN). 실패 시 시스템 한글 폰트로 대체됩니다.
- **i18n:** `index.html`의 모든 `data-i18n` 키는 `js/main.js`의 `i18n.ko` / `i18n.en`에 모두 정의되어 있습니다. 키를 추가할 때는 두 언어를 함께 추가하세요.
- **반응형:** 360px / 390px / 768px / 1280px 기준으로 점검했습니다. `html, body`에 `overflow-x: hidden`이 걸려 있어 장식용 SVG가 가로 스크롤을 만들지 않습니다.
- **앵커 이동:** 고정 헤더 높이만큼 `scroll-margin-top`이 적용되어 섹션 제목이 가려지지 않습니다.

## 문의 폼 연결 방식

1. **기본:** 별도 서버 없이 `mailto:`로 메일 앱을 엽니다. (받는 주소: `js/main.js`의 `MAIL_TO`)
2. **Formspree 사용 시:** `js/main.js` 상단의 `FORMSPREE_ENDPOINT`에 `https://formspree.io/f/xxxx` 형식의 주소를 넣으면, 폼 내용이 메일 앱 없이 바로 접수됩니다.

## 채용 섹션 수정

- 포지션 문구: `index.html`의 `#careers` 카드 + `js/main.js`의 `role1_*` ~ `role4_*` (ko/en 모두)
- 지원 메일: `applyByEmail()`이 포지션명이 들어간 제목·본문을 미리 채워 `mailto:`를 엽니다.
- 폼 지원: `applyByForm()`이 `#contact`로 이동해 문의 분야를 `인재채용 지원`으로 선택하고 본문 틀을 채웁니다.

## 로컬 확인

`index.html`을 브라우저로 열거나, 아래처럼 로컬 서버를 띄웁니다.

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## GitHub Pages 배포

1. 이 폴더의 내용을 저장소 **루트**에 올립니다. (`index.html`이 최상위)
2. Settings → Pages → Source: **Deploy from a branch**, Branch: `main` / `/ (root)`
3. Custom domain에 `www.co-well.co.kr` 입력 후 **Enforce HTTPS** 체크
4. DNS(가비아·후이즈 등)에서 `www` → `<username>.github.io` CNAME 레코드, 루트 도메인은 GitHub Pages 안내에 따른 A 레코드를 설정합니다.
