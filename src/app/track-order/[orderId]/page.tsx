'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import PublicLayout from '@/components/shared/PublicLayout';
import PublicOrderDetail from '@/components/public/PublicOrderDetail';
import { usePublicOrderTracking } from '@/hooks/usePublicOrderTracking';

/**
 * Direct Order Tracking Page with pre-filled order number
 * Extends the track-order functionality: /track-order/[orderId]
 */
export default function DirectTrackOrderPage() {
  const params = useParams();
  const orderId = params.orderId as string;
  const [orderNumber, setOrderNumber] = useState('');
  const { order, loading, error, trackOrder, clearOrder } = usePublicOrderTracking();

  // Auto-populate and search when component mounts
  useEffect(() => {
    if (orderId) {
      const decodedOrderId = decodeURIComponent(orderId);
      setOrderNumber(decodedOrderId);
      trackOrder(decodedOrderId);
    }
  }, [orderId, trackOrder]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (orderNumber.trim()) {
      await trackOrder(orderNumber.trim());
    }
  };

  const handleClear = () => {
    setOrderNumber('');
    clearOrder();
  };

  return (
    <PublicLayout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Track Your Order</h1>
            <p className="text-lg text-gray-600">
              {orderId ? `Tracking order: ${orderId}` : 'Enter your order number to check the status and details of your booking'}
            </p>
            {orderId && (
              <p className="text-sm text-gray-500 mt-2">
                <Link href="/track-order" className="text-blue-600 hover:underline">
                  ← Back to manual search
                </Link>
              </p>
            )}
          </div>

          {/* Search Form */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="orderNumber" className="block text-sm font-medium text-gray-700 mb-2">
                  Order Number
                </label>
                <div className="flex gap-4">
                  <input
                    type="text"
                    id="orderNumber"
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    placeholder="Enter your order number (e.g., ORD-065B53BF)"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors"
                    disabled={loading}
                  />
                  <button
                    type="submit"
                    disabled={loading || !orderNumber.trim()}
                    className="px-6 py-2 bg-primary-blue text-white rounded-lg hover:bg-primary-blue/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {loading ? 'Searching...' : 'Track Order'}
                  </button>
                  {(order || error) && (
                    <button
                      type="button"
                      onClick={handleClear}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </form>

            {/* Error Message */}
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">Order Not Found</h3>
                    <p className="mt-1 text-sm text-red-700">{error}</p>
                    <div className="mt-2">
                      <Link 
                        href="/track-order" 
                        className="text-sm text-red-800 underline hover:text-red-900"
                      >
                        Try manual search instead
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Order Details */}
          {order && (
            <div className="animate-fade-in">
              <PublicOrderDetail order={order} />
            </div>
          )}

          {/* Instructions */}
          {!order && !error && !loading && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">Direct Order Tracking</h3>
                  <div className="mt-2 text-sm text-blue-700">
                    <ul className="list-disc list-inside space-y-1">
                      <li>Order number has been automatically filled from the URL</li>
                      <li>You can modify the order number above if needed</li>
                      <li>Your order number can be found in your booking confirmation email</li>
                      <li>No registration or login required</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="text-center py-8">
              <div className="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm shadow rounded-md text-gray-500 bg-white">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Searching for order...
              </div>
            </div>
          )}
        </div>
      </div>
    </PublicLayout>
  );
}