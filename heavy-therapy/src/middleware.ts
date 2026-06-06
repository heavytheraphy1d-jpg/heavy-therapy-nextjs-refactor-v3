import { NextResponse, type NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    const role = (token as any)?.role;
    if (!token || (role !== 'admin' && role !== 'superadmin')) return NextResponse.redirect(new URL('/admin/login', req.url));
  }
  if ((pathname.startsWith('/checkout') || pathname.startsWith('/profile') || pathname.startsWith('/orders')) && !token) return NextResponse.redirect(new URL('/auth/login', req.url));
  return NextResponse.next();
}
export const config = { matcher: ['/admin/:path*', '/checkout/:path*', '/profile/:path*', '/orders/:path*'] };
