interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  className?: string;
}

/**
 * Reusable error state component with retry functionality
 * Used across different pages that need error handling
 */
export default function ErrorState({ 
  title = "Gagal Memuat Data",
  message,
  onRetry,
  className = "min-h-[400px]"
}: ErrorStateProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className={`flex items-center justify-center ${className}`}>
        <div className="text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <svg 
              className="mx-auto h-12 w-12 text-red-400 mb-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" 
              />
            </svg>
            <h3 className="text-lg font-medium text-red-900 mb-2">{title}</h3>
            <p className="text-red-700">{message}</p>
            {onRetry && (
              <button
                onClick={onRetry}
                className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Coba Lagi
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
