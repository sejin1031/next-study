import { productQuerySchema } from './schemas';

const DEFAULTS = { q: '', sort: 'latest', page: 1, pageSize: 12 };

// 서버(getServerSideProps)와 클라이언트(useRouter)가 같은 함수로 쿼리를 해석해야
// SWR fallback 키와 클라이언트 요청 키가 정확히 일치한다.
export function normalizeProductQuery(raw) {
  return productQuerySchema.parse(raw);
}

// 기본값은 URL에서 빼서 /practice/products?page=1&sort=latest 같은 중복 URL을 만들지 않는다.
export function toProductUrlQuery(query) {
  const result = {};
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === DEFAULTS[key]) continue;
    result[key] = String(value);
  }
  return result;
}

export function productsKey(query) {
  const search = new URLSearchParams(toProductUrlQuery(query)).toString();
  return `/api/practice/products${search ? `?${search}` : ''}`;
}
