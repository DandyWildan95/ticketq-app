import { Order, OrderFilters } from '@/lib/api';

/**
 * Client-side filtering utility for orders
 * Filters orders based on status, service type, email, and order number
 */
export function filterOrders(orders: Order[], filters: OrderFilters): Order[] {
  return orders.filter(order => {
    // Filter by status
    if (filters.status && order.status !== filters.status) {
      return false;
    }

    // Filter by service type
    if (filters.service_type && order.service_type !== filters.service_type) {
      return false;
    }

    // Filter by email (case-insensitive partial match)
    if (filters.email) {
      const emailMatch = order.email?.toLowerCase().includes(filters.email.toLowerCase());
      if (!emailMatch) {
        return false;
      }
    }

    // Filter by order number (case-insensitive partial match)
    if (filters.order_number) {
      const orderNumberMatch = order.order_number?.toLowerCase().includes(filters.order_number.toLowerCase());
      if (!orderNumberMatch) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Apply pagination to filtered results
 * Returns the subset of orders for the current page
 */
export function paginateOrders(orders: Order[], page: number, pageSize: number) {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  
  return {
    items: orders.slice(start, end),
    total: orders.length,
    page,
    size: pageSize,
    pages: Math.ceil(orders.length / pageSize),
  };
}

/**
 * Get unique values for filter dropdowns
 */
export function getFilterOptions(orders: Order[]) {
  const statuses = [...new Set(orders.map(order => order.status).filter(Boolean))];
  const serviceTypes = [...new Set(orders.map(order => order.service_type).filter(Boolean))];
  
  return {
    statuses: statuses.sort(),
    serviceTypes: serviceTypes.sort(),
  };
}
