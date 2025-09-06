import { useState, useEffect, useRef } from 'react';
import { useDebounce } from '@/hooks/useDebounce';

interface TransactionSearchProps {
  onSearch: (id: number | null) => void;
  loading?: boolean;
  error?: string | null;
  onClear: () => void;
}

/**
 * Transaction search component with debounced input
 * Allows users to search for transactions by ID
 */
export default function TransactionSearch({ 
  onSearch, 
  loading = false, 
  error = null,
  onClear 
}: TransactionSearchProps) {
  const [searchInput, setSearchInput] = useState('');
  const lastSearchValue = useRef<string>('');
  
  // Debounce the search input to avoid excessive API calls
  const debouncedSearchInput = useDebounce(searchInput, 500);

  // Trigger search when debounced value changes
  useEffect(() => {
    // Only perform search if the value actually changed
    if (debouncedSearchInput !== lastSearchValue.current) {
      lastSearchValue.current = debouncedSearchInput;
      
      if (debouncedSearchInput.trim() === '') {
        onSearch(null);
      } else {
        const id = parseInt(debouncedSearchInput.trim());
        if (!isNaN(id) && id > 0) {
          onSearch(id);
        } else {
          onSearch(null);
        }
      }
    }
  }, [debouncedSearchInput]); // Remove onSearch from dependencies to prevent loops

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Only allow numbers
    if (value === '' || /^\d+$/.test(value)) {
      setSearchInput(value);
    }
  };

  const handleClear = () => {
    setSearchInput('');
    lastSearchValue.current = ''; // Reset the ref to allow empty search
    onClear();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      handleClear();
    }
  };

  return (
    <div className="bg-white border border-gray-300 rounded-lg p-4 mb-6">
      <div className="flex items-center space-x-4">
        <div className="flex-1">
          <label htmlFor="transaction-search" className="block text-sm font-medium text-gray-700 mb-2">
            Cari Transaksi berdasarkan ID
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              id="transaction-search"
              value={searchInput}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Masukkan ID transaksi (contoh: 2)"
              className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              disabled={loading}
            />
            {(searchInput || loading) && (
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                {loading ? (
                  <svg className="animate-spin h-5 w-5 text-primary-blue" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                ) : (
                  <button
                    onClick={handleClear}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                    title="Clear search"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            )}
          </div>
          {error && (
            <p className="mt-2 text-sm text-red-600 flex items-center">
              <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              {error}
            </p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Ketik ID transaksi untuk mencari secara otomatis. Tekan Escape untuk membersihkan pencarian.
          </p>
        </div>
      </div>
    </div>
  );
}
