// proxy.ts  (replaces middleware.ts on Next.js 16+)
import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';

function withSecurityHeaders(res: NextResponse): NextResponse {
  res.headers.set('X-Frame-Options', 'DENY');
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  return res;
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;
  const isLoginPage = pathname === '/admin/login';

  // Already signed in? Skip the login screen.
  if (isLoginPage && session) {
    const url = req.nextUrl.clone();
    url.pathname = '/admin';
    url.search = '';
    return withSecurityHeaders(NextResponse.redirect(url));
  }

  // Every other /admin route requires a valid session.
  if (!isLoginPage && !session) {
    const url = req.nextUrl.clone();
    url.pathname = '/admin/login';
    url.search = '';
    if (pathname !== '/admin') url.searchParams.set('next', pathname);
    return withSecurityHeaders(NextResponse.redirect(url));
  }

  return withSecurityHeaders(NextResponse.next());
}

export const config = {
  matcher: ['/admin/:path*'],
};