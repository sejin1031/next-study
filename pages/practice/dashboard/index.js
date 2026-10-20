import { useState } from 'react';
import { useRouter } from 'next/router';
import useSWR, { SWRConfig, useSWRConfig } from 'swr';
import Seo from '../../../components/practice/Seo';
import { getPracticeLayout } from '../../../components/practice/PracticeLayout';
import { useToast } from '../../../components/practice/ToastProvider';
import { http } from '../../../lib/client/http';
import { clearSessionCookie, getSession } from '../../../lib/server/session';
import { getTodos } from '../../../lib/server/todos';
import styles from '../../../styles/practice.module.css';

const TODOS_KEY = '/api/practice/todos';

export async function getServerSideProps({ req, res, resolvedUrl }) {
  const session = getSession(req);
  if (!session) {
    // middleware는 쿠키 존재만 확인하므로, 위조/만료된 쿠키는 여기서 걸러내고 지운다.
    clearSessionCookie(res);
    return {
      redirect: { destination: `/practice/login?next=${encodeURIComponent(resolvedUrl)}`, permanent: false },
    };
  }

  res.setHeader('Cache-Control', 'private, no-store');
  return {
    props: {
      user: session,
      fallback: { [TODOS_KEY]: getTodos(session.sub) },
    },
  };
}

export default function DashboardPage({ user, fallback }) {
  return (
    <SWRConfig value={{ fallback }}>
      <Seo title="대시보드" description="인증이 필요한 페이지 예제" path="/practice/dashboard" noindex />
      <DashboardHeader user={user} />
      <TodoSection />
    </SWRConfig>
  );
}

DashboardPage.getLayout = getPracticeLayout;

function DashboardHeader({ user }) {
  const router = useRouter();
  const toast = useToast();
  const { mutate } = useSWRConfig();

  const logout = async () => {
    try {
      await http('/api/practice/auth/logout', { method: 'POST' });
      // 다른 사용자가 같은 브라우저로 로그인했을 때 이전 사용자의 캐시가 보이지 않도록 전부 비운다.
      await mutate(() => true, undefined, { revalidate: false });
      router.replace('/practice/login');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className={styles.dashboardHeader}>
      <div>
        <h1>{user.name}님의 대시보드</h1>
        <p className={styles.muted}>
          권한: <span className={styles.badge}>{user.role}</span>
          {user.role === 'admin' && ' · 관리자에게만 보이는 영역입니다 (실제 권한 검사는 서버에서 해야 합니다)'}
        </p>
      </div>
      <button type="button" className={styles.buttonGhost} onClick={logout}>
        로그아웃
      </button>
    </div>
  );
}

function TodoSection() {
  const toast = useToast();
  const { data: todos = [], mutate } = useSWR(TODOS_KEY);
  const [title, setTitle] = useState('');

  // 화면을 먼저 바꾸고(optimisticData) 요청이 실패하면 이전 상태로 되돌린다(rollbackOnError).
  // 함수의 인자 current는 낙관적 반영 전의 확정된 데이터다.
  // 요청이 겹치면 SWR은 먼저 끝난 결과를 버리므로, 끝난 뒤 서버 값으로 재검증(revalidate)해서 맞춘다.
  const optimistic = (request, optimisticData) =>
    mutate(request, { optimisticData, rollbackOnError: true, revalidate: true });

  const addTodo = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    setTitle('');
    const tempTodo = { id: `temp-${Date.now()}`, title: trimmed, done: false, pending: true };
    try {
      await optimistic(
        async (current) => [await http(TODOS_KEY, { method: 'POST', body: { title: trimmed } }), ...current],
        (current) => [tempTodo, ...current],
      );
    } catch (err) {
      setTitle(trimmed);
      toast.error(err.message);
    }
  };

  const toggleTodo = async (todo) => {
    try {
      await optimistic(
        async (current) => {
          const updated = await http(`${TODOS_KEY}/${todo.id}`, { method: 'PATCH', body: { done: !todo.done } });
          return current.map((t) => (t.id === todo.id ? updated : t));
        },
        (current) => current.map((t) => (t.id === todo.id ? { ...t, done: !t.done } : t)),
      );
    } catch (err) {
      toast.error(err.message);
    }
  };

  const removeTodo = async (todo) => {
    try {
      await optimistic(
        async (current) => {
          await http(`${TODOS_KEY}/${todo.id}`, { method: 'DELETE' });
          return current.filter((t) => t.id !== todo.id);
        },
        (current) => current.filter((t) => t.id !== todo.id),
      );
      toast.info('삭제했습니다');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>할 일 ({remaining}/{todos.length})</h2>

      <form className={styles.toolbar} onSubmit={addTodo}>
        <input
          className={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="할 일을 입력하세요"
          maxLength={100}
          aria-label="새 할 일"
        />
        <button type="submit" className={styles.button} disabled={!title.trim()}>
          추가
        </button>
      </form>

      {todos.length === 0 ? (
        <div className={styles.empty}>아직 할 일이 없습니다.</div>
      ) : (
        <ul className={styles.todoList}>
          {todos.map((todo) => (
            <li key={todo.id} className={todo.pending ? styles.stale : undefined}>
              <label className={styles.todoLabel}>
                <input
                  type="checkbox"
                  checked={todo.done}
                  disabled={todo.pending}
                  onChange={() => toggleTodo(todo)}
                />
                <span className={todo.done ? styles.done : undefined}>{todo.title}</span>
              </label>
              <button
                type="button"
                className={styles.linkButton}
                disabled={todo.pending}
                onClick={() => removeTodo(todo)}
              >
                삭제
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
