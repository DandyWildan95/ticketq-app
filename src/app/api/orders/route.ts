import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

/**
 * GET /api/orders
 * Fetch all orders from the transaction service with pagination and filtering support
 */
export async function GET(request: Request) {
  try {
    // Get auth token from cookies
    const cookieStore = await cookies();
    const authToken = cookieStore.get('auth-token')?.value;

    if (!authToken) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    // Get only pagination parameters from URL
    const { searchParams } = new URL(request.url);
    const backendParams = new URLSearchParams();

    // Forward only pagination parameters to backend
    const skip = searchParams.get('skip');
    const limit = searchParams.get('limit');

    if (skip) backendParams.append('skip', skip);
    if (limit) backendParams.append('limit', limit);

    // Call backend API directly (8004) until API gateway is configured with orders service
    const backendUrl = `http://localhost:8004/orders${backendParams.toString() ? `?${backendParams.toString()}` : ''}`;
    
    console.log(`Fetching orders from: ${backendUrl}`);
    console.log(`Authorization header: Bearer ${authToken.substring(0, 30)}...`);
    
    const response = await fetch(backendUrl, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json',
      },
    });

    console.log(`Backend response status: ${response.status}`);
    console.log(`Backend response headers:`, Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Backend API error:', response.status, errorText);
      
      // Try to parse error response if it's JSON
      let errorMessage = 'Failed to fetch orders from backend';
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

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('API route error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
