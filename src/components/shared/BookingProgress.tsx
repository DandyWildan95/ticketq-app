'use client';

import React from 'react';

interface BookingProgressProps {
  currentStep: number;
  totalSteps?: number;
}

const BookingProgress: React.FC<BookingProgressProps> = ({ currentStep, totalSteps = 4 }) => {
  const steps = [
    { number: 1, label: 'Pesan', active: currentStep >= 1 },
    { number: 2, label: 'Review', active: currentStep >= 2 },
    { number: 3, label: 'Pembayaran', active: currentStep >= 3 },
    { number: 4, label: 'E-Tiket', active: currentStep >= 4 }
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-6">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <React.Fragment key={step.number}>
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 shadow-sm ${
                  step.active
                    ? currentStep === step.number
                      ? 'bg-orange-500 text-white shadow-lg scale-110'
                      : currentStep > step.number
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {currentStep > step.number ? '✓' : step.number}
              </div>
              <span
                className={`mt-2 text-xs font-medium transition-colors ${
                  step.active
                    ? currentStep === step.number
                      ? 'text-orange-600'
                      : currentStep > step.number
                      ? 'text-blue-600'
                      : 'text-gray-500'
                    : 'text-gray-500'
                }`}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-4 transition-colors ${
                  currentStep > step.number ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default BookingProgress;