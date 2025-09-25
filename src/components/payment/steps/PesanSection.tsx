'use client';

import React, { useState, useEffect } from 'react';
import { BookingData } from '../../../types/booking';

interface PesanSectionProps {
  bookingData: BookingData;
  onBookingDataChange: (data: BookingData) => void;
  onStepChange: (step: number) => void;
}

interface FormErrors {
  customerFirstName?: string;
  customerLastName?: string;
  customerPhone?: string;
  customerEmail?: string;
  travelerFirstName?: string;
  travelerLastName?: string;
  travelerBirthDate?: string;
  travelerEmail?: string;
}

const PesanSection: React.FC<PesanSectionProps> = ({ bookingData, onBookingDataChange, onStepChange }) => {
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load saved data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('bookingData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        onBookingDataChange(parsedData);
      } catch (error) {
        console.error('Error loading saved booking data:', error);
      }
    }
  }, [onBookingDataChange]);

  // Save data to localStorage whenever bookingData changes
  useEffect(() => {
    localStorage.setItem('bookingData', JSON.stringify(bookingData));
  }, [bookingData]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Customer validation
    if (!bookingData.customerFirstName.trim()) {
      newErrors.customerFirstName = 'Nama depan harus diisi';
    }
    if (!bookingData.customerLastName.trim()) {
      newErrors.customerLastName = 'Nama belakang harus diisi';
    }
    if (!bookingData.customerPhone.trim()) {
      newErrors.customerPhone = 'Nomor handphone harus diisi';
    } else if (!/^[0-9]{8,15}$/.test(bookingData.customerPhone.replace(/\s+/g, ''))) {
      newErrors.customerPhone = 'Nomor handphone tidak valid';
    }
    if (!bookingData.customerEmail.trim()) {
      newErrors.customerEmail = 'Email harus diisi';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingData.customerEmail)) {
      newErrors.customerEmail = 'Format email tidak valid';
    }

    // Traveler validation
    if (!bookingData.travelerFirstName.trim()) {
      newErrors.travelerFirstName = 'Nama depan traveler harus diisi';
    }
    if (!bookingData.travelerLastName.trim()) {
      newErrors.travelerLastName = 'Nama belakang traveler harus diisi';
    }
    if (!bookingData.travelerBirthDate) {
      newErrors.travelerBirthDate = 'Tanggal lahir harus diisi';
    }
    if (!bookingData.travelerEmail.trim()) {
      newErrors.travelerEmail = 'Email traveler harus diisi';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingData.travelerEmail)) {
      newErrors.travelerEmail = 'Format email tidak valid';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      onStepChange(2);
    }, 1000);
  };

  const formatDateForDisplay = (dateString: string): string => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };
  return (
    <div className="min-h-screen bg-gray-50">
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
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Data Pemesanan</h2>
          <p className="text-gray-600 text-lg">Lengkapi data pemesanan untuk melanjutkan</p>
        </div>

        {/* Data Pemesan */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-10 mb-10">
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">Data Pemesan</h3>
            <p className="text-gray-600 text-base">Informasi untuk E-Tiket/Voucher</p>
          </div>

            <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-center">
                <label className="w-full md:w-48 text-sm font-medium text-black mb-2 md:mb-0">Nama Depan & Tengah ( Jika Ada )</label>
                <div className="flex-1">
                  <input
                    type="text"
                    className={`w-full border rounded px-3 py-2 text-black ${errors.customerFirstName ? 'border-red-500' : 'border-gray-300'}`}
                    value={bookingData.customerFirstName}
                    onChange={(e) => onBookingDataChange({...bookingData, customerFirstName: e.target.value})}
                    placeholder="Masukkan nama depan"
                  />
                  {errors.customerFirstName && <p className="text-red-500 text-xs mt-1">{errors.customerFirstName}</p>}
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center">
                <label className="w-full md:w-48 text-sm font-medium text-black mb-2 md:mb-0">Nama Belakang</label>
                <div className="flex-1">
                  <input
                    type="text"
                    className={`w-full border rounded px-3 py-2 text-black ${errors.customerLastName ? 'border-red-500' : 'border-gray-300'}`}
                    value={bookingData.customerLastName}
                    onChange={(e) => onBookingDataChange({...bookingData, customerLastName: e.target.value})}
                    placeholder="Masukkan nama belakang"
                  />
                  {errors.customerLastName && <p className="text-red-500 text-xs mt-1">{errors.customerLastName}</p>}
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center">
                <label className="w-full md:w-48 text-sm font-medium text-black mb-2 md:mb-0">No. Handphone</label>
                <div className="flex flex-1">
                  <select className="border border-gray-300 rounded-l px-3 py-2 bg-white text-black">
                    <option>+62</option>
                  </select>
                  <input
                    type="tel"
                    className={`flex-1 border-t border-r border-b rounded-r px-3 py-2 text-black ${errors.customerPhone ? 'border-red-500' : 'border-gray-300'}`}
                    value={bookingData.customerPhone}
                    onChange={(e) => onBookingDataChange({...bookingData, customerPhone: e.target.value})}
                    placeholder="81234567890"
                  />
                </div>
                {errors.customerPhone && <p className="text-red-500 text-xs mt-1">{errors.customerPhone}</p>}
              </div>

              <div className="flex flex-col md:flex-row md:items-center">
                <label className="w-full md:w-48 text-sm font-medium text-black mb-2 md:mb-0">E-mail</label>
                <div className="flex-1">
                  <input
                    type="email"
                    className={`w-full border rounded px-3 py-2 text-black ${errors.customerEmail ? 'border-red-500' : 'border-gray-300'}`}
                    value={bookingData.customerEmail}
                    onChange={(e) => onBookingDataChange({...bookingData, customerEmail: e.target.value})}
                    placeholder="nama@email.com"
                  />
                  {errors.customerEmail && <p className="text-red-500 text-xs mt-1">{errors.customerEmail}</p>}
                </div>
              </div>
            </div>

            <div className="text-center mt-10">
              <button className="bg-blue-600 text-white px-10 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg text-lg">
                Simpan Data Pemesan
              </button>
            </div>
        </div>
        
        {/* Data Traveler */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-10">
          <div className="mb-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">Data Traveler</h3>
            <p className="text-gray-600 text-base">Informasi penumpang penerbangan</p>
          </div>

            <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-center">
                <label className="w-full md:w-48 text-sm font-medium text-black mb-2 md:mb-0">Nama Depan & Tengah ( Jika Ada )</label>
                <div className="flex flex-1">
                  <select
                    className="border border-gray-300 rounded-l px-3 py-2 bg-white text-black w-full md:w-20"
                    value={bookingData.travelerTitle}
                    onChange={(e) => onBookingDataChange({...bookingData, travelerTitle: e.target.value})}
                  >
                    <option>Mr</option>
                    <option>Mrs</option>
                    <option>Ms</option>
                  </select>
                  <input
                    type="text"
                    className={`flex-1 border-t border-r border-b rounded-r px-3 py-2 text-black ${errors.travelerFirstName ? 'border-red-500' : 'border-gray-300'}`}
                    value={bookingData.travelerFirstName}
                    onChange={(e) => onBookingDataChange({...bookingData, travelerFirstName: e.target.value})}
                    placeholder="Masukkan nama depan"
                  />
                </div>
                {errors.travelerFirstName && <p className="text-red-500 text-xs mt-1">{errors.travelerFirstName}</p>}
              </div>

              <div className="flex flex-col md:flex-row md:items-center">
                <label className="w-full md:w-48 text-sm font-medium text-black mb-2 md:mb-0">Nama Belakang</label>
                <div className="flex-1">
                  <input
                    type="text"
                    className={`w-full border rounded px-3 py-2 text-black ${errors.travelerLastName ? 'border-red-500' : 'border-gray-300'}`}
                    value={bookingData.travelerLastName}
                    onChange={(e) => onBookingDataChange({...bookingData, travelerLastName: e.target.value})}
                    placeholder="Masukkan nama belakang"
                  />
                  {errors.travelerLastName && <p className="text-red-500 text-xs mt-1">{errors.travelerLastName}</p>}
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center">
                <label className="w-full md:w-48 text-sm font-medium text-black mb-2 md:mb-0">Tanggal Lahir</label>
                <div className="flex-1">
                  <input
                    type="date"
                    className={`w-full border rounded px-3 py-2 text-black ${errors.travelerBirthDate ? 'border-red-500' : 'border-gray-300'}`}
                    value={bookingData.travelerBirthDate}
                    onChange={(e) => onBookingDataChange({...bookingData, travelerBirthDate: e.target.value})}
                    max={new Date().toISOString().split('T')[0]}
                  />
                  {errors.travelerBirthDate && <p className="text-red-500 text-xs mt-1">{errors.travelerBirthDate}</p>}
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center">
                <label className="w-full md:w-48 text-sm font-medium text-black mb-2 md:mb-0">Email</label>
                <div className="flex-1">
                  <input
                    type="email"
                    className={`w-full border rounded px-3 py-2 text-black ${errors.travelerEmail ? 'border-red-500' : 'border-gray-300'}`}
                    value={bookingData.travelerEmail}
                    onChange={(e) => onBookingDataChange({...bookingData, travelerEmail: e.target.value})}
                    placeholder="nama@email.com"
                  />
                  {errors.travelerEmail && <p className="text-red-500 text-xs mt-1">{errors.travelerEmail}</p>}
                </div>
              </div>
            </div>

            <div className="text-center mt-10">
              <button
                className={`px-10 py-4 rounded-lg font-semibold transition-colors shadow-lg text-lg ${
                  isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed text-white'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Memproses...
                  </div>
                ) : (
                  'Lanjutkan ke Review'
                )}
              </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PesanSection;