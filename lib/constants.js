export const SESSION_COOKIE = 'session';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');

export const PRODUCT_CATEGORIES = [
  { value: 'electronics', label: '전자기기' },
  { value: 'books', label: '도서' },
  { value: 'fashion', label: '패션' },
  { value: 'home', label: '리빙' },
];

export const PRODUCT_SORTS = [
  { value: 'latest', label: '최신순' },
  { value: 'price_asc', label: '가격 낮은순' },
  { value: 'price_desc', label: '가격 높은순' },
];
