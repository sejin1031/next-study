import { PRODUCT_CATEGORIES } from '../constants';

const NAMES = ['노트북', '키보드', '소설', '에세이', '자켓', '스니커즈', '머그컵', '조명', '모니터', '백팩'];

// 데모용 고정 데이터(57개). 실제로는 DB 쿼리로 대체된다.
const PRODUCTS = Array.from({ length: 57 }, (_, i) => {
  const category = PRODUCT_CATEGORIES[i % PRODUCT_CATEGORIES.length].value;
  return {
    id: i + 1,
    name: `${NAMES[i % NAMES.length]} ${i + 1}호`,
    category,
    price: 5000 + ((i * 7919) % 200) * 1000,
    createdAt: new Date(Date.UTC(2025, 0, 1) + i * 86400000).toISOString(),
  };
});

const SORTERS = {
  latest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  price_asc: (a, b) => a.price - b.price,
  price_desc: (a, b) => b.price - a.price,
};

export function queryProducts({ q = '', category, sort = 'latest', page = 1, pageSize = 12 }) {
  const keyword = q.trim().toLowerCase();
  const filtered = PRODUCTS.filter(
    (p) => (!category || p.category === category) && (!keyword || p.name.toLowerCase().includes(keyword)),
  ).sort(SORTERS[sort]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    items: filtered.slice(start, start + pageSize),
    page: currentPage,
    pageSize,
    total,
    totalPages,
  };
}
