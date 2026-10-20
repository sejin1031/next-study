import { SITE_URL } from '../lib/constants';

// Sitemap 항목은 절대 URL이어야 하므로 환경 변수(SITE_URL)로 동적으로 생성한다.
export async function getServerSideProps({ res }) {
  const body = ['User-agent: *', 'Disallow: /api/', 'Disallow: /practice/dashboard', '', `Sitemap: ${SITE_URL}/sitemap.xml`].join('\n');

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=86400');
  res.end(body);
  return { props: {} };
}

export default function Robots() {
  return null;
}
