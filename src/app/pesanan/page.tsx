'use client';

import { useState, useCallback, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import {
  LoadingState,
  ErrorState,
  EmptyState,
  PageHeader,
  RefreshButton,
  Modal,
  Pagination,
} from '@/components/shared';
import { OrderTable, OrderDetail, OrderStatsSummary, OrderFilters } from '@/components/orders';
import AuthStatus from '@/components/auth/AuthStatus';
import { useOrders } from '@/hooks/useOrders';
import { useOrder } from '@/hooks/useOrder';
import { useUser } from '@/lib/useUser';
import { Order, OrderFilters as OrderFiltersType } from '@/lib/api';

export default function OrdersPage() {
  const { user, loading: userLoading } = useUser();
  const { 
    orders, 
    pagination: ordersPagination, 
    loading, 
    error, 
    fetchOrders,
    filterOptions,
    allOrdersCount,
    hasMoreData 
  } = useOrders();
  const { 
    order: selectedOrder, 
    loading: orderLoading, 
    error: orderError,
    fetchOrder,
    clearOrder 
  } = useOrder();
  
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [filters, setFilters] = useState<OrderFiltersType>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Fetch orders when pagination or filters change
  const handleFetchOrders = useCallback(() => {
    const params = {
      skip: (currentPage - 1) * pageSize,
      limit: pageSize,
      ...filters,
    };
    fetchOrders(params);
  }, [fetchOrders, currentPage, pageSize, filters]);

  // Trigger fetch when pagination or filters change
  useEffect(() => {
    handleFetchOrders();
  }, [handleFetchOrders]);

  // Handle pagination changes
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (itemsPerPage: number) => {
    setPageSize(itemsPerPage);
    setCurrentPage(1); // Reset to first page when changing page size
  };

  // Handle filter changes
  const handleFiltersChange = (newFilters: OrderFiltersType) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handleClearFilters = () => {
    setFilters({});
    setCurrentPage(1);
  };

  // Handle order row click to view details
  const handleOrderClick = async (order: Order) => {
    try {
      await fetchOrder(order.id);
      setShowDetailModal(true);
    } catch (err) {
      console.error('Failed to fetch order details:', err);
      // Error is handled by the useOrder hook
    }
  };

  // Handle detail modal close
  const handleDetailModalClose = () => {
    setShowDetailModal(false);
    clearOrder();
  };

  // Manual refresh
  const handleRefresh = () => {
    handleFetchOrders();
  };

  // Loading state - show loading if either user or orders are loading
  if (loading || userLoading) {
    return (
      <DashboardLayout>
        <LoadingState message="Memuat pesanan..." />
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
      <RefreshButton 
        onRefresh={handleRefresh}
        loading={loading}
      />
    </div>
  );

  const hasActiveFilters = Object.values(filters).some(value => value && value.trim() !== '');

  return (
    <DashboardLayout>
      <div className="bg-white rounded-lg shadow-sm">
        {/* Page Header */}
        <PageHeader 
          title="Daftar Pesanan"
          subtitle={
            hasActiveFilters 
              ? `${ordersPagination.total} pesanan ditemukan (filtered from ${allOrdersCount} total)`
              : `Total ${ordersPagination.total} pesanan ${hasMoreData ? `(${allOrdersCount} loaded, loading more...)` : ''}`
          }
          actionButton={headerActions}
        />

        {/* Authentication Status (for debugging) */}
        <div className="p-6 pb-0">
          <AuthStatus />
        </div>

        {/* Filters */}
        <OrderFilters
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onClear={handleClearFilters}
          loading={loading}
          filterOptions={filterOptions}
        />

        {/* Orders Content */}
        {ordersPagination.total === 0 ? (
          <EmptyState 
            title={hasActiveFilters ? "Tidak Ada Pesanan Ditemukan" : "Tidak Ada Pesanan"}
            description={
              hasActiveFilters 
                ? "Tidak ada pesanan yang sesuai dengan filter yang dipilih."
                : "Belum ada pesanan yang tercatat dalam sistem."
            }
          />
        ) : (
          <>
            <OrderTable 
              orders={orders} 
              onOrderClick={handleOrderClick}
            />
            
            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={ordersPagination.pages}
              totalItems={ordersPagination.total}
              itemsPerPage={pageSize}
              onPageChange={handlePageChange}
              onItemsPerPageChange={handleItemsPerPageChange}
              loading={loading}
            />
            
            {/* Statistics - only show for current page or when not filtering */}
            {!hasActiveFilters && (
              <OrderStatsSummary orders={orders} />
            )}
          </>
        )}
      </div>

      {/* Order Detail Modal */}
      <Modal
        isOpen={showDetailModal}
        onClose={handleDetailModalClose}
        size="2xl"
      >
        {orderLoading ? (
          <div className="p-6">
            <LoadingState message="Memuat detail pesanan..." />
          </div>
        ) : orderError ? (
          <div className="p-6">
            <ErrorState 
              message={orderError} 
              onRetry={() => selectedOrder && fetchOrder(selectedOrder.id)} 
            />
          </div>
        ) : selectedOrder ? (
          <OrderDetail 
            order={selectedOrder}
            onClose={handleDetailModalClose}
          />
        ) : null}
      </Modal>
    </DashboardLayout>
  );
}
