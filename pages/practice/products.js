import { useState } from 'react';
import { useRouter } from 'next/router';
import useSWR, { SWRConfig } from 'swr';
import Seo from '../../components/practice/Seo';
import Pagination from '../../components/practice/Pagination';
import { getPracticeLayout } from '../../components/practice/PracticeLayout';
import { useDebouncedCallback } from '../../hooks/useDebouncedCallback';
import { normalizeProductQuery, productsKey, toProductUrlQuery } from '../../lib/product-query';
import { PRODUCT_CATEGORIES, PRODUCT_SORTS } from '../../lib/constants';
import { queryProducts } from '../../lib/server/products';
import styles from '../../styles/practice.module.css';

const priceFormatter = new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' });
const categoryLabel = Object.fromEntries(PRODUCT_CATEGORIES.map((c) => [c.value, c.label]));

export async function getServerSideProps({ query, res }) {
  const normalized = normalizeProductQuery(query);
  res.setHeader('Cache-Control', 'public, s-maxage=10, stale-while-revalidate=59');

  // 서버에서 자기 자신의 API Route를 fetch하지 말고, API가 쓰는 함수를 직접 호출한다.
  return {
    props: {
      fallback: { [productsKey(normalized)]: queryProducts(normalized) },
    },
  };
}

export default function ProductsPage({ fallback }) {
  return (
    <SWRConfig value={{ fallback }}>
      <Seo title="상품 목록" description="검색, 필터, 정렬, 페이지네이션 예제" path="/practice/products" />
      <ProductList />
    </SWRConfig>
  );
}

ProductsPage.getLayout = getPracticeLayout;

function ProductList() {
  const router = useRouter();
  const query = normalizeProductQuery(router.query);
  // revalidateOnMount: false — SSR로 받은 fallback이 이미 최신이므로 첫 마운트 때 같은 요청을 다시 보내지 않는다.
  const { data, error, isValidating, mutate } = useSWR(productsKey(query), {
    keepPreviousData: true,
    revalidateOnMount: false,
  });
  const [keyword, setKeyword] = useState(query.q);

  const hrefFor = (patch) => ({ pathname: router.pathname, query: toProductUrlQuery({ ...query, ...patch }) });

  // replace: 필터 변경마다 히스토리가 쌓이지 않게 / shallow: getServerSideProps를 다시 실행하지 않고 SWR이 API로 가져온다.
  const updateQuery = (patch) => {
    router.replace(hrefFor({ ...patch, page: 1 }), undefined, { shallow: true, scroll: false });
  };

  const debouncedSearch = useDebouncedCallback((q) => updateQuery({ q }), 300);

  const resetFilters = () => {
    debouncedSearch.cancel();
    setKeyword('');
    router.replace({ pathname: router.pathname }, undefined, { shallow: true, scroll: false });
  };

  return (
    <>
      <h1>상품 목록</h1>

      <div className={styles.toolbar}>
        <input
          type="search"
          className={styles.input}
          placeholder="상품명 검색 (예: 노트북)"
          value={keyword}
          maxLength={50}
          onChange={(e) => {
            setKeyword(e.target.value);
            debouncedSearch(e.target.value);
          }}
          aria-label="상품명 검색"
        />
        <select
          className={styles.input}
          value={query.category ?? ''}
          onChange={(e) => updateQuery({ category: e.target.value || undefined })}
          aria-label="카테고리"
        >
          <option value="">전체 카테고리</option>
          {PRODUCT_CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        <select
          className={styles.input}
          value={query.sort}
          onChange={(e) => updateQuery({ sort: e.target.value })}
          aria-label="정렬"
        >
          {PRODUCT_SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        <button type="button" className={styles.buttonGhost} onClick={resetFilters}>
          초기화
        </button>
      </div>

      {error && (
        <div className={styles.alertError} role="alert">
          {error.message}{' '}
          <button type="button" className={styles.linkButton} onClick={() => mutate()}>
            다시 시도
          </button>
        </div>
      )}

      {data && (
        <>
          <p className={styles.muted}>
            총 {data.total}개 · {data.page}/{data.totalPages} 페이지 {isValidating && '· 불러오는 중…'}
          </p>

          {data.items.length === 0 ? (
            <div className={styles.empty}>조건에 맞는 상품이 없습니다.</div>
          ) : (
            <ul className={`${styles.productGrid} ${isValidating ? styles.stale : ''}`}>
              {data.items.map((product) => (
                <li key={product.id} className={styles.card}>
                  <span className={styles.badge}>{categoryLabel[product.category]}</span>
                  <h3 className={styles.cardTitle}>{product.name}</h3>
                  <p className={styles.price}>{priceFormatter.format(product.price)}</p>
                </li>
              ))}
            </ul>
          )}

          <Pagination page={data.page} totalPages={data.totalPages} getHref={(page) => hrefFor({ page })} />
        </>
      )}
    </>
  );
}
