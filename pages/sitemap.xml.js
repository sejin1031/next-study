import { SITE_URL } from '../lib/constants';
import { getAllPostIds } from '../lib/posts';

const STATIC_PATHS = ['/', '/learn', '/practice', '/practice/products'];

// 페이지 컴포넌트 대신 getServerSideProps에서 응답을 직접 써서 XML을 반환한다.
export async function getServerSideProps({ res }) {
  const paths = [...STATIC_PATHS, ...getAllPostIds().map(({ params }) => `/posts/${params.id}`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.end(xml);
  return { props: {} };
}

export default function Sitemap() {
  return null;
}
