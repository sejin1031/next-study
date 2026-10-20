import '../styles/global.css';
import { SWRConfig } from 'swr';
import { fetcher } from '../lib/client/http';
import ErrorBoundary from '../components/practice/ErrorBoundary';
import { ToastProvider } from '../components/practice/ToastProvider';

const swrConfig = {
  fetcher,
  revalidateOnFocus: false,
  // 4xx는 다시 요청해도 결과가 같으므로 재시도하지 않고, 5xx/네트워크 오류만 지수 백오프로 재시도한다.
  onErrorRetry(error, key, config, revalidate, { retryCount }) {
    if (error.status >= 400 && error.status < 500) return;
    if (retryCount >= 3) return;
    setTimeout(() => revalidate({ retryCount }), 1000 * 2 ** retryCount);
  },
};

export default function App({ Component, pageProps }) {
  const getLayout = Component.getLayout ?? ((page) => page);

  return (
    <ErrorBoundary>
      <SWRConfig value={swrConfig}>
        <ToastProvider>{getLayout(<Component {...pageProps} />)}</ToastProvider>
      </SWRConfig>
    </ErrorBoundary>
  );
}
