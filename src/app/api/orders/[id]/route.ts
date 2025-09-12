import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

/**
 * GET /api/orders/[id]
 * Fetch a specific order by ID from the transaction service
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const cookieStore = await cookies();
    const authCookie = cookieStore.get('auth-token');

    if (!authCookie) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const orderId = params.id;

    // Forward the request to the order service directly until API gateway is configured
    const response = await fetch(`http://localhost:8004/orders/${orderId}`, {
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
      let errorMessage = 'Failed to fetch order';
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

    const order = await response.json();
    return NextResponse.json(order);
  } catch (error) {
    console.error('Order detail API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
