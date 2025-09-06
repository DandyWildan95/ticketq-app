import { useState, useEffect } from 'react';
import { OrderFilters } from '@/lib/api';

interface FilterOptions {
  statuses: string[];
  serviceTypes: string[];
}

interface OrderFiltersProps {
  filters: OrderFilters;
  onFiltersChange: (filters: OrderFilters) => void;
  onClear: () => void;
  loading?: boolean;
  filterOptions?: FilterOptions;
}

/**
 * Orders filtering component with status, service type, email, and order number filters
 * Uses dynamic filter options when available, falls back to static options
 */
export default function OrderFiltersComponent({
  filters,
  onFiltersChange,
  onClear,
  loading = false,
  filterOptions,
}: OrderFiltersProps) {
  const [localFilters, setLocalFilters] = useState<OrderFilters>(filters);

  // Update local state when external filters change
  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleFilterChange = (key: keyof OrderFilters, value: string) => {
    const newFilters = {
      ...localFilters,
      [key]: value || undefined, // Remove empty strings
    };
    setLocalFilters(newFilters);
  };

  const handleApplyFilters = () => {
    // Remove empty values before applying
    const cleanFilters = Object.fromEntries(
      Object.entries(localFilters).filter(([_, value]) => value && value.trim() !== '')
    );
    onFiltersChange(cleanFilters);
  };

  const handleClearFilters = () => {
    setLocalFilters({});
    onClear();
  };

  const hasActiveFilters = Object.values(filters).some(value => value && value.trim() !== '');
  const hasChanges = JSON.stringify(localFilters) !== JSON.stringify(filters);

  // Use dynamic options when available, fall back to static options
  const statusOptions = filterOptions?.statuses || ['DRAFT', 'CONFIRMED', 'PAID', 'CANCELLED', 'COMPLETED'];
  const serviceTypeOptions = filterOptions?.serviceTypes || ['FLIGHTS', 'HOTELS', 'FERRIES', 'PPOB'];

  return (
    <div className="bg-white p-4 border-b border-gray-200">
      <div className="flex flex-wrap items-end gap-4">
        {/* Status Filter */}
        <div className="flex flex-col">
          <label htmlFor="status" className="text-sm font-medium text-gray-700 mb-1">
            Status
          </label>
          <select
            id="status"
            value={localFilters.status || ''}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            disabled={loading}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
          >
            <option value="">All Statuses</option>
            {statusOptions.map(status => (
              <option key={status} value={status}>
                {status.charAt(0) + status.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Service Type Filter */}
        <div className="flex flex-col">
          <label htmlFor="service_type" className="text-sm font-medium text-gray-700 mb-1">
            Service Type
          </label>
          <select
            id="service_type"
            value={localFilters.service_type || ''}
            onChange={(e) => handleFilterChange('service_type', e.target.value)}
            disabled={loading}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
          >
            <option value="">All Services</option>
            {serviceTypeOptions.map(serviceType => (
              <option key={serviceType} value={serviceType}>
                {serviceType.charAt(0) + serviceType.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Email Filter */}
        <div className="flex flex-col">
          <label htmlFor="email" className="text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Filter by email..."
            value={localFilters.email || ''}
            onChange={(e) => handleFilterChange('email', e.target.value)}
            disabled={loading}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
          />
        </div>

        {/* Order Number Filter */}
        <div className="flex flex-col">
          <label htmlFor="order_number" className="text-sm font-medium text-gray-700 mb-1">
            Order Number
          </label>
          <input
            id="order_number"
            type="text"
            placeholder="Filter by order number..."
            value={localFilters.order_number || ''}
            onChange={(e) => handleFilterChange('order_number', e.target.value)}
            disabled={loading}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col">
          <div className="flex space-x-2">
            <button
              onClick={handleApplyFilters}
              disabled={loading || !hasChanges}
              className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-1"
            >
              {loading && (
                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              )}
              <span>Apply Filters</span>
            </button>
            
            {hasActiveFilters && (
              <button
                onClick={handleClearFilters}
                disabled={loading}
                className="bg-gray-600 text-white px-4 py-2 rounded-md text-sm hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="text-sm text-gray-600">Active filters:</span>
          {Object.entries(filters).map(([key, value]) => 
            value ? (
              <span
                key={key}
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
              >
                {key.replace('_', ' ')}: {value}
                <button
                  onClick={() => {
                    const newFilters = { ...filters };
                    delete newFilters[key as keyof OrderFilters];
                    onFiltersChange(newFilters);
                  }}
                  className="ml-1 text-blue-600 hover:text-blue-800"
                >
                  ×
                </button>
              </span>
            ) : null
          )}
        </div>
      )}

      {/* Client-side Filtering Info */}
      <div className="mt-2 text-xs text-gray-500">
        <span>✨ Filters are applied instantly on the client-side for better performance</span>
      </div>
    </div>
  );
}
