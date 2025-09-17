'use client';

import { useState, useEffect } from 'react';
import { useAppContext } from '@/lib/AppContext';
import { MidtransPaymentResponse } from '@/lib/midtransService';
import { QRCodeSVG } from 'qrcode.react';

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
    
    if (paymentResponse.payment_type === 'qris') {
      const acquirer = paymentResponse.acquirer || '';
      const ewalletMap: Record<string, { name: string, logo: string }> = {
        'gopay': { name: 'GoPay', logo: '/images/gopay-logo.png' },
        'shopeepay': { name: 'ShopeePay', logo: '/images/shopeepay-logo.png' },
        'linkaja': { name: 'LinkAja', logo: '/images/linkaja-logo.png' }
      };
      
      return ewalletMap[acquirer] || { name: 'QRIS', logo: '' };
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
            <p className="text-gray-600">
              {paymentResponse.payment_type === 'bank_transfer' ? 'Virtual Account' : 
               paymentResponse.payment_type === 'qris' ? 'QRIS Payment' : 'Payment'}
            </p>
          </div>
          {bankInfo.logo && (
            <div className="w-16 h-16 bg-gray-200 rounded-md flex items-center justify-center">
              <span className="text-sm text-gray-500">Logo</span>
            </div>
          )}
        </div>
        
        {paymentResponse.payment_type === 'qris' && (
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-1">Scan QR Code</p>
            <div className="flex flex-col items-center bg-gray-50 p-4 rounded-md">
              {paymentResponse.qr_string ? (
                <div className="relative w-64 h-64 mb-2">
                  {/* Check if qr_string is a valid base64 image or QRIS data */}
                  {paymentResponse.qr_string.startsWith('0002') ? (
                    <div className="w-full h-full flex flex-col items-center justify-center">
                      <div id="qr-code-container" className="border border-gray-300 rounded-lg p-4 w-full h-full flex items-center justify-center">
                        <QRCodeSVG 
                          value={paymentResponse.qr_string}
                          size={200}
                          level="H"
                        />
                      </div>
                      <div className="mt-2 text-xs text-gray-500 text-center">
                        Scan QR code ini dengan aplikasi QRIS
                      </div>
                      <div className="flex space-x-2 mt-2">
                        <button
                          onClick={() => {
                            if (paymentResponse.qr_string) {
                              navigator.clipboard.writeText(paymentResponse.qr_string);
                              alert('QRIS data berhasil disalin ke clipboard');
                            }
                          }}
                          className="text-xs text-blue-500 hover:text-blue-700 underline"
                        >
                          Salin QRIS data
                        </button>
                        <button
                          onClick={() => {
                            // Create a canvas element to render the QR code
                            const canvas = document.createElement('canvas');
                            const qrContainer = document.getElementById('qr-code-container');
                            if (qrContainer && qrContainer.querySelector('svg')) {
                              const svgElement = qrContainer.querySelector('svg');
                              const svgData = new XMLSerializer().serializeToString(svgElement);
                              const img = new Image();
                              img.onload = () => {
                                canvas.width = img.width;
                                canvas.height = img.height;
                                const ctx = canvas.getContext('2d');
                                if (ctx) {
                                  ctx.fillStyle = 'white';
                                  ctx.fillRect(0, 0, canvas.width, canvas.height);
                                  ctx.drawImage(img, 0, 0);
                                  canvas.toBlob((blob) => {
                                    if (blob) {
                                      navigator.clipboard.write([
                                        new ClipboardItem({ 'image/png': blob })
                                      ]).then(() => {
                                        alert('QR code berhasil disalin ke clipboard');
                                      }).catch(err => {
                                        console.error('Gagal menyalin QR code:', err);
                                        alert('Gagal menyalin QR code. Silakan coba lagi.');
                                      });
                                    }
                                  });
                                }
                              };
                              img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
                            }
                          }}
                          className="text-xs text-blue-500 hover:text-blue-700 underline"
                        >
                          Salin QR Image
                        </button>
                      </div>
                    </div>
                  ) : (
                    <img 
                      src={`data:image/png;base64,${paymentResponse.qr_string}`} 
                      alt="QRIS QR Code"
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>
              ) : paymentResponse.qr_url ? (
                <div className="relative w-64 h-64 mb-2">
                  <img 
                    src={paymentResponse.qr_url} 
                    alt="QRIS QR Code"
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : (
                <div className="w-64 h-64 bg-gray-200 flex flex-col items-center justify-center mb-2">
                  <span className="text-gray-500 mb-2">QR Code tidak tersedia</span>
                  <p className="text-sm text-gray-600 text-center px-4">
                    Server Midtrans sedang sibuk. Silakan coba refresh halaman atau kembali ke halaman pembayaran untuk mencoba lagi.
                  </p>
                  <button 
                    onClick={() => window.location.reload()}
                    className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md text-sm"
                  >
                    Refresh Halaman
                  </button>
                </div>
              )}
              <p className="text-sm text-gray-600 mt-2">Scan QR code ini menggunakan aplikasi {bankInfo.name}</p>
            </div>
          </div>
        )}
        
        {paymentResponse.payment_type === 'bank_transfer' && (
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-1">Nomor Virtual Account</p>
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-md">
              <p className="text-xl font-mono font-semibold">
                {paymentResponse.va_numbers?.[0]?.va_number}
              </p>
              <button className="text-blue-600 hover:text-blue-800 font-medium">
                Salin
              </button>
            </div>
          </div>
        )}
        
        {paymentResponse.payment_type === 'echannel' && (
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-1">Nomor Virtual Account</p>
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-md">
              <p className="text-xl font-mono font-semibold">
                {paymentResponse.permata_va_number}
              </p>
              <button className="text-blue-600 hover:text-blue-800 font-medium">
                Salin
              </button>
            </div>
          </div>
        )}
        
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
        
        {paymentResponse.payment_type === 'qris' && (
          <div className="space-y-4">
            <div className="border-b pb-2">
              <h3 className="font-medium mb-2">Pembayaran QRIS dengan {bankInfo.name}</h3>
              <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700">
                <li>Buka aplikasi {bankInfo.name} di smartphone Anda</li>
                <li>Pilih menu "Scan" atau "Pay" pada aplikasi</li>
                <li>Arahkan kamera ke kode QR yang ditampilkan di atas</li>
                <li>Periksa detail transaksi pada aplikasi</li>
                <li>Masukkan PIN atau konfirmasi pembayaran sesuai petunjuk</li>
                <li>Pembayaran selesai! Simpan bukti pembayaran Anda</li>
              </ol>
            </div>
          </div>
        )}
        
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