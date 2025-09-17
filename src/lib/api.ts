// API Configuration and Services
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-production-api.com' 
  : '';  // Use relative paths for Next.js API routes

// Types for API responses
export interface LoginResponse {
  success: boolean;
  message: string;
  token_type?: string;
}

export interface RegisterResponse {
  access_token: string;
  token_type: string;
}

export interface UserResponse {
  id: number;
  email: string;
  role: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface Transaction {
  id: number;
  email: string;
  order_number: string;
  transaction_type: string;
  amount: number;
  currency: string;
  status: string;
  payment_method: string | null;
  payment_gateway: string | null;
  gateway_transaction_id: string | null;
  metadata: Record<string, any>;
  payment_url?: string;
  created_at: string;
  updated_at: string;
}

export interface TransactionItem {
  name: string;
  price: number;
  quantity: number;
  description?: string;
  metadata?: Record<string, any>;
}

export interface OrderItem {
  name: string;
  price: number;
  quantity: number;
  description?: string;
  metadata?: Record<string, any>;
}

export interface Order {
  id: number;
  email: string;
  order_number: string;
  service_type: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  status: string;
  metadata: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface OrdersResponse {
  items: Order[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

export interface OrderFilters {
  status?: string;
  service_type?: string;
  email?: string;
  order_number?: string;
}

export interface PaginationParams {
  skip?: number;
  limit?: number;
}

export interface CreateTransactionRequest {
  email: string;
  transaction_type: string;
  currency: string;
  service_type: string;
  items: TransactionItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  payment_method: string;
  payment_gateway: string;
  transaction_metadata?: Record<string, any>;
  payment_metadata?: Record<string, any>;
}

// Admin-only transaction update interface
export interface UpdateTransactionRequest {
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'REFUNDED';
  payment_method?: string;
  payment_gateway?: string;
  gateway_transaction_id?: string;
  metadata?: Record<string, any>;
}

// Admin-only order update interface
export interface UpdateOrderRequest {
  status: 'DRAFT' | 'CONFIRMED' | 'PAID' | 'CANCELLED' | 'COMPLETED';
  metadata?: Record<string, any>;
}

export interface ApiError {
  message: string;
  status: number;
}

// Generic API request wrapper
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = endpoint.startsWith('http') 
    ? endpoint 
    : `${API_BASE_URL}${endpoint}`;

  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new ApiError(`HTTP ${response.status}: ${errorText}`, response.status);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(`Network error: ${error instanceof Error ? error.message : 'Unknown error'}`, 0);
  }
}

// Authentication API Services
export const authApi = {
  // Login using Next.js API route (handles httpOnly cookies)
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const formData = new FormData();
    formData.append('username', credentials.username);
    formData.append('password', credentials.password);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        // Create a more specific error without logging to console
        const errorMessage = errorData.error || 'Login failed';
        throw new ApiError(errorMessage, response.status);
      }

      const data: LoginResponse = await response.json();
      return data;
    } catch (error) {
      // If it's already an ApiError, just re-throw it
      if (error instanceof ApiError) {
        throw error;
      }
      
      // For network errors or other unexpected errors
      throw new ApiError('Tidak dapat terhubung ke server', 0);
    }
  },

  // Register new user using Next.js API route  
  async register(email: string, password: string): Promise<RegisterResponse> {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          email, 
          password, 
          role: 'user' // Default role for registration
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        // Create a more specific error without logging to console
        const errorMessage = errorData.error || 'Registration failed';
        throw new ApiError(errorMessage, response.status);
      }

      const data: RegisterResponse = await response.json();
      return data;
    } catch (error) {
      // If it's already an ApiError, just re-throw it
      if (error instanceof ApiError) {
        throw error;
      }
      
      // For network errors or other unexpected errors
      throw new ApiError('Tidak dapat terhubung ke server', 0);
    }
  },

  // Logout using Next.js API route (clears httpOnly cookies)
  async logout(): Promise<{ success: boolean; message: string }> {
    const response = await fetch('/api/auth/logout', {
      method: 'POST',
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new ApiError(errorData.error || 'Logout failed', response.status);
    }

    return await response.json();
  },

  // Verify authentication status
  async verifyAuth(): Promise<{ authenticated: boolean }> {
    try {
      const response = await fetch('/api/auth/verify', {
        method: 'GET',
      });

      const data = await response.json();
      return { authenticated: data.authenticated || false };
    } catch {
      return { authenticated: false };
    }
  },

  // Get current user info using Next.js API route
  async getMe(): Promise<UserResponse> {
    const response = await fetch('/api/auth/me', {
      method: 'GET',
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new ApiError(errorData.error || 'Failed to fetch user info', response.status);
    }

    const data: UserResponse = await response.json();
    return data;
  },
};

// Transaction API Services
export const transactionApi = {
  // Get all transactions
  async getTransactions(): Promise<Transaction[]> {
    const response = await fetch('/api/transactions', {
      method: 'GET',
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new ApiError(errorData.error || 'Failed to fetch transactions', response.status);
    }

    const data: Transaction[] = await response.json();
    return data;
  },

  // Get transaction by ID
  async getTransaction(id: number): Promise<Transaction> {
    const response = await fetch(`/api/transactions/${id}`, {
      method: 'GET',
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new ApiError(errorData.error || 'Failed to fetch transaction', response.status);
    }

    const data: Transaction = await response.json();
    return data;
  },

  // Create new transaction
  async createTransaction(transactionData: CreateTransactionRequest): Promise<Transaction> {
    const response = await fetch('/api/transactions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(transactionData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new ApiError(errorData.error || 'Failed to create transaction', response.status);
    }

    const data: Transaction = await response.json();
    return data;
  },

  // Create new public transaction (no authentication required)
  async createPublicTransaction(transactionData: CreateTransactionRequest): Promise<Transaction> {
    const response = await fetch('/api/transactions/public', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(transactionData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new ApiError(errorData.error || 'Failed to create transaction', response.status);
    }

    const data: Transaction = await response.json();
    return data;
  },

  // Cancel transaction by ID
  async cancelTransaction(id: number): Promise<Transaction> {
    const response = await fetch(`/api/transactions/${id}/cancel`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new ApiError(errorData.error || 'Failed to cancel transaction', response.status);
    }

    const data: Transaction = await response.json();
    return data;
  },

  // Update transaction by ID (Admin only)
  async updateTransaction(id: number, updateData: UpdateTransactionRequest): Promise<Transaction> {
    const response = await fetch(`/api/transactions/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updateData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new ApiError(errorData.error || 'Failed to update transaction', response.status);
    }

    const data: Transaction = await response.json();
    return data;
  },
};

// Orders API
export const orderApi = {
  // Get all orders with pagination only (filtering done client-side)
  async getOrders(params?: PaginationParams): Promise<OrdersResponse> {
    const searchParams = new URLSearchParams();
    
    // Add pagination parameters only
    if (params?.skip !== undefined) {
      searchParams.append('skip', params.skip.toString());
    }
    if (params?.limit !== undefined) {
      searchParams.append('limit', params.limit.toString());
    }

    const url = `/api/orders${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new ApiError(errorData.error || 'Failed to fetch orders', response.status);
    }

    const data = await response.json();
    
    // If backend returns array directly (non-paginated), transform to paginated format
    if (Array.isArray(data)) {
      return {
        items: data,
        total: data.length,
        page: 1,
        size: data.length,
        pages: 1,
      };
    }
    
    return data;
  },

  // Get order by ID
  async getOrder(id: number): Promise<Order> {
    const response = await fetch(`/api/orders/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new ApiError(errorData.error || 'Failed to fetch order', response.status);
    }

    const data: Order = await response.json();
    return data;
  },

  // Update order status by ID (Admin only)
  async updateOrder(id: number, updateData: UpdateOrderRequest): Promise<Order> {
    const response = await fetch(`/api/orders/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updateData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new ApiError(errorData.error || 'Failed to update order', response.status);
    }

    const data: Order = await response.json();
    return data;
  },

  // Get order by order number (Public API - no authentication required)
  async getPublicOrder(orderNumber: string): Promise<Order> {
    const response = await fetch(`/api/orders/public/${orderNumber}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new ApiError(errorData.error || 'Failed to fetch order', response.status);
    }

    const data: Order = await response.json();
    return data;
  },
};

// Gateway response structure for payment confirmation (matches backend curl example)
export interface GatewayResponse {
  transaction_id: string;
  success: boolean;
  amount: number;
  currency: string;
  payment_method: string;
  metadata: {
    bank_name?: string;
    account_number?: string;
    reference_number: string;
  };
}

// Payment confirmation request structure (matches backend curl example)
export interface PaymentConfirmationRequest {
  gateway_response: GatewayResponse;
  token: string;
}

// Payment confirmation response structure
export interface PaymentConfirmationResponse {
  success: boolean;
  message: string;
  transaction?: Transaction;
}

// Payment Admin API
export const paymentApi = {
  // Get admin payment token
  async getAdminToken(): Promise<string> {
    const response = await fetch('/api/payments/admin/get-token', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new ApiError(errorData.error || 'Failed to get admin payment token', response.status);
    }

    const data = await response.json();
    return data.token;
  },

  // Confirm payment with gateway response data and token
  async confirmPayment(orderId: string, confirmationData: PaymentConfirmationRequest): Promise<PaymentConfirmationResponse> {
    const response = await fetch(`/api/payments/${orderId}/confirm`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(confirmationData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new ApiError(errorData.error || 'Failed to confirm payment', response.status);
    }

    const data: PaymentConfirmationResponse = await response.json();
    return data;
  },
};

// Token management utilities (updated for cookie-based auth)
export const tokenManager = {
  // No longer needed with httpOnly cookies, but kept for API compatibility
  setToken(): void {
    // Tokens are now handled server-side via httpOnly cookies
    console.log('Tokens are managed server-side via httpOnly cookies');
  },

  getToken(): string | null {
    // Can't access httpOnly cookies from client-side JavaScript
    console.log('Tokens are stored in httpOnly cookies and not accessible from client');
    return null;
  },

  removeToken(): void {
    // Logout is handled by API route that clears cookies
    console.log('Use authApi.logout() to clear authentication');
  },

  // Get authorization header - no longer needed with cookie auth
  getAuthHeader(): {} {
    // Authentication is handled automatically via cookies
    return {};
  },
};

// Export API error class
export class ApiError extends Error {
  public status: number;
  
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}
