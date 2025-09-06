import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { orderApi, OrdersResponse, OrderFilters, PaginationParams, ApiError } from '@/lib/api';

/**
 * Custom hook for managing orders data fetching and state with pagination and filtering
 */
export function useOrders() {
  const router = useRouter();
  const [ordersResponse, setOrdersResponse] = useState<OrdersResponse>({
    items: [],
    total: 0,
    page: 1,
    size: 10,
    pages: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async (params?: PaginationParams & OrderFilters) => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await orderApi.getOrders(params);
      setOrdersResponse(data);
      
      console.log('Orders fetched successfully:', data.items.length, 'of', data.total);
    } catch (err) {
      console.error('Failed to fetch orders:', err);
      
      if (err instanceof ApiError) {
        if (err.status === 401) {
          // Unauthorized - show error instead of redirecting
          setError('Authentication required. Please refresh the page and try again.');
          return;
        }
        setError(err.message);
      } else {
        setError('Failed to load orders');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchOrders();
  }, [router, fetchOrders]);

  // Refresh function for manual reload
  const refreshOrders = useCallback((params?: PaginationParams & OrderFilters) => {
    fetchOrders(params);
  }, [fetchOrders]);

  return {
    orders: ordersResponse.items,
    pagination: {
      total: ordersResponse.total,
      page: ordersResponse.page,
      size: ordersResponse.size,
      pages: ordersResponse.pages,
    },
    loading,
    error,
    refreshOrders,
    fetchOrders,
  };
}
