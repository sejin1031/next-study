import { useState } from 'react';
import { useRouter } from 'next/router';
import Seo from '../../components/practice/Seo';
import { getPracticeLayout } from '../../components/practice/PracticeLayout';
import { http } from '../../lib/client/http';
import { safeRedirect } from '../../lib/redirect';
import { getSession } from '../../lib/server/session';
import styles from '../../styles/practice.module.css';

export async function getServerSideProps({ req, query }) {
  if (getSession(req)) {
    return { redirect: { destination: safeRedirect(query.next), permanent: false } };
  }
  return { props: {} };
}

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setFormError('');
    try {
      await http('/api/practice/auth/login', { method: 'POST', body: form });
      // router.replace를 쓰면 로그인 전에 prefetch된 미들웨어 리다이렉트(→ 로그인)가 캐시에 남아 루프가 생길 수 있다.
      // 전체 페이지 이동으로 클라이언트 캐시(라우터, SWR)를 깨끗하게 초기화한다.
      window.location.assign(safeRedirect(router.query.next));
    } catch (err) {
      setFieldErrors(err.details ?? {});
      setFormError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <>
      <Seo title="로그인" description="쿠키 세션 기반 로그인 예제" path="/practice/login" noindex />
      <div className={styles.narrow}>
        <h1>로그인</h1>
        <p className={styles.muted}>
          데모 계정: <code>admin@example.com / admin1234</code> 또는 <code>user@example.com / user1234</code>
        </p>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          {formError && (
            <div className={styles.alertError} role="alert">
              {formError}
            </div>
          )}

          <label className={styles.field}>
            <span>이메일</span>
            <input
              className={styles.input}
              type="email"
              name="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.email)}
            />
            {fieldErrors.email && <span className={styles.fieldError}>{fieldErrors.email[0]}</span>}
          </label>

          <label className={styles.field}>
            <span>비밀번호</span>
            <input
              className={styles.input}
              type="password"
              name="password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.password)}
            />
            {fieldErrors.password && <span className={styles.fieldError}>{fieldErrors.password[0]}</span>}
          </label>

          <button type="submit" className={styles.button} disabled={submitting}>
            {submitting ? '로그인 중…' : '로그인'}
          </button>
        </form>
      </div>
    </>
  );
}

LoginPage.getLayout = getPracticeLayout;
