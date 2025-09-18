import { useState, useCallback } from 'react';
import { orderApi, Order, ApiError } from '@/lib/api';

/**
 * Custom hook for public order tracking (no authentication required)
 * Allows tracking orders by order number
 */
export function usePublicOrderTracking() {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch order by order number
  const trackOrder = useCallback(async (orderNumber: string) => {
    if (!orderNumber || orderNumber.trim() === '') {
      setError('Order number is required');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setOrder(null);
      
      const orderData = await orderApi.getPublicOrder(orderNumber.trim());
      setOrder(orderData);
      
      console.log('Order tracked successfully:', orderNumber);
    } catch (err) {
      console.error('Order tracking failed:', err);
      
      if (err instanceof ApiError) {
        setError(err.message);
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to track order');
      }
      setOrder(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Clear order data
  const clearOrder = useCallback(() => {
    setOrder(null);
    setError(null);
  }, []);

  return {
    order,
    loading,
    error,
    trackOrder,
    clearOrder,
  };
}
