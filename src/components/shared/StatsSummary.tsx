import { Transaction } from '@/lib/api';
import { formatCurrency } from '@/utils/formatters';

interface StatsSummaryProps {
  transactions: Transaction[];
}

interface StatCardProps {
  title: string;
  value: string | number;
  colorClass?: string;
}

/**
 * Reusable stat card component for displaying key metrics
 */
function StatCard({ title, value, colorClass = "text-gray-900" }: StatCardProps) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <p className={`text-2xl font-bold ${colorClass}`}>{value}</p>
    </div>
  );
}

/**
 * Transaction statistics summary component
 * Displays key metrics like total transactions, amount, and status counts
 */
export default function StatsSummary({ transactions }: StatsSummaryProps) {
  if (transactions.length === 0) {
    return null;
  }

  // Calculate statistics
  const totalAmount = transactions.reduce((sum, t) => sum + t.amount, 0);
  const pendingCount = transactions.filter(t => t.status === 'PENDING').length;
  const completedCount = transactions.filter(t => t.status === 'COMPLETED').length;

  return (
    <div className="p-6 bg-gray-50 border-t border-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="Total Transaksi"
          value={transactions.length}
        />
        <StatCard
          title="Total Nilai"
          value={formatCurrency(totalAmount)}
        />
        <StatCard
          title="Pending"
          value={pendingCount}
          colorClass="text-yellow-600"
        />
        <StatCard
          title="Completed"
          value={completedCount}
          colorClass="text-green-600"
        />
      </div>
    </div>
  );
}
