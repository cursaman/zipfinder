# zipfinder

Next.js 기반 부동산 매물 탐색 사이트입니다. 현재는 예시 매물 데이터로 검색, 거래 유형 및 주거 형태 필터, 상세 페이지, 관심 매물 버튼을 제공합니다.

## 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 열어 확인하세요.

## 배포

GitHub 저장소를 Vercel에 가져오면 Next.js 프로젝트로 자동 감지됩니다. 이 버전은 별도 환경 변수가 필요하지 않습니다.

> 사진, 매물과 가격은 데모용 예시입니다. 관심 매물은 현재 브라우저의 로컬 저장소에 보관됩니다.

## 이미지

대표 이미지 [seoul.webp](public/seoul.webp)는 내장 ImageGen으로 생성한 뒤 WebP로 압축했습니다. 매물 사진은 기존 Unsplash 이미지를 [public/homes](public/homes)에 최적화해 두었습니다.

<details>
<summary>대표 이미지 생성 프롬프트</summary>

Cinematic ultra-wide horizontal 2.6:1 panoramic architecture photograph, full bleed. An extraordinarily beautiful contemporary Korean luxury penthouse living room high above the Han River in Seoul at sunset, photographed straight out across the lounge towards absolutely enormous clear floor-to-ceiling picture windows, wide dramatic unobstructed view of the city and silvery river, bridges, distant softly layered mountains, Namsan Seoul Tower distinctly visible on the left third at x=18%, high rise clusters on horizon with thousands of glimmering amber lights. Spectacular luminous coral apricot and dusky pink streaks of sunset on the horizon at left, transitioning into rich lavender and indigo twilight sky above. Balanced editorial interior composition with lovely warm details on both edges, a designer low ivory modular sofa with caramel and dark throw cushions on the right, graceful indoor tree, big glowing sculptural rice paper pendant lamp at far right, warm indirectly lit walnut wall and shelves with ceramics on the right, an elegant cognac leather armchair and tall sheer drapes at the far left; low elegant dark stone coffee table with books and branches and textured rug in foreground. Window view fills most of picture; minimal thin mullions, no thick columns, center open. Dramatic, stylish, chic, authentic, cozy and aspirational, breathtaking contrast of golden practical lighting and blue hour outdoors. Capture skyline and top of sofa and pendant light in middle horizontal 65 percent for a wide hero crop. High-end architectural magazine photography, crisp real details, no people, no text, no graphics, no UI, no watermarks, no borders.

</details>
