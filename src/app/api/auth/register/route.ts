import { NextRequest, NextResponse } from 'next/server';

// POST /api/auth/register - Register new user via backend and set httpOnly cookie
export async function POST(request: NextRequest) {
  try {
    // Parse the incoming JSON data
    const body = await request.json();
    const { email, password, role = 'user' } = body;

    // Validate required fields
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Forward registration request to backend API
    const backendResponse = await fetch('http://localhost:8000/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
        role
      }),
    });

    if (!backendResponse.ok) {
      const errorData = await backendResponse.json();
      
      // Handle validation errors (array format)
      if (Array.isArray(errorData.detail)) {
        // Extract validation error messages
        const validationErrors = errorData.detail.map((err: any) => err.msg || err.message).join(', ');
        return NextResponse.json(
          { error: validationErrors },
          { status: backendResponse.status }
        );
      }
      
      // Handle simple error messages (string format)
      const errorMessage = errorData.detail || errorData.message || 'Registration failed';
      return NextResponse.json(
        { error: errorMessage },
        { status: backendResponse.status }
      );
    }

    // Get the bearer token from backend response
    const data = await backendResponse.json();
    const { access_token, token_type } = data;

    // Set the token as httpOnly cookie for security
    const response = NextResponse.json({
      access_token,
      token_type,
      message: 'Registration successful'
    });

    // Set the token as httpOnly cookie for security
    response.cookies.set('auth-token', access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60, // 1 hour
      path: '/',
    });

    return response;

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error during registration' },
      { status: 500 }
    );
  }
}
