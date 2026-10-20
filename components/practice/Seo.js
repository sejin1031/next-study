import Head from 'next/head';
import { SITE_URL } from '../../lib/constants';

// key를 지정하면 next/head가 같은 key의 태그를 중복 없이 마지막 값으로 덮어쓴다.
export default function Seo({ title, description, path = '', noindex = false }) {
  const fullTitle = `${title} | Next.js 실무 패턴`;
  const url = `${SITE_URL}${path}`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta key="description" name="description" content={description} />
      <link key="canonical" rel="canonical" href={url} />
      <meta key="og:type" property="og:type" content="website" />
      <meta key="og:title" property="og:title" content={fullTitle} />
      <meta key="og:description" property="og:description" content={description} />
      <meta key="og:url" property="og:url" content={url} />
      {noindex && <meta key="robots" name="robots" content="noindex, nofollow" />}
    </Head>
  );
}
