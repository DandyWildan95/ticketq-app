'use client';

import { useState } from 'react';
import PublicLayout from '@/components/shared/PublicLayout';
import PublicCreateTransactionForm from '@/components/public/PublicCreateTransactionForm';
import { transactionApi, CreateTransactionRequest, ApiError } from '@/lib/api';

export default function CreateTransactionPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [transactionResult, setTransactionResult] = useState<any>(null);

  const handleCreateTransaction = async (transactionData: CreateTransactionRequest) => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Creating public transaction with data:', transactionData);
      
      const newTransaction = await transactionApi.createPublicTransaction(transactionData);
      
      console.log('Transaction created successfully:', newTransaction);
      setTransactionResult(newTransaction);
      setSuccess(true);
      
      // If payment_url is provided, redirect to payment page
      if (newTransaction.payment_url) {
        console.log('Redirecting to payment URL:', newTransaction.payment_url);
        // You can either redirect immediately or show the payment URL to the user
        // window.location.href = newTransaction.payment_url;
      }
      
    } catch (err) {
      console.error('Transaction creation failed:', err);
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Failed to create transaction. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleStartOver = () => {
    setSuccess(false);
    setTransactionResult(null);
    setError(null);
  };

  return (
    <PublicLayout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Buat Transaksi Baru
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Buat transaksi baru untuk pembelian tiket, hotel, atau layanan lainnya. 
              Tidak perlu login untuk membuat transaksi.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <svg className="h-5 w-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          )}

          {/* Success Message */}
          {success && transactionResult ? (
            <div className="bg-white rounded-lg shadow-sm p-6 max-w-4xl mx-auto">
              <div className="text-center mb-6">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
                  <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Transaksi Berhasil Dibuat!
                </h2>
                <p className="text-gray-600">
                  Transaksi Anda telah berhasil dibuat dan sedang diproses.
                </p>
              </div>

              {/* Transaction Details */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Order Number</label>
                    <p className="text-lg font-mono text-gray-900">{transactionResult.order_number}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      transactionResult.status === 'PROCESSING' 
                        ? 'bg-yellow-100 text-yellow-800'
                        : transactionResult.status === 'COMPLETED'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {transactionResult.status}
                    </span>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Amount</label>
                    <p className="text-lg font-semibold text-gray-900">
                      {new Intl.NumberFormat('id-ID', {
                        style: 'currency',
                        currency: transactionResult.currency
                      }).format(transactionResult.amount)}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Payment Method</label>
                    <p className="text-gray-900 capitalize">
                      {transactionResult.payment_method?.replace('_', ' ')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Payment URL Section */}
              {transactionResult.payment_url && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <h3 className="text-lg font-medium text-blue-900 mb-2">
                    Lanjutkan Pembayaran
                  </h3>
                  <p className="text-blue-700 mb-4">
                    Klik tombol di bawah untuk melanjutkan proses pembayaran melalui {transactionResult.payment_gateway}.
                  </p>
                  <a
                    href={transactionResult.payment_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Bayar Sekarang
                  </a>
                </div>
              )}

              {/* Important Information */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <h3 className="text-lg font-medium text-yellow-900 mb-2">
                  Informasi Penting
                </h3>
                <ul className="text-yellow-800 space-y-1 text-sm">
                  <li>• Simpan nomor pesanan <strong>{transactionResult.order_number}</strong> untuk tracking</li>
                  <li>• Anda dapat melacak status transaksi di halaman <a href={`/track-order/${transactionResult.order_number}`} className="underline hover:text-yellow-900">Track Order</a></li>
                  <li>• Konfirmasi pembayaran akan dikirim ke email <strong>{transactionResult.email}</strong></li>
                  <li>• Hubungi customer service jika ada kendala dalam proses pembayaran</li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`/track-order/${transactionResult.order_number}`}
                  className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-center"
                >
                  Track Order
                </a>
                <button
                  onClick={handleStartOver}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Buat Transaksi Lain
                </button>
              </div>
            </div>
          ) : (
            /* Transaction Form */
            <PublicCreateTransactionForm
              onSubmit={handleCreateTransaction}
              loading={loading}
              onCancel={() => window.history.back()}
            />
          )}

          {/* Help Section */}
          {!success && (
            <div className="mt-8 text-center">
              <p className="text-gray-600 text-sm">
                Butuh bantuan? Hubungi customer service kami di{' '}
                <a href="mailto:support@tiketq.com" className="text-blue-600 hover:underline">
                  support@tiketq.com
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </PublicLayout>
  );
}