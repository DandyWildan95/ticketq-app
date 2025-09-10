'use client';

import { useState, useEffect } from 'react';
import { useAppContext } from '@/lib/AppContext';
import { MidtransPaymentResponse } from '@/lib/midtransService';

interface PaymentInstructionsProps {
  paymentResponse: MidtransPaymentResponse;
}

export default function PaymentInstructions({ paymentResponse }: PaymentInstructionsProps) {
  const { state } = useAppContext();
  const { paymentMethod } = state;
  const [countdown, setCountdown] = useState<number>(3600); // 1 hour in seconds
  
  // Format countdown time as HH:MM:SS
  const formatCountdown = () => {
    const hours = Math.floor(countdown / 3600);
    const minutes = Math.floor((countdown % 3600) / 60);
    const seconds = countdown % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };
  
  // Countdown timer effect
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);
  
  // Format currency
  const formatCurrency = (amount: string | number) => {
    const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
    return numAmount.toLocaleString('id-ID');
  };

  // Get bank name and logo
  const getBankInfo = () => {
    if (paymentResponse.payment_type === 'bank_transfer') {
      const bankCode = paymentResponse.va_numbers?.[0]?.bank || '';
      const bankMap: Record<string, { name: string, logo: string }> = {
        'bca': { name: 'Bank BCA', logo: '/images/bca-logo.png' },
        'bni': { name: 'Bank BNI', logo: '/images/bni-logo.png' },
        'mandiri': { name: 'Bank Mandiri', logo: '/images/mandiri-logo.png' }
      };
      
      return bankMap[bankCode] || { name: 'Bank Transfer', logo: '' };
    }
    
    return { name: 'E-Wallet', logo: '' };
  };
  
  const bankInfo = getBankInfo();
  
  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-sm">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold text-gray-800">Instruksi Pembayaran</h1>
      </div>
      
      {/* Countdown Timer */}
      <div className="bg-orange-100 text-orange-800 text-center py-3 mb-6 rounded-md">
        <p>Selesaikan Pembayaran dalam {formatCountdown()}</p>
      </div>
      
      {/* Payment Details */}
      <div className="mb-8 border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">{bankInfo.name}</h2>
            <p className="text-gray-600">Virtual Account</p>
          </div>
          {bankInfo.logo && (
            <div className="w-16 h-16 bg-gray-200 rounded-md flex items-center justify-center">
              <span className="text-sm text-gray-500">Logo</span>
            </div>
          )}
        </div>
        
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-1">Nomor Virtual Account</p>
          <div className="flex items-center justify-between bg-gray-50 p-3 rounded-md">
            <p className="text-xl font-mono font-semibold">
              {paymentResponse.payment_type === 'bank_transfer' && paymentResponse.va_numbers?.[0]?.va_number}
              {paymentResponse.payment_type === 'echannel' && paymentResponse.permata_va_number}
            </p>
            <button className="text-blue-600 hover:text-blue-800 font-medium">
              Salin
            </button>
          </div>
        </div>
        
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-1">Total Pembayaran</p>
          <div className="flex items-center justify-between bg-gray-50 p-3 rounded-md">
            <p className="text-xl font-semibold text-orange-500">
              Rp {formatCurrency(paymentResponse.gross_amount)}
            </p>
            <button className="text-blue-600 hover:text-blue-800 font-medium">
              Salin
            </button>
          </div>
        </div>
        
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-1">Order ID</p>
          <p className="text-base font-medium">{paymentResponse.order_id}</p>
        </div>
      </div>
      
      {/* Payment Instructions */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Cara Pembayaran</h2>
        
        {paymentResponse.payment_type === 'bank_transfer' && paymentResponse.va_numbers?.[0]?.bank === 'bca' && (
          <div className="space-y-4">
            <div className="border-b pb-2">
              <h3 className="font-medium mb-2">ATM BCA</h3>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700">
                <li>Masukkan kartu ATM dan PIN BCA Anda</li>
                <li>Pilih menu "Transaksi Lainnya"</li>
                <li>Pilih menu "Transfer"</li>
                <li>Pilih menu "Ke Rek BCA Virtual Account"</li>
                <li>Masukkan nomor Virtual Account: {paymentResponse.va_numbers?.[0]?.va_number}</li>
                <li>Masukkan jumlah yang akan dibayar</li>
                <li>Ikuti instruksi untuk menyelesaikan transaksi</li>
              </ol>
            </div>
            
            <div className="border-b pb-2">
              <h3 className="font-medium mb-2">Mobile Banking BCA</h3>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700">
                <li>Login ke aplikasi BCA Mobile</li>
                <li>Pilih menu "m-BCA"</li>
                <li>Pilih menu "m-Transfer"</li>
                <li>Pilih menu "BCA Virtual Account"</li>
                <li>Masukkan nomor Virtual Account: {paymentResponse.va_numbers?.[0]?.va_number}</li>
                <li>Masukkan PIN m-BCA Anda</li>
                <li>Konfirmasi detail pembayaran</li>
              </ol>
            </div>
          </div>
        )}
        
        {paymentResponse.payment_type === 'bank_transfer' && paymentResponse.va_numbers?.[0]?.bank === 'bni' && (
          <div className="space-y-4">
            <div className="border-b pb-2">
              <h3 className="font-medium mb-2">ATM BNI</h3>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700">
                <li>Masukkan kartu ATM dan PIN BNI Anda</li>
                <li>Pilih menu "Lainnya"</li>
                <li>Pilih menu "Transfer"</li>
                <li>Pilih menu "Dari Rekening Tabungan"</li>
                <li>Pilih menu "Ke Virtual Account"</li>
                <li>Masukkan nomor Virtual Account: {paymentResponse.va_numbers?.[0]?.va_number}</li>
                <li>Konfirmasi detail pembayaran</li>
              </ol>
            </div>
          </div>
        )}
        
        {paymentResponse.payment_type === 'bank_transfer' && paymentResponse.va_numbers?.[0]?.bank === 'mandiri' && (
          <div className="space-y-4">
            <div className="border-b pb-2">
              <h3 className="font-medium mb-2">ATM Mandiri</h3>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700">
                <li>Masukkan kartu ATM dan PIN Mandiri Anda</li>
                <li>Pilih menu "Bayar/Beli"</li>
                <li>Pilih menu "Lainnya"</li>
                <li>Pilih menu "Multi Payment"</li>
                <li>Masukkan kode perusahaan 70012</li>
                <li>Masukkan nomor Virtual Account: {paymentResponse.va_numbers?.[0]?.va_number}</li>
                <li>Konfirmasi detail pembayaran</li>
              </ol>
            </div>
          </div>
        )}
      </div>
      
      {/* Action Buttons */}
      <div className="flex justify-between">
        <button className="bg-white border border-blue-600 text-blue-600 px-6 py-2 rounded-md hover:bg-blue-50">
          Kembali ke Beranda
        </button>
        <button className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-orange-600">
          Cek Status Pembayaran
        </button>
      </div>
    </div>
  );
}