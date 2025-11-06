import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../components/layout';
import utilStyles from '../../styles/utils.module.css';

export default function Forms() {
  // 폼 상태 관리
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // UI 상태 관리
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);

  // 입력 필드 변경 처리
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 폼 제출 처리
  const handleSubmit = async (e) => {
    e.preventDefault(); // 기본 폼 제출 동작 방지

    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await fetch('/api/learn/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      setResponse(data);
      // 성공 시 폼 초기화
      setFormData({
        name: '',
        email: '',
        message: ''
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Head>
        <title>Forms 처리 학습</title>
      </Head>

      <article>
        <h1 className={utilStyles.headingXl}>Forms 처리</h1>

        <section className={utilStyles.headingMd}>
          <h2 className={utilStyles.headingLg}>Next.js에서 폼 다루기</h2>
          <p>
            Next.js에서 폼을 처리하는 방법을 배워봅시다. 클라이언트에서 폼 데이터를 수집하고,
            API Route를 통해 서버로 전송하는 전체 과정을 다룹니다.
          </p>
        </section>

        <section style={{ marginTop: '2rem' }}>
          <h2 className={utilStyles.headingLg}>실습: 연락처 폼</h2>

          <div style={{
            padding: '2rem',
            backgroundColor: '#f9f9f9',
            borderRadius: '8px',
            maxWidth: '600px'
          }}>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label htmlFor="name" style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  fontWeight: 'bold'
                }}>
                  이름 *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d9d9d9',
                    borderRadius: '5px',
                    fontSize: '1rem',
                    boxSizing: 'border-box'
                  }}
                  placeholder="홍길동"
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label htmlFor="email" style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  fontWeight: 'bold'
                }}>
                  이메일 *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d9d9d9',
                    borderRadius: '5px',
                    fontSize: '1rem',
                    boxSizing: 'border-box'
                  }}
                  placeholder="example@email.com"
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label htmlFor="message" style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  fontWeight: 'bold'
                }}>
                  메시지 *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d9d9d9',
                    borderRadius: '5px',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    boxSizing: 'border-box',
                    resize: 'vertical'
                  }}
                  placeholder="메시지를 입력하세요..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  backgroundColor: loading ? '#d9d9d9' : '#0070f3',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  transition: 'background-color 0.3s'
                }}
              >
                {loading ? '전송 중...' : '메시지 보내기'}
              </button>
            </form>

            {/* 성공 메시지 */}
            {response && (
              <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                backgroundColor: '#f6ffed',
                border: '1px solid #b7eb8f',
                borderRadius: '5px',
                color: '#52c41a'
              }}>
                <h3 style={{ margin: '0 0 0.5rem 0' }}>✅ {response.message}</h3>
                <pre style={{
                  backgroundColor: 'white',
                  padding: '0.5rem',
                  borderRadius: '3px',
                  fontSize: '0.875rem',
                  overflow: 'auto'
                }}>
                  {JSON.stringify(response.data, null, 2)}
                </pre>
              </div>
            )}

            {/* 에러 메시지 */}
            {error && (
              <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                backgroundColor: '#fff1f0',
                border: '1px solid #ffccc7',
                borderRadius: '5px',
                color: '#cf1322'
              }}>
                <h3 style={{ margin: '0 0 0.5rem 0' }}>❌ 오류 발생</h3>
                <p style={{ margin: 0 }}>{error}</p>
              </div>
            )}
          </div>
        </section>

        <section style={{ marginTop: '2rem' }}>
          <h2 className={utilStyles.headingLg}>코드 설명</h2>

          <h3>1. 상태 관리</h3>
          <div style={{
            backgroundColor: '#f4f4f4',
            padding: '1rem',
            borderRadius: '5px',
            marginBottom: '1rem'
          }}>
            <pre style={{ overflow: 'auto', fontSize: '0.875rem' }}>
{`const [formData, setFormData] = useState({
  name: '',
  email: '',
  message: ''
});

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({
    ...prev,
    [name]: value
  }));
};`}
            </pre>
          </div>

          <h3>2. 폼 제출 처리</h3>
          <div style={{
            backgroundColor: '#f4f4f4',
            padding: '1rem',
            borderRadius: '5px',
            marginBottom: '1rem'
          }}>
            <pre style={{ overflow: 'auto', fontSize: '0.875rem' }}>
{`const handleSubmit = async (e) => {
  e.preventDefault(); // 기본 동작 방지

  setLoading(true);
  try {
    const res = await fetch('/api/learn/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error);
    }

    setResponse(data);
    // 성공 시 폼 초기화
    setFormData({ name: '', email: '', message: '' });
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};`}
            </pre>
          </div>

          <h3>3. API Route (서버)</h3>
          <div style={{
            backgroundColor: '#f4f4f4',
            padding: '1rem',
            borderRadius: '5px',
            marginBottom: '1rem'
          }}>
            <pre style={{ overflow: 'auto', fontSize: '0.875rem' }}>
{`// pages/api/learn/contact.js
export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Method not allowed'
    });
  }

  const { name, email, message } = req.body;

  // 유효성 검사
  if (!name || !email || !message) {
    return res.status(400).json({
      error: 'All fields are required'
    });
  }

  // 데이터 처리 (DB 저장, 이메일 전송 등)
  return res.status(200).json({
    success: true,
    message: 'Message sent successfully!'
  });
}`}
            </pre>
          </div>
        </section>

        <section style={{ marginTop: '2rem' }}>
          <h2 className={utilStyles.headingLg}>폼 처리 모범 사례</h2>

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
              <h3>✅ 클라이언트</h3>
              <ul style={{ marginLeft: '1.5rem' }}>
                <li>제어 컴포넌트 사용</li>
                <li>로딩 상태 표시</li>
                <li>에러 처리</li>
                <li>유효성 검사</li>
                <li>성공 후 폼 초기화</li>
              </ul>
            </div>

            <div style={{
              padding: '1.5rem',
              backgroundColor: '#f6ffed',
              borderRadius: '8px'
            }}>
              <h3>✅ 서버</h3>
              <ul style={{ marginLeft: '1.5rem' }}>
                <li>HTTP 메서드 검증</li>
                <li>입력 데이터 검증</li>
                <li>적절한 상태 코드</li>
                <li>명확한 에러 메시지</li>
                <li>보안 고려</li>
              </ul>
            </div>
          </div>
        </section>

        <section style={{
          marginTop: '2rem',
          padding: '1.5rem',
          backgroundColor: '#fffbe6',
          borderRadius: '8px'
        }}>
          <h2 className={utilStyles.headingLg}>💡 추가 학습</h2>
          <ul>
            <li><strong>React Hook Form:</strong> 복잡한 폼을 쉽게 관리</li>
            <li><strong>Yup/Zod:</strong> 스키마 기반 유효성 검사</li>
            <li><strong>FormData API:</strong> 파일 업로드 처리</li>
            <li><strong>CSRF 토큰:</strong> 보안 강화</li>
          </ul>

          <pre style={{
            backgroundColor: 'white',
            padding: '1rem',
            borderRadius: '5px',
            marginTop: '1rem',
            fontSize: '0.875rem'
          }}>
{`// React Hook Form 예제
import { useForm } from 'react-hook-form';

const { register, handleSubmit, errors } = useForm();

const onSubmit = async (data) => {
  // 자동으로 폼 데이터 수집
  await fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(data)
  });
};

<form onSubmit={handleSubmit(onSubmit)}>
  <input {...register('name', { required: true })} />
  {errors.name && <span>필수 항목입니다</span>}
</form>`}
          </pre>
        </section>
      </article>

      <div style={{ marginTop: '2rem' }}>
        <Link href="/learn">← 학습 목록으로 돌아가기</Link>
      </div>
    </Layout>
  );
}
