import { Component } from 'react';
import styles from '../../styles/practice.module.css';

// 렌더링 중 발생한 에러로 앱 전체가 흰 화면이 되는 것을 막는다.
// (이벤트 핸들러/비동기 에러는 잡지 못하므로 try/catch + 토스트로 처리한다.)
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // 실무에서는 여기서 Sentry 같은 에러 모니터링 서비스로 전송한다.
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div className={styles.errorFallback} role="alert">
        <h2>문제가 발생했습니다</h2>
        <p>일시적인 오류일 수 있습니다. 다시 시도해 주세요.</p>
        <button type="button" className={styles.button} onClick={() => this.setState({ error: null })}>
          다시 시도
        </button>
      </div>
    );
  }
}
