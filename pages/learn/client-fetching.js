import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/layout';
import utilStyles from '../../styles/utils.module.css';

export default function ClientFetching() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fetchTime, setFetchTime] = useState(null);

  // 자동으로 데이터 로드 (컴포넌트 마운트 시)
  const [autoData, setAutoData] = useState(null);
  const [autoLoading, setAutoLoading] = useState(true);

  // useEffect를 사용한 자동 데이터 페칭
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
        const data = await res.json();
        setAutoData(data);
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setAutoLoading(false);
      }
    }

    fetchData();
  }, []); // 빈 배열: 컴포넌트 마운트 시 한 번만 실행

  // 버튼 클릭으로 데이터 로드
  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    const startTime = Date.now();

    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
      if (!res.ok) {
        throw new Error('데이터를 가져오는데 실패했습니다');
      }
      const data = await res.json();
      setPosts(data);
      setFetchTime(Date.now() - startTime);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Head>
        <title>Client-side Data Fetching</title>
      </Head>

      <article>
        <h1 className={utilStyles.headingXl}>Client-side Data Fetching</h1>

        <section className={utilStyles.headingMd}>
          <h2 className={utilStyles.headingLg}>클라이언트에서 데이터 가져오기</h2>
          <p>
            CSR(Client-Side Rendering)은 브라우저에서 JavaScript를 사용하여
            동적으로 데이터를 가져오고 렌더링하는 방식입니다.
          </p>
        </section>

        {/* useEffect 자동 로딩 예제 */}
        <section style={{ marginTop: '2rem' }}>
          <h2 className={utilStyles.headingLg}>1. useEffect로 자동 데이터 로딩</h2>

          <div style={{
            padding: '1.5rem',
            backgroundColor: '#f0f5ff',
            borderRadius: '8px',
            marginBottom: '1rem'
          }}>
            {autoLoading ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <div style={{
                  border: '4px solid #f3f3f3',
                  borderTop: '4px solid #0070f3',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  animation: 'spin 1s linear infinite',
                  margin: '0 auto'
                }}></div>
                <p style={{ marginTop: '1rem' }}>로딩 중...</p>
                <style jsx>{`
                  @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                  }
                `}</style>
              </div>
            ) : (
              <div>
                <h3>자동으로 로드된 포스트 (처음 5개)</h3>
                {autoData && autoData.map((post) => (
                  <div key={post.id} style={{
                    padding: '1rem',
                    backgroundColor: 'white',
                    marginBottom: '0.5rem',
                    borderRadius: '5px',
                    border: '1px solid #d9d9d9'
                  }}>
                    <h4 style={{ margin: '0 0 0.5rem 0', color: '#0070f3' }}>
                      {post.id}. {post.title}
                    </h4>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: '#666' }}>
                      {post.body.substring(0, 100)}...
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{
            backgroundColor: '#f4f4f4',
            padding: '1rem',
            borderRadius: '5px'
          }}>
            <h4>코드 예제:</h4>
            <pre style={{ overflow: 'auto', fontSize: '0.875rem' }}>
{`const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  async function fetchData() {
    try {
      const res = await fetch('api-url');
      const data = await res.json();
      setData(data);
    } finally {
      setLoading(false);
    }
  }
  fetchData();
}, []); // 빈 배열: 마운트 시 한 번만 실행`}
            </pre>
          </div>
        </section>

        {/* 버튼 클릭으로 로딩 예제 */}
        <section style={{ marginTop: '2rem' }}>
          <h2 className={utilStyles.headingLg}>2. 버튼 클릭으로 데이터 로딩</h2>

          <div style={{
            padding: '1.5rem',
            backgroundColor: '#f6ffed',
            borderRadius: '8px',
            marginBottom: '1rem'
          }}>
            <button
              onClick={fetchPosts}
              disabled={loading}
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: loading ? '#d9d9d9' : '#52c41a',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold'
              }}
            >
              {loading ? '로딩 중...' : '포스트 가져오기'}
            </button>

            {fetchTime && (
              <p style={{ marginTop: '1rem', color: '#52c41a' }}>
                ⚡ 데이터를 {fetchTime}ms 만에 가져왔습니다!
              </p>
            )}

            {error && (
              <div style={{
                marginTop: '1rem',
                padding: '1rem',
                backgroundColor: '#fff1f0',
                border: '1px solid #ffccc7',
                borderRadius: '5px',
                color: '#cf1322'
              }}>
                ❌ 에러: {error}
              </div>
            )}

            {posts.length > 0 && !loading && (
              <div style={{ marginTop: '1rem' }}>
                <h3>가져온 포스트 ({posts.length}개)</h3>
                <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                  {posts.map((post) => (
                    <div key={post.id} style={{
                      padding: '1rem',
                      backgroundColor: 'white',
                      marginBottom: '0.5rem',
                      borderRadius: '5px',
                      border: '1px solid #d9d9d9'
                    }}>
                      <h4 style={{ margin: '0 0 0.5rem 0', color: '#52c41a' }}>
                        {post.id}. {post.title}
                      </h4>
                      <p style={{ margin: 0, fontSize: '0.875rem', color: '#666' }}>
                        {post.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div style={{
            backgroundColor: '#f4f4f4',
            padding: '1rem',
            borderRadius: '5px'
          }}>
            <h4>코드 예제:</h4>
            <pre style={{ overflow: 'auto', fontSize: '0.875rem' }}>
{`const fetchPosts = async () => {
  setLoading(true);
  try {
    const res = await fetch('api-url');
    const data = await res.json();
    setPosts(data);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

<button onClick={fetchPosts}>
  데이터 가져오기
</button>`}
            </pre>
          </div>
        </section>

        {/* CSR 특징 */}
        <section style={{ marginTop: '2rem' }}>
          <h2 className={utilStyles.headingLg}>Client-Side Rendering의 특징</h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1rem',
            marginTop: '1rem'
          }}>
            <div style={{
              padding: '1.5rem',
              backgroundColor: '#e6f7ff',
              borderRadius: '8px'
            }}>
              <h3>✅ 장점</h3>
              <ul style={{ marginLeft: '1.5rem' }}>
                <li>인터랙티브한 UI</li>
                <li>서버 부하 감소</li>
                <li>실시간 데이터 업데이트</li>
                <li>빠른 페이지 전환</li>
              </ul>
            </div>

            <div style={{
              padding: '1.5rem',
              backgroundColor: '#fff1f0',
              borderRadius: '8px'
            }}>
              <h3>❌ 단점</h3>
              <ul style={{ marginLeft: '1.5rem' }}>
                <li>초기 로딩 느림</li>
                <li>SEO 불리</li>
                <li>JavaScript 필수</li>
                <li>로딩 상태 관리 필요</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 사용 시나리오 */}
        <section style={{
          marginTop: '2rem',
          padding: '1.5rem',
          backgroundColor: '#fffbe6',
          borderRadius: '8px'
        }}>
          <h2 className={utilStyles.headingLg}>💡 CSR을 사용하면 좋은 경우</h2>
          <ul>
            <li><strong>대시보드:</strong> 실시간 데이터를 자주 업데이트해야 하는 경우</li>
            <li><strong>관리자 페이지:</strong> SEO가 중요하지 않은 내부 도구</li>
            <li><strong>인터랙티브 앱:</strong> 사용자 입력에 따라 동적으로 변하는 콘텐츠</li>
            <li><strong>인증이 필요한 페이지:</strong> 로그인 후에만 볼 수 있는 콘텐츠</li>
          </ul>
        </section>

        {/* 추가 학습 */}
        <section style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
          <h3>🎓 더 배우기</h3>
          <p>실무에서는 다음과 같은 라이브러리를 많이 사용합니다:</p>
          <ul>
            <li><strong>SWR (by Vercel):</strong> 데이터 페칭, 캐싱, 재검증을 간편하게</li>
            <li><strong>React Query:</strong> 강력한 서버 상태 관리</li>
            <li><strong>Axios:</strong> fetch API보다 편리한 HTTP 클라이언트</li>
          </ul>
          <pre style={{
            backgroundColor: 'white',
            padding: '1rem',
            borderRadius: '5px',
            marginTop: '0.5rem',
            fontSize: '0.875rem'
          }}>
{`// SWR 예제
import useSWR from 'swr'

const { data, error } = useSWR('/api/user', fetcher)
`}
          </pre>
        </section>
      </article>

      <div style={{ marginTop: '2rem' }}>
        <Link href="/learn">← 학습 목록으로 돌아가기</Link>
      </div>
    </Layout>
  );
}
