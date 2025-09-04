'use client';

import DashboardLayout from '@/components/dashboard/DashboardLayout';
import {
  LoadingState,
  ErrorState,
  EmptyState,
  PageHeader,
  RefreshButton,
  StatsSummary,
} from '@/components/shared';
import { TransactionTable } from '@/components/transactions';
import { useTransactions } from '@/hooks/useTransactions';
import { useUser } from '@/lib/useUser';

export default function TransaksiPage() {
  const { user, loading: userLoading } = useUser();
  const { transactions, loading, error, refreshTransactions } = useTransactions();

  // Loading state - show loading if either user or transactions are loading
  if (loading || userLoading) {
    return (
      <DashboardLayout>
        <LoadingState message="Memuat transaksi..." />
      </DashboardLayout>
    );
  }

  // Error state - show error with retry functionality
  if (error) {
    return (
      <DashboardLayout>
        <ErrorState 
          message={error} 
          onRetry={() => window.location.reload()} 
        />
      </DashboardLayout>
    );
  }

  // Create action button for page header
  const headerAction = (
    <RefreshButton 
      onRefresh={refreshTransactions}
      loading={loading}
    />
  );

  return (
    <DashboardLayout>
      <div className="bg-white rounded-lg shadow-sm">
        {/* Page Header */}
        <PageHeader 
          title="Daftar Transaksi"
          subtitle={`Total ${transactions.length} transaksi ditemukan`}
          actionButton={headerAction}
        />

        {/* Transactions Content */}
        {transactions.length === 0 ? (
          <EmptyState 
            title="Tidak Ada Transaksi"
            description="Belum ada transaksi yang tercatat dalam sistem."
          />
        ) : (
          <>
            <TransactionTable transactions={transactions} />
            <StatsSummary transactions={transactions} />
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
