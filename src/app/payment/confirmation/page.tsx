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
    // Get transaction data from URL params
    const transactionId = searchParams.get('transaction_id');
    const orderId = searchParams.get('order_id');
    
    if (!transactionId || !orderId) {
      setError('Invalid payment information');
      setLoading(false);
      return;
    }
    
    // First try to get the payment data from the context if it exists
    if (state.paymentResponse && state.paymentResponse.order_id === orderId) {
      setPaymentData(state.paymentResponse);
      setLoading(false);
      return;
    }
    
    // If not in context, fetch transaction status from backend
    const fetchTransactionStatus = async () => {
      try {
        // First try to get the full payment data from the API
        let response = await fetch(`/api/payment/midtrans?order_id=${orderId}`);
        
        // If that fails, fall back to the status API
        if (!response.ok) {
          response = await fetch(`/api/payment/midtrans/status?order_id=${orderId}`);
          if (!response.ok) {
            throw new Error('Failed to fetch transaction status');
          }
        }
        
        const data = await response.json();
        setPaymentData(data);
      } catch (err) {
        setError('Failed to load payment information');
      } finally {
        setLoading(false);
      }
    };
    
    fetchTransactionStatus();
  }, [searchParams, state.paymentResponse]);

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
          <div className="flex justify-center mt-4 space-x-4">
            <button 
              onClick={() => window.location.reload()}
              className="bg-gray-600 text-white px-4 py-2 rounded-md"
            >
              Refresh Halaman
            </button>
            <button 
              onClick={() => router.push('/payment/bayar')}
              className="bg-blue-600 text-white px-4 py-2 rounded-md"
            >
              Kembali ke Pembayaran
            </button>
          </div>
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