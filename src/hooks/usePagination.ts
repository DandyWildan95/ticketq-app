import { useState, useCallback } from 'react';

export interface PaginationState {
  page: number;
  size: number;
  total: number;
  pages: number;
}

export interface UsePaginationReturn {
  pagination: PaginationState;
  setPage: (page: number) => void;
  setSize: (size: number) => void;
  setPagination: (pagination: Partial<PaginationState>) => void;
  getSkip: () => number;
  getLimit: () => number;
  canGoNext: boolean;
  canGoPrevious: boolean;
  goNext: () => void;
  goPrevious: () => void;
  goFirst: () => void;
  goLast: () => void;
}

/**
 * Custom hook for managing pagination state and navigation
 */
export function usePagination(initialSize: number = 10): UsePaginationReturn {
  const [pagination, setPaginationState] = useState<PaginationState>({
    page: 1,
    size: initialSize,
    total: 0,
    pages: 0,
  });

  const setPage = useCallback((page: number) => {
    setPaginationState(prev => ({
      ...prev,
      page: Math.max(1, Math.min(page, prev.pages || 1)),
    }));
  }, []);

  const setSize = useCallback((size: number) => {
    setPaginationState(prev => ({
      ...prev,
      size: Math.max(1, size),
      page: 1, // Reset to first page when changing size
    }));
  }, []);

  const setPagination = useCallback((newPagination: Partial<PaginationState>) => {
    setPaginationState(prev => ({
      ...prev,
      ...newPagination,
    }));
  }, []);

  const getSkip = useCallback(() => {
    return (pagination.page - 1) * pagination.size;
  }, [pagination.page, pagination.size]);

  const getLimit = useCallback(() => {
    return pagination.size;
  }, [pagination.size]);

  const canGoNext = pagination.page < pagination.pages;
  const canGoPrevious = pagination.page > 1;

  const goNext = useCallback(() => {
    if (canGoNext) {
      setPage(pagination.page + 1);
    }
  }, [canGoNext, pagination.page, setPage]);

  const goPrevious = useCallback(() => {
    if (canGoPrevious) {
      setPage(pagination.page - 1);
    }
  }, [canGoPrevious, pagination.page, setPage]);

  const goFirst = useCallback(() => {
    setPage(1);
  }, [setPage]);

  const goLast = useCallback(() => {
    setPage(pagination.pages);
  }, [pagination.pages, setPage]);

  return {
    pagination,
    setPage,
    setSize,
    setPagination,
    getSkip,
    getLimit,
    canGoNext,
    canGoPrevious,
    goNext,
    goPrevious,
    goFirst,
    goLast,
  };
}
