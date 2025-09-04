import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth-token');

    if (!token || !token.value) {
      return NextResponse.json(
        { authenticated: false, error: 'No token found' },
        { status: 401 }
      );
    }

    // Optional: Verify token with your backend
    // try {
    //   const verifyResponse = await fetch('http://localhost:8001/auth/verify', {
    //     headers: {
    //       'Authorization': `Bearer ${token.value}`,
    //     },
    //   });
    //   
    //   if (!verifyResponse.ok) {
    //     return NextResponse.json(
    //       { authenticated: false, error: 'Invalid token' },
    //       { status: 401 }
    //     );
    //   }
    // } catch (error) {
    //   return NextResponse.json(
    //     { authenticated: false, error: 'Token verification failed' },
    //     { status: 401 }
    //   );
    // }

    return NextResponse.json({
      authenticated: true,
      hasToken: true,
    });
  } catch (error) {
    console.error('Verify API error:', error);
    return NextResponse.json(
      { authenticated: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
