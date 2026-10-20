export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

// fetch는 4xx/5xx에서도 reject하지 않으므로, 상태 코드를 확인해 HttpError로 통일해서 던진다.
export async function http(url, { body, headers, ...init } = {}) {
  const res = await fetch(url, {
    ...init,
    headers: body !== undefined ? { 'Content-Type': 'application/json', ...headers } : headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (res.status === 204) return null;

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new HttpError(res.status, data?.error?.message ?? `요청에 실패했습니다 (${res.status})`, data?.error?.details);
  }
  return data;
}

export const fetcher = (url) => http(url);
