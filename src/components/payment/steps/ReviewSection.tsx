'use client';

import React, { useState } from 'react';
import { BookingData, PriceData } from '../../../types/booking';
import { formatCurrency } from '../../../utils/currency';

interface ReviewSectionProps {
  bookingData: BookingData;
  priceData: PriceData;
  onStepChange: (step: number) => void;
}

const ReviewSection: React.FC<ReviewSectionProps> = ({ bookingData, priceData, onStepChange }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleContinuePayment = async () => {
    setIsProcessing(true);

    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      onStepChange(3);
    }, 1500);
  };

  const formatDateForDisplay = (dateString: string): string => {
    if (!dateString) return 'Belum diisi';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="text-white py-6 shadow-lg" style={{backgroundColor: '#4267B2'}}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-3 text-white tracking-tight">TiketQ</h1>
            <div className="text-sm text-white font-medium">
              <span className="text-white">Pesan</span> <span className="text-white">-</span> <span className="font-semibold text-white">Review</span> <span className="text-white">-</span> <span className="text-white">Pembayaran</span> <span className="text-white">-</span> <span className="text-white">E-Tiket</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <h2 className="text-black text-2xl font-bold mb-6">Review & Konfirmasi Data</h2>
        
        {/* Data Pemesan */}
        <div className="bg-white rounded-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start">
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2 text-black">Data Pemesan</h3>
              <h4 className="text-lg font-semibold mb-4 text-black">
                {bookingData.customerFirstName} {bookingData.customerLastName}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                <div>
                  <p className="text-sm text-gray-600 mb-1">No. Hp</p>
                  <p className="font-medium text-black">+62{bookingData.customerPhone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Email</p>
                  <p className="font-medium text-black">{bookingData.customerEmail}</p>
                </div>
              </div>
            </div>
            <button
              className="hover:underline font-medium mt-4 md:mt-0 self-start md:self-center"
              style={{color: '#4267B2'}}
              onClick={() => onStepChange(1)}
            >
              Ubah Details
            </button>
          </div>
        </div>

        {/* Details Travel */}
        <div className="bg-white rounded-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start">
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2 text-black">Details Travel</h3>
              <h4 className="text-lg font-semibold mb-4 text-black">
                {bookingData.travelerTitle}. {bookingData.travelerFirstName} {bookingData.travelerLastName}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Tgl Lahir</p>
                  <p className="font-medium text-black">{formatDateForDisplay(bookingData.travelerBirthDate)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Email</p>
                  <p className="font-medium text-black">{bookingData.travelerEmail}</p>
                </div>
              </div>
            </div>
            <button
              className="hover:underline font-medium mt-4 md:mt-0 self-start md:self-center"
              style={{color: '#4267B2'}}
              onClick={() => onStepChange(1)}
            >
              Ubah Details
            </button>
          </div>
        </div>
        
        {/* Rincian Harga */}
        <div className="bg-white rounded-lg p-6 mb-8">
          <h3 className="text-xl font-bold mb-4 text-black">Rincian Harga</h3>
          <div className="border border-gray-300 rounded p-4">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
              <span className="text-lg font-semibold text-black mb-2 md:mb-0">Harga yang Anda bayar</span>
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
            className={`px-12 py-3 rounded font-semibold transition-colors ${
              isProcessing
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-orange-600 text-white hover:bg-orange-700'
            }`}
            onClick={handleContinuePayment}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <div className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Memproses...
              </div>
            ) : (
              'Lanjutkan Pembayaran'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewSection;