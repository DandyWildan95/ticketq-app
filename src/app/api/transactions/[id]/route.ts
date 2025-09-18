import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// API route for getting a specific transaction by ID
// GET /api/transactions/[id] - Get transaction by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Get the auth token from httpOnly cookie
    const cookieStore = await cookies();
    const authToken = cookieStore.get('auth-token')?.value;

    if (!authToken) {
      console.error('No auth token found in cookies');
      return NextResponse.json(
        { error: 'Authentication required. Please login first.' },
        { status: 401 }
      );
    }

    const { id } = params;

    // Validate ID parameter
    if (!id || isNaN(Number(id))) {
      return NextResponse.json(
        { error: 'Invalid transaction ID' },
        { status: 400 }
      );
    }

    console.log(`Fetching transaction ${id} with auth token: ${authToken.substring(0, 20)}...`);
    console.log(`Full request URL: http://localhost:8004/transactions/${id}`);
    console.log(`Authorization header: Bearer ${authToken.substring(0, 30)}...`);

    // Forward request to backend transaction service
    let response;
    try {
      response = await fetch(`http://localhost:8004/transactions/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`,
        },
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
      console.error('Backend transaction fetch failed:', response.status, errorText);
      
      // Handle specific error cases
      if (response.status === 404) {
        // Parse error response if it's JSON
        try {
          const errorData = JSON.parse(errorText);
          return NextResponse.json(
            { error: errorData.detail || 'Transaction not found' },
            { status: 404 }
          );
        } catch {
          return NextResponse.json(
            { error: 'Transaction not found' },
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
      
      // Parse other error responses
      let errorMessage = 'Failed to fetch transaction';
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

    const transaction = await response.json();
    console.log(`Transaction ${id} fetched successfully`);
    return NextResponse.json(transaction);

  } catch (error) {
    console.error('Transaction fetch error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// API route for updating a specific transaction by ID (Admin only)
// PUT /api/transactions/[id] - Update transaction by ID
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Get the auth token from httpOnly cookie
    const cookieStore = await cookies();
    const authToken = cookieStore.get('auth-token')?.value;

    if (!authToken) {
      console.error('No auth token found in cookies');
      return NextResponse.json(
        { error: 'Authentication required. Please login first.' },
        { status: 401 }
      );
    }

    const { id } = params;

    // Validate ID parameter
    if (!id || isNaN(Number(id))) {
      return NextResponse.json(
        { error: 'Invalid transaction ID' },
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

    console.log(`Updating transaction ${id} with data:`, updateData);
    console.log(`Full request URL: http://localhost:8004/transactions/${id}`);
    console.log(`Authorization header: Bearer ${authToken.substring(0, 30)}...`);

    // Forward request to backend transaction service via API gateway
    let response;
    try {
      response = await fetch(`http://localhost:8004/transactions/${id}`, {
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
      console.error('Backend transaction update failed:', response.status, errorText);
      
      // Handle specific error cases
      if (response.status === 404) {
        try {
          const errorData = JSON.parse(errorText);
          return NextResponse.json(
            { error: errorData.detail || 'Transaction not found' },
            { status: 404 }
          );
        } catch {
          return NextResponse.json(
            { error: 'Transaction not found' },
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
      let errorMessage = 'Failed to update transaction';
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

    const updatedTransaction = await response.json();
    console.log(`Transaction ${id} updated successfully`);
    return NextResponse.json(updatedTransaction);

  } catch (error) {
    console.error('Transaction update error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
