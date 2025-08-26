'use client';

interface FormSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  required?: boolean;
  error?: boolean;
  className?: string;
}

export default function FormSelect({
  label,
  value,
  onChange,
  options,
  required = false,
  error = false,
  className = ''
}: FormSelectProps) {
  return (
    <div className={`mb-4 md:mb-6 ${className}`}>
      {/* Mobile: Stack vertically, Desktop: Side by side */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-6">
        <label className={`text-lg md:text-2xl lg:text-3xl font-semibold leading-tight md:leading-[47px] transition-colors duration-200 ${
          error ? 'text-red-500' : 'text-black'
        }`}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <div className="relative w-full md:w-[400px]">
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`
              w-full h-12 md:h-[60px] px-3 md:px-4 py-2 
              bg-white border-2 rounded-lg md:rounded-[10px]
              text-base md:text-xl lg:text-2xl font-semibold
              appearance-none cursor-pointer
              focus:outline-none transition-all duration-200
              ${error
                ? 'border-red-500 text-red-600 bg-red-50'
                : 'border-gray-border text-black focus:border-primary-blue'
              }
            `}
          >
            <option value="">Pilih {label}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {error && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="w-5 h-5 md:w-6 md:h-6 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs md:text-sm font-bold">!</span>
              </div>
            </div>
          )}
          {/* Custom dropdown arrow */}
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
            <svg className="w-5 h-5 md:w-6 md:h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
