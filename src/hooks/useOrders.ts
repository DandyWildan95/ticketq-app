import { useEffect, useState, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { orderApi, OrdersResponse, OrderFilters, PaginationParams, ApiError, Order } from '@/lib/api';
import { filterOrders, paginateOrders, getFilterOptions } from '@/utils/orderFilters';

/**
 * Custom hook for managing orders data with client-side filtering and server-side pagination
 * Fetches all orders from backend (in chunks) and applies filters on the client side
 */
export function useOrders() {
  const router = useRouter();
  
  // All orders from backend (accumulated across multiple fetches)
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Backend pagination state (for fetching all data)
  const [backendFetching, setBackendFetching] = useState(false);
  const [backendPage, setBackendPage] = useState(1);
  const [backendPageSize] = useState(100); // Fetch larger chunks
  const [hasMoreData, setHasMoreData] = useState(true);
  
  // Client-side filtering and pagination state
  const [clientFilters, setClientFilters] = useState<OrderFilters>({});
  const [clientPage, setClientPage] = useState(1);
  const [clientPageSize, setClientPageSize] = useState(10);

  // Fetch orders from backend (accumulating all data)
  const fetchBackendOrders = useCallback(async (page: number = 1, append: boolean = false) => {
    try {
      if (!append) setLoading(true);
      else setBackendFetching(true);
      
      setError(null);
      
      const skip = (page - 1) * backendPageSize;
      const response = await orderApi.getOrders({
        skip,
        limit: backendPageSize,
      });
      
      if (append) {
        setAllOrders(prev => [...prev, ...response.items]);
      } else {
        setAllOrders(response.items);
      }
      
      // Check if there are more pages to fetch
      const totalFetched = append ? allOrders.length + response.items.length : response.items.length;
      setHasMoreData(totalFetched < response.total);
      
      console.log('Orders fetched:', response.items.length, 'Total loaded:', totalFetched, 'of', response.total);
      
    } catch (err) {
      console.error('Failed to fetch orders:', err);
      
      if (err instanceof ApiError) {
        if (err.status === 401) {
          setError('Authentication required. Please refresh the page and try again.');
          return;
        }
        setError(err.message);
      } else {
        setError('Failed to load orders');
      }
    } finally {
      setLoading(false);
      setBackendFetching(false);
    }
  }, [allOrders.length, backendPageSize]);

  // Fetch more orders from backend
  const fetchMoreOrders = useCallback(async () => {
    if (!hasMoreData || backendFetching) return;
    
    const nextPage = backendPage + 1;
    setBackendPage(nextPage);
    await fetchBackendOrders(nextPage, true);
  }, [hasMoreData, backendFetching, backendPage, fetchBackendOrders]);

  // Auto-fetch more data when needed
  useEffect(() => {
    if (hasMoreData && !backendFetching && allOrders.length > 0) {
      // If we have less than 2 pages worth of data, fetch more
      if (allOrders.length < backendPageSize * 2) {
        fetchMoreOrders();
      }
    }
  }, [allOrders.length, hasMoreData, backendFetching, backendPageSize, fetchMoreOrders]);

  // Apply client-side filtering
  const filteredOrders = useMemo(() => {
    return filterOrders(allOrders, clientFilters);
  }, [allOrders, clientFilters]);

  // Apply client-side pagination to filtered results
  const paginatedData = useMemo(() => {
    return paginateOrders(filteredOrders, clientPage, clientPageSize);
  }, [filteredOrders, clientPage, clientPageSize]);

  // Get filter options from all loaded orders
  const filterOptions = useMemo(() => {
    return getFilterOptions(allOrders);
  }, [allOrders]);

  // Initial fetch
  useEffect(() => {
    fetchBackendOrders();
  }, [router]);

  // Reset client pagination when filters change
  useEffect(() => {
    setClientPage(1);
  }, [clientFilters]);

  // Public API that mimics the old interface but uses client-side filtering
  const fetchOrders = useCallback(async (params?: PaginationParams & OrderFilters) => {
    if (params) {
      // Extract filters and pagination
      const { skip, limit, ...filters } = params;
      
      // Update client-side state
      setClientFilters(filters);
      if (skip !== undefined && limit !== undefined) {
        const page = Math.floor(skip / limit) + 1;
        setClientPage(page);
        setClientPageSize(limit);
      }
    }
    
    // Ensure we have enough data loaded
    if (hasMoreData && !backendFetching) {
      await fetchMoreOrders();
    }
  }, [hasMoreData, backendFetching, fetchMoreOrders]);

  // Refresh function - reload all data from scratch
  const refreshOrders = useCallback(async () => {
    setAllOrders([]);
    setBackendPage(1);
    setHasMoreData(true);
    await fetchBackendOrders(1, false);
  }, [fetchBackendOrders]);

  return {
    orders: paginatedData.items,
    pagination: {
      total: paginatedData.total,
      page: paginatedData.page,
      size: paginatedData.size,
      pages: paginatedData.pages,
    },
    loading: loading || backendFetching,
    error,
    refreshOrders,
    fetchOrders,
    // Additional data for debugging
    filterOptions,
    allOrdersCount: allOrders.length,
    hasMoreData,
  };
}
