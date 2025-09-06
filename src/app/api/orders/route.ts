import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

/**
 * GET /api/orders
 * Fetch all orders from the transaction service with pagination and filtering support
 */
export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const authCookie = cookieStore.get('auth-token');

    if (!authCookie) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    // Extract query parameters from the request URL
    const { searchParams } = new URL(request.url);
    
    // Build query string for backend API
    const backendParams = new URLSearchParams();
    
    // Forward pagination parameters
    if (searchParams.has('skip')) {
      backendParams.append('skip', searchParams.get('skip')!);
    }
    if (searchParams.has('limit')) {
      backendParams.append('limit', searchParams.get('limit')!);
    }
    
    // Forward filter parameters
    if (searchParams.has('status')) {
      backendParams.append('status', searchParams.get('status')!);
    }
    if (searchParams.has('service_type')) {
      backendParams.append('service_type', searchParams.get('service_type')!);
    }
    if (searchParams.has('email')) {
      backendParams.append('email', searchParams.get('email')!);
    }
    if (searchParams.has('order_number')) {
      backendParams.append('order_number', searchParams.get('order_number')!);
    }

    const backendUrl = `http://localhost:8004/orders/${backendParams.toString() ? `?${backendParams.toString()}` : ''}`;

    // Forward the request to the transaction service orders endpoint
    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authCookie.value}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Transaction service error:', response.status, errorData);
      
      // Parse error message if possible
      let errorMessage = 'Failed to fetch orders';
      try {
        const errorJson = JSON.parse(errorData);
        errorMessage = errorJson.detail || errorJson.error || errorMessage;
      } catch {
        // If not JSON, use the text as is or default message
        errorMessage = errorData || errorMessage;
      }

      return NextResponse.json(
        { error: errorMessage },
        { status: response.status }
      );
    }

    const orders = await response.json();
    return NextResponse.json(orders);
  } catch (error) {
    console.error('Orders API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
