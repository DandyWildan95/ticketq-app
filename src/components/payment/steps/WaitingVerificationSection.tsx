'use client';

import React from 'react';
import { BookingData } from '../../../types/booking';

interface WaitingVerificationSectionProps {
  bookingData: BookingData;
  onStepChange: (step: number) => void;
  renderFooter: () => React.ReactNode;
}

const WaitingVerificationSection: React.FC<WaitingVerificationSectionProps> = ({
  bookingData,
  onStepChange,
  renderFooter
}) => {
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Simulate upload process
      setTimeout(() => {
        alert('Bukti pembayaran berhasil diupload! Kami akan memverifikasi dalam 1x24 jam.');
        onStepChange(7); // Go to Payment Success after verification
      }, 1000);
    }
  };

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

      <div className="flex">
        {/* Left Sidebar */}
        <div className="w-48 bg-gray-100 p-4">
          <div className="space-y-2">
            <div className="p-3 rounded text-gray-700">
              Bank Transfer
            </div>
            <div className="bg-blue-600 text-white rounded px-3 py-2 font-semibold">
              Dana
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-white p-6">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-4" style={{color: '#4267B2'}}>Waiting Payment Verification</h2>
              <p className="text-gray-600 mb-6">Please upload your proof of payment to speed up the payment verification process.</p>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 mb-6">
                <div className="text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <p className="text-gray-600 mb-4">Drag and drop your file here, or click to browse</p>
                  <label className="cursor-pointer">
                    <span className="bg-orange-600 text-white px-6 py-2 rounded font-semibold hover:bg-orange-700">
                      Upload
                    </span>
                    <input 
                      type="file" 
                      className="hidden" 
                      accept="image/*,.pdf"
                      onChange={handleFileUpload}
                    />
                  </label>
                  <p className="text-gray-400 text-sm mt-2">Supported formats: JPG, PNG, PDF (Max 5MB)</p>
                </div>
              </div>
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
      
      {renderFooter()}
    </div>
  );
};

export default WaitingVerificationSection;