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
    <header className="bg-primary-blue w-full">
      {/* Top Header Bar */}
      <div className="h-16 md:h-[108px] flex items-center justify-between px-2 md:px-4">
        {/* Left side - Step indicator - Text removed but logic kept */}
        <div className="text-white text-lg md:text-2xl font-medium">
          {/* Step indicator text removed - logic preserved for future use */}
        </div>
        
        {/* Center - TiketQ Logo */}
        <div className="flex-1 flex justify-center">
          <div className="w-32 md:w-[254.55px] h-12 md:h-[86px] flex items-center justify-center">
            <Image 
              src="/assets/tiketq_logo.webp" 
              alt="TiketQ Logo" 
              width={254} 
              height={86} 
              priority
              className="h-auto max-h-12 md:max-h-[86px] w-auto drop-shadow-sm"
            />
          </div>
        </div>
        
        {/* Right side - Empty for balance */}
        <div className="w-32 md:w-[254.55px]"></div>
      </div>
      
      {/* Navigation Steps */}
      <div className="h-8 md:h-[40px] flex items-center justify-center">
        <Navigation currentStep={currentStep} />
      </div>
      
      {/* Timer Bar (only for payment steps) */}
      {showTimer && (
        <div className="h-12 md:h-[68px] bg-blue-opacity border border-gray-border flex items-center justify-center px-2">
          <div className="text-orange-accent text-lg md:text-3xl font-normal text-center">
            Selesaikan Pembayaran dalam {timerValue}
          </div>
        </div>
      )}
    </header>
  );
}
