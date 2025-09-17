import { NextRequest, NextResponse } from 'next/server';

const MIDTRANS_SERVER_KEY = process.env.MIDTRANS_SERVER_KEY || '';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Verify notification signature if needed
    // Process the notification based on transaction_status
    // Update your database with the new status
    
    console.log('Midtrans notification received:', body);
    
    // Here you would update your database with the transaction status
    // For example:
    // await db.transaction.update({
    //   where: { orderId: body.order_id },
    //   data: { status: body.transaction_status }
    // });
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error processing notification:', error);
    return NextResponse.json({ error: 'Failed to process notification' }, { status: 500 });
  }
}