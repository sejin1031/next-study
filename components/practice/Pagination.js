import Link from 'next/link';
import styles from '../../styles/practice.module.css';

function pageWindow(current, total, size = 5) {
  const start = Math.max(1, Math.min(current - Math.floor(size / 2), total - size + 1));
  return Array.from({ length: Math.min(size, total) }, (_, i) => start + i);
}

// 버튼 대신 Link를 쓰면 크롤러가 페이지를 따라갈 수 있고, 새 탭 열기도 동작한다.
export default function Pagination({ page, totalPages, getHref }) {
  if (totalPages <= 1) return null;

  return (
    <nav className={styles.pagination} aria-label="페이지 이동">
      {page > 1 && (
        <Link href={getHref(page - 1)} shallow scroll={false}>
          이전
        </Link>
      )}
      {pageWindow(page, totalPages).map((p) =>
        p === page ? (
          <span key={p} className={styles.pageCurrent} aria-current="page">
            {p}
          </span>
        ) : (
          <Link key={p} href={getHref(p)} shallow scroll={false}>
            {p}
          </Link>
        ),
      )}
      {page < totalPages && (
        <Link href={getHref(page + 1)} shallow scroll={false}>
          다음
        </Link>
      )}
    </nav>
  );
}
