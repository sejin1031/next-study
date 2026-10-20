import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/layout';
import utilStyles from '../../styles/utils.module.css';

export default function LearnIndex() {
  const topics = [
    {
      id: 1,
      title: 'API Routes',
      description: 'Next.js의 서버리스 함수를 사용하여 API 엔드포인트 만들기',
      path: '/learn/api-routes',
      concepts: ['API Routes', 'Request/Response 처리', 'HTTP 메서드']
    },
    {
      id: 2,
      title: 'SSR vs SSG',
      description: 'Server-side Rendering과 Static Site Generation 비교',
      path: '/learn/ssr-vs-ssg',
      concepts: ['getServerSideProps', 'getStaticProps', '렌더링 방식']
    },
    {
      id: 3,
      title: 'Client-side Data Fetching',
      description: '클라이언트에서 동적으로 데이터 가져오기',
      path: '/learn/client-fetching',
      concepts: ['useEffect', 'fetch API', 'Loading 상태']
    },
    {
      id: 4,
      title: 'Forms 처리',
      description: '폼 제출 및 API와 통신하기',
      path: '/learn/forms',
      concepts: ['Form handling', 'POST 요청', '상태 관리']
    },
    {
      id: 5,
      title: 'Dynamic Routes',
      description: '동적 라우팅 및 URL 파라미터 사용하기',
      path: '/learn/dynamic-routes/hello',
      concepts: ['동적 경로', 'getStaticPaths', 'URL 파라미터']
    }
  ];

  return (
    <Layout>
      <Head>
        <title>Next.js 학습 자료</title>
      </Head>

      <section className={utilStyles.headingMd}>
        <h1 className={utilStyles.headingXl}>Next.js 학습 자료</h1>
        <p>Next.js의 주요 기능들을 단계별로 학습할 수 있는 예제 모음입니다.</p>
      </section>

      <section className={utilStyles.headingMd}>
        <h2 className={utilStyles.headingLg}>학습 주제</h2>
        <ul className={utilStyles.list}>
          {topics.map((topic) => (
            <li className={utilStyles.listItem} key={topic.id}>
              <Link href={topic.path}>
                <h3 style={{ marginBottom: '0.5rem', color: '#0070f3', cursor: 'pointer' }}>
                  {topic.title} →
                </h3>
              </Link>
              <p style={{ marginBottom: '0.5rem', color: '#666' }}>
                {topic.description}
              </p>
              <div style={{ fontSize: '0.875rem' }}>
                <strong>배울 내용:</strong>{' '}
                {topic.concepts.map((concept, idx) => (
                  <span key={idx}>
                    <code style={{
                      backgroundColor: '#f4f4f4',
                      padding: '2px 6px',
                      borderRadius: '3px',
                      fontSize: '0.85rem'
                    }}>
                      {concept}
                    </code>
                    {idx < topic.concepts.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section style={{ marginTop: '3rem', padding: '1rem', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
        <h3>학습 팁</h3>
        <ul>
          <li>각 예제의 소스 코드를 직접 확인하고 수정해보세요</li>
          <li>브라우저 개발자 도구를 열어 네트워크 탭과 콘솔을 확인하세요</li>
          <li>코드를 수정한 후 Hot Reload로 즉시 변경사항을 확인하세요</li>
        </ul>
      </section>

      <div style={{ marginTop: '2rem' }}>
        <Link href="/">← 홈으로 돌아가기</Link>
      </div>
    </Layout>
  );
}
