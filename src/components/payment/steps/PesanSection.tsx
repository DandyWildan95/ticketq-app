'use client';

import React from 'react';
import { BookingData } from '../../../types/booking';

interface PesanSectionProps {
  bookingData: BookingData;
  onBookingDataChange: (data: BookingData) => void;
  onStepChange: (step: number) => void;
  renderFooter: () => React.ReactElement;
}

const PesanSection: React.FC<PesanSectionProps> = ({ bookingData, onBookingDataChange, onStepChange, renderFooter }) => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="text-white py-4" style={{backgroundColor: '#4267B2'}}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2 text-white">TiketQ</h1>
            <div className="text-sm text-white">
              <span className="font-semibold text-white">Pesan</span> <span className="text-white">-</span> <span className="text-white">Review</span> <span className="text-white">-</span> <span className="text-white">Pembayaran</span> <span className="text-white">-</span> <span className="text-white">E-Tiket</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <h2 className="text-black text-2xl font-bold mb-6">Data Pemesanan</h2>
        
        {/* Data Pemesan */}
        <div className="bg-white rounded-lg p-6 mb-6">
          <div className="border border-gray-300 rounded p-4">
            <h3 className="font-semibold mb-4 text-black">Data Pemesan ( untuk E-Tiket/Voucher )</h3>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <label className="w-48 text-sm font-medium text-black">Nama Depan & Tengah ( Jika Ada )</label>
                <input 
                  type="text" 
                  className="flex-1 border border-gray-300 rounded px-3 py-2 text-black"
                  value={bookingData.customerFirstName}
                  onChange={(e) => onBookingDataChange({...bookingData, customerFirstName: e.target.value})}
                />
              </div>
              
              <div className="flex items-center">
                <label className="w-48 text-sm font-medium text-black">Nama Belakang</label>
                <input 
                  type="text" 
                  className="flex-1 border border-gray-300 rounded px-3 py-2 text-black"
                  value={bookingData.customerLastName}
                  onChange={(e) => onBookingDataChange({...bookingData, customerLastName: e.target.value})}
                />
              </div>
              
              <div className="flex items-center">
                <label className="w-48 text-sm font-medium text-black">No. Handphone</label>
                <div className="flex flex-1">
                  <select className="border border-gray-300 rounded-l px-3 py-2 bg-white text-black">
                    <option>+62</option>
                  </select>
                  <input 
                    type="text" 
                    className="flex-1 border-t border-r border-b border-gray-300 rounded-r px-3 py-2 text-black"
                    value={bookingData.customerPhone}
                    onChange={(e) => onBookingDataChange({...bookingData, customerPhone: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="flex items-center">
                <label className="w-48 text-sm font-medium text-black">E-mail</label>
                <input 
                  type="email" 
                  className="flex-1 border border-gray-300 rounded px-3 py-2 text-black"
                  value={bookingData.customerEmail}
                  onChange={(e) => onBookingDataChange({...bookingData, customerEmail: e.target.value})}
                />
              </div>
            </div>
            
            <div className="text-center mt-6">
              <button className="text-white px-8 py-2 rounded hover:opacity-80" style={{backgroundColor: '#4267B2'}}>
                Simpan
              </button>
            </div>
          </div>
        </div>
        
        {/* Data Traveler */}
        <div className="bg-white rounded-lg p-6">
          <div className="border border-gray-300 rounded p-4">
            <h3 className="font-semibold mb-4 text-black">Data Traveler</h3>
            <h4 className="font-medium mb-4 text-black">Person 1</h4>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <label className="w-48 text-sm font-medium text-black">Nama Depan & Tengah ( Jika Ada )</label>
                <div className="flex flex-1">
                  <select 
                    className="border border-gray-300 rounded-l px-3 py-2 bg-white w-20 text-black"
                    value={bookingData.travelerTitle}
                    onChange={(e) => onBookingDataChange({...bookingData, travelerTitle: e.target.value})}
                  >
                    <option>Mr</option>
                    <option>Mrs</option>
                    <option>Ms</option>
                  </select>
                  <input 
                    type="text" 
                    className="flex-1 border-t border-r border-b border-gray-300 rounded-r px-3 py-2 text-black"
                    value={bookingData.travelerFirstName}
                    onChange={(e) => onBookingDataChange({...bookingData, travelerFirstName: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="flex items-center">
                <label className="w-48 text-sm font-medium text-black">Nama Belakang</label>
                <input 
                  type="text" 
                  className="flex-1 border border-gray-300 rounded px-3 py-2 text-black"
                  value={bookingData.travelerLastName}
                  onChange={(e) => onBookingDataChange({...bookingData, travelerLastName: e.target.value})}
                />
              </div>
              
              <div className="flex items-center">
                <label className="w-48 text-sm font-medium text-black">Tanggal Lahir</label>
                <div className="flex space-x-2">
                  <input type="text" className="w-16 border border-gray-300 rounded px-3 py-2 text-black" placeholder="DD" />
                  <input type="text" className="w-16 border border-gray-300 rounded px-3 py-2 text-black" placeholder="MM" />
                  <input type="text" className="w-20 border border-gray-300 rounded px-3 py-2 text-black" placeholder="YYYY" />
                </div>
              </div>
              
              <div className="flex items-center">
                <label className="w-48 text-sm font-medium text-black">Email</label>
                <input 
                  type="text" 
                  className="flex-1 border border-gray-300 rounded px-3 py-2 text-black"
                  value={bookingData.travelerEmail}
                  onChange={(e) => onBookingDataChange({...bookingData, travelerEmail: e.target.value})}
                />
              </div>
            </div>
            
            <div className="text-center mt-6">
              <button 
                className="text-white px-8 py-2 rounded hover:opacity-80"
                style={{backgroundColor: '#4267B2'}}
                onClick={() => onStepChange(2)}
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {renderFooter()}
    </div>
  );
};

export default PesanSection;