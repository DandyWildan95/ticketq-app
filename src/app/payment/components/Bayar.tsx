'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '@/lib/AppContext';
import { PaymentMethod } from '@/types';
import { midtransService, MidtransPaymentRequest } from '@/lib/midtransService';

export default function Bayar() {
  const router = useRouter();
  const { state, dispatch } = useAppContext();
  const { bookerData, travelerData, flightDetails, priceBreakdown } = state;
  
  const [selectedTab, setSelectedTab] = useState<'bank-transfer' | 'qris'>('bank-transfer');
  const [selectedEwallet, setSelectedEwallet] = useState<'gopay' | 'shopeepay' | 'linkaja'>('gopay');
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
  
  const handleVerifyPayment = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Generate a unique order ID
      const orderId = midtransService.generateOrderId();
      
      // Create payment request payload
      const paymentData: MidtransPaymentRequest = {
        order_id: orderId,
        amount: priceBreakdown.totalPrice,
        payment_type: selectedTab === 'qris' ? 'qris' : 'bank_transfer',
        bank: selectedTab === 'bank-transfer' ? midtransService.formatBankCode(selectedBank) : undefined,
        acquirer: selectedTab === 'qris' ? selectedEwallet : undefined,
        customer_details: {
          first_name: bookerData.firstName,
          last_name: bookerData.lastName,
          email: bookerData.email,
          phone: bookerData.phone
        },
        item_details: [
          {
            id: 'FLIGHT',
            name: `Flight ${flightDetails.route}`,
            price: priceBreakdown.flightTicket,
            quantity: 1
          }
        ]
      };
      
      // Ensure item_details is defined
      if (!paymentData.item_details) {
        paymentData.item_details = [];
      }
      
      if (priceBreakdown.travelInsurance > 0 && paymentData.item_details) {
        paymentData.item_details.push({
          id: 'INSURANCE',
          name: 'Travel Insurance',
          price: priceBreakdown.travelInsurance,
          quantity: 1
        });
      }
      
      if (priceBreakdown.serviceFee && priceBreakdown.serviceFee > 0 && paymentData.item_details) {
        paymentData.item_details.push({
          id: 'SERVICE',
          name: 'Service Fee',
          price: priceBreakdown.serviceFee,
          quantity: 1
        });
      }
      
      // Ensure the sum of item prices matches the total amount
      const totalItemsAmount = paymentData.item_details ? paymentData.item_details.reduce(
        (sum: number, item: { price: number; quantity: number }) => sum + (item.price * item.quantity), 0
      ) : 0;
      
      if (paymentData.item_details && totalItemsAmount !== priceBreakdown.totalPrice) {
        // Add an adjustment item to make the total match
        const difference = priceBreakdown.totalPrice - totalItemsAmount;
        paymentData.item_details.push({
          id: 'ADJUSTMENT',
          name: 'Price Adjustment',
          price: difference,
          quantity: 1
        });
      }
      
      // Create transaction in Midtrans
      const response = await midtransService.createTransaction(paymentData);
      
      // Update payment method in context
      dispatch({
        type: 'UPDATE_PAYMENT_METHOD',
        payload: {
          type: selectedTab === 'qris' ? 'qris' : 'bank-transfer',
          transactionId: response.transaction_id,
          orderId: response.order_id,
          paymentStatus: 'pending'
        }
      });
      
      // Store the full payment response in context
      dispatch({
        type: 'SET_PAYMENT_RESPONSE',
        payload: response
      });
      
      // Navigate to payment confirmation page
      router.push(`/payment/confirmation?transaction_id=${response.transaction_id}&order_id=${response.order_id}`);
    } catch (err) {
      setIsLoading(false);
      console.error('Payment error:', err);
      
      // Provide more detailed error message to the user
      if (err instanceof Error) {
        // Check if it's a MidtransError with more details
        if (err.name === 'MidtransError') {
          const midtransError = err as any; // Type assertion for accessing additional properties
          
          // Check if retry is recommended
          if (midtransError.retry_recommended) {
            setError(`${midtransError.message} Server Midtrans sedang sibuk. Silakan coba lagi dalam beberapa saat.`);
            
            // Set a timer to automatically retry after 5 seconds
            setTimeout(() => {
              setError(`${midtransError.message} Server Midtrans sedang sibuk. Mencoba ulang dalam 5 detik...`);
              
              // Set another timer for the actual retry
              setTimeout(() => {
                setError(null);
                handleVerifyPayment();
              }, 5000);
            }, 1000);
          } else {
            setError(`Payment error: ${midtransError.message}`);
          }
        } else {
          setError(err.message);
        }
      } else {
        setError('An error occurred during payment processing. Please try again.');
      }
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
              className={`flex-1 py-2 ${selectedTab === 'qris' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
              onClick={() => setSelectedTab('qris')}
            >
              QRIS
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
          
          {selectedTab === 'qris' && (
            <div className="p-4 border border-gray-300">
              <p className="mb-3 font-medium">Pilih E-Wallet</p>
              <div className="space-y-2">
                <div 
                  className={`p-3 border flex items-center ${selectedEwallet === 'gopay' ? 'border-blue-600' : 'border-gray-300'}`}
                  onClick={() => setSelectedEwallet('gopay')}
                >
                  <div className="w-6 h-6 mr-2 flex items-center justify-center border border-gray-400 rounded-full">
                    {selectedEwallet === 'gopay' && <div className="w-4 h-4 bg-blue-600 rounded-full"></div>}
                  </div>
                  <span>GoPay</span>
                </div>
                
                <div 
                  className={`p-3 border flex items-center ${selectedEwallet === 'shopeepay' ? 'border-blue-600' : 'border-gray-300'}`}
                  onClick={() => setSelectedEwallet('shopeepay')}
                >
                  <div className="w-6 h-6 mr-2 flex items-center justify-center border border-gray-400 rounded-full">
                    {selectedEwallet === 'shopeepay' && <div className="w-4 h-4 bg-blue-600 rounded-full"></div>}
                  </div>
                  <span>ShopeePay</span>
                </div>
                
                <div 
                  className={`p-3 border flex items-center ${selectedEwallet === 'linkaja' ? 'border-blue-600' : 'border-gray-300'}`}
                  onClick={() => setSelectedEwallet('linkaja')}
                >
                  <div className="w-6 h-6 mr-2 flex items-center justify-center border border-gray-400 rounded-full">
                    {selectedEwallet === 'linkaja' && <div className="w-4 h-4 bg-blue-600 rounded-full"></div>}
                  </div>
                  <span>LinkAja</span>
                </div>
              </div>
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
          
          {/* Payment Method Info */}
          {selectedTab === 'bank-transfer' && (
            <div className="border border-gray-300 p-4 mb-4">
              <h3 className="font-semibold mb-2">Virtual Account {selectedBank}</h3>
              <p className="text-sm text-gray-600 mb-4">Nomor virtual account akan diberikan setelah Anda mengklik tombol di bawah</p>
            </div>
          )}
          
          {selectedTab === 'qris' && (
            <div className="border border-gray-300 p-4 mb-4">
              <h3 className="font-semibold mb-2">QRIS - {selectedEwallet === 'gopay' ? 'GoPay' : selectedEwallet === 'shopeepay' ? 'ShopeePay' : 'LinkAja'}</h3>
              <p className="text-sm text-gray-600 mb-4">Kode QR untuk pembayaran akan diberikan setelah Anda mengklik tombol di bawah</p>
            </div>
          )}
          
          {/* Payment Button */}
          <button
            className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold"
            onClick={handleVerifyPayment}
            disabled={isLoading}
          >
            {isLoading ? 'Memproses...' : 'Verifikasi Pembayaran'}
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