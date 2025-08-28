'use client';

import React from 'react';
import { BookingData, PriceData } from '../../../types/booking';
import { formatCurrency } from '../../../utils/currency';

interface ReviewSectionProps {
  bookingData: BookingData;
  priceData: PriceData;
  onStepChange: (step: number) => void;
  renderFooter: () => React.ReactElement;
}

const ReviewSection: React.FC<ReviewSectionProps> = ({ bookingData, priceData, onStepChange, renderFooter }) => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="text-white py-4" style={{backgroundColor: '#4267B2'}}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2 text-white">TiketQ</h1>
            <div className="text-sm text-white">
              <span className="text-white">Pesan</span> <span className="text-white">-</span> <span className="font-semibold text-white">Review</span> <span className="text-white">-</span> <span className="text-white">Pembayaran</span> <span className="text-white">-</span> <span className="text-white">E-Tiket</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <h2 className="text-black text-2xl font-bold mb-6">Review</h2>
        
        {/* Data Pemesan */}
        <div className="bg-white rounded-lg p-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-bold mb-2 text-black">Data Pemesan</h3>
              <h4 className="text-lg font-semibold mb-4 text-black">
                {bookingData.customerFirstName} {bookingData.customerLastName}
              </h4>
              <div className="grid grid-cols-2 gap-8">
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
              className="hover:underline font-medium" 
              style={{color: '#4267B2'}}
              onClick={() => onStepChange(1)}
            >
              Ubah Details
            </button>
          </div>
        </div>
        
        {/* Details Travel */}
        <div className="bg-white rounded-lg p-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-bold mb-2 text-black">Details Travel</h3>
              <h4 className="text-lg font-semibold mb-4 text-black">
                {bookingData.travelerTitle}. {bookingData.travelerFirstName} {bookingData.travelerLastName}
              </h4>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Tgl Lahir</p>
                  <p className="font-medium text-black">{bookingData.travelerBirthDate || '08 Oktober 1955'}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Email</p>
                  <p className="font-medium text-black">{bookingData.travelerEmail}</p>
                </div>
              </div>
            </div>
            <button 
              className="hover:underline font-medium" 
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
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <button 
            className="bg-orange-600 text-white px-12 py-3 rounded font-semibold hover:bg-orange-700"
            onClick={() => onStepChange(3)}
          >
            Lanjutkan Pembayaran
          </button>
        </div>
      </div>
      
      {renderFooter()}
    </div>
  );
};

export default ReviewSection;