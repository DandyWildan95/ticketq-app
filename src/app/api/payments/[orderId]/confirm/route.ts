import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// POST /api/payments/[orderId]/confirm - Confirm payment for specific order
export async function POST(
  request: NextRequest,
  { params }: { params: { orderId: string } }
) {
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

    // Parse request body (gateway_response and token)
    const { gateway_response, token } = await request.json();

    if (!gateway_response) {
      return NextResponse.json(
        { error: 'Gateway response data is required for payment confirmation' },
        { status: 400 }
      );
    }

    if (!token) {
      return NextResponse.json(
        { error: 'Payment token is required for payment confirmation' },
        { status: 400 }
      );
    }

    // Confirm the payment with the order ID using the provided token
    const confirmationPayload = {
      gateway_response,
      token
    };

    const confirmResponse = await fetch(`http://localhost:8004/payments/${params.orderId}/confirm`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(confirmationPayload),
    });

    if (!confirmResponse.ok) {
      const errorText = await confirmResponse.text();
      console.error('Backend payment confirmation failed:', confirmResponse.status, errorText);
      
      // Parse error response if it's JSON
      let errorMessage = 'Failed to confirm payment';
      try {
        const errorData = JSON.parse(errorText);
        if (Array.isArray(errorData.detail)) {
          // Handle validation errors (array format)
          const validationErrors = errorData.detail.map((err: any) => err.msg || err.message).join(', ');
          errorMessage = validationErrors;
        } else {
          errorMessage = errorData.detail || errorData.message || errorMessage;
        }
      } catch {
        errorMessage = errorText || errorMessage;
      }

      return NextResponse.json(
        { error: errorMessage },
        { status: confirmResponse.status }
      );
    }

    const confirmationResult = await confirmResponse.json();
    return NextResponse.json(confirmationResult);

  } catch (error) {
    console.error('Payment confirmation error:', error);
    return NextResponse.json(
      { error: 'Internal server error during payment confirmation' },
      { status: 500 }
    );
  }
}