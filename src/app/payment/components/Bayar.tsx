'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/lib/AppContext';
import { PaymentMethod } from '@/types';
import { midtransService, MidtransPaymentResponse, MidtransPaymentRequest } from '@/lib/midtransService';

export default function Bayar() {
  const router = useRouter();
  const { state, dispatch } = useAppContext();
  const { bookerData, travelerData, flightDetails, priceBreakdown } = state;
  
  const [selectedTab, setSelectedTab] = useState<'bank-transfer' | 'dana'>('bank-transfer');
  const [selectedBank, setSelectedBank] = useState<'BCA' | 'Mandiri' | 'BNI'>('BCA');
  const [countdown, setCountdown] = useState<number>(600); // 10 minutes in seconds
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [paymentResponse, setPaymentResponse] = useState<MidtransPaymentResponse | null>(null);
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
  
  const handleVerifyPayment = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Check if Midtrans is configured
      const config = await midtransService.getConfig();
      if (!config.isConfigured) {
        setError('Payment system is not configured. Please contact support.');
        setIsLoading(false);
        return;
      }
      
      // Update payment method in context
      const paymentMethod: PaymentMethod = {
        type: selectedTab,
        selectedBank: selectedTab === 'bank-transfer' ? selectedBank : undefined
      };
      
      dispatch({ type: 'UPDATE_PAYMENT_METHOD', payload: paymentMethod });
      
      // Generate a unique order ID
      const orderId = midtransService.generateOrderId();
      
      // Prepare payment data for Midtrans
      const paymentData: MidtransPaymentRequest = {
        order_id: orderId,
        amount: priceBreakdown.totalPrice,
        payment_type: selectedTab === 'bank-transfer' ? 'bank_transfer' : 'dana',
        bank: selectedTab === 'bank-transfer' ? midtransService.formatBankCode(selectedBank) : undefined,
        customer_details: {
          first_name: travelerData.firstName,
          last_name: travelerData.lastName,
          email: travelerData.email || bookerData.email,
          phone: bookerData.phone
        },
        item_details: [
          {
            id: 'FLIGHT-1',
            name: 'Tiket Pesawat',
            price: priceBreakdown.flightTicket,
            quantity: 1,
            category: 'Flight'
          },
          {
            id: 'INS-1',
            name: 'Asuransi Perjalanan',
            price: priceBreakdown.travelInsurance,
            quantity: 1,
            category: 'Insurance'
          }
        ]
      };
      
      // Add service fee if present
      if (priceBreakdown.serviceFee && paymentData.item_details) {
        paymentData.item_details.push({
          id: 'FEE-1',
          name: 'Biaya Layanan',
          price: priceBreakdown.serviceFee,
          quantity: 1,
          category: 'Fee'
        });
      }
      
      // Create transaction with Midtrans
      const response = await midtransService.createTransaction(paymentData);
      setPaymentResponse(response);
      
      // Store transaction ID and payment info in context
      dispatch({ type: 'UPDATE_PAYMENT_METHOD', payload: {
        ...paymentMethod,
        transactionId: response.transaction_id,
        orderId: response.order_id
      }});
      
      // Redirect to payment confirmation page
      router.push(`/payment/confirmation?transaction_id=${response.transaction_id}&order_id=${response.order_id}`);
    } catch (err) {
      console.error('Payment error:', err);
      if (err instanceof Error) {
        setError(err.message || 'Failed to process payment. Please try again.');
      } else {
        setError('Failed to process payment. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="max-w-4xl mx-auto bg-white">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold text-gray-800">Pesan - Review - <span className="text-blue-600">Pembayaran</span> - E-Tiket</h1>
      </div>
      
      {/* Countdown Timer */}
      <div className="bg-orange-100 text-orange-800 text-center py-2 mb-4">
        <p>Selesaikan Pembayaran dalam {formatCountdown()}</p>
      </div>
      
      <div className="flex">
        {/* Left Side - Payment Methods */}
        <div className="w-1/4 bg-blue-600 text-white p-4">
          <div 
            className={`py-3 px-2 cursor-pointer ${selectedTab === 'bank-transfer' ? 'bg-blue-700' : ''}`}
            onClick={() => setSelectedTab('bank-transfer')}
          >
            <span>Bank Transfer</span>
          </div>
          <div 
            className={`py-3 px-2 cursor-pointer ${selectedTab === 'dana' ? 'bg-blue-700' : ''}`}
            onClick={() => setSelectedTab('dana')}
          >
            <span>Dana</span>
          </div>
        </div>
        
        {/* Middle - Payment Details */}
        <div className="w-1/2 p-6 border-r">
          {selectedTab === 'bank-transfer' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Bank Transfer</h2>
              <p className="mb-4">Pilih Rekening Tujuan</p>
              
              <div className="space-y-4">
                <label className="flex items-center border rounded-md p-3 cursor-pointer">
                  <input 
                    type="radio" 
                    name="bank" 
                    value="BCA" 
                    checked={selectedBank === 'BCA'}
                    onChange={() => setSelectedBank('BCA')}
                    className="mr-3"
                  />
                  <span className="text-gray-800">Transfer BCA</span>
                  <div className="ml-auto">
                    <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                  </div>
                </label>
                
                <label className="flex items-center border rounded-md p-3 cursor-pointer">
                  <input 
                    type="radio" 
                    name="bank" 
                    value="Mandiri" 
                    checked={selectedBank === 'Mandiri'}
                    onChange={() => setSelectedBank('Mandiri')}
                    className="mr-3"
                  />
                  <span className="text-gray-800">Transfer Mandiri</span>
                </label>
                
                <label className="flex items-center border rounded-md p-3 cursor-pointer">
                  <input 
                    type="radio" 
                    name="bank" 
                    value="BNI" 
                    checked={selectedBank === 'BNI'}
                    onChange={() => setSelectedBank('BNI')}
                    className="mr-3"
                  />
                  <span className="text-gray-800">Transfer BNI</span>
                </label>
              </div>
              
              {/* Price Breakdown */}
              <div className="mt-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Rincian Harga</h2>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="mb-4">
                    <h3 className="text-lg font-medium text-gray-800 mb-2">Harga yang Anda bayar</h3>
                    <p className="text-xl font-bold text-orange-500">Rp {formatCurrency(priceBreakdown.totalPrice)}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-base">Tiket Pesawat x1</p>
                      <p className="text-base font-medium">Rp {formatCurrency(priceBreakdown.flightTicket)}</p>
                    </div>
                    <div className="flex justify-between">
                      <p className="text-base">+ Asuransi Perjalanan</p>
                      <p className="text-base font-medium">Rp {formatCurrency(priceBreakdown.travelInsurance)}</p>
                    </div>
                    {priceBreakdown.serviceFee && (
                      <div className="flex justify-between">
                        <p className="text-base">+ Biaya Layanan</p>
                        <p className="text-base font-medium">Rp {formatCurrency(priceBreakdown.serviceFee)}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {selectedTab === 'dana' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Dana</h2>
              <p className="text-gray-600">Pembayaran menggunakan Dana akan segera tersedia.</p>
            </div>
          )}
          
          {/* Error Message */}
          {error && (
            <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-md">
              {error}
            </div>
          )}
          
          {/* Verify Payment Button */}
          <div className="flex justify-center mt-8">
            <button
              onClick={handleVerifyPayment}
              disabled={isLoading}
              className={`${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600'} text-white px-8 py-3 rounded-md text-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2`}
            >
              {isLoading ? 'Memproses...' : 'Verifikasi Pembayaran'}
            </button>
          </div>
        </div>
        
        {/* Right Side - Order Details */}
        <div className="w-1/4 p-4 bg-gray-50">
          <div className="mb-4 text-right">
            <p className="text-sm text-gray-600">No Pesanan - {flightDetails.orderNumber || '00001'}</p>
          </div>
          
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-600 mb-1">Penerbangan</h3>
            <p className="text-base font-medium">{flightDetails.date || '14 August 2023'}</p>
            <p className="text-base font-medium">{flightDetails.route || 'Batam (BTH) - Jakarta (CGK)'}</p>
          </div>
          
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-600 mb-1">Data Penumpang</h3>
            <p className="text-base font-medium">{travelerData.title}. {travelerData.firstName} {travelerData.lastName}</p>
            <p className="text-sm text-gray-600">Adult</p>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="mt-12 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-semibold mb-2">Contact Us</h3>
            <ul className="text-xs space-y-1 text-gray-600">
              <li>Customer Service</li>
              <li>Help Center</li>
              <li>Feedback Form Web</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-2">About Us</h3>
            <ul className="text-xs space-y-1 text-gray-600">
              <li>About TiketQ</li>
              <li>How to Book</li>
              <li>Payments and Refunds</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-2">Get The App</h3>
            <ul className="text-xs space-y-1 text-gray-600">
              <li>Android App</li>
              <li>iPhone App</li>
            </ul>
          </div>
        </div>
        
        <div className="flex justify-center space-x-4 mt-6">
          <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center">f</div>
          <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center">t</div>
          <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center">i</div>
        </div>
        
        <div className="text-center text-xs text-gray-500 mt-4">
          <p>© 2018 TiketQcom Travel Pte. Ltd. All rights reserved</p>
          <p>PT. TIKETQ | Batam, Indonesia</p>
        </div>
      </div>
    </div>
  );
}