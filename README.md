# AUTEDI 랜딩 페이지 v2

- 레이아웃·모션: snipit.im 구조 참고 (섹션 순서, 카드 그리드, 스크롤 등장, 마키, 커서 클릭 → 카드 팝 모션)
- 내용: AUTEDI 서비스 소개서
- 앱 화면은 Figma(AUTEDI › UI 페이지)의 실제 서비스 화면을 HTML/CSS로 옮김 — 사이드바·스테퍼·첨삭 카드·완료 모달 등
- 컬러는 Figma Design System › Color (Brand / Gray / Green(sub) / Red) 그대로 `landing.css` 맨 위 토큰으로
- 아이콘·로고는 Figma에서 SVG로 그대로 내보내 `figmaIcons.js` 에 넣음
- 첨삭 예시 사진: `assets/sample-essay.jpg` (실제 학생 학습지, 밝기 보정·크롭만 함)
- 스니핏 문구·로고·코드는 가져오지 않았음 (구조와 모션 방식만 재구현)

## 파일

```
src/components/landing/
  Landing.jsx        # 페이지 조립 (섹션 순서)
  landing.css        # 전체 스타일 (토큰은 맨 위 .lp 에)
  motion.js          # 모션 훅/유틸 — 라이브러리 없음 (IntersectionObserver + Web Animations API)
  config.js          # Tally 폼 링크 + 푸터 사업자 정보
  figmaIcons.js      # Figma에서 내보낸 아이콘 SVG
  assets/sample-essay.jpg
  icons.jsx          # 로고·아이콘 SVG
  sections/
    Nav.jsx          # 스크롤하면 떠 있는 알약 모양으로 바뀌는 헤더
    Hero.jsx         # 헤드라인(빛 지나가는 효과) + AI 첨삭 앱 화면 시퀀스 + 키워드 마키
    Benefits.jsx     # "무엇이 다른가요?" 3카드 — 커서 클릭 다이어그램 (반복 재생)
    Features.jsx     # 주요 기능 6카드 — 화면에 들어오면 미니 화면 모션 재생
    Insights.jsx     # 학생 기록 깊이 읽기 6카드
    Consult.jsx      # 도입 안내 + Tally 상담 폼
    Footer.jsx       # 네이비 카드형 푸터
```

## 붙이는 법

1. 폰트 (index.html `<head>`)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css" />
```

로고 워드마크 폰트(Red Hat Display ExtraBold)는 `landing.css` 맨 위 `@import` 로 불러옴.

2. 라우트

```jsx
import App from "./App"; // 랜딩 + #privacy + #marketing

<Route path="/" element={<App />} />
```

3. 의존성: `react` 만 있으면 됨 (Tailwind·애니메이션 라이브러리 안 씀)

## 문의 = Tally 폼

- 링크는 `config.js` 의 `TALLY_FORM_ID` 하나만 바꾸면 전부 바뀜
- 상담 섹션에 Tally 폼이 페이지 안에 바로 들어가 있음 (새 창 이동 없음)
  - Tally 공식 embed 스크립트(`tally.so/widgets/embed.js`)로 폼 길이에 맞춰 높이 자동 조절 → 스크롤바 없이 전체 폼이 보임
  - 스크립트를 못 불러오면 고정 높이 iframe 으로라도 보임
  - `<Landing consultEmbed={false} />` 로 끄면 '폼 열기' 버튼만 나옴
- 헤더 "무료 상담 신청" → 페이지 안 상담 섹션(#consult)으로 스크롤
- "소개서 받기" 버튼은 없앰 (이 사이트가 서비스 소개서를 대체)

## 모션 구조 (motion.js)

| 이름 | 하는 일 |
|---|---|
| `useReveal` | `data-reveal` 붙은 요소가 화면에 들어오면 아래에서 올라오며 등장 |
| `useMarquee` | 흘러가는 띠. 트랙 길이 ÷ 속도(px/s)로 한 바퀴 시간 자동 계산 |
| `useSequence` | 화면에 보일 때만 도는 타임라인. `q.at(ms, fn)` 예약, `q.loop(ms)` 반복. 화면 밖이면 전부 정지 |
| `pop / rise / press / click / grow / countUp / typeText / draw / moveCursor` | 개별 동작 |

- `prefers-reduced-motion` 켜져 있으면 모션 전부 끄고 완성된 화면만 보여줌
- JS 꺼져 있어도 내용은 다 보임 (`.motion-ready` 붙을 때만 숨김 처리)

## 히어로 앱 화면 시퀀스 (Figma 첨삭 플로우)

업로드(파일 제목·학생 입력 → PC에서 가져오기) → 파일 확인(사진 미리보기 → 확인) → AI 첨삭 생성 중(3단계 진행바) → 첨삭 검토(사진 위 표시 5개 + 첨삭 카드 5개) → 첨삭 완료 모달 → 반복. 약 13.6초 한 바퀴.

사진 위 표시 위치는 `Hero.jsx` 의 `MARKS` (사진 기준 %) 로 조정.

## 검색 노출

- 대표 주소는 `https://welcome.autedi.co.kr/` 하나. 제목·설명·canonical·공유 미리보기(OG)는 `index.html`, 미리보기 이미지는 `public/og-image.png`
- `public/robots.txt`, `public/sitemap.xml` 도 같은 주소 기준
- `npm run build` 가 `scripts/prerender.mjs` 로 랜딩 본문을 `dist/index.html` 에 미리 넣음 → 자바스크립트 없이도 내용이 읽힘
- 첫 렌더에서 `window` 를 쓰거나 화면마다 다른 값을 그리면 미리 넣은 HTML 과 어긋남. 그런 값은 effect 안에서 읽을 것

## 푸터 · 개인정보처리방침

- 푸터 값은 `config.js` 의 `BUSINESS` 에서 관리
- 개인정보처리방침: `Privacy.jsx`(화면) + `privacyContent.js`(본문). 주소는 `#privacy`, 전환은 `src/App.jsx`
- 마케팅 정보 활용 동의: 본문은 `marketingContent.js`, 주소는 `#marketing`. Tally 폼 안의 링크가 이 주소를 엶
- 본문은 팀 구글 문서 원문 그대로 (2026-12-23 수정본 기준)

## 확인 필요

- **이메일:** 기존 아임웹 사이트는 `contact@autedi.com`, 소개서는 `contact@autedi.co.kr`. 지금은 소개서 기준(.co.kr)
- **전화번호** `010-3839-2954` 를 사이트에 공개해도 되는지
- **학생 수 · 이름 · 그래프 수치**는 소개서 화면 예시를 따랐고, 페이지에도 "예시"라고 표시해 둠
