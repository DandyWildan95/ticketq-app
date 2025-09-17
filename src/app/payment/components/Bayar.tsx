'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/lib/AppContext';
import { PaymentMethod } from '@/types';

export default function Bayar() {
  const router = useRouter();
  const { state, dispatch } = useAppContext();
  const { bookerData, travelerData, flightDetails, priceBreakdown } = state;
  
  const [selectedTab, setSelectedTab] = useState<'bank-transfer' | 'dana'>('bank-transfer');
  const [selectedBank, setSelectedBank] = useState<'BCA' | 'Mandiri' | 'BNI'>('BCA');
  const [countdown, setCountdown] = useState<number>(600); // 10 minutes in seconds
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  // Format countdown time as MM:SS
  const formatCountdown = () => {
    const minutes = Math.floor(countdown / 60);
    const seconds = countdown % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };
  
  // Countdown timer effect
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);
  
  // Format currency
  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('id-ID');
  };
  
  const handleVerifyPayment = () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // For testing: Simulate successful payment verification
      setTimeout(() => {
        setIsLoading(false);
        // Update payment status in context
        dispatch({ type: 'SET_PAYMENT_VERIFIED', payload: true });
        // Navigate to e-ticket step
        dispatch({ type: 'SET_CURRENT_STEP', payload: 'pembayaran-6' });
      }, 1500);
    } catch (err) {
      setIsLoading(false);
      setError('An error occurred during payment verification.');
    }
  }
  
  return (
    <div className="max-w-4xl mx-auto bg-white">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold text-gray-800">Pesan - Review - <span className="text-blue-600">Pembayaran</span> - E-Tiket</h1>
      </div>
      
      {/* Countdown Timer */}
      <div className="bg-orange-100 text-orange-800 text-center py-2 mb-4">
        <p>Selesaikan Pembayaran dalam {formatCountdown()}</p>
      </div>
      
      <div className="flex flex-col md:flex-row">
        {/* Payment Methods */}
        <div className="w-full md:w-1/3 bg-gray-100 p-4">
          <h2 className="text-lg font-semibold mb-4">Metode Pembayaran</h2>
          
          <div className="flex mb-4">
            <button 
              className={`flex-1 py-2 ${selectedTab === 'bank-transfer' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
              onClick={() => setSelectedTab('bank-transfer')}
            >
              Bank Transfer
            </button>
            <button 
              className={`flex-1 py-2 ${selectedTab === 'dana' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
              onClick={() => setSelectedTab('dana')}
            >
              DANA
            </button>
          </div>
          
          {selectedTab === 'bank-transfer' && (
            <div>
              <div className="mb-4">
                <div 
                  className={`p-3 border mb-2 flex items-center ${selectedBank === 'BCA' ? 'border-blue-600' : 'border-gray-300'}`}
                  onClick={() => setSelectedBank('BCA')}
                >
                  <div className="w-6 h-6 mr-2 flex items-center justify-center border border-gray-400 rounded-full">
                    {selectedBank === 'BCA' && <div className="w-4 h-4 bg-blue-600 rounded-full"></div>}
                  </div>
                  <span>Bank BCA</span>
                </div>
                
                <div 
                  className={`p-3 border mb-2 flex items-center ${selectedBank === 'Mandiri' ? 'border-blue-600' : 'border-gray-300'}`}
                  onClick={() => setSelectedBank('Mandiri')}
                >
                  <div className="w-6 h-6 mr-2 flex items-center justify-center border border-gray-400 rounded-full">
                    {selectedBank === 'Mandiri' && <div className="w-4 h-4 bg-blue-600 rounded-full"></div>}
                  </div>
                  <span>Bank Mandiri</span>
                </div>
                
                <div 
                  className={`p-3 border mb-2 flex items-center ${selectedBank === 'BNI' ? 'border-blue-600' : 'border-gray-300'}`}
                  onClick={() => setSelectedBank('BNI')}
                >
                  <div className="w-6 h-6 mr-2 flex items-center justify-center border border-gray-400 rounded-full">
                    {selectedBank === 'BNI' && <div className="w-4 h-4 bg-blue-600 rounded-full"></div>}
                  </div>
                  <span>Bank BNI</span>
                </div>
              </div>
            </div>
          )}
          
          {selectedTab === 'dana' && (
            <div className="p-4 border border-gray-300">
              <p>Pembayaran melalui DANA</p>
            </div>
          )}
        </div>
        
        {/* Payment Details */}
        <div className="w-full md:w-2/3 p-4">
          <h2 className="text-lg font-semibold mb-4">Detail Pembayaran</h2>
          
          <div className="border border-gray-300 p-4 mb-4">
            <h3 className="font-semibold mb-2">Ringkasan Harga</h3>
            <div className="flex justify-between mb-2">
              <span>Tiket Pesawat</span>
              <span>Rp {formatCurrency(priceBreakdown.flightTicket)}</span>
            </div>
            {priceBreakdown.travelInsurance > 0 && (
              <div className="flex justify-between mb-2">
                <span>Asuransi Perjalanan</span>
                <span>Rp {formatCurrency(priceBreakdown.travelInsurance)}</span>
              </div>
            )}
            {(priceBreakdown.serviceFee ?? 0) > 0 && (
              <div className="flex justify-between mb-2">
                <span>Biaya Layanan</span>
                <span>Rp {formatCurrency(priceBreakdown.serviceFee || 0)}</span>
              </div>
            )}
            <div className="border-t border-gray-300 mt-2 pt-2 flex justify-between font-semibold">
              <span>Total</span>
              <span>Rp {formatCurrency(priceBreakdown.totalPrice)}</span>
            </div>
          </div>
          
          {/* Virtual Account Info */}
          {selectedTab === 'bank-transfer' && (
            <div className="border border-gray-300 p-4 mb-4">
              <h3 className="font-semibold mb-2">Nomor Virtual Account {selectedBank}</h3>
              <div className="bg-gray-100 p-3 text-center mb-2">
                <span className="font-mono text-xl">8277 0010 1234 5678</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">Pembayaran akan diverifikasi otomatis oleh sistem</p>
            </div>
          )}
          
          {/* Payment Button */}
          <button
            className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold"
            onClick={handleVerifyPayment}
            disabled={isLoading}
          >
            {isLoading ? 'Memproses...' : 'Saya Sudah Bayar'}
          </button>
          
          {error && (
            <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-md">
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}