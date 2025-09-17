# Midtrans Integration Setup Guide for TiketQ

## Overview

This guide explains how to set up and use the Midtrans payment gateway integration in the TiketQ application. Midtrans allows users to make payments using various methods including bank transfers, e-wallets, and credit cards.

## Prerequisites

1. A Midtrans account (sign up at [https://midtrans.com](https://midtrans.com))
2. Midtrans API keys (Server Key and Client Key)

## Setup Instructions

### 1. Environment Variables

The following environment variables need to be set in your `.env.local` file:

```
MIDTRANS_SERVER_KEY=your_server_key_here
MIDTRANS_CLIENT_KEY=your_client_key_here
MIDTRANS_ENVIRONMENT=sandbox  # or 'production' for live payments
```

### 2. Getting Midtrans Credentials

1. Sign up for a Midtrans account at [https://midtrans.com](https://midtrans.com)
2. Navigate to your Midtrans Dashboard
3. Go to Settings > Access Keys
4. Copy your Server Key and Client Key
5. Use these keys in your environment variables

## Implementation Details

### Files Created/Modified

1. **API Routes**:
   - `/api/payment/midtrans/route.ts` - Handles Midtrans API requests and responses
   - `/api/payment/midtrans/status/route.ts` - Checks transaction status
   - `/api/payment/midtrans/notification/route.ts` - Webhook for payment notifications

2. **Services**:
   - `/lib/midtransService.ts` - Core service for interacting with Midtrans API

3. **Components**:
   - Updated `Bayar.tsx` - Modified to integrate with Midtrans payment
   - Added `PaymentInstructions.tsx` - Displays payment instructions after transaction creation
   - Added payment confirmation page at `/payment/confirmation/page.tsx`
   - Added `PaymentConfigWarningBanner.tsx` - Displays warning if Midtrans is not configured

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

## Troubleshooting

If you see a warning banner about the payment system not being configured, check that:

1. Your environment variables are correctly set
2. The development server has been restarted after adding the variables
3. There are no typos in your environment variable names or values

## Going to Production

When you're ready to go live:

1. Change `MIDTRANS_ENVIRONMENT` to `production`
2. Update your Server Key and Client Key to production keys
3. Make sure your webhook URL is accessible from the internet

## Additional Resources

- [Midtrans Documentation](https://docs.midtrans.com/)
- [Midtrans Dashboard](https://dashboard.midtrans.com/)
- [Midtrans API Reference](https://api-docs.midtrans.com/)