'use client';

import { PaymentMethod } from '@/types';

interface PaymentSidebarProps {
  selectedMethod: PaymentMethod;
  onMethodChange: (method: PaymentMethod) => void;
}

export default function PaymentSidebar({ selectedMethod, onMethodChange }: PaymentSidebarProps) {
  return (
    <div className="bg-primary-blue p-4 md:p-6 min-h-screen md:min-h-0">
      <h3 className="text-xl md:text-3xl lg:text-5xl font-bold text-white mb-6 md:mb-8">
        Metode Pembayaran
      </h3>
      
      <div className="space-y-4 md:space-y-6">
        {/* Bank Transfer Option */}
        <div 
          className={`p-4 md:p-6 rounded-lg cursor-pointer transition-all duration-200 ${
            selectedMethod.type === 'bank-transfer' 
              ? 'bg-white text-primary-blue' 
              : 'bg-transparent text-white border-2 border-white'
          }`}
          onClick={() => onMethodChange({ type: 'bank-transfer' })}
        >
          <h4 className="text-lg md:text-2xl lg:text-4xl font-semibold mb-2 md:mb-3">
            Bank Transfer
          </h4>
          <p className="text-sm md:text-base lg:text-lg opacity-80">
            Transfer dari rekening bank Anda
          </p>
        </div>
        
        {/* Dana Option */}
        <div 
          className={`p-4 md:p-6 rounded-lg cursor-pointer transition-all duration-200 ${
            selectedMethod.type === 'dana' 
              ? 'bg-white text-primary-blue' 
              : 'bg-transparent text-white border-2 border-white'
          }`}
          onClick={() => onMethodChange({ type: 'dana' })}
        >
          <h4 className="text-lg md:text-2xl lg:text-4xl font-semibold mb-2 md:mb-3">
            Dana
          </h4>
          <p className="text-sm md:text-base lg:text-lg opacity-80">
            Bayar menggunakan aplikasi Dana
          </p>
        </div>
      </div>
    </div>
  );
}
