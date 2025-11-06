import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../../../components/layout';
import utilStyles from '../../../styles/utils.module.css';

// 미리 생성할 경로들을 정의
export async function getStaticPaths() {
  // 이 경로들은 빌드 타임에 미리 생성됨
  const paths = [
    { params: { slug: 'hello' } },
    { params: { slug: 'world' } },
    { params: { slug: 'nextjs' } },
  ];

  return {
    paths,
    fallback: 'blocking', // false, true, 'blocking' 중 선택
  };
}

// 각 경로에 대한 데이터를 가져옴
export async function getStaticProps({ params }) {
  const { slug } = params;

  // 실제로는 API나 DB에서 데이터를 가져옴
  const pageData = {
    slug,
    title: `${slug.charAt(0).toUpperCase() + slug.slice(1)} 페이지`,
    description: `이것은 "${slug}" 동적 경로 페이지입니다.`,
    content: `URL 파라미터로 받은 slug 값: "${slug}"`,
    createdAt: new Date().toISOString(),
  };

  return {
    props: {
      pageData,
    },
    revalidate: 60, // 60초마다 재생성 가능
  };
}

export default function DynamicRoute({ pageData }) {
  const router = useRouter();

  // fallback 상태 처리
  if (router.isFallback) {
    return (
      <Layout>
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <h1>로딩 중...</h1>
        </div>
      </Layout>
    );
  }

  const examples = [
    { slug: 'hello', label: 'Hello 페이지' },
    { slug: 'world', label: 'World 페이지' },
    { slug: 'nextjs', label: 'NextJS 페이지' },
    { slug: 'dynamic', label: 'Dynamic 페이지 (fallback)' },
  ];

  return (
    <Layout>
      <Head>
        <title>{pageData.title}</title>
      </Head>

      <article>
        <h1 className={utilStyles.headingXl}>{pageData.title}</h1>

        <section className={utilStyles.headingMd}>
          <div style={{
            padding: '1.5rem',
            backgroundColor: '#e6f7ff',
            borderRadius: '8px',
            marginBottom: '2rem',
            border: '2px solid #0070f3'
          }}>
            <h2>현재 페이지 정보</h2>
            <p><strong>Slug:</strong> <code>{pageData.slug}</code></p>
            <p><strong>설명:</strong> {pageData.description}</p>
            <p><strong>내용:</strong> {pageData.content}</p>
            <p><strong>생성 시간:</strong> {pageData.createdAt}</p>
            <p><strong>현재 경로:</strong> <code>{router.asPath}</code></p>
          </div>
        </section>

        <section style={{ marginTop: '2rem' }}>
          <h2 className={utilStyles.headingLg}>Dynamic Routes란?</h2>
          <p>
            Dynamic Routes는 URL 파라미터를 사용하여 동적으로 페이지를 생성하는 기능입니다.
            파일명에 대괄호 <code>[]</code>를 사용하여 동적 경로를 만들 수 있습니다.
          </p>

          <div style={{
            backgroundColor: '#f4f4f4',
            padding: '1rem',
            borderRadius: '5px',
            marginTop: '1rem'
          }}>
            <h3>파일 구조:</h3>
            <pre style={{ overflow: 'auto', fontSize: '0.875rem' }}>
{`pages/
  learn/
    dynamic-routes/
      [slug].js  ← 이 파일!

매칭되는 경로:
  /learn/dynamic-routes/hello
  /learn/dynamic-routes/world
  /learn/dynamic-routes/anything`}
            </pre>
          </div>
        </section>

        <section style={{ marginTop: '2rem' }}>
          <h2 className={utilStyles.headingLg}>다른 예제 페이지 보기</h2>
          <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
            {examples.map((example) => (
              <Link key={example.slug} href={`/learn/dynamic-routes/${example.slug}`}>
                <a style={{
                  display: 'block',
                  padding: '1rem',
                  backgroundColor: pageData.slug === example.slug ? '#e6f7ff' : '#f9f9f9',
                  border: pageData.slug === example.slug ? '2px solid #0070f3' : '1px solid #d9d9d9',
                  borderRadius: '5px',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'all 0.3s'
                }}>
                  <strong>{example.label}</strong>
                  <br />
                  <code style={{ fontSize: '0.875rem', color: '#666' }}>
                    /learn/dynamic-routes/{example.slug}
                  </code>
                </a>
              </Link>
            ))}
          </div>
        </section>

        <section style={{ marginTop: '2rem' }}>
          <h2 className={utilStyles.headingLg}>코드 설명</h2>

          <h3>1. getStaticPaths</h3>
          <p>빌드 타임에 미리 생성할 경로를 정의합니다.</p>
          <div style={{
            backgroundColor: '#f4f4f4',
            padding: '1rem',
            borderRadius: '5px',
            marginBottom: '1rem'
          }}>
            <pre style={{ overflow: 'auto', fontSize: '0.875rem' }}>
{`export async function getStaticPaths() {
  const paths = [
    { params: { slug: 'hello' } },
    { params: { slug: 'world' } },
  ];

  return {
    paths,
    fallback: 'blocking',
  };
}`}
            </pre>
          </div>

          <h3>2. fallback 옵션</h3>
          <ul>
            <li>
              <strong>false:</strong> paths에 없는 경로는 404 페이지
            </li>
            <li>
              <strong>true:</strong> paths에 없는 경로는 fallback 페이지를 먼저 보여주고,
              백그라운드에서 페이지 생성
            </li>
            <li>
              <strong>'blocking':</strong> paths에 없는 경로는 첫 요청 시 SSR처럼 동작
            </li>
          </ul>

          <h3>3. getStaticProps</h3>
          <p>각 경로에 대한 데이터를 가져옵니다.</p>
          <div style={{
            backgroundColor: '#f4f4f4',
            padding: '1rem',
            borderRadius: '5px',
            marginBottom: '1rem'
          }}>
            <pre style={{ overflow: 'auto', fontSize: '0.875rem' }}>
{`export async function getStaticProps({ params }) {
  const { slug } = params;

  // API나 DB에서 데이터 가져오기
  const data = await fetchData(slug);

  return {
    props: { data },
    revalidate: 60, // ISR
  };
}`}
            </pre>
          </div>

          <h3>4. useRouter Hook</h3>
          <p>현재 라우터 정보에 접근할 수 있습니다.</p>
          <div style={{
            backgroundColor: '#f4f4f4',
            padding: '1rem',
            borderRadius: '5px',
            marginBottom: '1rem'
          }}>
            <pre style={{ overflow: 'auto', fontSize: '0.875rem' }}>
{`import { useRouter } from 'next/router';

const router = useRouter();
const { slug } = router.query; // URL 파라미터 접근

// 프로그래밍 방식 네비게이션
router.push('/another-page');
router.back();`}
            </pre>
          </div>
        </section>

        <section style={{
          marginTop: '2rem',
          padding: '1.5rem',
          backgroundColor: '#fffbe6',
          borderRadius: '8px'
        }}>
          <h2 className={utilStyles.headingLg}>💡 고급 기능</h2>
          <ul>
            <li>
              <strong>Catch-all routes:</strong> <code>[...slug].js</code> - 여러 경로 세그먼트 매칭
            </li>
            <li>
              <strong>Optional catch-all:</strong> <code>[[...slug]].js</code> - 선택적 catch-all
            </li>
            <li>
              <strong>중첩 동적 경로:</strong> <code>[category]/[id].js</code>
            </li>
          </ul>

          <div style={{
            backgroundColor: 'white',
            padding: '1rem',
            borderRadius: '5px',
            marginTop: '1rem'
          }}>
            <h4>예제:</h4>
            <pre style={{ fontSize: '0.875rem' }}>
{`// pages/blog/[...slug].js
// 매칭: /blog/a, /blog/a/b, /blog/a/b/c

export async function getStaticPaths() {
  return {
    paths: [
      { params: { slug: ['a'] } },
      { params: { slug: ['a', 'b'] } },
    ],
    fallback: false,
  };
}`}
            </pre>
          </div>
        </section>
      </article>

      <div style={{ marginTop: '2rem' }}>
        <Link href="/learn">← 학습 목록으로 돌아가기</Link>
      </div>
    </Layout>
  );
}
