import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/orders/public/[orderNumber]
 * Fetch a specific order by order number from the public API (no authentication required)
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orderNumber: string }> }
) {
  try {
    const { orderNumber } = await params;

    // Validate order number parameter
    if (!orderNumber || orderNumber.trim() === '') {
      return NextResponse.json(
        { error: 'Order number is required' },
        { status: 400 }
      );
    }

    console.log(`Fetching public order: ${orderNumber}`);

    // Forward the request to the order service public endpoint
    const response = await fetch(`http://localhost:8004/orders/public/${orderNumber}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    console.log(`Backend response status: ${response.status}`);

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Order service error:', response.status, errorData);
      
      // Handle specific error cases
      if (response.status === 404) {
        return NextResponse.json(
          { error: 'Order not found' },
          { status: 404 }
        );
      }
      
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
    console.log(`Order ${orderNumber} fetched successfully`);
    return NextResponse.json(order);
  } catch (error) {
    console.error('Public order API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
