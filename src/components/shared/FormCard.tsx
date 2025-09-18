'use client';

interface FormCardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
}

export default function FormCard({ children, title, subtitle, className = '' }: FormCardProps) {
  return (
    <div className={`bg-white border border-black rounded-lg p-4 md:p-6 lg:p-8 ${className}`}>
      {title && (
        <div className="mb-4 md:mb-6">
          <h2 className="text-sm md:text-xl lg:text-2xl font-semibold text-black leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs md:text-lg lg:text-xl font-medium text-black mt-1 md:mt-2">
              {subtitle}
            </p>
          )}
          {/* Horizontal line under the title */}
          <div className="w-full h-0.5 bg-gray-500 mt-2 md:mt-3"></div>
        </div>
      )}
      {children}
    </div>
  );
}
