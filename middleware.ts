import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const accept = req.headers.get('accept') || '';
  const { pathname } = req.nextUrl;

  if (
    accept.includes('text/markdown') &&
    !pathname.startsWith('/api/') &&
    !pathname.startsWith('/_next/')
  ) {
    const url = req.nextUrl.clone();
    url.pathname = '/api/markdown';
    url.searchParams.set('path', pathname);
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/explore', '/about', '/contact', '/terms', '/dmca', '/movie/:path*', '/tv/:path*'],
};
