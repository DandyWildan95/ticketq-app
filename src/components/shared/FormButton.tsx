'use client';

interface FormButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit';
}

export default function FormButton({
  children,
  onClick,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  className = '',
  type = 'button'
}: FormButtonProps) {
  const baseClasses = 'font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    primary: 'bg-orange-accent text-white hover:bg-orange-600 focus:ring-orange-500',
    secondary: 'bg-primary-blue text-white hover:bg-primary-blue/90 focus:ring-primary-blue'
  };
  
  const sizeClasses = {
    small: 'px-3 py-2 text-sm md:text-base',
    medium: 'px-4 py-2 md:px-6 md:py-3 text-base md:text-lg',
    large: 'px-6 py-3 md:px-8 md:py-4 text-lg md:text-xl'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </button>
  );
}
