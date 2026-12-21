# 차현지 · 데이터 엔지니어 포트폴리오

웹 페이지와 PDF를 **같은 Markdown 원본**에서 만듭니다.
Astro로 사이트를 빌드하고, Playwright가 `/print/` 페이지를 A4 PDF로 저장하며, GitHub Actions가 둘 다 GitHub Pages에 배포합니다.

## 내용 수정

| 바꿀 것 | 파일 |
| --- | --- |
| 이름 · 한 줄 소개 · 핵심 수치 · 일하는 방식 · 기술 · 성장 과정 | `src/data/profile.ts` |
| 프로젝트 본문과 카드 정보 | `src/content/projects/*.md` (앞부분 YAML이 카드, 아래가 상세 본문) |
| 아키텍처 그림 | `src/components/RebomFlow.astro`, `ClothesQueryFlow.astro` |
| 웹 · 인쇄 스타일 | `src/styles/global.css` (아래쪽 `@media print`가 PDF용) |

새 프로젝트는 `src/content/projects/`에 `.md` 파일을 하나 추가하면 됩니다. `featured: true`면 대표 프로젝트로, PDF에서도 새 쪽에서 시작합니다.

## 로컬 실행

```bash
npm install
npm run dev          # http://localhost:4321
npm run build:all    # dist/ 에 사이트 + portfolio.pdf 생성
```

처음 한 번은 `npx playwright install chromium`으로 브라우저를 받아야 PDF가 만들어집니다.

## 배포

1. GitHub에 저장소를 만들고 이 폴더를 `main` 브랜치로 push합니다.
   저장소 이름을 `Hyeonji-Cha.github.io`로 하면 주소가 `https://hyeonji-cha.github.io/`가 되고, 다른 이름이면 `https://hyeonji-cha.github.io/<저장소 이름>/`이 됩니다.
2. 저장소 **Settings → Pages → Source**를 **GitHub Actions**로 바꿉니다.
3. 이후 push할 때마다 사이트와 PDF가 자동으로 다시 만들어집니다. 상단 **PDF 다운로드** 버튼이 최신 PDF를 받습니다.

## PDF 규칙

- `@page { size: A4 }`, `@media print`로 인쇄 전용 크기 지정
- 카드 · 표 행 · 그림은 `break-inside: avoid`로 쪽 사이에서 잘리지 않음
- 대표 프로젝트는 `break-before: page`로 새 쪽에서 시작
- 한글 글꼴(Pretendard)을 npm 패키지로 내장. 글꼴이 로드되지 않으면 PDF 생성이 실패하도록 검사
