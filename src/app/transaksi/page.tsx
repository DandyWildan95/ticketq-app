'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import {
  LoadingState,
  ErrorState,
  EmptyState,
  PageHeader,
  RefreshButton,
  StatsSummary,
  Modal,
  Notification,
} from '@/components/shared';
import { TransactionTable, CreateTransactionForm } from '@/components/transactions';
import { useTransactions } from '@/hooks/useTransactions';
import { useUser } from '@/lib/useUser';
import { CreateTransactionRequest, ApiError } from '@/lib/api';

export default function TransaksiPage() {
  const { user, loading: userLoading } = useUser();
  const { transactions, loading, error, creating, refreshTransactions, createTransaction } = useTransactions();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [showSuccessNotification, setShowSuccessNotification] = useState(false);

  // Handle transaction creation
  const handleCreateTransaction = async (transactionData: CreateTransactionRequest) => {
    try {
      setCreateError(null);
      const newTransaction = await createTransaction(transactionData);
      setShowCreateModal(false);
      setShowSuccessNotification(true);
      console.log('Transaction created successfully:', newTransaction.order_number);
    } catch (err) {
      console.error('Transaction creation failed:', err);
      if (err instanceof ApiError) {
        setCreateError(err.message);
      } else {
        setCreateError('Failed to create transaction');
      }
    }
  };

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

  // Create action buttons for page header
  const headerActions = (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => setShowCreateModal(true)}
        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        <span>Buat Transaksi (API test)</span>
      </button>
      <RefreshButton 
        onRefresh={refreshTransactions}
        loading={loading}
      />
    </div>
  );

  return (
    <DashboardLayout>
      <div className="bg-white rounded-lg shadow-sm">
        {/* Page Header */}
        <PageHeader 
          title="Daftar Transaksi"
          subtitle={`Total ${transactions.length} transaksi ditemukan`}
          actionButton={headerActions}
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

      {/* Create Transaction Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          setCreateError(null);
        }}
        size="xl"
      >
        <div className="p-6">
          {createError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <svg className="h-5 w-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <p className="text-red-700">{createError}</p>
              </div>
            </div>
          )}
          <CreateTransactionForm
            onSubmit={handleCreateTransaction}
            loading={creating}
            onCancel={() => {
              setShowCreateModal(false);
              setCreateError(null);
            }}
          />
        </div>
      </Modal>

      {/* Success Notification */}
      <Notification
        type="success"
        title="Transaksi Berhasil Dibuat"
        message="Transaksi baru telah berhasil ditambahkan ke sistem."
        isVisible={showSuccessNotification}
        onClose={() => setShowSuccessNotification(false)}
      />
    </DashboardLayout>
  );
}
