import Link from 'next/link';
import Seo from '../components/practice/Seo';
import { getPracticeLayout } from '../components/practice/PracticeLayout';
import styles from '../styles/practice.module.css';

export default function NotFound() {
  return (
    <>
      <Seo title="페이지를 찾을 수 없습니다" description="요청한 페이지가 없습니다" noindex />
      <div className={styles.errorFallback}>
        <h1>404</h1>
        <p>요청한 페이지를 찾을 수 없습니다.</p>
        <Link href="/" className={styles.button}>
          홈으로 가기
        </Link>
      </div>
    </>
  );
}

NotFound.getLayout = getPracticeLayout;
