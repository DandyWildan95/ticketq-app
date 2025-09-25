'use client';

import React, { useState, useEffect } from 'react';
import { BookingData, PriceData, PaymentMethod } from '../../../types/booking';
import { formatCurrency } from '../../../utils/currency';
import { getBankDetails } from '../../../utils/bankDetails';
import Footer from '../../shared/Footer';

// Custom hook for payment timer
const usePaymentTimer = (initialTime: number = 3600) => { // 1 hour in seconds
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!isActive || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((time) => {
        if (time <= 1) {
          setIsActive(false);
          return 0;
        }
        return time - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetTimer = () => {
    setTimeLeft(initialTime);
    setIsActive(true);
  };

  return { timeLeft, isActive, formatTime, resetTimer };
};

interface BayarSectionProps {
  bookingData: BookingData;
  priceData: PriceData;
  currentStep: number;
  selectedBank: string;
  paymentMethod: PaymentMethod;
  phoneNumber: string;
  isProcessing: boolean;
  uploadedFile: File | null;
  dragActive: boolean;
  onStepChange: (step: number) => void;
  onBankSelect: (bank: string) => void;
  onPaymentMethodChange: (method: PaymentMethod) => void;
  onPhoneNumberChange: (phone: string) => void;
  onProcessingChange: (processing: boolean) => void;
  onFileUpload: (file: File | null) => void;
  onDragActiveChange: (active: boolean) => void;
}

const BayarSection: React.FC<BayarSectionProps> = ({
  bookingData,
  priceData,
  currentStep,
  selectedBank,
  paymentMethod,
  phoneNumber,
  isProcessing,
  uploadedFile,
  dragActive,
  onStepChange,
  onBankSelect,
  onPaymentMethodChange,
  onPhoneNumberChange,
  onProcessingChange,
  onFileUpload,
  onDragActiveChange
}) => {
  const { timeLeft, isActive, formatTime, resetTimer } = usePaymentTimer(3600); // 1 hour timer
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      onDragActiveChange(true);
    } else if (e.type === "dragleave") {
      onDragActiveChange(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDragActiveChange(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileUpload(e.target.files[0]);
    }
  };



  // Step 3 - Payment Method Selection
  if (currentStep === 3) {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="text-white py-6 shadow-lg" style={{backgroundColor: '#4267B2'}}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-3 text-white tracking-tight">TiketQ</h1>
              <div className="text-sm text-white font-medium">
                <span className="text-white">Pesan</span> <span className="text-white">-</span> <span className="text-white">Review</span> <span className="text-white">-</span> <span className="font-semibold text-white">Pembayaran</span> <span className="text-white">-</span> <span className="text-white">E-Tiket</span>
              </div>
            </div>
          </div>
        </div>

        {/* Timer Bar */}
        <div className="bg-orange-500 text-white py-2">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <span className="text-xs sm:text-sm font-medium">
              Selesaikan Pembayaran dalam {formatTime(timeLeft)}
              {!isActive && <span className="block text-red-200 font-bold">WAKTU HABIS!</span>}
            </span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row">
          {/* Sidebar - Hidden on mobile, shown as tabs instead */}
          <div className="hidden md:block md:w-48 bg-gray-100 p-4">
            <div className="space-y-2">
              <div className="p-3 rounded font-medium bg-blue-600 text-white">
                Bank Transfer
              </div>
              <div 
                className="p-3 rounded cursor-pointer hover:bg-gray-200 text-gray-700"
                onClick={() => onStepChange(6)}
              >
                Dana
              </div>
            </div>
          </div>

          {/* Mobile Tabs - Shown only on mobile */}
          <div className="md:hidden bg-gray-100 p-2 overflow-x-auto">
            <div className="flex space-x-2 min-w-max">
              {/* Add mobile tabs here */}
              <button className="px-3 py-2 bg-white rounded-md text-sm font-medium">Bank Transfer</button>
              <button className="px-3 py-2 bg-gray-200 rounded-md text-sm font-medium">Credit Card</button>
              <button className="px-3 py-2 bg-gray-200 rounded-md text-sm font-medium">E-Wallet</button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-3 sm:p-4 md:p-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold mb-4" style={{color: '#4267B2'}}>Bank Transfer</h2>
                  <h3 className="text-lg font-medium mb-4" style={{color: '#4267B2'}}>Pilih Rekening Tujuan</h3>
                  
                  {/* Bank Options */}
                  <div className="space-y-3 mb-8">
                    {['BCA', 'Mandiri', 'BNI'].map((bank) => (
                      <div 
                        key={bank}
                        className={`border-2 rounded-lg p-4 cursor-pointer flex justify-between items-center ${
                          selectedBank === bank ? 'border-orange-500 bg-orange-50' : 'border-gray-300'
                        }`}
                        onClick={() => onBankSelect(bank)}
                      >
                        <span className="font-medium" style={{color: '#4267B2'}}>Transfer {bank}</span>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          selectedBank === bank ? 'border-orange-500' : 'border-gray-300'
                        }`}>
                          {selectedBank === bank && <div className="w-3 h-3 rounded-full bg-orange-500"></div>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Order Details */}
                <div className="text-right text-sm">
                  <div className="mb-4">
                    <p className="font-semibold text-black">No Pesanan : 00001</p>
                  </div>
                  <div className="mb-4">
                    <p className="text-gray-600 text-xs">Penerbangan</p>
                    <p className="font-medium text-black">14 August 2023</p>
                    <p className="font-bold text-black">Batam (BTH) - Jakarta (CGK)</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs">Data Penumpang</p>
                    <p className="font-bold text-black">Mr. {bookingData.travelerFirstName} {bookingData.travelerLastName}</p>
                    <p className="text-sm text-black">Adult</p>
                  </div>
                </div>
              </div>
              
              {/* Rincian Harga */}
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4 text-black">Rincian Harga</h3>
                <div className="border border-gray-300 rounded p-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold text-black">Harga yang Anda bayar</span>
                    <span className="text-xl font-bold text-orange-600">{formatCurrency(priceData.total)}</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-black">Tiket Pesawat x1</span>
                      <span className="text-black">{formatCurrency(priceData.ticketPrice)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-black">+ Asuransi Perjalanan</span>
                      <span className="text-black">{formatCurrency(priceData.insurance)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-black">+ Biaya Layanan</span>
                      <span className="text-black">{formatCurrency(priceData.serviceFee)}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <button 
                  className="bg-orange-600 text-white px-12 py-3 rounded font-semibold hover:bg-orange-700"
                  onClick={() => {
                    if (selectedBank === 'BCA' || selectedBank === 'Mandiri' || selectedBank === 'BNI') {
                      onPaymentMethodChange('bank');
                      onStepChange(4);
                    }
                  }}
                >
                  Verifikasi Pembayaran
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 4 - Bank Transfer Details
  if (currentStep === 4) {
    const bankDetails = getBankDetails(selectedBank);

    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="text-white py-6 shadow-lg" style={{backgroundColor: '#4267B2'}}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-3 text-white tracking-tight">TiketQ</h1>
              <div className="text-sm text-white font-medium">
                <span className="text-white">Pesan</span> <span className="text-white">-</span> <span className="text-white">Review</span> <span className="text-white">-</span> <span className="font-semibold text-white">Pembayaran</span> <span className="text-white">-</span> <span className="text-white">E-Tiket</span>
              </div>
            </div>
          </div>
        </div>

        {/* Timer Bar */}
        <div className="bg-orange-500 h-2">
          <div className="bg-orange-600 h-full" style={{ width: '50%' }}></div>
        </div>
        <div className="bg-gray-100 py-2 px-6">
          <div className="max-w-6xl mx-auto">
            <p className="text-center text-orange-600 text-sm font-medium">Selesaikan Pembayaran dalam 00:59:45</p>
          </div>
        </div>

        <div className="flex max-w-6xl mx-auto">
          {/* Sidebar */}
          <div className="w-80 bg-gray-100">
            <div className="p-4">
              <div className="bg-blue-600 text-white rounded px-3 py-2 mb-4">
                <span className="font-semibold">Bank Transfer</span>
              </div>
              <button 
                className="text-gray-700 px-3 py-2 hover:bg-gray-200 rounded transition-colors w-full text-left"
                onClick={() => onStepChange(6)}
              >
                <span>Dana</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 bg-white">
            <div className="p-8 pr-6">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-black mb-2">Bank Transfer</h2>
                <p className="text-base" style={{color: '#4267B2'}}>Mohon Transfer Ke</p>
              </div>

              {/* Bank Transfer Details */}
              <div className="border-2 border-gray-200 rounded-xl p-8 mb-8 bg-gray-50">
                <div className="space-y-6">
                  <div className="flex justify-between items-center py-2">
                    <span className="font-semibold text-base" style={{color: '#4267B2'}}>No. Rekening</span>
                    <div className="flex items-center gap-3">
                      <span className="text-black font-bold text-xl">{bankDetails.accountNumber}</span>
                      <button className="text-sm px-3 py-1.5 rounded-md hover:opacity-80 transition-colors" style={{color: '#4267B2', borderColor: '#4267B2', border: '1px solid'}}>Copy</button>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center py-2">
                    <span className="font-semibold text-base" style={{color: '#4267B2'}}>Nama Penerima</span>
                    <div className="flex items-center gap-3">
                      <span className="text-black font-bold text-lg">{bankDetails.accountName}</span>
                      <button className="text-sm px-3 py-1.5 rounded-md hover:opacity-80 transition-colors" style={{color: '#4267B2', borderColor: '#4267B2', border: '1px solid'}}>Copy</button>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center py-2">
                    <span className="font-semibold text-base" style={{color: '#4267B2'}}>Jumlah Transfer</span>
                    <div className="flex items-center gap-3">
                      <span className="text-black font-bold text-xl">{formatCurrency(priceData.total)}</span>
                      <button className="text-sm px-3 py-1.5 rounded-md hover:opacity-80 transition-colors" style={{color: '#4267B2', borderColor: '#4267B2', border: '1px solid'}}>Copy</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Confirmation */}
              <div className="text-center">
                <h3 className="text-2xl font-bold text-black mb-6">Anda Sudah Membayar ?</h3>
                <div className="bg-gray-100 border border-gray-300 rounded-xl p-6 mb-8">
                  <p className="text-base text-gray-600 italic leading-relaxed">
                    Once your payment is confirmed, we will send flights to your email address
                  </p>
                </div>
                <button 
                  className="bg-orange-500 text-white px-12 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors shadow-lg"
                  onClick={() => onStepChange(5)}
                >
                  Already Payment
                </button>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Order Details */}
          <div className="w-80 bg-white p-8 border-l border-gray-200">
            <div className="text-right">
              <p className="font-bold text-black mb-6 text-base">No Pesanan : 00001</p>
              <div className="mb-8">
                <p className="text-gray-500 text-sm mb-2">Penerbangan</p>
                <p className="font-semibold text-black mb-1 text-base">14 August 2023</p>
                <p className="font-bold text-black text-lg">Batam (BTH) - Jakarta (CGK)</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-2">Data Penumpang</p>
                <p className="font-bold text-black text-lg mb-1">Mr. {bookingData.travelerFirstName} {bookingData.travelerLastName}</p>
                <p className="text-gray-700 text-base">Adult</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 5 - Upload Bukti Transfer
  if (currentStep === 5) {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="text-white py-6 shadow-lg" style={{backgroundColor: '#4267B2'}}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-3 text-white tracking-tight">TiketQ</h1>
              <div className="text-sm text-white font-medium">
                <span className="text-white">Pesan</span> <span className="text-white">-</span> <span className="text-white">Review</span> <span className="text-white">-</span> <span className="font-semibold text-white">Pembayaran</span> <span className="text-white">-</span> <span className="text-white">E-Tiket</span>
              </div>
            </div>
          </div>
        </div>

        {/* Timer Bar */}
        <div className="bg-orange-500 h-2">
          <div className="bg-orange-600 h-full" style={{ width: '75%' }}></div>
        </div>
        <div className="bg-gray-100 py-2 px-6">
          <div className="max-w-6xl mx-auto">
            <p className="text-center text-orange-600 text-sm font-medium">Selesaikan Pembayaran dalam 00:45:30</p>
          </div>
        </div>

        <div className="flex max-w-6xl mx-auto">
          {/* Left Sidebar */}
          <div className="w-80 bg-gray-100">
            <div className="p-4">
              <div className="bg-blue-600 text-white rounded px-3 py-2 mb-4">
                <span className="font-semibold">Bank Transfer</span>
              </div>
              <div className="text-gray-700 px-3 py-2 cursor-pointer hover:bg-gray-200 rounded" onClick={() => onStepChange(6)}>
                <span>Dana</span>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 bg-white">
            <div className="p-6">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-black mb-2">Upload Bukti Transfer</h2>
                <p className="text-sm" style={{color: '#4267B2'}}>Silakan upload bukti transfer Anda</p>
              </div>

              {/* Upload Area */}
              <div 
                className={`border-2 border-dashed rounded-lg p-8 mb-6 text-center transition-colors ${
                  dragActive ? 'bg-gray-100' : 'border-gray-300 bg-gray-50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                {uploadedFile ? (
                  <div className="space-y-4">
                    <div className="text-green-600">
                      <svg className="w-16 h-16 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-black font-medium">{uploadedFile.name}</p>
                    <p className="text-gray-500 text-sm">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    <button 
                      className="text-red-500 text-sm hover:text-red-700"
                      onClick={() => onFileUpload(null)}
                    >
                      Hapus File
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-gray-400">
                      <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-black font-medium mb-2">Drag & drop file di sini</p>
                      <p className="text-gray-500 text-sm mb-4">atau</p>
                      <label className="text-white px-6 py-2 rounded-lg cursor-pointer hover:opacity-80" style={{backgroundColor: '#4267B2'}}>
                        Pilih File
                        <input 
                          type="file" 
                          className="hidden" 
                          accept="image/*,.pdf"
                          onChange={handleFileChange}
                        />
                      </label>
                    </div>
                    <p className="text-gray-400 text-xs">Format yang didukung: JPG, PNG, PDF (Max 5MB)</p>
                  </div>
                )}
              </div>

              {/* Instructions */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
                <h4 className="font-semibold mb-2" style={{color: '#4267B2'}}>Petunjuk Upload:</h4>
                <ul className="text-sm space-y-1" style={{color: '#4267B2'}}>
                  <li>• Pastikan bukti transfer terlihat jelas</li>
                  <li>• Nominal transfer harus sesuai dengan jumlah yang tertera</li>
                  <li>• File maksimal 5MB</li>
                  <li>• Format yang diterima: JPG, PNG, PDF</li>
                </ul>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button 
                  className={`px-8 py-3 rounded-lg font-semibold transition-colors w-full ${
                    uploadedFile 
                      ? 'bg-orange-500 text-white hover:bg-orange-600' 
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  disabled={!uploadedFile}
                  onClick={() => {
                    if (uploadedFile) {
                      setTimeout(() => {
                        alert('Bukti transfer berhasil diupload! Tim kami akan memverifikasi dalam 1x24 jam.');
                        onStepChange(6);
                      }, 1000);
                    }
                  }}
                >
                  Kirim Bukti Transfer
                </button>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Order Details */}
          <div className="w-80 bg-white p-6 border-l">
            <div className="text-right text-sm">
              <p className="font-semibold text-black mb-4">No Pesanan : 00001</p>
              <div className="mb-6">
                <p className="text-gray-600 text-xs mb-1">Penerbangan</p>
                <p className="font-medium text-black mb-1">14 August 2023</p>
                <p className="font-bold text-black">Batam (BTH) - Jakarta (CGK)</p>
              </div>
              <div>
                <p className="text-gray-600 text-xs mb-1">Data Penumpang</p>
                <p className="font-bold text-black mb-1">Mr. {bookingData.travelerFirstName} {bookingData.travelerLastName}</p>
                <p className="text-sm text-black">Adult</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 6 - DANA Payment
  if (currentStep === 6) {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="text-white py-6 shadow-lg" style={{backgroundColor: '#4267B2'}}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-3 text-white tracking-tight">TiketQ</h1>
              <div className="text-sm text-white font-medium">
                <span className="text-white">Pesan</span> <span className="text-white">-</span> <span className="text-white">Review</span> <span className="text-white">-</span> <span className="font-semibold text-white">Pembayaran</span> <span className="text-white">-</span> <span className="text-white">E-Tiket</span>
              </div>
            </div>
          </div>
        </div>

        {/* Timer Bar */}
        <div className="bg-orange-500 h-2">
          <div className="bg-orange-600 h-full" style={{ width: '90%' }}></div>
        </div>
        <div className="bg-gray-100 py-2 px-6">
          <div className="max-w-6xl mx-auto">
            <p className="text-center text-orange-600 text-sm font-medium">Selesaikan Pembayaran dalam 00:59:45</p>
          </div>
        </div>

        <div className="flex">
          {/* Left Sidebar */}
          <div className="w-48 bg-gray-100 p-4">
            <div className="space-y-2">
              <div 
                className="p-3 rounded cursor-pointer hover:bg-gray-200 text-gray-700"
                onClick={() => onStepChange(3)}
              >
                Bank Transfer
              </div>
              <div className="bg-blue-600 text-white rounded px-3 py-2 font-semibold">
                Dana
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 bg-white p-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold mb-4" style={{color: '#4267B2'}}>Dana</h2>
                  <p className="text-lg font-medium mb-4" style={{color: '#4267B2'}}>Mohon Transfer Ke</p>
                  
                  {/* Detail Pembayaran DANA */}
                  <div className="border-2 border-gray-200 rounded-xl p-8 mb-8 bg-gray-50">
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-8">
                         <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">No. Dana</label>
                            <div className="text-lg font-bold text-black">0812453668</div>
                            <button 
                              className="text-blue-600 text-sm hover:underline mt-1"
                              onClick={() => {
                                navigator.clipboard.writeText('0812453668');
                                alert('Nomor DANA berhasil disalin!');
                              }}
                            >
                              Copy
                            </button>
                          </div>
                          <div></div>
                       </div>
                      
                      <div className="grid grid-cols-2 gap-8">
                        <div>
                          <label className="block text-sm font-medium text-gray-600 mb-1">Nama Penerima</label>
                          <div className="text-lg font-bold text-black">Quetiket</div>
                        </div>
                        <div>
                           <label className="block text-sm font-medium text-gray-600 mb-1">Jumlah Transfer</label>
                           <div className="text-lg font-bold text-black">{formatCurrency(priceData.total)}</div>
                           <button 
                             className="text-blue-600 text-sm hover:underline mt-1"
                             onClick={() => {
                               navigator.clipboard.writeText(priceData.total.toString());
                               alert('Jumlah transfer berhasil disalin!');
                             }}
                           >
                             Copy
                           </button>
                         </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Konfirmasi Pembayaran */}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold mb-4 text-black">Anda Sudah Membayar ?</h3>
                    <div className="border border-gray-300 rounded p-6 bg-gray-50">
                      <p className="text-gray-700 italic mb-4">Once your payment is confirmed, we will send flights to your email address</p>
                      <button 
                         className="bg-orange-600 text-white px-8 py-3 rounded font-semibold hover:bg-orange-700"
                         onClick={() => {
                           onPaymentMethodChange('dana');
                           onStepChange(9); // Go to Waiting Payment Verification
                         }}
                       >
                         Already Payment
                       </button>
                    </div>
                  </div>

                  {/* Rincian Harga */}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold mb-4 text-black">Rincian Harga</h3>
                    <div className="border border-gray-300 rounded p-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-semibold text-black">Harga yang Anda bayar</span>
                        <span className="text-xl font-bold text-orange-600">{formatCurrency(priceData.total)}</span>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-black">Tiket Pesawat x1</span>
                          <span className="text-black">{formatCurrency(priceData.ticketPrice)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-black">+ Asuransi Perjalanan</span>
                          <span className="text-black">{formatCurrency(priceData.insurance)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-black">+ Biaya Layanan</span>
                          <span className="text-black">{formatCurrency(priceData.serviceFee)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  

                </div>
                
                {/* Order Details */}
                <div className="text-right text-sm">
                  <div className="mb-4">
                    <p className="font-semibold text-black">No Pesanan : 00001</p>
                  </div>
                  <div className="mb-4">
                    <p className="text-gray-600 text-xs">Penerbangan</p>
                    <p className="font-medium text-black">14 August 2023</p>
                    <p className="font-bold text-black">Batam (BTH) - Jakarta (CGK)</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs">Data Penumpang</p>
                    <p className="font-bold text-black">Mr. {bookingData.travelerFirstName} {bookingData.travelerLastName}</p>
                    <p className="text-sm text-black">Adult</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  // Step 7 - Payment Success
  if (currentStep === 7) {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="text-white py-6 shadow-lg" style={{backgroundColor: '#4267B2'}}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-3 text-white tracking-tight">TiketQ</h1>
              <div className="text-sm text-white font-medium">
                <span className="text-white">Pesan</span> <span className="text-white">-</span> <span className="text-white">Review</span> <span className="text-white">-</span> <span className="text-white">Pembayaran</span> <span className="text-white">-</span> <span className="font-semibold text-white">E-Tiket</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex max-w-6xl mx-auto">
          {/* Left Sidebar */}
          <div className="w-48 bg-gray-100">
            <div className="p-4">
              {paymentMethod === 'bank' ? (
                <>
                  <div className="bg-blue-600 text-white rounded px-3 py-2 mb-4">
                    <span className="font-semibold">Bank Transfer</span>
                  </div>
                  <div className="text-gray-700 px-3 py-2">
                    <span>Dana</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-gray-700 px-3 py-2 mb-4">
                    <span>Bank Transfer</span>
                  </div>
                  <div className="bg-blue-600 text-white rounded px-3 py-2">
                    <span className="font-semibold">Dana</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 bg-white flex items-center justify-center">
            <div className="text-center py-16">
              {/* Success Icon */}
              <div className="mb-8">
                <div className="mx-auto w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{color: '#4267B2'}}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="w-24 h-16 mx-auto mb-4">
                  <svg viewBox="0 0 100 60" className="w-full h-full">
                    <rect x="10" y="20" width="80" height="30" rx="5" fill="#ef4444" />
                    <rect x="15" y="25" width="70" height="20" rx="3" fill="#dc2626" />
                  </svg>
                </div>
              </div>
              
              <h2 className="text-2xl font-bold mb-2" style={{color: '#4267B2'}}>Pembayaran Diterima</h2>
              <p className="text-black font-semibold mb-6">No Pesanan : 00001</p>
              <p className="mb-8" style={{color: '#4267B2'}}>Terima Kasih atas Pembelian Anda</p>
              
              <button 
                className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                onClick={() => onStepChange(10)}
              >
                Cek e-ticket
              </button>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  // Step 8 - Payment Failed
  if (currentStep === 8) {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="text-white py-6 shadow-lg" style={{backgroundColor: '#4267B2'}}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-3 text-white tracking-tight">TiketQ</h1>
              <div className="text-sm text-white font-medium">
                <span className="text-white">Pesan</span> <span className="text-white">-</span> <span className="text-white">Review</span> <span className="text-white">-</span> <span className="text-white">Pembayaran</span> <span className="text-white">-</span> <span className="font-semibold text-white">E-Tiket</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex max-w-6xl mx-auto">
          {/* Left Sidebar */}
          <div className="w-48 bg-gray-100">
            <div className="p-4">
              {paymentMethod === 'bank' ? (
                <>
                  <div className="bg-blue-600 text-white rounded px-3 py-2 mb-4">
                    <span className="font-semibold">Bank Transfer</span>
                  </div>
                  <div className="text-gray-700 px-3 py-2">
                    <span>Dana</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-gray-700 px-3 py-2 mb-4">
                    <span>Bank Transfer</span>
                  </div>
                  <div className="bg-blue-600 text-white rounded px-3 py-2">
                    <span className="font-semibold">Dana</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 bg-white flex items-center justify-center">
            <div className="text-center py-16">
              {/* Error Icon */}
              <div className="mb-8">
                <div className="mx-auto w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-16 h-16 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div className="w-24 h-16 mx-auto mb-4">
                  <svg viewBox="0 0 100 60" className="w-full h-full">
                    <rect x="10" y="20" width="80" height="30" rx="5" fill="#ef4444" />
                    <rect x="15" y="25" width="70" height="20" rx="3" fill="#dc2626" />
                  </svg>
                </div>
              </div>
              
              <h2 className="text-2xl font-bold text-red-500 mb-8">Pembayaran Gagal</h2>
              
              <button 
                className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                onClick={() => onStepChange(1)}
              >
                Home
              </button>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  return null;
};

export default BayarSection;