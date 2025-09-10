# Midtrans Payment Integration for TiketQ

## Overview

This document provides information about the Midtrans payment integration implemented in the TiketQ application. Midtrans is a payment gateway service that allows users to make payments using various methods including bank transfers, e-wallets, and credit cards.

## Implementation Details

### Files Created/Modified

1. **API Routes**:
   - `/api/payment/midtrans/route.ts` - Handles Midtrans API requests and responses

2. **Services**:
   - `/lib/midtransService.ts` - Core service for interacting with Midtrans API

3. **Components**:
   - Updated `Bayar.tsx` - Modified to integrate with Midtrans payment
   - Added `PaymentInstructions.tsx` - Displays payment instructions after transaction creation
   - Added payment confirmation page at `/payment/confirmation/page.tsx`

4. **Types**:
   - Updated `PaymentMethod` interface in `types/index.ts` to include transaction and order IDs

## Configuration

### Environment Variables

The following environment variables need to be set in your `.env.local` file:

```
MIDTRANS_SERVER_KEY=your_server_key
MIDTRANS_CLIENT_KEY=your_client_key
MIDTRANS_ENVIRONMENT=sandbox  # or production
```

## Payment Flow

1. User selects payment method (Bank Transfer or Dana) in the payment page
2. User clicks "Verifikasi Pembayaran" button
3. Application creates a transaction in Midtrans
4. User is redirected to payment confirmation page with instructions
5. User completes payment using the provided virtual account number
6. Midtrans sends notification to the backend (webhook needs to be configured)
7. Backend updates transaction status

## Testing

For testing purposes, the integration is configured to use Midtrans Sandbox environment. You can use the following test credentials:

- For Bank Transfer: Use any name and email, the virtual account number will be provided
- For testing successful payments in sandbox: Follow Midtrans documentation for test scenarios

## Webhook Configuration

To receive payment notifications from Midtrans, you need to configure a webhook in your Midtrans dashboard pointing to:

```
https://your-domain.com/api/payment/midtrans/notification
```

## Additional Resources

- [Midtrans Documentation](https://docs.midtrans.com/)
- [Midtrans Dashboard](https://dashboard.midtrans.com/)
- [Midtrans API Reference](https://api-docs.midtrans.com/)