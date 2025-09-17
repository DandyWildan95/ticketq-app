import { useState } from 'react';

interface PaymentConfirmationFormProps {
  adminToken: string | null;
  onRefreshToken: () => void;
  loading?: boolean;
}

interface PaymentConfirmation {
  transactionId: string;
  orderNumber: string;
  amount: number;
  confirmationType: 'manual' | 'auto';
  notes: string;
}

/**
 * Admin form component for manually confirming user payments
 * Displays admin token and provides payment confirmation tools
 */
export default function PaymentConfirmationForm({ 
  adminToken, 
  onRefreshToken,
  loading = false 
}: PaymentConfirmationFormProps) {
  const [confirmationData, setConfirmationData] = useState<PaymentConfirmation>({
    transactionId: '',
    orderNumber: '',
    amount: 0,
    confirmationType: 'manual',
    notes: ''
  });

  const [confirming, setConfirming] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Handle form field changes
  const handleFieldChange = (field: keyof PaymentConfirmation, value: any) => {
    setConfirmationData(prev => ({ ...prev, [field]: value }));
    
    // Clear errors when user starts typing
    if (error) {
      setError(null);
    }
  };

  // Handle token copy to clipboard
  const handleCopyToken = async () => {
    if (!adminToken) return;
    
    try {
      await navigator.clipboard.writeText(adminToken);
      console.log('Admin token copied to clipboard');
      // You could add a toast notification here
    } catch (error) {
      console.error('Failed to copy token:', error);
    }
  };

  // Handle payment confirmation
  const handleConfirmPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!confirmationData.transactionId && !confirmationData.orderNumber) {
      setError('Please provide either Transaction ID or Order Number');
      return;
    }

    setConfirming(true);
    setError(null);
    
    try {
      // For now, just simulate the confirmation process
      // In a real implementation, you would call a backend API here
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call
      
      const result = `Payment confirmed for ${confirmationData.orderNumber || confirmationData.transactionId}`;
      setConfirmationResult(result);
      
      // Reset form
      setConfirmationData({
        transactionId: '',
        orderNumber: '',
        amount: 0,
        confirmationType: 'manual',
        notes: ''
      });
      
    } catch (error) {
      console.error('Payment confirmation failed:', error);
      setError('Failed to confirm payment. Please try again.');
    } finally {
      setConfirming(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Admin Token Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Admin Payment Token</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Token
            </label>
            {loading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span className="text-gray-500">Loading token...</span>
              </div>
            ) : adminToken ? (
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={adminToken}
                  readOnly
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 text-gray-600 font-mono text-sm"
                />
                <button
                  onClick={handleCopyToken}
                  className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-1"
                  title="Copy to clipboard"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span>Copy</span>
                </button>
              </div>
            ) : (
              <div className="text-gray-500 italic">No token available</div>
            )}
          </div>
          
          <button
            onClick={onRefreshToken}
            disabled={loading}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>{loading ? 'Refreshing...' : 'Refresh Token'}</span>
          </button>
        </div>
      </div>

      {/* Payment Confirmation Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Manual Payment Confirmation</h2>
        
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

        <form onSubmit={handleConfirmPayment} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Transaction ID
              </label>
              <input
                type="text"
                value={confirmationData.transactionId}
                onChange={(e) => handleFieldChange('transactionId', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter transaction ID"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Order Number
              </label>
              <input
                type="text"
                value={confirmationData.orderNumber}
                onChange={(e) => handleFieldChange('orderNumber', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter order number (e.g., ORD-12345)"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Amount (IDR)
              </label>
              <input
                type="number"
                value={confirmationData.amount}
                onChange={(e) => handleFieldChange('amount', Number(e.target.value))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0"
                min="0"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirmation Type
              </label>
              <select
                value={confirmationData.confirmationType}
                onChange={(e) => handleFieldChange('confirmationType', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="manual">Manual Confirmation</option>
                <option value="auto">Auto Confirmation</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes
            </label>
            <textarea
              value={confirmationData.notes}
              onChange={(e) => handleFieldChange('notes', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              placeholder="Add any notes about this payment confirmation..."
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Provide either Transaction ID or Order Number to confirm payment
            </div>
            
            <button
              type="submit"
              disabled={confirming || (!confirmationData.transactionId && !confirmationData.orderNumber)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {confirming && (
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              )}
              <span>{confirming ? 'Confirming...' : 'Confirm Payment'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Token Usage Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-lg font-medium text-blue-900 mb-2">
          Token Usage Instructions
        </h3>
        <ul className="text-blue-800 space-y-1 text-sm">
          <li>• Use the admin token for authenticating payment operations</li>
          <li>• Token is required for backend payment confirmation APIs</li>
          <li>• Refresh token periodically for security</li>
          <li>• Keep token secure and don't share with unauthorized users</li>
        </ul>
      </div>
    </div>
  );
}