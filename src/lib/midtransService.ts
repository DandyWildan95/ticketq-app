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
  payment_type: 'bank_transfer' | 'echannel' | 'gopay' | 'dana';
  bank?: 'bca' | 'bni' | 'mandiri';
  customer_details: MidtransCustomerDetails;
  item_details?: MidtransItemDetails[];
}

export interface MidtransPaymentResponse {
  status_code: string;
  status_message: string;
  transaction_id: string;
  order_id: string;
  gross_amount: string;
  payment_type: string;
  transaction_time: string;
  transaction_status: string;
  va_numbers?: Array<{
    bank: string;
    va_number: string;
  }>;
  permata_va_number?: string;
  fraud_status?: string;
  actions?: Array<{
    name: string;
    url: string;
  }>;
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
  
  constructor(message: string, status: number) {
    super(message);
    this.name = 'MidtransError';
    this.status = status;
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
      
      const response = await fetch('/api/payment/midtrans', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new MidtransError(errorData.error || 'Failed to create payment', response.status);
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