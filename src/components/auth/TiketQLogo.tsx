'use client';

import Image from 'next/image';

interface TiketQLogoProps {
  variant?: 'full' | 'compact';
  className?: string;
}

export default function TiketQLogo({ variant = 'full', className = '' }: TiketQLogoProps) {
  if (variant === 'compact') {
    return (
      <div className={`flex items-center justify-center bg-primary-blue p-4 rounded-lg ${className}`}>
        <Image 
          src="/assets/tiketq_logo.webp" 
          alt="TiketQ Logo" 
          width={120} 
          height={40} 
          priority
          className="h-auto"
        />
      </div>
    );
  }

  return (
    <div className={`text-center ${className}`}>
      {/* Large TiketQ Logo */}
      <div className="flex items-center justify-center mb-4">
        <div className="text-white">
          <Image 
            src="/assets/tiketq_logo.webp" 
            alt="TiketQ Logo" 
            width={400} 
            height={120} 
            priority
            className="h-auto"
          />
        </div>
      </div>
    </div>
  );
}
