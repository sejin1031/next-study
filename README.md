This is a starter template for [Learn Next.js](https://nextjs.org/learn).

## 실행

```bash
npm install
cp .env.example .env.local   # SESSION_SECRET 값을 채우세요 (npm run start 시 필수)
npm run dev
```

- `/learn` — Next.js 기초 개념 예제
- `/practice` — 실무 패턴 예제

## 실무 패턴 (`/practice`)

| 패턴 | 화면 | 핵심 파일 |
| --- | --- | --- |
| URL 동기화 검색·필터·정렬·페이지네이션 (SSR + SWR) | `/practice/products` | `pages/practice/products.js`, `lib/product-query.js`, `hooks/useDebouncedCallback.js` |
| 쿠키 세션 인증, 보호 라우트, Open Redirect 방지 | `/practice/login` | `middleware.js`, `lib/server/session.js`, `lib/redirect.js` |
| CRUD + 낙관적 업데이트 / 실패 시 롤백 | `/practice/dashboard` | `pages/practice/dashboard/index.js`, `pages/api/practice/todos/` |
| API 공통 핸들러 (405, 에러 형식, 인증 래퍼) + zod 검증 | — | `lib/server/api.js`, `lib/schemas.js` |
| 전역 구성: per-page 레이아웃, SWRConfig, 토스트, ErrorBoundary | — | `pages/_app.js`, `components/practice/` |
| SEO: 메타 태그, canonical, sitemap.xml, robots.txt, 404 | — | `components/practice/Seo.js`, `pages/sitemap.xml.js`, `pages/robots.txt.js` |

데모 계정: `admin@example.com / admin1234`, `user@example.com / user1234`

### 디렉토리 규칙

- `lib/server/` — 서버에서만 실행되는 코드 (세션, 데이터 접근). 클라이언트 컴포넌트에서 import하지 않습니다.
- `lib/client/` — 브라우저용 유틸 (fetch 래퍼)
- `lib/*.js` — 서버/클라이언트 공용 (상수, zod 스키마, 쿼리 파싱)

### 짚어볼 포인트

- **서버에서 자기 API를 fetch하지 않기**: `getServerSideProps`는 `/api/...`를 호출하지 않고 API가 쓰는 함수(`queryProducts`)를 직접 호출합니다.
- **middleware는 낙관적 체크만**: 쿠키 존재만 확인해 리다이렉트하고, 서명 검증은 `getSession`에서 다시 합니다.
- **로그인 후 전체 페이지 이동**: 로그인 전에 prefetch된 미들웨어 리다이렉트가 캐시에 남아 루프가 생기는 문제를 피하기 위해 `window.location.assign`을 사용합니다.
- **동시 낙관적 업데이트**: 요청이 겹치면 SWR은 먼저 끝난 결과를 버리므로 `revalidate: true`로 서버 값과 다시 맞춥니다.
- **데이터 저장소는 메모리**: 할 일 목록은 서버 메모리에 저장되어 재시작하면 사라집니다. 실제 서비스에서는 DB로 교체하세요.
