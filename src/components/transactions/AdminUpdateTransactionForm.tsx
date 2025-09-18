'use client';

import { useState } from 'react';
import { Transaction, UpdateTransactionRequest } from '@/lib/api';

interface AdminUpdateTransactionFormProps {
  transaction: Transaction;
  onUpdate: (updateData: UpdateTransactionRequest) => Promise<void>;
  onCancel: () => void;
  loading: boolean;
}

const TRANSACTION_STATUSES = [
  'PENDING',
  'PROCESSING', 
  'COMPLETED',
  'FAILED',
  'CANCELLED',
  'REFUNDED'
] as const;

export default function AdminUpdateTransactionForm({ 
  transaction, 
  onUpdate, 
  onCancel, 
  loading 
}: AdminUpdateTransactionFormProps) {
  const [formData, setFormData] = useState<UpdateTransactionRequest>({
    status: transaction.status as any,
    payment_method: transaction.payment_method || '',
    payment_gateway: transaction.payment_gateway || '',
    gateway_transaction_id: transaction.gateway_transaction_id || '',
    metadata: transaction.metadata || {}
  });

  const [metadataJson, setMetadataJson] = useState<string>(
    JSON.stringify(transaction.metadata || {}, null, 2)
  );

  const [metadataError, setMetadataError] = useState<string>('');

  const handleFieldChange = (field: keyof UpdateTransactionRequest, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleMetadataChange = (value: string) => {
    setMetadataJson(value);
    setMetadataError('');
    
    // Try to parse JSON
    try {
      const parsed = JSON.parse(value);
      setFormData(prev => ({
        ...prev,
        metadata: parsed
      }));
    } catch (error) {
      setMetadataError('Invalid JSON format');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (metadataError) {
      return;
    }

    // Remove empty optional fields
    const updateData: UpdateTransactionRequest = {
      status: formData.status
    };

    if (formData.payment_method && formData.payment_method.trim()) {
      updateData.payment_method = formData.payment_method.trim();
    }

    if (formData.payment_gateway && formData.payment_gateway.trim()) {
      updateData.payment_gateway = formData.payment_gateway.trim();
    }

    if (formData.gateway_transaction_id && formData.gateway_transaction_id.trim()) {
      updateData.gateway_transaction_id = formData.gateway_transaction_id.trim();
    }

    if (formData.metadata && Object.keys(formData.metadata).length > 0) {
      updateData.metadata = formData.metadata;
    }

    await onUpdate(updateData);
  };

  return (
    <div className="bg-white p-6 rounded-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Update Transaction</h3>
          <p className="text-gray-600 mt-1">Order: {transaction.order_number} (ID: {transaction.id})</p>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-3">
            <div className="flex items-center">
              <svg className="h-4 w-4 text-yellow-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <p className="text-yellow-800 text-sm font-medium">Admin Only Feature</p>
            </div>
          </div>
        </div>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Status Field - Required */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Transaction Status *
          </label>
          <select
            value={formData.status}
            onChange={(e) => handleFieldChange('status', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            {TRANSACTION_STATUSES.map(status => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">
            Current: <span className="font-medium">{transaction.status}</span>
          </p>
        </div>

        {/* Payment Method */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Method
          </label>
          <input
            type="text"
            value={formData.payment_method}
            onChange={(e) => handleFieldChange('payment_method', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., credit_card, bank_transfer, e_wallet"
          />
          <p className="text-xs text-gray-500 mt-1">
            Current: <span className="font-medium">{transaction.payment_method || 'Not set'}</span>
          </p>
        </div>

        {/* Payment Gateway */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Gateway
          </label>
          <input
            type="text"
            value={formData.payment_gateway}
            onChange={(e) => handleFieldChange('payment_gateway', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., MIDTRANS, XENDIT, STRIPE"
          />
          <p className="text-xs text-gray-500 mt-1">
            Current: <span className="font-medium">{transaction.payment_gateway || 'Not set'}</span>
          </p>
        </div>

        {/* Gateway Transaction ID */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Gateway Transaction ID
          </label>
          <input
            type="text"
            value={formData.gateway_transaction_id}
            onChange={(e) => handleFieldChange('gateway_transaction_id', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Transaction ID from payment gateway"
          />
          <p className="text-xs text-gray-500 mt-1">
            Current: <span className="font-medium">{transaction.gateway_transaction_id || 'Not set'}</span>
          </p>
        </div>

        {/* Metadata JSON */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Metadata (JSON)
          </label>
          <textarea
            value={metadataJson}
            onChange={(e) => handleMetadataChange(e.target.value)}
            className={`w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm ${
              metadataError ? 'border-red-300 bg-red-50' : 'border-gray-300'
            }`}
            rows={6}
            placeholder='{"key": "value"}'
          />
          {metadataError && (
            <p className="text-red-600 text-xs mt-1">{metadataError}</p>
          )}
          <p className="text-xs text-gray-500 mt-1">
            Enter metadata as valid JSON. Empty object {} is allowed.
          </p>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-gray-700 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading || !!metadataError}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {loading && (
              <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
              </svg>
            )}
            <span>{loading ? 'Updating...' : 'Update Transaction'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
