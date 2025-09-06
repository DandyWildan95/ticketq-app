import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { transactionApi, Transaction, CreateTransactionRequest, ApiError } from '@/lib/api';

/**
 * Custom hook for managing transaction data fetching and state
 * Extracted from TransaksiPage for reusability and separation of concerns
 */
export function useTransactions() {
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await transactionApi.getTransactions();
      setTransactions(data);
      
      console.log('Transactions fetched successfully:', data.length);
    } catch (err) {
      console.error('Failed to fetch transactions:', err);
      
      if (err instanceof ApiError) {
        if (err.status === 401) {
          // Unauthorized - show error instead of redirecting
          setError('Authentication required. Please refresh the page and try again.');
          return;
        }
        setError(err.message);
      } else {
        setError('Failed to load transactions');
      }
    } finally {
      setLoading(false);
    }
  };

  const createTransaction = async (transactionData: CreateTransactionRequest): Promise<Transaction> => {
    try {
      setCreating(true);
      setError(null);
      
      const newTransaction = await transactionApi.createTransaction(transactionData);
      
      // Add the new transaction to the beginning of the list
      setTransactions(prev => [newTransaction, ...prev]);
      
      console.log('Transaction created successfully:', newTransaction.id);
      return newTransaction;
    } catch (err) {
      console.error('Failed to create transaction:', err);
      
      if (err instanceof ApiError) {
        if (err.status === 401) {
          // Unauthorized - show error instead of redirecting
          setError('Authentication required. Please refresh the page and try again.');
          throw err;
        }
        throw err;
      } else {
        throw new Error('Failed to create transaction');
      }
    } finally {
      setCreating(false);
    }
  };

  const cancelTransaction = async (id: number): Promise<Transaction> => {
    try {
      setError(null);
      
      const cancelledTransaction = await transactionApi.cancelTransaction(id);
      
      // Update the transaction in the list with the cancelled status
      setTransactions(prev => 
        prev.map(transaction => 
          transaction.id === id ? cancelledTransaction : transaction
        )
      );
      
      console.log('Transaction cancelled successfully:', cancelledTransaction.id);
      return cancelledTransaction;
    } catch (err) {
      console.error('Failed to cancel transaction:', err);
      
      if (err instanceof ApiError) {
        if (err.status === 401) {
          // Unauthorized - show error instead of redirecting
          setError('Authentication required. Please refresh the page and try again.');
          throw err;
        }
        throw err;
      } else {
        throw new Error('Failed to cancel transaction');
      }
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [router]);

  // Refresh function for manual reload
  const refreshTransactions = () => {
    fetchTransactions();
  };

  return {
    transactions,
    loading,
    error,
    creating,
    refreshTransactions,
    createTransaction,
    cancelTransaction,
  };
}
