/**
 * Utility functions for formatting data display
 * Extracted from transaction page for reusability across the app
 */

/**
 * Format currency in IDR with Indonesian locale
 * @param amount - The amount to format
 * @param currency - Currency code (defaults to IDR)
 */
export const formatCurrency = (amount: number, currency: string = 'IDR') => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format date with Indonesian locale
 * @param dateString - ISO date string to format
 */
export const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleString('id-ID', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};
