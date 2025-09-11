import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  try {
    const body = await request.formData();
    const username = body.get('username') as string;
    const password = body.get('password') as string;

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required' },
        { status: 400 }
      );
    }

    // Call your backend API
    const backendResponse = await fetch('http://localhost:8000/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        username,
        password,
      }),
    });

    if (!backendResponse.ok) {
      try {
        // Try to parse as JSON first (backend returns JSON error format)
        const errorData = await backendResponse.json();
        const errorMessage = errorData.detail || errorData.message || 'Authentication failed';
        return NextResponse.json(
          { error: errorMessage },
          { status: backendResponse.status }
        );
      } catch {
        // Fall back to text if JSON parsing fails
        const errorText = await backendResponse.text();
        return NextResponse.json(
          { error: errorText || 'Authentication failed' },
          { status: backendResponse.status }
        );
      }
    }

    const data = await backendResponse.json();
    
    // Create response
    const response = NextResponse.json({
      success: true,
      message: 'Login successful',
      token_type: data.token_type,
    });

    // Set httpOnly cookie with JWT token
    // Expires in 60 minutes (3600 seconds)
    const cookieStore = await cookies();
    cookieStore.set('auth-token', data.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // HTTPS only in production
      sameSite: 'lax',
      maxAge: 60 * 60, // 60 minutes in seconds
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Login API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
