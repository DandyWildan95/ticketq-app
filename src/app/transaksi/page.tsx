'use client';

import { useState, useCallback } from 'react';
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
import { TransactionTable, CreateTransactionForm, TransactionDetail, TransactionSearch, CancelTransactionConfirm, AdminUpdateTransactionForm } from '@/components/transactions';
import AuthStatus from '@/components/auth/AuthStatus';
import { useTransactions } from '@/hooks/useTransactions';
import { useTransaction } from '@/hooks/useTransaction';
import { useUser } from '@/lib/useUser';
import { CreateTransactionRequest, Transaction, UpdateTransactionRequest, ApiError, transactionApi } from '@/lib/api';

export default function TransaksiPage() {
  const { user, loading: userLoading } = useUser();
  const { transactions, loading, error, creating, refreshTransactions, createTransaction, cancelTransaction } = useTransactions();
  const { 
    transaction: selectedTransaction, 
    loading: transactionLoading, 
    error: transactionError,
    fetchTransaction,
    clearTransaction 
  } = useTransaction();
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [transactionToCancel, setTransactionToCancel] = useState<Transaction | null>(null);
  const [transactionToUpdate, setTransactionToUpdate] = useState<Transaction | null>(null);
  const [createError, setCreateError] = useState<string | null>(null);
  const [cancelError, setCancelError] = useState<string | null>(null);
  const [updateError, setUpdateError] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [showSuccessNotification, setShowSuccessNotification] = useState(false);
  const [showCancelSuccessNotification, setShowCancelSuccessNotification] = useState(false);
  const [showUpdateSuccessNotification, setShowUpdateSuccessNotification] = useState(false);
  const [searchMode, setSearchMode] = useState(false);
  const [searchedTransaction, setSearchedTransaction] = useState<Transaction | null>(null);

  // Handle transaction creation
  const handleCreateTransaction = async (transactionData: CreateTransactionRequest) => {
    try {
      setCreateError(null);
      const newTransaction = await createTransaction(transactionData);
      setShowCreateModal(false);
      setShowSuccessNotification(true);
      
      // Immediately refresh the transactions list to ensure data consistency
      // This fetches the latest state from the backend in case there were any server-side updates
      setTimeout(() => {
        refreshTransactions();
      }, 100); // Small delay to ensure backend processing is complete
      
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

  // Handle transaction row click to view details
  const handleTransactionClick = async (transaction: Transaction) => {
    try {
      await fetchTransaction(transaction.id);
      setShowDetailModal(true);
    } catch (err) {
      console.error('Failed to fetch transaction details:', err);
      // Error is handled by the useTransaction hook
    }
  };

  // Handle detail modal close
  const handleDetailModalClose = () => {
    setShowDetailModal(false);
    clearTransaction();
  };

  // Handle transaction search
  const handleTransactionSearch = useCallback(async (id: number | null) => {
    if (id === null) {
      setSearchMode(false);
      setSearchedTransaction(null);
      clearTransaction();
      return;
    }

    try {
      setSearchMode(true);
      const transaction = await fetchTransaction(id);
      setSearchedTransaction(transaction);
    } catch (err) {
      console.error('Search failed:', err);
      setSearchedTransaction(null);
    }
  }, [fetchTransaction, clearTransaction]);

  // Handle search clear
  const handleSearchClear = useCallback(() => {
    setSearchMode(false);
    setSearchedTransaction(null);
    clearTransaction();
  }, [clearTransaction]);

  // Handle transaction cancel request
  const handleCancelRequest = (transaction: Transaction) => {
    // Close the detail modal first so the cancel modal can be seen
    setShowDetailModal(false);
    clearTransaction();
    
    // Then show the cancel confirmation modal
    setTransactionToCancel(transaction);
    setShowCancelModal(true);
    setCancelError(null);
  };

  // Handle transaction cancellation confirmation
  const handleCancelConfirm = async () => {
    if (!transactionToCancel) return;

    try {
      setCancelling(true);
      setCancelError(null);
      
      const cancelledTransaction = await cancelTransaction(transactionToCancel.id);
      
      // Update the selected transaction if it's the one being cancelled
      if (selectedTransaction && selectedTransaction.id === transactionToCancel.id) {
        await fetchTransaction(transactionToCancel.id);
      }
      
      // Update searched transaction if it's the one being cancelled
      if (searchedTransaction && searchedTransaction.id === transactionToCancel.id) {
        setSearchedTransaction(cancelledTransaction);
      }
      
      setShowCancelModal(false);
      setTransactionToCancel(null);
      setShowCancelSuccessNotification(true);
      
      console.log('Transaction cancelled successfully:', cancelledTransaction.order_number);
    } catch (err) {
      console.error('Transaction cancellation failed:', err);
      if (err instanceof ApiError) {
        // Handle specific error cases
        if (err.status === 400) {
          if (err.message.includes('already been cancelled')) {
            setCancelError('This transaction has already been cancelled');
          } else if (err.message.includes('already completed') || err.message.includes('already paid')) {
            setCancelError('Cannot cancel a completed or paid transaction');
          } else {
            setCancelError(err.message);
          }
        } else if (err.status === 403) {
          setCancelError('You do not have permission to cancel this transaction');
        } else {
          setCancelError(err.message);
        }
      } else {
        setCancelError('Failed to cancel transaction');
      }
    } finally {
      setCancelling(false);
    }
  };

  // Handle cancel modal close
  const handleCancelModalClose = () => {
    setShowCancelModal(false);
    setTransactionToCancel(null);
    setCancelError(null);
    
    // Optionally, you could reopen the detail modal if user wants to go back
    // This is commented out to keep it simple, but can be enabled if needed
    // if (selectedTransaction) {
    //   setShowDetailModal(true);
    // }
  };

  // Handle transaction update request (Admin only)
  const handleUpdateRequest = (transaction: Transaction) => {
    // Close the detail modal first so the update modal can be seen
    setShowDetailModal(false);
    clearTransaction();
    
    // Then show the update modal
    setTransactionToUpdate(transaction);
    setShowUpdateModal(true);
    setUpdateError(null);
  };

  // Handle transaction update confirmation (Admin only)
  const handleUpdateConfirm = async (updateData: UpdateTransactionRequest) => {
    if (!transactionToUpdate) return;

    try {
      setUpdating(true);
      setUpdateError(null);
      
      const updatedTransaction = await transactionApi.updateTransaction(transactionToUpdate.id, updateData);
      
      // Update the selected transaction if it's the one being updated
      if (selectedTransaction && selectedTransaction.id === transactionToUpdate.id) {
        await fetchTransaction(transactionToUpdate.id);
      }
      
      // Update searched transaction if it's the one being updated
      if (searchedTransaction && searchedTransaction.id === transactionToUpdate.id) {
        setSearchedTransaction(updatedTransaction);
      }
      
      setShowUpdateModal(false);
      setTransactionToUpdate(null);
      setShowUpdateSuccessNotification(true);
      
      // Refresh transactions list to ensure data consistency
      setTimeout(() => {
        refreshTransactions();
      }, 100);
      
      console.log('Transaction updated successfully:', updatedTransaction.order_number);
    } catch (err) {
      console.error('Transaction update failed:', err);
      if (err instanceof ApiError) {
        // Handle specific error cases
        if (err.status === 400) {
          setUpdateError(err.message);
        } else if (err.status === 403) {
          setUpdateError('Access denied. Admin privileges required.');
        } else if (err.status === 404) {
          setUpdateError('Transaction not found');
        } else {
          setUpdateError(err.message);
        }
      } else {
        setUpdateError('Failed to update transaction');
      }
    } finally {
      setUpdating(false);
    }
  };

  // Handle update modal close
  const handleUpdateModalClose = () => {
    setShowUpdateModal(false);
    setTransactionToUpdate(null);
    setUpdateError(null);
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
      {!searchMode && (
        <RefreshButton 
          onRefresh={refreshTransactions}
          loading={loading}
        />
      )}
    </div>
  );

  return (
    <DashboardLayout>
      <div className="bg-white rounded-lg shadow-sm">
        {/* Page Header */}
        <PageHeader 
          title="Daftar Transaksi"
          subtitle={searchMode 
            ? `Hasil pencarian ${searchedTransaction ? '(1 transaksi ditemukan)' : '(tidak ditemukan)'}`
            : `Total ${transactions.length} transaksi ditemukan`
          }
          actionButton={headerActions}
        />

        {/* Authentication Status (for debugging) */}
        <div className="p-6 pb-0">
          <AuthStatus />
        </div>

        {/* Transaction Search */}
        <div className="p-6 border-b border-gray-200">
          <TransactionSearch
            onSearch={handleTransactionSearch}
            loading={transactionLoading}
            error={transactionError}
            onClear={handleSearchClear}
          />
        </div>

        {/* Transactions Content */}
        {searchMode ? (
          // Search Results
          searchedTransaction ? (
            <div className="p-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                <div className="flex items-center">
                  <svg className="h-5 w-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <p className="text-green-700">Transaksi ditemukan! Klik untuk melihat detail.</p>
                </div>
              </div>
              <TransactionTable 
                transactions={[searchedTransaction]} 
                onTransactionClick={handleTransactionClick}
              />
            </div>
          ) : transactionError ? (
            <div className="p-6">
              <EmptyState 
                title="Transaksi Tidak Ditemukan"
                description="ID transaksi yang dicari tidak ada dalam sistem."
                icon={
                  <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                }
              />
            </div>
          ) : null
        ) : (
          // Regular Transaction List
          transactions.length === 0 ? (
            <EmptyState 
              title="Tidak Ada Transaksi"
              description="Belum ada transaksi yang tercatat dalam sistem."
            />
          ) : (
            <>
              <TransactionTable 
                transactions={transactions} 
                onTransactionClick={handleTransactionClick}
              />
              <StatsSummary transactions={transactions} />
            </>
          )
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
            userEmail={user?.email} // Pass the current user's email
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

      {/* Cancel Success Notification */}
      <Notification
        type="success"
        title="Transaksi Berhasil Dibatalkan"
        message="Transaksi telah berhasil dibatalkan."
        isVisible={showCancelSuccessNotification}
        onClose={() => setShowCancelSuccessNotification(false)}
      />

      {/* Update Success Notification */}
      <Notification
        type="success"
        title="Transaksi Berhasil Diupdate"
        message="Data transaksi telah berhasil diperbarui."
        isVisible={showUpdateSuccessNotification}
        onClose={() => setShowUpdateSuccessNotification(false)}
      />

      {/* Cancel Transaction Modal */}
      <Modal
        isOpen={showCancelModal}
        onClose={handleCancelModalClose}
        size="lg"
      >
        {cancelError && (
          <div className="p-6 pb-0">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <svg className="h-5 w-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <p className="text-red-700">{cancelError}</p>
              </div>
            </div>
          </div>
        )}
        {transactionToCancel && (
          <CancelTransactionConfirm
            transaction={transactionToCancel}
            onConfirm={handleCancelConfirm}
            onCancel={handleCancelModalClose}
            loading={cancelling}
          />
        )}
      </Modal>

      {/* Admin Update Transaction Modal */}
      <Modal
        isOpen={showUpdateModal}
        onClose={handleUpdateModalClose}
        size="xl"
      >
        {updateError && (
          <div className="p-6 pb-0">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <svg className="h-5 w-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <p className="text-red-700">{updateError}</p>
              </div>
            </div>
          </div>
        )}
        {transactionToUpdate && (
          <AdminUpdateTransactionForm
            transaction={transactionToUpdate}
            onUpdate={handleUpdateConfirm}
            onCancel={handleUpdateModalClose}
            loading={updating}
          />
        )}
      </Modal>

      {/* Transaction Detail Modal */}
      <Modal
        isOpen={showDetailModal}
        onClose={handleDetailModalClose}
        size="2xl"
      >
        {transactionLoading ? (
          <div className="p-6">
            <LoadingState message="Memuat detail transaksi..." />
          </div>
        ) : transactionError ? (
          <div className="p-6">
            <ErrorState 
              message={transactionError} 
              onRetry={() => selectedTransaction && fetchTransaction(selectedTransaction.id)} 
            />
          </div>
        ) : selectedTransaction ? (
          <TransactionDetail 
            transaction={selectedTransaction}
            onClose={handleDetailModalClose}
            onCancel={handleCancelRequest}
            onUpdate={handleUpdateRequest}
            currentUserRole={user?.role}
          />
        ) : null}
      </Modal>
    </DashboardLayout>
  );
}
