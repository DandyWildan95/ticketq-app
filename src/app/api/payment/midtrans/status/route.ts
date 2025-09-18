import { NextRequest, NextResponse } from 'next/server';

const MIDTRANS_SERVER_KEY = process.env.NEXT_PUBLIC_MIDTRANS_SERVER_KEY || '';
const MIDTRANS_ENVIRONMENT = process.env.NEXT_PUBLIC_MIDTRANS_ENVIRONMENT || 'sandbox';

const MIDTRANS_API_URL = MIDTRANS_ENVIRONMENT === 'production'
  ? 'https://api.midtrans.com'
  : 'https://api.sandbox.midtrans.com';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const orderId = searchParams.get('order_id');
  
  if (!orderId) {
    return NextResponse.json({ error: 'Order ID is required' }, { status: 400 });
  }
  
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
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching transaction status:', error);
    return NextResponse.json({ error: 'Failed to fetch transaction status' }, { status: 500 });
  }
}