# Midtrans Payment Integration Setup

## Environment Variables

To enable Midtrans payment processing in the TiketQ application, you need to set up the following environment variables:

```
MIDTRANS_SERVER_KEY=your_server_key_here
MIDTRANS_CLIENT_KEY=your_client_key_here
MIDTRANS_ENVIRONMENT=sandbox  # or 'production' for live payments
```

## How to Set Up

1. Create or update your `.env.local` file in the root directory of the project
2. Add the environment variables listed above with your Midtrans credentials
3. Restart the development server for the changes to take effect

## Getting Midtrans Credentials

1. Sign up for a Midtrans account at [https://midtrans.com/](https://midtrans.com/)
2. Navigate to your Midtrans Dashboard
3. Go to Settings > Access Keys
4. Copy your Server Key and Client Key
5. Use these keys in your environment variables

## Testing

When using the sandbox environment, you can use Midtrans test cards and accounts:

- For credit card payments: Use card number `4811 1111 1111 1114` with any CVV and a future expiry date
- For bank transfers: You can simulate payments in the Midtrans dashboard

## Supported Payment Methods

The current implementation supports:

- Bank Transfer (BCA, BNI, Mandiri)
- Dana (via QRIS)

## Troubleshooting

If you see a warning banner about the payment system not being configured, check that:

1. Your environment variables are correctly set
2. The development server has been restarted after adding the variables
3. There are no typos in your environment variable names or values

For more detailed information, refer to the [Midtrans documentation](https://docs.midtrans.com/).