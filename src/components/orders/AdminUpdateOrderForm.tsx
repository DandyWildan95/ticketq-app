'use client';

import { useState } from 'react';
import { Order, UpdateOrderRequest } from '@/lib/api';

interface AdminUpdateOrderFormProps {
  order: Order;
  onUpdate: (updateData: UpdateOrderRequest) => Promise<void>;
  onCancel: () => void;
  loading: boolean;
}

const ORDER_STATUSES = [
  'DRAFT',
  'CONFIRMED', 
  'PAID',
  'CANCELLED',
  'COMPLETED'
] as const;

export default function AdminUpdateOrderForm({ 
  order, 
  onUpdate, 
  onCancel, 
  loading 
}: AdminUpdateOrderFormProps) {
  const [formData, setFormData] = useState<UpdateOrderRequest>({
    status: order.status as any,
    metadata: order.metadata || {}
  });

  const [metadataJson, setMetadataJson] = useState<string>(
    JSON.stringify(order.metadata || {}, null, 2)
  );

  const [metadataError, setMetadataError] = useState<string>('');

  const handleFieldChange = (field: keyof UpdateOrderRequest, value: any) => {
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

    // Create update data
    const updateData: UpdateOrderRequest = {
      status: formData.status
    };

    if (formData.metadata && Object.keys(formData.metadata).length > 0) {
      updateData.metadata = formData.metadata;
    }

    await onUpdate(updateData);
  };

  return (
    <div className="bg-white p-6 rounded-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Update Order Status</h3>
          <p className="text-gray-600 mt-1">Order: {order.order_number} (ID: {order.id})</p>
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
            Order Status *
          </label>
          <select
            value={formData.status}
            onChange={(e) => handleFieldChange('status', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            {ORDER_STATUSES.map(status => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">
            Current: <span className="font-medium">{order.status}</span>
          </p>
        </div>

        {/* Status Description */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Status Descriptions</h4>
          <div className="text-xs text-gray-600 space-y-1">
            <div><span className="font-medium">DRAFT:</span> Order is being prepared</div>
            <div><span className="font-medium">CONFIRMED:</span> Order has been confirmed</div>
            <div><span className="font-medium">PAID:</span> Payment has been received</div>
            <div><span className="font-medium">CANCELLED:</span> Order has been cancelled</div>
            <div><span className="font-medium">COMPLETED:</span> Order has been fulfilled</div>
          </div>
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

        {/* Order Summary */}
        <div className="bg-blue-50 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-900 mb-3">Order Summary</h4>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-gray-600">Service Type:</span>
              <span className="font-medium ml-2">{order.service_type}</span>
            </div>
            <div>
              <span className="text-gray-600">Total Amount:</span>
              <span className="font-medium ml-2">IDR {order.total.toLocaleString()}</span>
            </div>
            <div>
              <span className="text-gray-600">Items Count:</span>
              <span className="font-medium ml-2">{order.items.length}</span>
            </div>
            <div>
              <span className="text-gray-600">Customer:</span>
              <span className="font-medium ml-2">{order.email}</span>
            </div>
          </div>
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
            <span>{loading ? 'Updating...' : 'Update Order Status'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
