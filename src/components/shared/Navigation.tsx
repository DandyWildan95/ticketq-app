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
    <div className="w-full max-w-4xl mx-auto px-2 md:px-4">
      {/* Step Labels */}
      <div className="flex justify-center items-center space-x-2 md:space-x-8 text-white">
        {navigationSteps.map((step, index) => {
          const status = getStepStatus(step.id);
          const isActive = status === 'active';
          const isCompleted = status === 'completed';
          
          return (
            <div key={step.id} className="flex flex-col items-center">
              <span 
                className={`text-sm md:text-xl lg:text-2xl font-normal leading-tight md:leading-[40px] text-center ${
                  isActive ? 'text-orange-accent' : 'text-white'
                }`}
              >
                {step.label}
              </span>
              {index < navigationSteps.length - 1 && (
                <span className="text-white mx-1 md:mx-2 text-xs md:text-base">-</span>
              )}
            </div>
          );
        })}
      </div>
      
      {/* Active Step Indicator */}
      <div className="flex justify-center mt-2 md:mt-4">
        <div 
          className="h-1 bg-orange-accent transition-all duration-300"
          style={{
            width: '150px',
            transform: `translateX(${getActiveStepOffset(currentStep)}px)`
          }}
        />
      </div>
    </div>
  );
}

function getActiveStepOffset(currentStep: string): number {
  const stepIndex = navigationSteps.findIndex(step => step.id === currentStep);
  // Calculate offset based on step position
  // This is a simplified calculation - you may need to adjust based on actual layout
  return stepIndex * 50; // Reduced offset for mobile
}
