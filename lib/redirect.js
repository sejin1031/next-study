// ?next= 값을 그대로 리다이렉트하면 외부 사이트로 보내는 Open Redirect 취약점이 생긴다.
export function safeRedirect(value, fallback = '/practice/dashboard') {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//') || value.startsWith('/\\')) {
    return fallback;
  }
  return value;
}
