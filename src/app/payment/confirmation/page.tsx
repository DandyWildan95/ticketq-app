'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAppContext } from '@/lib/AppContext';
import PaymentInstructions from '../components/PaymentInstructions';
import { MidtransPaymentResponse } from '@/lib/midtransService';

export default function PaymentConfirmationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { state } = useAppContext();
  const [paymentData, setPaymentData] = useState<MidtransPaymentResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Get transaction data from URL params or local storage
    const transactionId = searchParams.get('transaction_id');
    const orderId = searchParams.get('order_id');
    
    // For demo purposes, create mock payment response
    // In a real implementation, you would fetch this from your backend
    const mockPaymentResponse: MidtransPaymentResponse = {
      status_code: '201',
      status_message: 'Success, transaction is created',
      transaction_id: transactionId || 'mid-transaction-123',
      order_id: orderId || 'TQ-1234567890',
      gross_amount: state.priceBreakdown.totalPrice.toString(),
      payment_type: 'bank_transfer',
      transaction_time: new Date().toISOString(),
      transaction_status: 'pending',
      va_numbers: [
        {
          bank: state.paymentMethod.selectedBank?.toLowerCase() || 'bca',
          va_number: '12345678901'
        }
      ],
      fraud_status: 'accept'
    };
    
    // Simulate API call
    setTimeout(() => {
      setPaymentData(mockPaymentResponse);
      setLoading(false);
    }, 1000);
  }, [searchParams, state.priceBreakdown.totalPrice, state.paymentMethod.selectedBank]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-sm">
        <div className="text-center text-red-600">
          <h1 className="text-2xl font-semibold mb-4">Error</h1>
          <p>{error}</p>
          <button 
            onClick={() => router.push('/payment/bayar')}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md"
          >
            Kembali ke Pembayaran
          </button>
        </div>
      </div>
    );
  }

  if (!paymentData) {
    return (
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-sm">
        <div className="text-center text-red-600">
          <h1 className="text-2xl font-semibold mb-4">Data Pembayaran Tidak Ditemukan</h1>
          <p>Maaf, data pembayaran tidak ditemukan. Silakan coba lagi.</p>
          <button 
            onClick={() => router.push('/payment/bayar')}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md"
          >
            Kembali ke Pembayaran
          </button>
        </div>
      </div>
    );
  }

  return <PaymentInstructions paymentResponse={paymentData} />;
}