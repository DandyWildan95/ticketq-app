'use client';

import { Order } from '@/lib/api';

interface PublicOrderDetailProps {
  order: Order;
}

/**
 * Component to display order details for public order tracking
 * Shows order information without admin features
 */
export default function PublicOrderDetail({ order }: PublicOrderDetailProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PAID':
        return 'bg-green-100 text-green-800';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'FAILED':
      case 'CANCELLED':
        return 'bg-red-100 text-red-800';
      case 'DRAFT':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {/* Order Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 pb-4 border-b border-gray-200">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Details</h2>
          <p className="text-lg font-semibold text-gray-700">#{order.order_number}</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
            {order.status}
          </span>
        </div>
      </div>

      {/* Customer Information */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Customer Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Email</p>
            <p className="font-medium text-gray-900">{order.email}</p>
          </div>
          {order.metadata?.passenger_name && (
            <div>
              <p className="text-sm text-gray-600">Passenger Name</p>
              <p className="font-medium text-gray-900">{order.metadata.passenger_name}</p>
            </div>
          )}
          {order.metadata?.booking_reference && (
            <div>
              <p className="text-sm text-gray-600">Booking Reference</p>
              <p className="font-medium text-gray-900">{order.metadata.booking_reference}</p>
            </div>
          )}
          <div>
            <p className="text-sm text-gray-600">Service Type</p>
            <p className="font-medium text-gray-900">{order.service_type}</p>
          </div>
        </div>
      </div>

      {/* Order Items */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Order Items</h3>
        <div className="space-y-4">
          {order.items.map((item, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-semibold text-gray-900">{item.name}</h4>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{formatCurrency(item.price)}</p>
                  <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                </div>
              </div>
              <p className="text-gray-700 mb-2">{item.description}</p>
              
              {/* Item Metadata */}
              {item.metadata && Object.keys(item.metadata).length > 0 && (
                <div className="mt-3">
                  <p className="text-sm font-medium text-gray-700 mb-2">Details:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(item.metadata).map(([key, value]) => (
                      <div key={key} className="text-sm">
                        <span className="text-gray-600 capitalize">{key.replace(/_/g, ' ')}:</span>
                        <span className="ml-1 text-gray-900">{String(value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Price Breakdown</h3>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-700">Subtotal</span>
              <span className="text-gray-900">{formatCurrency(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">Tax</span>
              <span className="text-gray-900">{formatCurrency(order.tax)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-700">Discount</span>
                <span className="text-green-600">-{formatCurrency(order.discount)}</span>
              </div>
            )}
            <div className="border-t border-gray-300 pt-2 mt-2">
              <div className="flex justify-between text-lg font-semibold">
                <span className="text-gray-900">Total</span>
                <span className="text-gray-900">{formatCurrency(order.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Timeline */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Order Timeline</h3>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-700">Created</span>
              <span className="text-gray-900">{formatDate(order.created_at)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700">Last Updated</span>
              <span className="text-gray-900">{formatDate(order.updated_at)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
