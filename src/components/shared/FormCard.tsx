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
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-black leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg md:text-2xl lg:text-4xl font-semibold text-black mt-2 md:mt-3">
              {subtitle}
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
