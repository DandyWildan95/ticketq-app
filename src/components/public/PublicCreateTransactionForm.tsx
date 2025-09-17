import { useState, useEffect } from 'react';
import { CreateTransactionRequest, TransactionItem } from '@/lib/api';

interface PublicCreateTransactionFormProps {
  onSubmit: (data: CreateTransactionRequest) => Promise<void>;
  loading?: boolean;
  onCancel: () => void;
}

/**
 * Public form component for creating new transactions without authentication
 * Similar to CreateTransactionForm but with editable email field for public users
 */
export default function PublicCreateTransactionForm({ 
  onSubmit, 
  loading = false, 
  onCancel
}: PublicCreateTransactionFormProps) {
  // Form state with default values similar to the authenticated form
  const [formData, setFormData] = useState<CreateTransactionRequest>({
    email: '', // Empty for public users to fill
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
    subtotal: 850000, // Will be recalculated by useEffect
    tax: 93500, // Will be recalculated by useEffect (11% of 850000)
    discount: 0, // Fixed at 0
    total: 943500, // Will be recalculated by useEffect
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

  // Calculate financial totals when items change
  useEffect(() => {
    const subtotal = formData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.11); // 11% tax
    const discount = 0; // Fixed at 0
    const total = subtotal + tax - discount;

    setFormData(prev => ({
      ...prev,
      subtotal,
      tax,
      discount,
      total
    }));
  }, [formData.items]);

  // Handle form field changes
  const handleFieldChange = (field: keyof CreateTransactionRequest, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error for this field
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

  // Add new item
  const addItem = () => {
    const newItem: TransactionItem = {
      name: '',
      price: 0,
      quantity: 1,
      description: '',
      metadata: {}
    };
    
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }));
  };

  // Remove item
  const removeItem = (index: number) => {
    if (formData.items.length > 1) {
      setFormData(prev => ({
        ...prev,
        items: prev.items.filter((_, i) => i !== index)
      }));
    }
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email format is invalid';
    if (!formData.transaction_type) newErrors.transaction_type = 'Transaction type is required';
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
              Email *
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              placeholder="Enter your email address"
              required
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            <p className="text-xs text-gray-500 mt-1">We'll send transaction updates to this email</p>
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
              <option value="PURCHASE">PURCHASE</option>
              <option value="SUBSCRIPTION">SUBSCRIPTION</option>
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
            <p className="text-xs text-gray-500 mt-1">Fixed to Indonesian Rupiah</p>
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
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 text-gray-600 cursor-not-allowed"
              title="Calculated from items: price × quantity"
            />
            <p className="text-xs text-gray-500 mt-1">Auto-calculated from items</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tax (11%)
            </label>
            <input
              type="number"
              value={formData.tax}
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 text-gray-600 cursor-not-allowed"
              title="11% of subtotal"
            />
            <p className="text-xs text-gray-500 mt-1">11% of subtotal</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Discount
            </label>
            <input
              type="number"
              value={formData.discount}
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 text-gray-600 cursor-not-allowed"
              title="Fixed at 0"
            />
            <p className="text-xs text-gray-500 mt-1">No discount applied</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Total
            </label>
            <input
              type="number"
              value={formData.total}
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 text-gray-600 cursor-not-allowed font-bold"
              title="Subtotal + Tax - Discount"
            />
            <p className="text-xs text-gray-500 mt-1">Final amount to pay</p>
          </div>
        </div>

        {/* Payment Details */}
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
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Items</h3>
            <button
              type="button"
              onClick={addItem}
              className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span>Add Item</span>
            </button>
          </div>
          
          {formData.items.map((item, index) => (
            <div key={index} className="border border-gray-100 rounded-lg p-4 mb-4 relative">
              {/* Remove button (only show if more than 1 item) */}
              {formData.items.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="absolute top-2 right-2 text-red-500 hover:text-red-700 p-1"
                  title="Remove item"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Item Name
                  </label>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    placeholder="Enter item name"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Price (IDR)
                  </label>
                  <input
                    type="number"
                    value={item.price}
                    onChange={(e) => handleItemChange(index, 'price', Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    min="0"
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
                    onChange={(e) => handleItemChange(index, 'quantity', Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    min="1"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subtotal
                  </label>
                  <input
                    type="number"
                    value={item.price * item.quantity}
                    readOnly
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 text-gray-600 cursor-not-allowed"
                  />
                </div>
              </div>
              
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={item.description || ''}
                  onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                  rows={2}
                  placeholder="Enter item description (optional)"
                />
              </div>
            </div>
          ))}
          
          {errors.items && <p className="text-red-500 text-sm">{errors.items}</p>}
        </div>

        {/* Form Actions */}
        <div className="flex justify-between items-center">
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
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            disabled={loading}
          >
            {loading && (
              <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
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