import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { transactionApi, Transaction, ApiError } from '@/lib/api';

/**
 * Custom hook for managing transaction data fetching and state
 * Extracted from TransaksiPage for reusability and separation of concerns
 */
export function useTransactions() {
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
          // Unauthorized - redirect to login
          router.push('/login');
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
    refreshTransactions,
  };
}
