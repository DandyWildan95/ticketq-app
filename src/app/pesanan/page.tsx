'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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
import { OrderTable, OrderDetail, OrderStatsSummary, OrderFilters, AdminUpdateOrderForm } from '@/components/orders';
import AuthStatus from '@/components/auth/AuthStatus';
import { useOrders } from '@/hooks/useOrders';
import { useOrder } from '@/hooks/useOrder';
import { useUser } from '@/lib/useUser';
import { authApi, Order, OrderFilters as OrderFiltersType, UpdateOrderRequest, orderApi, ApiError } from '@/lib/api';

export default function OrdersPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  // Check authentication first before rendering any components that use auth hooks
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { authenticated } = await authApi.verifyAuth();
        
        if (!authenticated) {
          router.push('/login');
          return;
        }
        
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Auth check failed:', error);
        router.push('/login');
      }
    };

    checkAuth();
  }, [router]);

  // Show loading while checking authentication
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <svg className="animate-spin h-8 w-8 text-primary-blue" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="text-gray-600">Checking authentication...</span>
        </div>
      </div>
    );
  }

  // If not authenticated, don't render anything (user will be redirected)
  if (!isAuthenticated) {
    return null;
  }

  // Only render the authenticated content when auth is confirmed
  return <AuthenticatedOrdersPage />;
}

// Separate component that only renders after authentication is verified
function AuthenticatedOrdersPage() {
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
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [orderToUpdate, setOrderToUpdate] = useState<Order | null>(null);
  const [updateError, setUpdateError] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);
  const [showUpdateSuccessNotification, setShowUpdateSuccessNotification] = useState(false);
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

  // Handle order update request (Admin only)
  const handleUpdateRequest = (order: Order) => {
    // Close the detail modal first so the update modal can be seen
    setShowDetailModal(false);
    clearOrder();
    
    // Then show the update modal
    setOrderToUpdate(order);
    setShowUpdateModal(true);
    setUpdateError(null);
  };

  // Handle order update confirmation
  const handleUpdateConfirm = async (updateData: UpdateOrderRequest) => {
    if (!orderToUpdate) return;

    try {
      setUpdating(true);
      setUpdateError(null);
      
      const updatedOrder = await orderApi.updateOrder(orderToUpdate.id, updateData);
      
      // Update the selected order if it's the one being updated
      if (selectedOrder && selectedOrder.id === orderToUpdate.id) {
        await fetchOrder(orderToUpdate.id);
      }
      
      setShowUpdateModal(false);
      setOrderToUpdate(null);
      setShowUpdateSuccessNotification(true);
      
      // Refresh the orders list to reflect changes
      handleFetchOrders();
      
      console.log('Order updated successfully:', updatedOrder.order_number);
    } catch (err) {
      console.error('Order update failed:', err);
      if (err instanceof ApiError) {
        setUpdateError(err.message);
      } else if (err instanceof Error) {
        setUpdateError(err.message);
      } else {
        setUpdateError('Failed to update order');
      }
    } finally {
      setUpdating(false);
    }
  };

  // Handle update modal close
  const handleUpdateModalClose = () => {
    setShowUpdateModal(false);
    setOrderToUpdate(null);
    setUpdateError(null);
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
            onUpdate={handleUpdateRequest}
            currentUserRole={user?.role}
          />
        ) : null}
      </Modal>

      {/* Admin Update Order Modal */}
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
        {orderToUpdate && (
          <AdminUpdateOrderForm
            order={orderToUpdate}
            onUpdate={handleUpdateConfirm}
            onCancel={handleUpdateModalClose}
            loading={updating}
          />
        )}
      </Modal>

      {/* Update Success Notification */}
      {showUpdateSuccessNotification && (
        <div className="fixed inset-0 flex items-end justify-center px-4 py-6 pointer-events-none sm:p-6 sm:items-start sm:justify-end z-50">
          <div className="max-w-sm w-full bg-white shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden">
            <div className="p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="h-6 w-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-3 w-0 flex-1 pt-0.5">
                  <p className="text-sm font-medium text-gray-900">
                    Pesanan Berhasil Diupdate
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Status pesanan telah berhasil diperbarui.
                  </p>
                </div>
                <div className="ml-4 flex-shrink-0 flex">
                  <button
                    className="bg-white rounded-md inline-flex text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    onClick={() => setShowUpdateSuccessNotification(false)}
                  >
                    <span className="sr-only">Close</span>
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
