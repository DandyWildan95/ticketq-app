// Midtrans Payment Service

// Types for Midtrans API
export interface MidtransCustomerDetails {
  first_name: string;
  last_name?: string;
  email: string;
  phone?: string;
}

export interface MidtransItemDetails {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category?: string;
}

export interface MidtransTransactionDetails {
  order_id: string;
  gross_amount: number;
}

export interface MidtransPaymentRequest {
  order_id: string;
  amount: number;
  payment_type: 'bank_transfer' | 'echannel' | 'gopay' | 'qris';
  bank?: 'bca' | 'bni' | 'mandiri';
  acquirer?: 'dana' | 'linkaja' | 'shopeepay' | 'gopay';
  customer_details: MidtransCustomerDetails;
  item_details?: MidtransItemDetails[];
}

export interface MidtransPaymentResponse {
  status_code: string;
  status_message?: string;
  transaction_id: string;
  order_id: string;
  gross_amount: string;
  payment_type: string;
  transaction_time: string;
  transaction_status: string;
  va_numbers?: Array<{ bank: string; va_number: string }>;
  bill_key?: string;
  biller_code?: string;
  permata_va_number?: string;
  fraud_status?: string;
  actions?: Array<{ name: string; method: string; url: string }>;
  acquirer?: string;
  qr_string?: string;
  qr_url?: string;
}

export interface MidtransConfig {
  clientKey: string;
  isProduction: boolean;
  isConfigured: boolean;
  error?: string;
}

// Error class for Midtrans API errors
export class MidtransError extends Error {
  status: number;
  retry_recommended: boolean;
  transaction_id: string | null;
  order_id: string | null;
  
  constructor(message: string, status: number, options?: {
    retry_recommended?: boolean;
    transaction_id?: string | null;
    order_id?: string | null;
  }) {
    super(message);
    this.name = 'MidtransError';
    this.status = status;
    this.retry_recommended = options?.retry_recommended || false;
    this.transaction_id = options?.transaction_id || null;
    this.order_id = options?.order_id || null;
  }
}

// Midtrans Payment Service
export const midtransService = {
  // Get Midtrans client configuration
  async getConfig(): Promise<MidtransConfig & { isConfigured: boolean }> {
    try {
      const response = await fetch('/api/payment/midtrans', {
        method: 'GET',
      });

      const data = await response.json();
      
      // Check if Midtrans is configured
      if (!data.isConfigured) {
        console.warn('Midtrans is not configured:', data.error);
      }

      return data;
    } catch (error) {
      console.error('Failed to get Midtrans config:', error);
      throw new MidtransError('Failed to get Midtrans configuration', 500);
    }
  },

  // Create a new payment transaction
  async createTransaction(paymentData: MidtransPaymentRequest): Promise<MidtransPaymentResponse> {
    try {
      // First check if Midtrans is configured
      const config = await this.getConfig();
      if (!config.isConfigured) {
        throw new MidtransError('Payment gateway is not configured. Please contact support.', 500);
      }
      
      // Validate item details if present
      if (paymentData.item_details && paymentData.item_details.length > 0) {
        const totalItemsAmount = paymentData.item_details.reduce(
          (sum, item) => sum + (item.price * item.quantity), 0
        );
        
        // Check if total matches the amount
        if (totalItemsAmount !== paymentData.amount) {
          console.warn('Item details total does not match amount. This may cause payment errors.');
        }
      }
      
      const response = await fetch('/api/payment/midtrans', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        let errorMessage = errorData.error || 'Failed to create payment';
        
        // Try to extract more detailed error information if available
        if (errorData.validation_messages) {
          errorMessage += ': ' + errorData.validation_messages.join(', ');
        }
        
        throw new MidtransError(errorMessage, response.status, {
          retry_recommended: errorData.retry_recommended || false,
          transaction_id: errorData.transaction_id || null,
          order_id: errorData.order_id || null
        });
      }

      return await response.json();
    } catch (error) {
      console.error('Transaction creation error:', error);
      if (error instanceof MidtransError) {
        throw error;
      }
      throw new MidtransError('Failed to process payment. Please try again later.', 500);
    }
  },

  // Format bank code for Midtrans
  formatBankCode(bank: string): 'bca' | 'bni' | 'mandiri' {
    const bankMap: Record<string, 'bca' | 'bni' | 'mandiri'> = {
      'BCA': 'bca',
      'BNI': 'bni',
      'Mandiri': 'mandiri',
    };
    
    return bankMap[bank] || 'bca';
  },

  // Generate a unique order ID
  generateOrderId(prefix = 'TQ'): string {
    const timestamp = new Date().getTime();
    const randomStr = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${prefix}-${timestamp}-${randomStr}`;
  },
};