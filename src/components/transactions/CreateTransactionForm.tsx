import { useState } from 'react';
import { CreateTransactionRequest, TransactionItem } from '@/lib/api';

interface CreateTransactionFormProps {
  onSubmit: (data: CreateTransactionRequest) => Promise<void>;
  loading?: boolean;
  onCancel: () => void;
}

/**
 * Form component for creating new transactions
 * Pre-filled with example data from the curl command
 */
export default function CreateTransactionForm({ 
  onSubmit, 
  loading = false, 
  onCancel 
}: CreateTransactionFormProps) {
  // Initialize with example data from the curl command
  const [formData, setFormData] = useState<CreateTransactionRequest>({
    email: 'johndoe@example.com',
    transaction_type: 'BOOKING',
    currency: 'IDR',
    service_type: 'FLIGHTS',
    items: [
      {
        name: 'Jakarta to Bali Flight',
        price: 850000,
        quantity: 1,
        description: 'Economy class flight from Jakarta (CGK) to Bali (DPS)',
        metadata: {
          departure_date: '2025-09-15',
          flight_number: 'GA-123',
          airline: 'Garuda Indonesia',
          class: 'Economy'
        }
      }
    ],
    subtotal: 850000,
    tax: 85000,
    discount: 50000,
    total: 885000,
    payment_method: 'credit_card',
    payment_gateway: 'MIDTRANS',
    transaction_metadata: {
      passenger_name: 'John Doe',
      booking_reference: 'TQ-FL-001',
      ip_address: '192.168.1.100'
    },
    payment_metadata: {
      bank_name: 'BCA',
      card_last_digits: '1234',
      card_type: 'visa'
    }
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Handle basic field changes
  const handleFieldChange = (field: keyof CreateTransactionRequest, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when field is modified
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Handle item changes
  const handleItemChange = (index: number, field: keyof TransactionItem, value: any) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  // Handle transaction metadata changes
  const handleTransactionMetadataChange = (key: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      transaction_metadata: {
        ...prev.transaction_metadata,
        [key]: value
      }
    }));
  };

  // Handle payment metadata changes
  const handlePaymentMetadataChange = (key: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      payment_metadata: {
        ...prev.payment_metadata,
        [key]: value
      }
    }));
  };

  // Handle item metadata changes
  const handleItemMetadataChange = (itemIndex: number, key: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map((item, i) => 
        i === itemIndex 
          ? { 
              ...item, 
              metadata: { 
                ...item.metadata, 
                [key]: value 
              } 
            } 
          : item
      )
    }));
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.transaction_type) newErrors.transaction_type = 'Transaction type is required';
    if (formData.total <= 0) newErrors.total = 'Total amount must be greater than 0';
    if (!formData.currency) newErrors.currency = 'Currency is required';
    if (!formData.service_type) newErrors.service_type = 'Service type is required';
    if (formData.items.length === 0) newErrors.items = 'At least one item is required';
    if (!formData.payment_method) newErrors.payment_method = 'Payment method is required';
    if (!formData.payment_gateway) newErrors.payment_gateway = 'Payment gateway is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm max-w-4xl mx-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Buat Transaksi Baru</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Transaction Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              required
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Transaction Type
            </label>
            <select
              value={formData.transaction_type}
              onChange={(e) => handleFieldChange('transaction_type', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              required
            >
              <option value="BOOKING">BOOKING</option>
              <option value="PAYMENT">PAYMENT</option>
              <option value="REFUND">REFUND</option>
              <option value="CANCELLATION">CANCELLATION</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Service Type
            </label>
            <select
              value={formData.service_type}
              onChange={(e) => handleFieldChange('service_type', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              required
            >
              <option value="FLIGHTS">FLIGHTS</option>
              <option value="HOTELS">HOTELS</option>
              <option value="FERRIES">FERRIES</option>
              <option value="PPOB">PPOB</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Currency
            </label>
            <input
              type="text"
              value={formData.currency}
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 text-gray-600 cursor-not-allowed"
              title="Currency is fixed to IDR"
            />
          </div>
        </div>

        {/* Financial Details */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subtotal
            </label>
            <input
              type="number"
              value={formData.subtotal}
              onChange={(e) => handleFieldChange('subtotal', parseInt(e.target.value) || 0)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tax
            </label>
            <input
              type="number"
              value={formData.tax}
              onChange={(e) => handleFieldChange('tax', parseInt(e.target.value) || 0)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Discount
            </label>
            <input
              type="number"
              value={formData.discount}
              onChange={(e) => handleFieldChange('discount', parseInt(e.target.value) || 0)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Total Amount
            </label>
            <input
              type="number"
              value={formData.total}
              onChange={(e) => handleFieldChange('total', parseInt(e.target.value) || 0)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              required
            />
          </div>
        </div>

        {/* Payment Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Payment Method
            </label>
            <select
              value={formData.payment_method}
              onChange={(e) => handleFieldChange('payment_method', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              required
            >
              <option value="credit_card">Credit Card</option>
              <option value="debit_card">Debit Card</option>
              <option value="bank_transfer">Bank Transfer</option>
              <option value="e_wallet">E-Wallet</option>
              <option value="virtual_account">Virtual Account</option>
              <option value="cash">Cash</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Payment Gateway
            </label>
            <select
              value={formData.payment_gateway}
              onChange={(e) => handleFieldChange('payment_gateway', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              required
            >
              <option value="MIDTRANS">MIDTRANS</option>
              <option value="XENDIT">XENDIT</option>
              <option value="GOPAY">GOPAY</option>
              <option value="OVO">OVO</option>
              <option value="DANA">DANA</option>
            </select>
          </div>
        </div>

        {/* Items Section */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Items</h3>
          {formData.items.map((item, index) => (
            <div key={index} className="border border-gray-100 rounded-lg p-4 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Item Name
                  </label>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Price
                  </label>
                  <input
                    type="number"
                    value={item.price}
                    onChange={(e) => handleItemChange(index, 'price', parseInt(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Quantity
                  </label>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={item.description || ''}
                  onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                  rows={2}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            disabled={loading}
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-primary-blue text-white rounded-lg hover:bg-primary-blue/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {loading && (
              <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
              </svg>
            )}
            <span>{loading ? 'Membuat...' : 'Buat Transaksi'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
