interface RefreshButtonProps {
  onRefresh: () => void;
  label?: string;
  loading?: boolean;
}

/**
 * Reusable refresh button component with loading state
 * Used for refreshing data across different pages
 */
export default function RefreshButton({ 
  onRefresh, 
  label = "Refresh",
  loading = false 
}: RefreshButtonProps) {
  return (
    <button
      onClick={onRefresh}
      disabled={loading}
      className="bg-primary-blue text-white px-4 py-2 rounded-lg hover:bg-primary-blue/90 transition-colors flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <svg 
        className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" 
        />
      </svg>
      <span>{label}</span>
    </button>
  );
}
