import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// API route for cancelling a specific transaction
// POST /api/transactions/[id]/cancel - Cancel transaction by ID
export async function POST(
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

    console.log(`Cancelling transaction ${id} with auth token: ${authToken.substring(0, 20)}...`);

    // Forward request to backend transaction service
    let response;
    try {
      response = await fetch(`http://localhost:8000/transactions/${id}/cancel`, {
        method: 'POST',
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

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Backend transaction cancellation failed:', response.status, errorText);
      
      // Handle specific error cases
      if (response.status === 404) {
        return NextResponse.json(
          { error: 'Transaction not found' },
          { status: 404 }
        );
      }
      
      if (response.status === 401) {
        return NextResponse.json(
          { error: 'Authentication failed. Please login again.' },
          { status: 401 }
        );
      }

      if (response.status === 400) {
        // Parse error response for validation errors
        try {
          const errorData = JSON.parse(errorText);
          let errorMessage = errorData.detail || 'Transaction cannot be cancelled';
          
          // Handle specific edge cases
          if (errorMessage.includes('Cannot cancel transaction with status: TransactionStatus.CANCELLED')) {
            errorMessage = 'This transaction has already been cancelled';
          } else if (errorMessage.includes('Cannot cancel transaction with status:')) {
            // Extract status from error message
            const statusMatch = errorMessage.match(/TransactionStatus\.(\w+)/);
            const status = statusMatch ? statusMatch[1].toLowerCase() : 'current status';
            errorMessage = `Cannot cancel transaction because it is already ${status}`;
          }
          
          return NextResponse.json(
            { error: errorMessage },
            { status: 400 }
          );
        } catch {
          return NextResponse.json(
            { error: 'Transaction cannot be cancelled' },
            { status: 400 }
          );
        }
      }

      if (response.status === 403) {
        // Handle permission/ownership errors
        try {
          const errorData = JSON.parse(errorText);
          let errorMessage = errorData.detail || 'Permission denied';
          
          if (errorMessage.includes('not owned')) {
            errorMessage = 'You do not have permission to cancel this transaction';
          }
          
          return NextResponse.json(
            { error: errorMessage },
            { status: 403 }
          );
        } catch {
          return NextResponse.json(
            { error: 'You do not have permission to cancel this transaction' },
            { status: 403 }
          );
        }
      }
      
      // Parse other error responses
      let errorMessage = 'Failed to cancel transaction';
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
    console.log(`Transaction ${id} cancelled successfully, new status: ${transaction.status}`);
    return NextResponse.json(transaction);

  } catch (error) {
    console.error('Transaction cancellation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
