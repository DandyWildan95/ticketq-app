import { NextRequest, NextResponse } from 'next/server';

// POST /api/transactions/public - Create new transaction without authentication
export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const transactionData = await request.json();

    // Validate required fields for public transaction creation
    const { email } = transactionData;
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required for public transaction creation' },
        { status: 400 }
      );
    }

    // Forward request to backend transaction service (same endpoint, no auth)
    const response = await fetch('http://localhost:8004/transactions/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(transactionData),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Backend public transaction creation failed:', response.status, errorText);
      
      // Parse error response if it's JSON
      let errorMessage = 'Failed to create transaction';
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
        { status: response.status }
      );
    }

    const transaction = await response.json();
    return NextResponse.json(transaction);

  } catch (error) {
    console.error('Public transaction creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}