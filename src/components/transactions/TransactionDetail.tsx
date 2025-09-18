import { Transaction } from '@/lib/api';
import { formatCurrency, formatDate } from '@/utils/formatters';
import { getStatusColor } from '@/utils/styleHelpers';

interface TransactionDetailProps {
  transaction: Transaction;
  onClose: () => void;
  onCancel?: (transaction: Transaction) => void;
  onUpdate?: (transaction: Transaction) => void;
  currentUserRole?: string;
}

/**
 * Transaction detail view component
 * Displays comprehensive information about a single transaction
 */
export default function TransactionDetail({ 
  transaction, 
  onClose, 
  onCancel, 
  onUpdate,
  currentUserRole 
}: TransactionDetailProps) {
  // Check if transaction can be cancelled
  const canCancel = transaction.status === 'PENDING' || transaction.status === 'PROCESSING';
  
  // Check if user is admin
  const isAdmin = currentUserRole === 'admin';
  
  // Show specific message for cancelled transactions
  const isCancelled = transaction.status === 'CANCELLED';
  const isCompleted = transaction.status === 'COMPLETED' || transaction.status === 'PAID';
  return (
    <div className="bg-white p-6 rounded-lg">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Detail Transaksi</h2>
          <p className="text-gray-600 mt-1">ID: {transaction.id}</p>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Basic Information */}
        <div className="space-y-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informasi Dasar</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Order Number:</span>
                <span className="font-medium text-gray-900">{transaction.order_number}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span className="font-medium text-gray-900">{transaction.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Transaction Type:</span>
                <span className="font-medium text-gray-900">{transaction.transaction_type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(transaction.status)}`}>
                  {transaction.status}
                </span>
              </div>
            </div>
          </div>

          {/* Financial Information */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informasi Keuangan</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Amount:</span>
                <span className="font-bold text-lg text-gray-900">
                  {formatCurrency(transaction.amount, transaction.currency)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Currency:</span>
                <span className="font-medium text-gray-900">{transaction.currency}</span>
              </div>
            </div>
          </div>

          {/* Timeline Information */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Timeline</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Created:</span>
                <span className="font-medium text-gray-900">{formatDate(transaction.created_at)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Updated:</span>
                <span className="font-medium text-gray-900">
                  {transaction.updated_at !== transaction.created_at 
                    ? formatDate(transaction.updated_at)
                    : 'Not updated'
                  }
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Information */}
        <div className="space-y-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Informasi Pembayaran</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Method:</span>
                <span className="font-medium text-gray-900">
                  {transaction.payment_method || 'Not Set'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Gateway:</span>
                <span className="font-medium text-gray-900">
                  {transaction.payment_gateway || 'Not Set'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Gateway Transaction ID:</span>
                <span className="font-medium text-gray-900">
                  {transaction.gateway_transaction_id || 'Not Available'}
                </span>
              </div>
              {transaction.payment_url && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment URL:</span>
                  <a 
                    href={transaction.payment_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-medium text-blue-600 hover:text-blue-800 underline max-w-xs truncate"
                  >
                    Open Payment Page
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Metadata */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Metadata</h3>
            {Object.keys(transaction.metadata).length > 0 ? (
              <div className="space-y-3">
                {Object.entries(transaction.metadata).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-gray-600 capitalize">
                      {key.replace(/_/g, ' ')}:
                    </span>
                    <span className="font-medium text-gray-900 text-right max-w-xs truncate">
                      {String(value)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 italic">No metadata available</p>
            )}
          </div>

          {/* Actions */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>
            <div className="space-y-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(transaction.order_number);
                  // You could add a toast notification here
                }}
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Copy Order Number</span>
              </button>
              
              <button
                onClick={() => {
                  const transactionData = JSON.stringify(transaction, null, 2);
                  navigator.clipboard.writeText(transactionData);
                  // You could add a toast notification here
                }}
                className="w-full bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center space-x-2"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                </svg>
                <span>Copy JSON Data</span>
              </button>

              {/* Admin Update Button */}
              {isAdmin && onUpdate && (
                <button
                  onClick={() => onUpdate(transaction)}
                  className="w-full bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  <span>Update Transaction (Admin)</span>
                </button>
              )}

              {/* Cancel Transaction Button or Status Message */}
              {canCancel && onCancel ? (
                <button
                  onClick={() => onCancel(transaction)}
                  className="w-full bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>Cancel Transaction</span>
                </button>
              ) : isCancelled ? (
                <div className="w-full bg-gray-100 text-gray-600 px-4 py-2 rounded-lg flex items-center justify-center space-x-2">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>Transaction Already Cancelled</span>
                </div>
              ) : isCompleted ? (
                <div className="w-full bg-gray-100 text-gray-600 px-4 py-2 rounded-lg flex items-center justify-center space-x-2">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Transaction Cannot Be Cancelled</span>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
