'use client';

import React, { useState } from 'react';
import { BookingData, PriceData, PaymentMethod } from '../../types/booking';
import PesanSection from './steps/PesanSection';
import ReviewSection from './steps/ReviewSection';
import BayarSection from './steps/BayarSection';
import WaitingVerificationSection from './steps/WaitingVerificationSection';
import ETiketSection from './steps/ETiketSection';

const BookingFlow: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedBank, setSelectedBank] = useState('BCA');
  const [bookingData, setBookingData] = useState<BookingData>({
    customerFirstName: '',
    customerLastName: '',
    customerPhone: '',
    customerEmail: '',
    travelerTitle: 'Mr',
    travelerFirstName: '',
    travelerLastName: '',
    travelerBirthDate: '',
    travelerEmail: ''
  });
  
  // DANA Payment states
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Payment Verification states
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  
  // Payment method tracking
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bank');

  const priceData: PriceData = {
    ticketPrice: 1731000,
    insurance: 87000,
    serviceFee: 10000,
    total: 1828000
  };

  const renderFooter = () => {
    return (
      <footer className="text-white py-8" style={{backgroundColor: '#4267B2'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">TiketQ</h3>
              <p className="text-sm text-blue-200">Platform booking tiket pesawat terpercaya di Indonesia</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Layanan</h4>
              <ul className="space-y-2 text-sm text-blue-200">
                <li>Tiket Pesawat</li>
                <li>Hotel</li>
                <li>Paket Wisata</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Bantuan</h4>
              <ul className="space-y-2 text-sm text-blue-200">
                <li>Pusat Bantuan</li>
                <li>Hubungi Kami</li>
                <li>FAQ</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Kontak</h4>
              <ul className="space-y-2 text-sm text-blue-200">
                <li>Email: info@tiketq.com</li>
                <li>Phone: 0804-1-500-777</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-400 mt-8 pt-6 text-center text-sm text-blue-200">
            <p>&copy; 2023 TiketQ. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  };

  const renderCurrentStep = () => {
    // Step 1: Pesan (Data Pemesanan & Data Traveler)
    if (currentStep === 1) {
      return (
        <PesanSection
          bookingData={bookingData}
          onBookingDataChange={setBookingData}
          onStepChange={setCurrentStep}
          renderFooter={renderFooter}
        />
      );
    }

    // Step 2: Review (Review & Konfirmasi)
    if (currentStep === 2) {
      return (
        <ReviewSection
          bookingData={bookingData}
          priceData={priceData}
          onStepChange={setCurrentStep}
          renderFooter={renderFooter}
        />
      );
    }

    // Steps 3-8: Bayar (Pembayaran)
    if (currentStep >= 3 && currentStep <= 8) {
      return (
        <BayarSection
          bookingData={bookingData}
          priceData={priceData}
          currentStep={currentStep}
          selectedBank={selectedBank}
          paymentMethod={paymentMethod}
          phoneNumber={phoneNumber}
          isProcessing={isProcessing}
          uploadedFile={uploadedFile}
          dragActive={dragActive}
          onStepChange={setCurrentStep}
          onBankSelect={setSelectedBank}
          onPaymentMethodChange={setPaymentMethod}
          onPhoneNumberChange={setPhoneNumber}
          onProcessingChange={setIsProcessing}
          onFileUpload={setUploadedFile}
          onDragActiveChange={setDragActive}
          renderFooter={renderFooter}
        />
      );
    }

    // Step 9: Waiting Payment Verification
    if (currentStep === 9) {
      return (
        <WaitingVerificationSection
          bookingData={bookingData}
          onStepChange={setCurrentStep}
          renderFooter={renderFooter}
        />
      );
    }

    // Step 10: E-Tiket
    if (currentStep === 10) {
      return (
        <ETiketSection
          bookingData={bookingData}
          renderFooter={renderFooter}
        />
      );
    }

    // Default fallback
    return (
      <PesanSection
        bookingData={bookingData}
        onBookingDataChange={setBookingData}
        onStepChange={setCurrentStep}
        renderFooter={renderFooter}
      />
    );
  };

  return (
    <div>
      {renderCurrentStep()}
    </div>
  );
};

export default BookingFlow;