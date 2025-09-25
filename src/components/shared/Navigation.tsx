'use client';

import { NavigationStep } from '@/types';

interface NavigationProps {
  currentStep: string;
}

const navigationSteps: NavigationStep[] = [
  { id: 'data-pemesanan', label: 'Pesan', isActive: false, isCompleted: false },
  { id: 'review', label: 'Review', isActive: false, isCompleted: false },
  { id: 'pembayaran-1', label: 'Pembayaran', isActive: false, isCompleted: false },
  { id: 'pembayaran-6', label: 'E-Tiket', isActive: false, isCompleted: false },
];

export default function Navigation({ currentStep }: NavigationProps) {
  const getStepStatus = (stepId: string) => {
    const stepIndex = navigationSteps.findIndex(step => step.id === stepId);
    const currentIndex = navigationSteps.findIndex(step => step.id === currentStep);
    
    if (stepId === currentStep) return 'active';
    if (stepIndex < currentIndex) return 'completed';
    return 'pending';
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-2 md:px-4 overflow-x-auto">
      {/* Step Labels */}
      <div className="flex justify-between md:justify-center items-baseline space-x-3 sm:space-x-4 md:space-x-8 text-black relative min-w-max">
        {navigationSteps.map((step, index) => {
          const status = getStepStatus(step.id);
          const isActive = status === 'active';
          const isCompleted = status === 'completed';
          
          return (
            <div key={step.id} className="flex items-center relative">
              {index > 0 && (
                <div className="hidden sm:block absolute h-[1px] bg-gray-400 w-8 sm:w-12 md:w-16 right-full top-1/2 -mr-2"></div>
              )}
              <span 
                className="text-xs sm:text-sm md:text-xl lg:text-2xl font-normal leading-tight md:leading-[40px] text-center relative text-black whitespace-nowrap"
              >
                {step.label}
                {/* Orange underline for active step */}
                {isActive && (
                  <div className="absolute -bottom-1 left-0 right-0 h-1 bg-orange-accent rounded-full"></div>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

