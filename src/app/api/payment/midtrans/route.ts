import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// Midtrans configuration
const MIDTRANS_SERVER_KEY = process.env.MIDTRANS_SERVER_KEY || '';
const MIDTRANS_CLIENT_KEY = process.env.MIDTRANS_CLIENT_KEY || '';
const MIDTRANS_ENVIRONMENT = process.env.MIDTRANS_ENVIRONMENT || 'sandbox';

// Check if Midtrans is properly configured
const isMidtransConfigured = Boolean(MIDTRANS_SERVER_KEY && MIDTRANS_CLIENT_KEY);

// Set API URL based on environment
const MIDTRANS_API_URL = MIDTRANS_ENVIRONMENT === 'production'
  ? 'https://api.midtrans.com'
  : 'https://api.sandbox.midtrans.com';

// API URL is already set based on environment

/**
 * POST /api/payment/midtrans
 * Create a new Midtrans payment transaction
 */
export async function POST(request: NextRequest) {
  try {
    // Check if Midtrans is configured
    if (!isMidtransConfigured) {
      return NextResponse.json(
        { error: 'Payment gateway is not configured. Please set MIDTRANS_SERVER_KEY and MIDTRANS_CLIENT_KEY environment variables.' },
        { status: 500 }
      );
    }
    
    // Get auth token from cookies if needed for your backend
    const cookieStore = await cookies();
    const authToken = cookieStore.get('auth-token')?.value;

    // Parse request body
    const body = await request.json();
    const {
      order_id,
      amount,
      payment_type,
      customer_details,
      item_details,
      bank = 'bca', // Default bank for bank transfer
    } = body;

    // Validate required fields
    if (!order_id || !amount || !payment_type || !customer_details) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Prepare Midtrans API request payload
    let payload: any = {
      transaction_details: {
        order_id,
        gross_amount: amount,
      },
      customer_details,
      item_details: item_details || [],
    };

    // Add payment type specific details
    if (payment_type === 'bank_transfer') {
      payload = {
        ...payload,
        payment_type: 'bank_transfer',
        bank_transfer: {
          bank,
        },
      };
    } else if (payment_type === 'echannel') {
      // For Mandiri Bill Payment
      payload = {
        ...payload,
        payment_type: 'echannel',
        echannel: {
          bill_info1: 'Payment for order:',
          bill_info2: order_id,
        },
      };
    } else if (payment_type === 'gopay') {
      payload = {
        ...payload,
        payment_type: 'gopay',
      };
    } else if (payment_type === 'dana') {
      payload = {
        ...payload,
        payment_type: 'qris',
        qris: {
          acquirer: 'dana'
        }
      };
    }

    // Encode Midtrans server key for Basic Auth
    const encodedServerKey = Buffer.from(`${MIDTRANS_SERVER_KEY}:`).toString('base64');

    // Call Midtrans API to create transaction
    const midtransResponse = await fetch(`${MIDTRANS_API_URL}/v2/charge`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Basic ${encodedServerKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!midtransResponse.ok) {
      const errorData = await midtransResponse.text();
      console.error('Midtrans API error:', errorData);
      
      let errorMessage = 'Failed to create payment';
      try {
        const errorJson = JSON.parse(errorData);
        errorMessage = errorJson.message || errorMessage;
      } catch {
        errorMessage = errorData || errorMessage;
      }

      return NextResponse.json(
        { error: errorMessage },
        { status: midtransResponse.status }
      );
    }

    // Return Midtrans API response
    const responseData = await midtransResponse.json();
    
    // Update transaction in your backend if needed
    // This would typically involve calling your transaction service
    // to update the payment_gateway_id and status
    
    return NextResponse.json(responseData);
  } catch (error) {
    console.error('Payment API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/payment/midtrans
 * Get Midtrans client key for frontend initialization
 */
export async function GET() {
  // Check if Midtrans is configured
  if (!isMidtransConfigured) {
    return NextResponse.json(
      { 
        error: 'Payment gateway is not configured. Please set MIDTRANS_SERVER_KEY and MIDTRANS_CLIENT_KEY environment variables.',
        isConfigured: false 
      },
      { status: 200 } // Return 200 to allow frontend to handle this gracefully
    );
  }

  return NextResponse.json({
    clientKey: MIDTRANS_CLIENT_KEY,
    isProduction: MIDTRANS_ENVIRONMENT === 'production',
    isConfigured: true
  });
}