import { NextResponse } from 'next/server';
import { SESSION_COOKIE } from './lib/constants';

// Edge 런타임에서 쿠키 존재 여부만 빠르게 확인해 리다이렉트한다(낙관적 체크).
// 서명 검증은 getServerSideProps / API의 getSession에서 반드시 다시 수행한다.
export function middleware(request) {
  if (request.cookies.has(SESSION_COOKIE)) return NextResponse.next();

  const loginUrl = new URL('/practice/login', request.url);
  loginUrl.searchParams.set('next', request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ['/practice/dashboard/:path*'],
};
