import Head from 'next/head';
import Link from 'next/link';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
import { getSortedPostsData } from '../lib/posts';

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
}

export default function Home({ allPostsData }) {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>[Your Self Introduction]</p>
        <p>
          (This is a sample website - you'll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
      <section style={{
        padding: '1.5rem',
        backgroundColor: '#e6f7ff',
        borderRadius: '8px',
        marginBottom: '2rem',
        border: '2px solid #0070f3'
      }}>
        <h2 className={utilStyles.headingLg}>📚 Next.js 학습 자료</h2>
        <p>Next.js의 핵심 기능들을 실습하면서 배울 수 있는 예제 모음입니다.</p>
        <Link href="/learn" style={{
          display: 'inline-block',
          padding: '0.75rem 1.5rem',
          backgroundColor: '#0070f3',
          color: 'white',
          borderRadius: '5px',
          textDecoration: 'none',
          fontWeight: 'bold',
          marginTop: '1rem',
          marginRight: '0.5rem'
        }}>
          기초 학습 →
        </Link>
        <Link href="/practice" style={{
          display: 'inline-block',
          padding: '0.75rem 1.5rem',
          backgroundColor: '#111',
          color: 'white',
          borderRadius: '5px',
          textDecoration: 'none',
          fontWeight: 'bold',
          marginTop: '1rem'
        }}>
          실무 패턴 →
        </Link>
      </section>
      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h2 className={utilStyles.headingLg}>Blog</h2>
        <ul className={utilStyles.list}>
          {allPostsData.map(({ id, date, title }) => (
            <li className={utilStyles.listItem} key={id}>
              {title}
              <br />
              {id}
              <br />
              {date}
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}