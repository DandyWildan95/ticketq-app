import { useState, useEffect } from 'react';
import { CreateTransactionRequest, TransactionItem } from '@/lib/api';

interface CreateTransactionFormProps {
  onSubmit: (data: CreateTransactionRequest) => Promise<void>;
  loading?: boolean;
  onCancel: () => void;
  userEmail?: string; // Add user email prop
}

/**
 * Form component for creating new transactions
 * Pre-filled with example data from the curl command
 */
export default function CreateTransactionForm({ 
  onSubmit, 
  loading = false, 
  onCancel,
  userEmail = 'johndoe@example.com' // Default fallback if user email not provided
}: CreateTransactionFormProps) {
  // Initialize with example data from the curl command
  const [formData, setFormData] = useState<CreateTransactionRequest>({
    email: userEmail, // Use the logged-in user's email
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

  // Update email when userEmail prop changes (handles async user loading)
  useEffect(() => {
    if (userEmail) {
      setFormData(prev => ({
        ...prev,
        email: userEmail
      }));
    }
  }, [userEmail]);

  // Auto-calculate financial fields based on items
  useEffect(() => {
    const subtotal = formData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.11); // 11% tax rate
    const discount = 0; // Fixed at 0
    const total = subtotal + tax - discount;

    setFormData(prev => ({
      ...prev,
      subtotal,
      tax,
      discount,
      total
    }));
  }, [formData.items]); // Recalculate when items change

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
    if (formData.items.length > 1) { // Keep at least one item
      setFormData(prev => ({
        ...prev,
        items: prev.items.filter((_, i) => i !== index)
      }));
    }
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

    // Email validation removed since it's tied to logged-in user
    if (!formData.transaction_type) newErrors.transaction_type = 'Transaction type is required';
    // Financial fields validation removed since they're auto-calculated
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
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-50 text-gray-600 cursor-not-allowed"
              title="Email is tied to your logged-in account"
            />
            <p className="text-xs text-gray-500 mt-1">Using your account email</p>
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
              title="Automatically calculated at 11% of subtotal"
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
              title="Discount is fixed at 0"
            />
            <p className="text-xs text-gray-500 mt-1">Fixed at 0</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Total Amount
            </label>
            <input
              type="number"
              value={formData.total}
              readOnly
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-primary-blue/10 text-primary-blue font-semibold cursor-not-allowed"
              title="Subtotal + Tax - Discount"
            />
            <p className="text-xs text-gray-500 mt-1">Subtotal + Tax - Discount</p>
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
                  className="absolute top-2 right-2 text-red-500 hover:text-red-700 transition-colors"
                  title="Remove this item"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
              
              <div className="mb-2">
                <span className="text-sm font-medium text-gray-700">Item #{index + 1}</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Item Name *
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
                    Price (IDR) *
                  </label>
                  <input
                    type="number"
                    value={item.price}
                    onChange={(e) => handleItemChange(index, 'price', parseInt(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    placeholder="0"
                    min="0"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value) || 1)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    placeholder="1"
                    min="1"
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
                  placeholder="Enter item description (optional)"
                />
              </div>
              
              {/* Item subtotal display */}
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">Item Subtotal:</span>
                  <span className="text-lg font-semibold text-primary-blue">
                    IDR {(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
          
          {/* Total items summary */}
          <div className="border-t border-gray-200 pt-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Total Items: {formData.items.length}</span>
              <span className="text-gray-600">
                Total Quantity: {formData.items.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            </div>
          </div>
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
          
          {/* API Test Button */}
          <button
            type="button"
            onClick={async () => {
              try {
                const testItems = [
                  {
                    name: "Jakarta to Bali Flight",
                    price: 850000,
                    quantity: 1,
                    description: "Economy class flight from Jakarta (CGK) to Bali (DPS)",
                    metadata: {
                      departure_date: "2025-09-15",
                      flight_number: "GA-123",
                      airline: "Garuda Indonesia",
                      class: "Economy"
                    }
                  }
                ];
                
                // Calculate financial values
                const subtotal = testItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                const tax = Math.round(subtotal * 0.11); // 11% tax
                const discount = 0;
                const total = subtotal + tax - discount;
                
                const testPayload: CreateTransactionRequest = {
                  email: userEmail, // Use the current user's email
                  transaction_type: "BOOKING",
                  currency: "IDR",
                  service_type: "FLIGHTS",
                  items: testItems,
                  subtotal,
                  tax,
                  discount,
                  total,
                  payment_method: "credit_card",
                  payment_gateway: "MIDTRANS",
                  transaction_metadata: {
                    passenger_name: "John Doe",
                    booking_reference: "TQ-FL-001",
                    ip_address: "192.168.1.100"
                  },
                  payment_metadata: {
                    bank_name: "BCA",
                    card_last_digits: "1234",
                    card_type: "visa"
                  }
                };
                
                await onSubmit(testPayload);
              } catch (error) {
                console.error('API test failed:', error);
              }
            }}
            disabled={loading}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            <span>API Test</span>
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
