import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

/**
 * PUT /api/orders/[id]/status
 * Update order status by ID (Admin only)
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Get authentication token from cookies
    const cookieStore = await cookies();
    const authToken = cookieStore.get('auth-token')?.value;

    if (!authToken) {
      console.error('No auth token found in cookies');
      return NextResponse.json(
        { error: 'Authentication required. Please login first.' },
        { status: 401 }
      );
    }

    const { id } = await params;

    // Validate ID parameter
    if (!id || isNaN(Number(id))) {
      return NextResponse.json(
        { error: 'Invalid order ID' },
        { status: 400 }
      );
    }

    // Parse request body
    let updateData;
    try {
      updateData = await request.json();
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { status: 400 }
      );
    }

    console.log(`Updating order ${id} status with data:`, updateData);
    console.log(`Full request URL: http://localhost:8004/orders/${id}/status`);
    console.log(`Authorization header: Bearer ${authToken.substring(0, 30)}...`);

    // Forward request to order service directly until API gateway is configured
    let response;
    try {
      response = await fetch(`http://localhost:8004/orders/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`,
        },
        body: JSON.stringify(updateData),
      });
    } catch (fetchError) {
      console.error('Fetch error:', fetchError);
      return NextResponse.json(
        { error: 'Failed to connect to backend service' },
        { status: 503 }
      );
    }

    console.log(`Backend response status: ${response.status}`);
    console.log(`Backend response headers:`, Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Backend order update failed:', response.status, errorText);
      
      // Handle specific error cases
      if (response.status === 404) {
        try {
          const errorData = JSON.parse(errorText);
          return NextResponse.json(
            { error: errorData.detail || 'Order not found' },
            { status: 404 }
          );
        } catch {
          return NextResponse.json(
            { error: 'Order not found' },
            { status: 404 }
          );
        }
      }
      
      if (response.status === 401) {
        return NextResponse.json(
          { error: 'Authentication failed. Please login again.' },
          { status: 401 }
        );
      }

      if (response.status === 403) {
        return NextResponse.json(
          { error: 'Access denied. Admin privileges required.' },
          { status: 403 }
        );
      }
      
      // Parse other error responses
      let errorMessage = 'Failed to update order';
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

    const updatedOrder = await response.json();
    console.log(`Order ${id} status updated successfully`);
    return NextResponse.json(updatedOrder);

  } catch (error) {
    console.error('Order status update error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
