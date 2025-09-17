import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// Midtrans configuration
const MIDTRANS_SERVER_KEY = process.env.NEXT_PUBLIC_MIDTRANS_SERVER_KEY || '';
const MIDTRANS_CLIENT_KEY = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || '';
const MIDTRANS_ENVIRONMENT = process.env.NEXT_PUBLIC_MIDTRANS_ENVIRONMENT || 'sandbox';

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
    } else if (payment_type === 'qris') {
      payload = {
        ...payload,
        payment_type: 'qris',
        qris: {
          acquirer: body.acquirer || 'gopay'
        }
      };
      
      // Ensure gross_amount matches sum of item_details
      if (item_details && item_details.length > 0) {
        const totalItemsAmount = item_details.reduce((sum: number, item: { price: number; quantity: number }) => sum + (item.price * item.quantity), 0);
        if (totalItemsAmount !== amount) {
          // If there's a mismatch, adjust the item_details to match the gross_amount
          if (item_details.length === 1) {
            // If there's only one item, adjust its price
            payload.item_details = [{
              ...item_details[0],
              price: amount,
              quantity: 1
            }];
          } else {
            // If there are multiple items, add an adjustment item
            const difference = amount - totalItemsAmount;
            payload.item_details.push({
              id: 'ADJUSTMENT',
              name: 'Price Adjustment',
              price: difference,
              quantity: 1
            });
          }
        }
      }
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
      
      let errorMessage = 'Failed to create payment';
      let errorStatus = midtransResponse.status;
      
      try {
        const errorJson = JSON.parse(errorData);
        
        // Check for temporary server issues
        if (errorJson.status_code === '500' || 
            (errorJson.status_message && 
             (errorJson.status_message.includes('recovering from unexpected issues') ||
              errorJson.status_message.includes('temporarily unavailable')))) {
          // Only log once per session for this common error
          console.log('Midtrans API temporarily unavailable');
          errorMessage = 'Midtrans server is temporarily unavailable. Please try again in a few moments.';
          // Use a 503 status to indicate service unavailable
          errorStatus = 503;
        } else {
          // Log detailed error for non-standard errors
          console.error('Midtrans API error:', errorJson);
          errorMessage = errorJson.status_message || errorJson.message || errorMessage;
          
          // Include validation messages if available
          if (errorJson.validation_messages && errorJson.validation_messages.length > 0) {
            errorMessage += ': ' + errorJson.validation_messages.join(', ');
          }
        }
      } catch {
        errorMessage = errorData || errorMessage;
      }

      return NextResponse.json(
        { 
          error: errorMessage,
          transaction_id: null,
          order_id: payload.transaction_details.order_id,
          retry_recommended: errorStatus === 503
        },
        { status: errorStatus }
      );
    }

    // Return Midtrans API response
    const responseData = await midtransResponse.json();
    
    // For QRIS payments, extract QR code URL from actions
    if (responseData.payment_type === 'qris' && responseData.transaction_id) {
      if (responseData.actions && responseData.actions.length > 0) {
        // Find the QR code generation action
        const qrAction = responseData.actions.find((action: any) => 
          action.name === 'generate-qr-code' || action.name === 'generate-qr-code-v2'
        );
        
        if (qrAction) {
          // Store the URL for frontend to use
          responseData.qr_url = qrAction.url;
        }
      }
    }
    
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
 * Get Midtrans client key for frontend initialization or transaction data by order_id
 */
export async function GET(request: NextRequest) {
  // Check if order_id is provided in query params
  const searchParams = request.nextUrl.searchParams;
  const orderId = searchParams.get('order_id');
  
  // If order_id is provided, get transaction data
  if (orderId) {
    try {
      // Encode Midtrans server key for Basic Auth
      const encodedServerKey = Buffer.from(`${MIDTRANS_SERVER_KEY}:`).toString('base64');
      
      // Call Midtrans API to get transaction status
      const response = await fetch(`${MIDTRANS_API_URL}/v2/${orderId}/status`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Basic ${encodedServerKey}`,
        },
      });
      
      if (!response.ok) {
        const errorData = await response.text();
        return NextResponse.json({ error: errorData }, { status: response.status });
      }
      
      const data = await response.json();
      
      // For QRIS payments, we need to ensure the QR code data is available
       // The QR string should already be in the initial response
       // We don't need to fetch it again as it causes errors (the endpoint returns a PNG image, not JSON)
       if (data.payment_type === 'qris' && data.transaction_id) {
         // If QR string is missing, we'll use the actions URLs instead
         if (data.actions && data.actions.length > 0) {
           // Find the QR code generation action
           const qrAction = data.actions.find((action: any) => 
             action.name === 'generate-qr-code' || action.name === 'generate-qr-code-v2'
           );
           
           if (qrAction) {
             // Store the URL for frontend to use
             data.qr_url = qrAction.url;
           }
         }
       }
      
      return NextResponse.json(data);
    } catch (error) {
      console.error('Error fetching transaction data:', error);
      return NextResponse.json({ error: 'Failed to fetch transaction data' }, { status: 500 });
    }
  }
  
  // If no order_id, return client key info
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