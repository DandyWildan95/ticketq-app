import { useState } from 'react';
import { transactionApi, Transaction, ApiError } from '@/lib/api';
import { useRouter } from 'next/navigation';

/**
 * Custom hook for managing individual transaction data fetching
 * Used for transaction detail views and single transaction operations
 */
export function useTransaction() {
  const router = useRouter();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTransaction = async (id: number): Promise<Transaction | null> => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await transactionApi.getTransaction(id);
      setTransaction(data);
      
      console.log('Transaction fetched successfully:', data.id);
      return data;
    } catch (err) {
      console.error('Failed to fetch transaction:', err);
      
      if (err instanceof ApiError) {
        if (err.status === 401) {
          // Unauthorized - show error instead of redirecting
          // This prevents infinite redirect loops
          setError('Authentication required. Please refresh the page and try again.');
        } else if (err.status === 404) {
          setError('Transaction not found');
        } else {
          setError(err.message);
        }
      } else {
        setError('Failed to load transaction');
      }
      setTransaction(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const clearTransaction = () => {
    setTransaction(null);
    setError(null);
  };

  return {
    transaction,
    loading,
    error,
    fetchTransaction,
    clearTransaction,
  };
}
