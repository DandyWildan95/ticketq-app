import { NextRequest, NextResponse } from 'next/server';

// Define protected routes that require authentication
const protectedRoutes = ['/dashboard', '/frontend', '/pengiklanan', '/produk', '/transaksi', '/deposit', '/laporan', '/layanan-konsumen'];

// Define public routes that don't require authentication
const publicRoutes = ['/login', '/api/auth/login'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Check if the current path is protected
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname.startsWith(route)
  );
  
  // Check if the current path is public
  const isPublicRoute = publicRoutes.some(route => 
    pathname.startsWith(route)
  );

  // Get the auth token from cookies
  const token = request.cookies.get('auth-token');

  // If trying to access protected route without token
  if (isProtectedRoute && !token) {
    console.log(`Access denied to ${pathname} - No auth token found`);
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If trying to access login page while already authenticated
  if (isPublicRoute && pathname === '/login' && token) {
    console.log(`Redirecting to dashboard - User already authenticated`);
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // For API routes and other paths, allow through
  return NextResponse.next();
}

// Configure which paths the middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (authentication API routes)
     * - api/payment (payment API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!api/auth|api/payment|_next/static|_next/image|favicon.ico|public|assets).*)',
  ],
};
