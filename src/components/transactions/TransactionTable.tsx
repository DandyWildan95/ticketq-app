import { Transaction } from '@/lib/api';
import { formatCurrency, formatDate } from '@/utils/formatters';
import { getStatusColor } from '@/utils/styleHelpers';

interface TransactionTableProps {
  transactions: Transaction[];
  onTransactionClick?: (transaction: Transaction) => void;
}

/**
 * Transaction table row component for better organization
 */
function TransactionRow({ 
  transaction, 
  onTransactionClick 
}: { 
  transaction: Transaction;
  onTransactionClick?: (transaction: Transaction) => void;
}) {
  const handleRowClick = () => {
    if (onTransactionClick) {
      onTransactionClick(transaction);
    }
  };

  return (
    <tr 
      className={`hover:bg-gray-50 ${onTransactionClick ? 'cursor-pointer' : ''}`}
      onClick={handleRowClick}
    >
      {/* Order & Email Column */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div>
          <div className="text-sm font-medium text-gray-900">
            {transaction.order_number}
          </div>
          <div className="text-sm text-gray-500">
            {transaction.email}
          </div>
          <div className="text-xs text-gray-400 mt-1">
            ID: {transaction.id} • {transaction.transaction_type}
          </div>
        </div>
      </td>

      {/* Amount & Status Column */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div>
          <div className="text-sm font-semibold text-gray-900">
            {formatCurrency(transaction.amount, transaction.currency)}
          </div>
          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(transaction.status)}`}>
            {transaction.status}
          </span>
        </div>
      </td>

      {/* Payment Column */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div>
          <div className="text-sm text-gray-900">
            {transaction.payment_method || 'Not Set'}
          </div>
          <div className="text-sm text-gray-500">
            {transaction.payment_gateway || 'No Gateway'}
          </div>
          {transaction.gateway_transaction_id && (
            <div className="text-xs text-gray-400 mt-1">
              Gateway ID: {transaction.gateway_transaction_id}
            </div>
          )}
        </div>
      </td>

      {/* Date Column */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div>
          <div className="text-sm text-gray-900">
            {formatDate(transaction.created_at)}
          </div>
          {transaction.updated_at !== transaction.created_at && (
            <div className="text-xs text-gray-500 mt-1">
              Updated: {formatDate(transaction.updated_at)}
            </div>
          )}
        </div>
      </td>

      {/* Metadata Column */}
      <td className="px-6 py-4">
        <div className="text-sm text-gray-900">
          {Object.keys(transaction.metadata).length > 0 ? (
            <div className="space-y-1">
              {Object.entries(transaction.metadata).map(([key, value]) => (
                <div key={key} className="text-xs">
                  <span className="font-medium text-gray-600">{key}:</span>{' '}
                  <span className="text-gray-800">{String(value)}</span>
                </div>
              ))}
            </div>
          ) : (
            <span className="text-gray-400 italic">No metadata</span>
          )}
        </div>
      </td>
    </tr>
  );
}

/**
 * Reusable transaction table component
 * Displays transaction data in a structured table format
 */
export default function TransactionTable({ transactions, onTransactionClick }: TransactionTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Order & Email
              {onTransactionClick && (
                <div className="text-gray-400 font-normal mt-1 text-xs">
                  Click row to view details
                </div>
              )}
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Amount & Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Payment
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Date
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Metadata
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {transactions.map((transaction) => (
            <TransactionRow 
              key={transaction.id} 
              transaction={transaction} 
              onTransactionClick={onTransactionClick}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
