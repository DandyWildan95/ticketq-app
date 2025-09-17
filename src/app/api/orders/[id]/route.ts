import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

/**
 * GET /api/orders/[id]
 * Fetch a specific order by ID from the transaction service
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get authentication token from cookies
    const cookieStore = await cookies();
    const authToken = cookieStore.get('auth-token')?.value;

    if (!authToken) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const { id: orderId } = await params;

    // Forward the request to the order service directly until API gateway is configured
    const response = await fetch(`http://localhost:8004/orders/${orderId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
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
