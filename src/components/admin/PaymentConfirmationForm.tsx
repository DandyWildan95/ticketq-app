import { useState, useEffect } from 'react';
import { paymentApi, transactionApi, type GatewayResponse, type PaymentConfirmationRequest, type PaymentConfirmationResponse, type Transaction } from '@/lib/api';

interface PaymentConfirmationFormProps {
  onConfirmationComplete?: (result: PaymentConfirmationResponse) => void;
}

/**
 * Admin form component for confirming user payments with transaction dropdown
 * Automatically populates gateway response data based on selected transaction
 */
export default function PaymentConfirmationForm({ 
  onConfirmationComplete
}: PaymentConfirmationFormProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [adminToken, setAdminToken] = useState<string>('');
  const [loadingTransactions, setLoadingTransactions] = useState(false);
  const [loadingToken, setLoadingToken] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load transactions on component mount
  useEffect(() => {
    loadTransactions();
    loadAdminToken();
  }, []);

  // Load all transactions for dropdown
  const loadTransactions = async () => {
    try {
      setLoadingTransactions(true);
      setError(null);
      
      const transactionData = await transactionApi.getTransactions();
      // Filter for transactions that could need payment confirmation
      const pendingTransactions = transactionData.filter(t => 
        t.status === 'PENDING' || t.status === 'PROCESSING'
      );
      setTransactions(pendingTransactions);
      
    } catch (error: unknown) {
      console.error('Failed to load transactions:', error);
      setError('Failed to load transactions. Please try again.');
    } finally {
      setLoadingTransactions(false);
    }
  };

  // Load admin token
  const loadAdminToken = async () => {
    try {
      setLoadingToken(true);
      const token = await paymentApi.getAdminToken();
      setAdminToken(token);
    } catch (error: unknown) {
      console.error('Failed to load admin token:', error);
      setError('Failed to load admin token. Please refresh the page.');
    } finally {
      setLoadingToken(false);
    }
  };

  // Generate gateway response data based on selected transaction
  const generateGatewayResponse = (transaction: Transaction): GatewayResponse => {
    // Extract order suffix (e.g., "ORD-832A5177" -> "832A5177")
    const orderSuffix = transaction.order_number.replace('ORD-', '');
    
    return {
      transaction_id: `TEST-${orderSuffix}`,
      success: true,
      amount: transaction.amount,
      currency: transaction.currency,
      payment_method: 'bank_transfer',
      metadata: {
        bank_name: 'BNI',
        account_number: '1122334455',
        reference_number: `REF-TEST-${orderSuffix}`
      }
    };
  };

  // Handle transaction selection
  const handleTransactionChange = (transactionId: string) => {
    if (!transactionId) {
      setSelectedTransaction(null);
      return;
    }

    const transaction = transactions.find(t => t.id.toString() === transactionId);
    setSelectedTransaction(transaction || null);
    
    // Clear previous errors when selecting new transaction
    if (error) {
      setError(null);
    }
  };

  // Handle payment confirmation
  const handleConfirmPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedTransaction) {
      setError('Please select a transaction to confirm');
      return;
    }

    if (!adminToken) {
      setError('Admin token not available. Please refresh the page.');
      return;
    }

    setConfirming(true);
    setError(null);
    
    try {
      // Generate gateway response data
      const gatewayResponse = generateGatewayResponse(selectedTransaction);

      const confirmationRequest: PaymentConfirmationRequest = {
        gateway_response: gatewayResponse,
        token: adminToken
      };

      // Extract order ID from order_number (remove "ORD-" prefix)
      const orderId = selectedTransaction.order_number;

      // Call the payment confirmation API
      const result = await paymentApi.confirmPayment(orderId, confirmationRequest);
      
      setConfirmationResult(`Payment confirmed successfully for order ${orderId}`);
      
      // Notify parent component about successful confirmation
      if (onConfirmationComplete) {
        onConfirmationComplete(result);
      }
      
      // Reset selection after successful confirmation
      setSelectedTransaction(null);
      
      // Reload transactions to get updated status
      await loadTransactions();
      
    } catch (error: unknown) {
      console.error('Payment confirmation failed:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to confirm payment. Please try again.';
      setError(errorMessage);
    } finally {
      setConfirming(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Transaction Selection */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Select Transaction to Confirm</h2>
        
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <div className="flex items-center">
              <svg className="h-5 w-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        )}

        {confirmationResult && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <div className="flex items-center">
              <svg className="h-5 w-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-green-700">{confirmationResult}</p>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Transaction <span className="text-red-500">*</span>
            </label>
            {loadingTransactions ? (
              <div className="flex items-center space-x-2 p-3 border border-gray-300 rounded-lg bg-gray-50">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span className="text-gray-500">Loading transactions...</span>
              </div>
            ) : (
              <select
                value={selectedTransaction?.id || ''}
                onChange={(e) => handleTransactionChange(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Choose a transaction to confirm</option>
                {transactions.map((transaction) => (
                  <option key={transaction.id} value={transaction.id}>
                    {transaction.order_number} - {transaction.email} - IDR {transaction.amount.toLocaleString()} - {transaction.status}
                  </option>
                ))}
              </select>
            )}
            {transactions.length === 0 && !loadingTransactions && (
              <p className="text-sm text-gray-500 mt-1">No pending transactions found</p>
            )}
          </div>

          <div className="flex space-x-2">
            <button
              onClick={loadTransactions}
              disabled={loadingTransactions}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>{loadingTransactions ? 'Refreshing...' : 'Refresh List'}</span>
            </button>

            <button
              onClick={loadAdminToken}
              disabled={loadingToken}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m0 0a2 2 0 012 2m-2-2a2 2 0 00-2 2m2-2V5a2 2 0 00-2-2" />
              </svg>
              <span>{loadingToken ? 'Loading...' : 'Refresh Token'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Transaction Details & Gateway Response Preview */}
      {selectedTransaction && (
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Transaction Details & Gateway Response Preview</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Transaction Info */}
            <div>
              <h4 className="font-medium text-gray-800 mb-3">Selected Transaction</h4>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-600">Order Number:</dt>
                  <dd className="font-medium">{selectedTransaction.order_number}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Email:</dt>
                  <dd>{selectedTransaction.email}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Amount:</dt>
                  <dd className="font-medium">{selectedTransaction.currency} {selectedTransaction.amount.toLocaleString()}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Status:</dt>
                  <dd>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      selectedTransaction.status === 'PENDING' 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {selectedTransaction.status}
                    </span>
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Payment Method:</dt>
                  <dd>{selectedTransaction.payment_method || 'Not set'}</dd>
                </div>
              </dl>
            </div>

            {/* Gateway Response Preview */}
            <div>
              <h4 className="font-medium text-gray-800 mb-3">Gateway Response (Auto-generated)</h4>
              <pre className="bg-gray-50 p-3 rounded-lg text-xs text-gray-700 overflow-x-auto">
{JSON.stringify(generateGatewayResponse(selectedTransaction), null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Payment Confirmation Form */}
      <form onSubmit={handleConfirmPayment} className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Confirm Payment</h3>
        
        <div className="space-y-4">
          {/* Admin Token Status */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <svg className="h-5 w-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-blue-800 font-medium">
                  {adminToken ? 'Admin Token Ready' : 'Loading Admin Token...'}
                </p>
                <p className="text-blue-700 text-sm">
                  Token will be automatically included in the confirmation request
                </p>
              </div>
            </div>
          </div>

          {/* Confirmation Details */}
          {selectedTransaction && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-800 mb-2">Confirmation Summary</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• <strong>Order:</strong> {selectedTransaction.order_number}</li>
                <li>• <strong>Test Transaction ID:</strong> TEST-{selectedTransaction.order_number.replace('ORD-', '')}</li>
                <li>• <strong>Amount:</strong> {selectedTransaction.currency} {selectedTransaction.amount.toLocaleString()}</li>
                <li>• <strong>Reference:</strong> REF-TEST-{selectedTransaction.order_number.replace('ORD-', '')}</li>
                <li>• <strong>Bank:</strong> BNI (Default)</li>
                <li>• <strong>Success Status:</strong> true</li>
              </ul>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex items-center justify-between pt-4">
            <div className="text-sm text-gray-600">
              {selectedTransaction 
                ? 'Ready to confirm payment with auto-generated gateway response'
                : 'Please select a transaction to confirm'
              }
            </div>
            
            <button
              type="submit"
              disabled={confirming || !selectedTransaction || !adminToken}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {confirming && (
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              )}
              <span>{confirming ? 'Confirming Payment...' : 'Confirm Payment'}</span>
            </button>
          </div>
        </div>
      </form>

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-lg font-medium text-blue-900 mb-2">
          Payment Confirmation Instructions
        </h3>
        <ul className="text-blue-800 space-y-1 text-sm">
          <li>• Select a pending transaction from the dropdown list</li>
          <li>• Gateway response data is automatically generated with TEST prefix</li>
          <li>• Transaction ID format: TEST-{'{order_suffix}'}</li>
          <li>• Reference number format: REF-TEST-{'{order_suffix}'}</li>
          <li>• Admin token is handled automatically for security</li>
          <li>• Success status is always set to true for test confirmations</li>
        </ul>
      </div>
    </div>
  );
}