import { Order } from '@/lib/api';
import { formatCurrency } from '@/utils/formatters';

interface OrderStatsSummaryProps {
  orders: Order[];
}

/**
 * Statistics summary component for orders
 * Shows total revenue, order counts by status, etc.
 */
export default function OrderStatsSummary({ orders }: OrderStatsSummaryProps) {
  // Calculate statistics
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalSubtotal = orders.reduce((sum, order) => sum + order.subtotal, 0);
  const totalTax = orders.reduce((sum, order) => sum + order.tax, 0);
  const totalDiscount = orders.reduce((sum, order) => sum + order.discount, 0);

  // Count orders by status
  const statusCounts = orders.reduce((acc, order) => {
    acc[order.status] = (acc[order.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Count orders by service type
  const serviceTypeCounts = orders.reduce((acc, order) => {
    acc[order.service_type] = (acc[order.service_type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="p-6 border-t border-gray-200 bg-gray-50">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Ringkasan Statistik</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Revenue Statistics */}
        <div className="bg-white p-4 rounded-lg border">
          <h4 className="text-sm font-medium text-gray-500 mb-2">Total Revenue</h4>
          <p className="text-2xl font-bold text-green-600">
            {formatCurrency(totalRevenue, 'IDR')}
          </p>
        </div>

        <div className="bg-white p-4 rounded-lg border">
          <h4 className="text-sm font-medium text-gray-500 mb-2">Subtotal</h4>
          <p className="text-xl font-semibold text-gray-900">
            {formatCurrency(totalSubtotal, 'IDR')}
          </p>
        </div>

        <div className="bg-white p-4 rounded-lg border">
          <h4 className="text-sm font-medium text-gray-500 mb-2">Total Tax</h4>
          <p className="text-xl font-semibold text-blue-600">
            {formatCurrency(totalTax, 'IDR')}
          </p>
        </div>

        <div className="bg-white p-4 rounded-lg border">
          <h4 className="text-sm font-medium text-gray-500 mb-2">Total Discount</h4>
          <p className="text-xl font-semibold text-red-600">
            -{formatCurrency(totalDiscount, 'IDR')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <div className="bg-white p-4 rounded-lg border">
          <h4 className="text-sm font-medium text-gray-500 mb-3">Orders by Status</h4>
          <div className="space-y-2">
            {Object.entries(statusCounts).map(([status, count]) => (
              <div key={status} className="flex justify-between items-center">
                <span className="text-sm text-gray-600 capitalize">{status.toLowerCase()}</span>
                <span className="text-sm font-medium text-gray-900">{count} orders</span>
              </div>
            ))}
          </div>
        </div>

        {/* Service Type Distribution */}
        <div className="bg-white p-4 rounded-lg border">
          <h4 className="text-sm font-medium text-gray-500 mb-3">Orders by Service Type</h4>
          <div className="space-y-2">
            {Object.entries(serviceTypeCounts).map(([serviceType, count]) => (
              <div key={serviceType} className="flex justify-between items-center">
                <span className="text-sm text-gray-600">{serviceType}</span>
                <span className="text-sm font-medium text-gray-900">{count} orders</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
