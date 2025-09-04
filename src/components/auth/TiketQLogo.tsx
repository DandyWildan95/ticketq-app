'use client';

import Image from 'next/image';

interface TiketQLogoProps {
  variant?: 'full' | 'compact';
  className?: string;
}

export default function TiketQLogo({ variant = 'full', className = '' }: TiketQLogoProps) {
  if (variant === 'compact') {
    return (
      <div className={`flex items-center justify-center backdrop-blur-sm p-4 rounded-lg shadow-lg ${className}`} style={{backgroundColor: 'rgba(66, 103, 178, 0.9)'}}>
        <Image 
          src="/assets/tiketq_logo.webp" 
          alt="TiketQ Logo" 
          width={120} 
          height={40} 
          priority
          className="h-auto drop-shadow-sm"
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
            className="h-auto drop-shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}
