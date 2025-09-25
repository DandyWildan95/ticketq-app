'use client';

import Navigation from './Navigation';
import Image from 'next/image';

interface HeaderProps {
  currentStep: string;
  showTimer?: boolean;
  timerValue?: string;
}

export default function Header({ currentStep, showTimer = false, timerValue = "00:59:45" }: HeaderProps) {
  return (
    <header className="w-full">
      {/* Top Header Bar with Blue Background */}
      <div className="bg-primary-blue h-10 md:h-12 flex items-center justify-center px-2 md:px-4 relative">
        {/* TiketQ Logo - Absolutely centered */}
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-24 md:w-32 h-8 md:h-10 flex items-center justify-center">
            <Image 
              src="/assets/tiketq_logo.webp" 
              alt="TiketQ Logo" 
              width={128} 
              height={40} 
              priority
              className="h-auto max-h-8 md:max-h-10 w-auto drop-shadow-sm"
            />
          </div>
        </div>
      </div>
      
      {/* Navigation Steps - Grey Background */}
      <div className="bg-gray-300 h-10 md:h-[40px] flex items-center justify-center mt-2 md:mt-5 overflow-x-auto">
        <Navigation currentStep={currentStep} />
      </div>
      
      {/* Timer Bar (only for payment steps) */}
      {showTimer && (
        <div className="h-12 md:h-[68px] bg-blue-opacity border border-gray-border flex items-center justify-center px-2">
          <div className="text-orange-accent text-base sm:text-lg md:text-3xl font-normal text-center">
            Selesaikan Pembayaran dalam {timerValue}
          </div>
        </div>
      )}
    </header>
  );
}
