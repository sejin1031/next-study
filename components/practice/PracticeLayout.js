import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from '../../styles/practice.module.css';

const NAV = [
  { href: '/practice', label: '패턴 목록', exact: true },
  { href: '/practice/products', label: '상품 목록' },
  { href: '/practice/dashboard', label: '대시보드' },
];

export default function PracticeLayout({ children }) {
  const { pathname } = useRouter();

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link href="/practice" className={styles.brand}>
          Next.js 실무 패턴
        </Link>
        <nav className={styles.nav}>
          {NAV.map(({ href, label, exact }) => {
            const active = exact ? pathname === href : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={active ? styles.navActive : undefined}
                aria-current={active ? 'page' : undefined}
              >
                {label}
              </Link>
            );
          })}
          <Link href="/">홈</Link>
        </nav>
      </header>
      <main className={styles.main}>{children}</main>
    </div>
  );
}

// 페이지에서 `Page.getLayout = getPracticeLayout`으로 지정하면,
// 페이지 간 이동 시 레이아웃이 언마운트되지 않아 레이아웃 상태가 유지된다.
export function getPracticeLayout(page) {
  return <PracticeLayout>{page}</PracticeLayout>;
}
