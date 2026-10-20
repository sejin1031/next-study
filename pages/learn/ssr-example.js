import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/layout';
import utilStyles from '../../styles/utils.module.css';

// SSR (Server-Side Rendering) 예제
// 매 요청마다 실행됨
export async function getServerSideProps(context) {
  const requestTime = new Date().toISOString();

  // 서버에서 데이터를 가져오는 것을 시뮬레이션
  const serverData = {
    message: 'This data was fetched on the SERVER for each request',
    requestTime: requestTime,
    type: 'Server-Side Rendering (SSR)',
    userAgent: context.req.headers['user-agent'] || 'Unknown',
    // 랜덤 데이터로 매번 다른 값 생성
    randomValue: Math.floor(Math.random() * 1000),
  };

  return {
    props: {
      serverData,
    },
  };
}

export default function SsrExample({ serverData }) {
  const [clientTime, setClientTime] = useState('');
  useEffect(() => setClientTime(new Date().toISOString()), []);

  return (
    <Layout>
      <Head>
        <title>SSR 예제</title>
      </Head>

      <article>
        <h1 className={utilStyles.headingXl}>Server-Side Rendering 예제</h1>

        <section className={utilStyles.headingMd}>
          <p>
            이 페이지는 매 요청마다 서버에서 새로 렌더링됩니다.
            페이지를 새로고침할 때마다 서버에서 최신 데이터를 가져옵니다.
          </p>
        </section>

        <section style={{ marginTop: '2rem' }}>
          <div style={{
            padding: '1.5rem',
            backgroundColor: '#fff7e6',
            borderRadius: '8px',
            marginBottom: '1rem',
            border: '2px solid #faad14'
          }}>
            <h2 className={utilStyles.headingLg}>서버에서 생성된 데이터</h2>
            <div style={{ marginTop: '1rem' }}>
              <p><strong>타입:</strong> {serverData.type}</p>
              <p><strong>요청 시간 (서버):</strong> {serverData.requestTime}</p>
              <p><strong>클라이언트 로딩 시간:</strong> {clientTime}</p>
              <p><strong>랜덤 값:</strong> {serverData.randomValue}</p>
              <p style={{ fontSize: '0.875rem', color: '#666', marginTop: '1rem' }}>
                <strong>User Agent:</strong><br/>
                {serverData.userAgent}
              </p>
            </div>
          </div>

          <div style={{
            padding: '1rem',
            backgroundColor: '#e6f7ff',
            borderRadius: '5px',
            marginTop: '1rem'
          }}>
            <h3>🔄 실험해보기:</h3>
            <ol>
              <li>페이지를 새로고침해보세요 - 랜덤 값과 요청 시간이 변경됩니다</li>
              <li>브라우저의 뒤로가기 버튼을 사용해보세요</li>
              <li>여러 탭에서 동시에 이 페이지를 열어보세요</li>
            </ol>
          </div>
        </section>

        <section style={{ marginTop: '2rem' }}>
          <h2 className={utilStyles.headingLg}>SSR의 동작 방식</h2>

          <div style={{ marginTop: '1rem' }}>
            <h3>1. 사용자가 페이지 요청</h3>
            <p>브라우저가 서버에 페이지를 요청합니다.</p>

            <h3>2. 서버에서 데이터 페칭</h3>
            <p><code>getServerSideProps</code>가 실행되어 필요한 데이터를 가져옵니다.</p>

            <h3>3. HTML 생성</h3>
            <p>서버에서 React 컴포넌트를 렌더링하여 완전한 HTML을 생성합니다.</p>

            <h3>4. 클라이언트로 전송</h3>
            <p>생성된 HTML이 브라우저로 전송되어 즉시 표시됩니다.</p>

            <h3>5. Hydration</h3>
            <p>JavaScript가 로드되어 페이지를 인터랙티브하게 만듭니다.</p>
          </div>

          <div style={{
            backgroundColor: '#f4f4f4',
            padding: '1rem',
            borderRadius: '5px',
            marginTop: '1.5rem'
          }}>
            <h4>이 페이지의 코드:</h4>
            <pre style={{ overflow: 'auto', fontSize: '0.875rem' }}>
{`export async function getServerSideProps(context) {
  const requestTime = new Date().toISOString();

  const serverData = {
    message: 'Server data',
    requestTime: requestTime,
    randomValue: Math.floor(Math.random() * 1000),
  };

  return {
    props: {
      serverData,
    },
  };
}

export default function SsrExample({ serverData }) {
  return (
    <div>
      <h1>SSR Example</h1>
      <p>Request Time: {serverData.requestTime}</p>
      <p>Random Value: {serverData.randomValue}</p>
    </div>
  );
}`}
            </pre>
          </div>
        </section>

        <section style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f6ffed', borderRadius: '8px' }}>
          <h3>✅ SSR을 사용하면 좋은 경우</h3>
          <ul>
            <li>실시간으로 변경되는 데이터 (주식, 날씨 등)</li>
            <li>사용자별 맞춤 콘텐츠 (대시보드, 프로필 페이지)</li>
            <li>요청 헤더나 쿠키를 기반으로 한 콘텐츠</li>
            <li>매 요청마다 다른 데이터를 보여줘야 하는 경우</li>
          </ul>
        </section>

        <section style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#fff1f0', borderRadius: '8px' }}>
          <h3>⚠️ SSR의 단점</h3>
          <ul>
            <li>SSG보다 느린 응답 시간 (매번 서버에서 처리)</li>
            <li>서버 부하가 높음</li>
            <li>CDN 캐싱의 이점을 완전히 활용할 수 없음</li>
            <li>서버 비용이 더 많이 들 수 있음</li>
          </ul>
        </section>
      </article>

      <div style={{ marginTop: '2rem' }}>
        <Link href="/learn/ssr-vs-ssg">← SSR vs SSG 비교로 돌아가기</Link>
        {' | '}
        <Link href="/learn">학습 목록</Link>
      </div>
    </Layout>
  );
}
