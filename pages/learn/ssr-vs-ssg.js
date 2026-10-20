import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/layout';
import utilStyles from '../../styles/utils.module.css';

// SSG (Static Site Generation) 예제
// 빌드 타임에 한 번만 실행됨
export async function getStaticProps() {
  const staticBuildTime = new Date().toISOString();

  // 외부 API에서 데이터를 가져오는 것을 시뮬레이션
  const staticData = {
    message: 'This data was fetched at BUILD TIME',
    buildTime: staticBuildTime,
    type: 'Static Site Generation (SSG)',
  };

  return {
    props: {
      staticData,
    },
    // ISR (Incremental Static Regeneration) 활성화
    // 10초마다 페이지를 재생성할 수 있음
    revalidate: 10,
  };
}

export default function SsrVsSsg({ staticData }) {
  // 렌더링 중에 new Date()를 쓰면 서버/클라이언트 값이 달라 hydration 에러가 나므로 마운트 후에 설정한다.
  const [now, setNow] = useState('');
  useEffect(() => setNow(new Date().toISOString()), []);

  return (
    <Layout>
      <Head>
        <title>SSR vs SSG 비교</title>
      </Head>

      <article>
        <h1 className={utilStyles.headingXl}>SSR vs SSG</h1>

        <section className={utilStyles.headingMd}>
          <h2 className={utilStyles.headingLg}>렌더링 방식 비교</h2>
          <p>
            Next.js는 다양한 렌더링 방식을 제공합니다. 각 방식의 특징과 사용 시나리오를 이해하는 것이 중요합니다.
          </p>
        </section>

        <section style={{ marginTop: '2rem' }}>
          <h2 className={utilStyles.headingLg}>1. Static Site Generation (SSG)</h2>

          <div style={{
            padding: '1.5rem',
            backgroundColor: '#e6f7ff',
            borderRadius: '8px',
            marginBottom: '1rem',
            border: '2px solid #0070f3'
          }}>
            <h3>현재 페이지: SSG with ISR</h3>
            <p><strong>빌드 시간:</strong> {staticData.buildTime}</p>
            <p><strong>현재 시간:</strong> {now}</p>
            <p><strong>타입:</strong> {staticData.type}</p>
            <p><strong>메시지:</strong> {staticData.message}</p>
          </div>

          <h3>SSG의 특징:</h3>
          <ul>
            <li>빌드 타임에 HTML을 미리 생성</li>
            <li>매우 빠른 페이지 로딩 속도</li>
            <li>SEO에 최적화</li>
            <li>CDN에 캐시 가능</li>
            <li><code>getStaticProps</code> 사용</li>
          </ul>

          <h3>사용 시나리오:</h3>
          <ul>
            <li>블로그 포스트, 문서 페이지</li>
            <li>마케팅 페이지, 랜딩 페이지</li>
            <li>자주 변경되지 않는 콘텐츠</li>
          </ul>

          <div style={{
            backgroundColor: '#f4f4f4',
            padding: '1rem',
            borderRadius: '5px',
            marginTop: '1rem'
          }}>
            <h4>코드 예제:</h4>
            <pre style={{ overflow: 'auto' }}>
{`export async function getStaticProps() {
  // 빌드 타임에 실행됨
  const data = await fetchData();

  return {
    props: { data },
    // ISR: 10초마다 재생성
    revalidate: 10,
  };
}`}
            </pre>
          </div>
        </section>

        <section style={{ marginTop: '2rem' }}>
          <h2 className={utilStyles.headingLg}>2. Server-Side Rendering (SSR)</h2>

          <div style={{
            padding: '1.5rem',
            backgroundColor: '#fff7e6',
            borderRadius: '8px',
            marginBottom: '1rem',
            border: '2px solid #faad14'
          }}>
            <h3>SSR 예제 보기</h3>
            <p>SSR을 사용하는 페이지는 매 요청마다 서버에서 렌더링됩니다.</p>
            <Link href="/learn/ssr-example" style={{
                display: 'inline-block',
                padding: '0.5rem 1rem',
                backgroundColor: '#faad14',
                color: 'white',
                borderRadius: '5px',
                textDecoration: 'none',
                marginTop: '0.5rem'
              }}>
                SSR 예제 페이지로 이동 →
            </Link>
          </div>

          <h3>SSR의 특징:</h3>
          <ul>
            <li>매 요청마다 서버에서 HTML 생성</li>
            <li>항상 최신 데이터 표시</li>
            <li>서버 부하가 SSG보다 높음</li>
            <li>초기 로딩이 SSG보다 느릴 수 있음</li>
            <li><code>getServerSideProps</code> 사용</li>
          </ul>

          <h3>사용 시나리오:</h3>
          <ul>
            <li>실시간 데이터가 필요한 페이지</li>
            <li>사용자별 맞춤 콘텐츠</li>
            <li>자주 업데이트되는 데이터</li>
            <li>요청 헤더나 쿠키가 필요한 경우</li>
          </ul>

          <div style={{
            backgroundColor: '#f4f4f4',
            padding: '1rem',
            borderRadius: '5px',
            marginTop: '1rem'
          }}>
            <h4>코드 예제:</h4>
            <pre style={{ overflow: 'auto' }}>
{`export async function getServerSideProps(context) {
  // 매 요청마다 실행됨
  const { req, res, query } = context;
  const data = await fetchData();

  return {
    props: { data }
  };
}`}
            </pre>
          </div>
        </section>

        <section style={{ marginTop: '2rem' }}>
          <h2 className={utilStyles.headingLg}>3. Client-Side Rendering (CSR)</h2>

          <h3>CSR의 특징:</h3>
          <ul>
            <li>브라우저에서 JavaScript로 렌더링</li>
            <li>초기 HTML은 거의 비어있음</li>
            <li>데이터는 useEffect나 SWR로 가져옴</li>
            <li>SEO에 불리할 수 있음</li>
          </ul>

          <h3>사용 시나리오:</h3>
          <ul>
            <li>대시보드, 관리자 페이지</li>
            <li>SEO가 중요하지 않은 페이지</li>
            <li>사용자 인터랙션이 많은 페이지</li>
          </ul>

          <Link href="/learn/client-fetching" style={{
              display: 'inline-block',
              padding: '0.5rem 1rem',
              backgroundColor: '#52c41a',
              color: 'white',
              borderRadius: '5px',
              textDecoration: 'none',
              marginTop: '0.5rem'
            }}>
              CSR 예제 페이지로 이동 →
          </Link>
        </section>

        <section style={{ marginTop: '2rem', padding: '1.5rem', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
          <h2 className={utilStyles.headingLg}>비교 표</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
            <thead>
              <tr style={{ backgroundColor: '#0070f3', color: 'white' }}>
                <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #ddd' }}>방식</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #ddd' }}>렌더링 시점</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #ddd' }}>속도</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #ddd' }}>SEO</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ backgroundColor: 'white' }}>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}><strong>SSG</strong></td>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>빌드 타임</td>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>⚡ 매우 빠름</td>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>✅ 최고</td>
              </tr>
              <tr style={{ backgroundColor: '#f9f9f9' }}>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}><strong>SSR</strong></td>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>매 요청</td>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>⚡ 빠름</td>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>✅ 좋음</td>
              </tr>
              <tr style={{ backgroundColor: 'white' }}>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}><strong>CSR</strong></td>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>브라우저</td>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>⏱️ 느림</td>
                <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>⚠️ 제한적</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#fffbe6', borderRadius: '8px' }}>
          <h3>💡 팁: 이 페이지를 새로고침해보세요!</h3>
          <p>
            이 페이지는 SSG with ISR을 사용합니다. revalidate: 10으로 설정되어 있어
            10초마다 페이지가 재생성될 수 있습니다. 빌드 시간과 현재 시간을 비교해보세요!
          </p>
        </section>
      </article>

      <div style={{ marginTop: '2rem' }}>
        <Link href="/learn">← 학습 목록으로 돌아가기</Link>
      </div>
    </Layout>
  );
}
