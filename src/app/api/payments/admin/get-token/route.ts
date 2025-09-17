import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// GET /api/payments/admin/get-token - Get admin payment token
export async function GET(request: NextRequest) {
  try {
    // Get the auth token from httpOnly cookie
    const cookieStore = await cookies();
    const authToken = cookieStore.get('auth-token')?.value;

    if (!authToken) {
      return NextResponse.json(
        { error: 'No access token found. Admin authentication required.' },
        { status: 401 }
      );
    }

    // Forward request to backend payment service admin endpoint
    const response = await fetch('http://localhost:8004/payments/admin/get-token', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Backend admin token retrieval failed:', response.status, errorText);
      
      // Parse error response if it's JSON
      let errorMessage = 'Failed to get admin payment token';
      try {
        const errorData = JSON.parse(errorText);
        errorMessage = errorData.detail || errorData.message || errorMessage;
      } catch {
        errorMessage = errorText || errorMessage;
      }

      return NextResponse.json(
        { error: errorMessage },
        { status: response.status }
      );
    }

    // Return the token directly as received from backend
    const token = await response.json();
    return NextResponse.json({ token });

  } catch (error) {
    console.error('Admin payment token error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}