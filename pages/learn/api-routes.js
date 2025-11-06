import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/layout';
import utilStyles from '../../styles/utils.module.css';

export default function ApiRoutes() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');

  // GET 요청 예제
  const fetchHello = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/learn/hello');
      const data = await res.json();
      setResponse(data);
    } catch (error) {
      setResponse({ error: error.message });
    }
    setLoading(false);
  };

  // POST 요청 예제
  const postHello = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/learn/hello', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name }),
      });
      const data = await res.json();
      setResponse(data);
    } catch (error) {
      setResponse({ error: error.message });
    }
    setLoading(false);
  };

  // 사용자 목록 가져오기
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/learn/users');
      const data = await res.json();
      setResponse(data);
    } catch (error) {
      setResponse({ error: error.message });
    }
    setLoading(false);
  };

  return (
    <Layout>
      <Head>
        <title>API Routes 학습</title>
      </Head>

      <article>
        <h1 className={utilStyles.headingXl}>API Routes</h1>

        <section className={utilStyles.headingMd}>
          <h2 className={utilStyles.headingLg}>API Routes란?</h2>
          <p>
            Next.js의 API Routes는 <code>pages/api</code> 디렉토리 안에 API 엔드포인트를 만들 수 있는 기능입니다.
            서버리스 함수로 배포되며, 백엔드 API를 별도로 만들지 않아도 됩니다.
          </p>

          <h3>주요 특징:</h3>
          <ul>
            <li>서버리스 함수로 자동 배포</li>
            <li>파일 시스템 기반 라우팅</li>
            <li>요청/응답 처리 간편</li>
            <li>환경 변수 및 비밀 정보 안전하게 사용</li>
          </ul>
        </section>

        <section style={{ marginTop: '2rem' }}>
          <h2 className={utilStyles.headingLg}>실습: API 호출하기</h2>

          <div style={{
            padding: '1.5rem',
            backgroundColor: '#f9f9f9',
            borderRadius: '8px',
            marginBottom: '1rem'
          }}>
            <h3>1. GET 요청</h3>
            <p>버튼을 클릭하여 <code>/api/learn/hello</code>에 GET 요청을 보냅니다.</p>
            <button
              onClick={fetchHello}
              disabled={loading}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#0070f3',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '1rem'
              }}
            >
              {loading ? 'Loading...' : 'GET 요청 보내기'}
            </button>
          </div>

          <div style={{
            padding: '1.5rem',
            backgroundColor: '#f9f9f9',
            borderRadius: '8px',
            marginBottom: '1rem'
          }}>
            <h3>2. POST 요청</h3>
            <p>이름을 입력하고 POST 요청을 보냅니다.</p>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="이름을 입력하세요"
              style={{
                padding: '0.5rem',
                marginRight: '0.5rem',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '1rem'
              }}
            />
            <button
              onClick={postHello}
              disabled={loading}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#0070f3',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '1rem'
              }}
            >
              {loading ? 'Loading...' : 'POST 요청 보내기'}
            </button>
          </div>

          <div style={{
            padding: '1.5rem',
            backgroundColor: '#f9f9f9',
            borderRadius: '8px',
            marginBottom: '1rem'
          }}>
            <h3>3. 사용자 목록 가져오기</h3>
            <p><code>/api/learn/users</code>에서 사용자 목록을 가져옵니다.</p>
            <button
              onClick={fetchUsers}
              disabled={loading}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#0070f3',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '1rem'
              }}
            >
              {loading ? 'Loading...' : '사용자 목록 가져오기'}
            </button>
          </div>

          {response && (
            <div style={{
              marginTop: '1rem',
              padding: '1rem',
              backgroundColor: '#fff',
              border: '1px solid #ddd',
              borderRadius: '5px'
            }}>
              <h3>응답 결과:</h3>
              <pre style={{
                backgroundColor: '#f4f4f4',
                padding: '1rem',
                borderRadius: '5px',
                overflow: 'auto'
              }}>
                {JSON.stringify(response, null, 2)}
              </pre>
            </div>
          )}
        </section>

        <section style={{ marginTop: '2rem' }}>
          <h2 className={utilStyles.headingLg}>코드 예제</h2>
          <p>API Route 파일 구조:</p>
          <pre style={{
            backgroundColor: '#f4f4f4',
            padding: '1rem',
            borderRadius: '5px',
            overflow: 'auto'
          }}>
{`// pages/api/learn/hello.js
export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json({
      message: 'Hello from Next.js API!',
      method: req.method,
    });
  } else if (req.method === 'POST') {
    const { name } = req.body;
    res.status(200).json({
      message: \`Hello \${name}!\`,
    });
  }
}`}
          </pre>
        </section>
      </article>

      <div style={{ marginTop: '2rem' }}>
        <Link href="/learn">← 학습 목록으로 돌아가기</Link>
      </div>
    </Layout>
  );
}
