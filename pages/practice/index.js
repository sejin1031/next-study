import Link from 'next/link';
import Seo from '../../components/practice/Seo';
import { getPracticeLayout } from '../../components/practice/PracticeLayout';
import styles from '../../styles/practice.module.css';

const PATTERNS = [
  {
    title: '검색 · 필터 · 정렬 · 페이지네이션',
    href: '/practice/products',
    points: [
      'URL 쿼리를 상태의 원본으로 사용 (새로고침·공유·뒤로가기 유지)',
      'getServerSideProps에서 첫 페이지 SSR → SWR fallback으로 전달',
      'shallow routing + SWR keepPreviousData로 깜빡임 없는 목록 갱신',
      '검색어 디바운스, zod로 쿼리 파싱/기본값 처리',
    ],
    files: ['pages/practice/products.js', 'lib/product-query.js', 'hooks/useDebouncedCallback.js'],
  },
  {
    title: '쿠키 세션 인증 + 보호 라우트',
    href: '/practice/login',
    points: [
      'HttpOnly · SameSite 쿠키 + HMAC 서명 토큰',
      'middleware.js로 빠른 리다이렉트, 서버에서 서명 재검증',
      '?next= 파라미터 Open Redirect 방지',
      '로그인 상태면 로그인 페이지 접근 시 리다이렉트',
    ],
    files: ['middleware.js', 'lib/server/session.js', 'pages/practice/login.js'],
  },
  {
    title: 'CRUD + 낙관적 업데이트',
    href: '/practice/dashboard',
    points: [
      'SWR mutate의 optimisticData / rollbackOnError',
      '실패 시 자동 롤백 + 토스트로 에러 안내',
      '로그아웃 시 SWR 캐시 전체 비우기',
    ],
    files: ['pages/practice/dashboard/index.js', 'pages/api/practice/todos/[id].js'],
  },
  {
    title: 'API Route 공통 처리',
    points: [
      'createHandler: 메서드별 핸들러, 405 처리, 에러 응답 형식 통일',
      'withAuth: 인증이 필요한 핸들러 래핑',
      'zod 검증 실패 → 400 + 필드별 에러 메시지',
      'Cache-Control 헤더로 CDN 캐싱',
    ],
    files: ['lib/server/api.js', 'lib/schemas.js', 'pages/api/practice/products.js'],
  },
  {
    title: '앱 전역 구성',
    points: [
      '페이지별 레이아웃(getLayout) 패턴',
      '전역 SWRConfig: 공통 fetcher, 4xx 재시도 금지',
      'Context 기반 토스트 알림 (useToast)',
      'ErrorBoundary로 렌더링 에러 격리',
    ],
    files: ['pages/_app.js', 'components/practice/ToastProvider.js', 'lib/client/http.js'],
  },
  {
    title: 'SEO · 운영',
    points: [
      'Seo 컴포넌트: title, description, canonical, Open Graph',
      '동적 sitemap.xml / robots.txt',
      '커스텀 404 페이지, 환경 변수(.env.example) 관리',
    ],
    files: ['components/practice/Seo.js', 'pages/sitemap.xml.js', 'pages/robots.txt.js', '.env.example'],
  },
];

export default function PracticeIndex() {
  return (
    <>
      <Seo title="패턴 목록" description="Next.js 실무에서 자주 쓰는 패턴 모음" path="/practice" />
      <h1>실무 패턴 모음</h1>
      <p className={styles.muted}>
        각 예제는 실제 서비스 코드 구조를 그대로 따릅니다. 화면을 사용해 본 뒤, 아래 파일을 열어 구현을 확인하세요.
      </p>

      <div className={styles.patternGrid}>
        {PATTERNS.map((pattern) => (
          <section key={pattern.title} className={styles.card}>
            <h2 className={styles.cardTitle}>
              {pattern.href ? <Link href={pattern.href}>{pattern.title} →</Link> : pattern.title}
            </h2>
            <ul className={styles.points}>
              {pattern.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className={styles.files}>
              {pattern.files.map((file) => (
                <code key={file}>{file}</code>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

PracticeIndex.getLayout = getPracticeLayout;
