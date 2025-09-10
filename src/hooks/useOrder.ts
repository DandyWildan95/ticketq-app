import { useState } from 'react';
import { orderApi, Order, ApiError } from '@/lib/api';

/**
 * Custom hook for managing single order data fetching and state
 */
export function useOrder() {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOrder = async (id: number): Promise<Order> => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await orderApi.getOrder(id);
      setOrder(data);
      
      console.log('Order fetched successfully:', data.order_number);
      return data;
    } catch (err) {
      console.error('Failed to fetch order:', err);
      
      if (err instanceof ApiError) {
        if (err.status === 401) {
          setError('Authentication required. Please refresh the page and try again.');
        } else if (err.status === 404) {
          setError('Order not found');
        } else {
          setError(err.message);
        }
      } else {
        setError('Failed to load order');
      }
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clearOrder = () => {
    setOrder(null);
    setError(null);
  };

  return {
    order,
    loading,
    error,
    fetchOrder,
    clearOrder,
  };
}
