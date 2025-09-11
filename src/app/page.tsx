'use client';

import { AppProvider } from '@/lib/AppContext';
import MainLayout from '@/components/shared/MainLayout';
import PaymentSidebar from '@/components/shared/PaymentSidebar';
import OrderSummary from '@/components/shared/OrderSummary';
import FormCard from '@/components/shared/FormCard';
import FormInput from '@/components/shared/FormInput';
import FormSelect from '@/components/shared/FormSelect';
import FormButton from '@/components/shared/FormButton';
import ReviewStep from '@/components/steps/ReviewStep';
import PaymentStep1 from '@/components/steps/PaymentStep1';
import PaymentStep2 from '@/components/steps/PaymentStep2';
import PaymentStep3 from '@/components/steps/PaymentStep3';
import PaymentSuccessStep from '@/components/steps/PaymentSuccessStep';
import { useAppContext } from '@/lib/AppContext';
import { useStepNavigation } from '@/lib/useStepNavigation';
import { useState, useEffect } from 'react';
import FerryTicketDashboard from "@/components/organisms/FerryTicketDashboard";

// Main App Component
function TiketQApp() {
  const { state, dispatch } = useAppContext();
  const { currentStep, goToNextStep, goToPreviousStep, canProceedToNext } = useStepNavigation();
  
  const { bookerData, travelerData, paymentMethod, flightDetails, priceBreakdown } = state;
  
  // Track whether user has attempted to submit the form
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  
  // Track which fields the user has interacted with
  const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set());
  
  // State for "same as booker" checkbox
  const [isSameAsBooker, setIsSameAsBooker] = useState(false);

  const handleBookerDataChange = (field: string, value: string) => {
    dispatch({ type: 'UPDATE_BOOKER_DATA', payload: { [field]: value } });
    // Mark field as touched
    setTouchedFields(prev => new Set(prev).add(field));
  };

  const handleTravelerDataChange = (field: string, value: string) => {
    if (field.startsWith('dateOfBirth.')) {
      const dateField = field.split('.')[1] as 'day' | 'month' | 'year';
      dispatch({
        type: 'UPDATE_TRAVELER_DATA',
        payload: {
          dateOfBirth: {
            ...travelerData.dateOfBirth,
            [dateField]: value
          }
        }
      });
      // Mark date of birth field as touched
      setTouchedFields(prev => new Set(prev).add('dateOfBirth'));
    } else {
      dispatch({ type: 'UPDATE_TRAVELER_DATA', payload: { [field]: value } });
      // Mark field as touched
      setTouchedFields(prev => new Set(prev).add(field));
    }
  };

  // Function to copy booker data to traveler data
  const copyBookerToTraveler = () => {
    dispatch({
      type: 'UPDATE_TRAVELER_DATA',
      payload: {
        firstName: bookerData.firstName,
        lastName: bookerData.lastName,
        email: bookerData.email
      }
    });
  };

  // Handle checkbox change
  const handleSameAsBookerChange = (checked: boolean) => {
    setIsSameAsBooker(checked);
    if (checked) {
      copyBookerToTraveler();
    } else {
      // Clear traveler data when unchecked
      dispatch({
        type: 'UPDATE_TRAVELER_DATA',
        payload: {
          firstName: '',
          lastName: '',
          email: '',
          dateOfBirth: {
            day: '',
            month: '',
            year: ''
          }
        }
      });
    }
  };

  const handlePaymentMethodChange = (method: any) => {
    dispatch({ type: 'UPDATE_PAYMENT_METHOD', payload: method });
  };

  // Helper function to check if a field has an error
  // Only show errors after user has attempted to submit AND field has been touched
  const getFieldError = (fieldName: string, value: string, validationFn?: (value: string) => boolean): boolean => {
    if (!hasAttemptedSubmit) return false; // Don't show errors initially
    if (!touchedFields.has(fieldName)) return false; // Don't show errors for untouched fields
    
    if (!value) return true; // Empty required field
    if (validationFn) return !validationFn(value); // Custom validation
    return false;
  };

  // Validation functions
  const validatePhone = (phone: string): boolean => /^[0-9]{10,15}$/.test(phone);
  const validateEmail = (email: string): boolean => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  const validateDateOfBirth = (dateOfBirth: { day: string; month: string; year: string }): boolean => {
    const { day, month, year } = dateOfBirth;
    if (!day || !month || !year) return false;
    if (!/^\d+$/.test(day) || !/^\d+$/.test(month) || !/^\d+$/.test(year)) return false;
    
    const dayNum = parseInt(day);
    const monthNum = parseInt(month);
    const yearNum = parseInt(year);
    
    return dayNum >= 1 && dayNum <= 31 && monthNum >= 1 && monthNum <= 12 && yearNum >= 1900 && yearNum <= new Date().getFullYear();
  };

  // Handle next step with validation
  const handleNextStep = () => {
    if (currentStep === 'data-pemesanan') {
      // Set attempt flag when trying to proceed from data entry step
      setHasAttemptedSubmit(true);
      
      // Check if we can proceed
      if (canProceedToNext()) {
        goToNextStep();
        // Reset attempt flag for next step
        setHasAttemptedSubmit(false);
      }
    } else {
      // For other steps, just proceed normally
      goToNextStep();
    }
  };

  // Get validation errors for current step
  const getCurrentStepErrors = () => {
    if (!hasAttemptedSubmit) return [];
    
    const errors: string[] = [];
    
    if (currentStep === 'data-pemesanan') {
      const { firstName, lastName, phone, email } = bookerData;
      const { firstName: tFirstName, lastName: tLastName, dateOfBirth, email: tEmail } = travelerData;
      
      // Booker data validation
      if (!firstName) errors.push('Nama depan pemesan harus diisi');
      if (!lastName) errors.push('Nama belakang pemesan harus diisi');
      if (!phone) {
        errors.push('Nomor handphone pemesan harus diisi');
      } else if (!validatePhone(phone)) {
        errors.push('Nomor handphone harus 10-15 digit angka');
      }
      if (!email) {
        errors.push('Email pemesan harus diisi');
      } else if (!validateEmail(email)) {
        errors.push('Format email pemesan tidak valid');
      }
      
      // Traveler data validation
      if (!tFirstName) errors.push('Nama depan traveler harus diisi');
      if (!tLastName) errors.push('Nama belakang traveler harus diisi');
      if (!validateDateOfBirth(dateOfBirth)) {
        errors.push('Tanggal lahir traveler tidak valid');
      }
      if (!tEmail) {
        errors.push('Email traveler harus diisi');
      } else if (!validateEmail(tEmail)) {
        errors.push('Format email traveler tidak valid');
      }
    }
    
    return errors;
  };

  // Reset attempt flag and touched fields when step changes (for clean validation state)
  useEffect(() => {
    // Reset attempt flag and touched fields when step changes
    setHasAttemptedSubmit(false);
    setTouchedFields(new Set());
  }, [currentStep]);

  // Handle previous step - reset attempt flag when going back to data entry
  const handlePreviousStep = () => {
    if (currentStep === 'review') {
      // Reset attempt flag and touched fields when going back to data entry step
      setHasAttemptedSubmit(false);
      setTouchedFields(new Set());
    }
    goToPreviousStep();
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'data-pemesanan':
        return (
          <div className="space-y-8">
            {/* Booker Data Section */}
            <div>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-black leading-tight mb-4">
                Data Pemesan
              </h2>
              <FormCard 
                title="Data Pemesan (untuk e-ticket & voucher)" 
                subtitle=""
              >
              <div className="grid grid-cols-1 gap-6">
                <FormInput
                  label="Nama Depan & Tengah (Jika Ada)"
                  value={bookerData.firstName}
                  onChange={(value) => handleBookerDataChange('firstName', value)}
                  placeholder=""
                  required
                  error={getFieldError('firstName', bookerData.firstName)}
                  tooltip="Masukkan nama depan dan tengah Anda (contoh: John Michael)"
                />
                <FormInput
                  label="Nama Belakang"
                  value={bookerData.lastName}
                  onChange={(value) => handleBookerDataChange('lastName', value)}
                  placeholder=""
                  required
                  error={getFieldError('lastName', bookerData.lastName)}
                  tooltip="Masukkan nama belakang Anda (contoh: Smith)"
                />
                <FormInput
                  label="No. Handphone"
                  value={bookerData.phone}
                  onChange={(value) => handleBookerDataChange('phone', value)}
                  type="tel"
                  placeholder=""
                  maxLength={15}
                  required
                  error={getFieldError('phone', bookerData.phone, validatePhone)}
                  tooltip="Masukkan nomor handphone Anda (contoh: 08123456789)"
                />
                <FormInput
                  label="E-mail"
                  value={bookerData.email}
                  onChange={(value) => handleBookerDataChange('email', value)}
                  type="email"
                  placeholder=""
                  pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                  required
                  error={getFieldError('email', bookerData.email, validateEmail)}
                  tooltip="Masukkan alamat email Anda (contoh: john@email.com)"
                />
              </div>
              <div className="flex justify-end mt-6">
                <FormButton onClick={() => console.log('Booker data saved')} variant="secondary">
                  Simpan
                </FormButton>
              </div>
              </FormCard>
            </div>

            {/* Traveler Data Section */}
            <div>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-black leading-tight mb-4">
                Data Traveler
              </h2>
              <FormCard 
                title="Data Traveler (Person 1)" 
                subtitle=""
              >
              {/* Same as Booker Checkbox */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isSameAsBooker}
                    onChange={(e) => handleSameAsBookerChange(e.target.checked)}
                    className="w-5 h-5 text-primary-blue bg-white border-2 border-gray-300 rounded focus:ring-primary-blue focus:ring-2"
                  />
                  <span className="text-sm md:text-xl lg:text-2xl font-semibold text-black">
                    Data Traveler sama dengan Data Pemesan
                  </span>
                </label>
                <p className="text-xs md:text-sm text-gray-600 mt-2 ml-8">
                  Centang untuk mengisi otomatis data traveler dengan data pemesan
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 md:gap-6">
                <FormInput
                  label="Nama Depan & Tengah (Jika Ada)"
                  value={travelerData.firstName}
                  onChange={(value) => handleTravelerDataChange('firstName', value)}
                  placeholder=""
                  required
                  error={getFieldError('firstName', travelerData.firstName)}
                  tooltip="Masukkan nama depan dan tengah traveler (contoh: John Michael)"
                  disabled={isSameAsBooker}
                  prefixSelect={{
                    value: travelerData.title,
                    onChange: (value) => handleTravelerDataChange('title', value),
                    options: [
                      { value: 'Mr', label: 'Mr' },
                      { value: 'Mrs', label: 'Mrs' },
                      { value: 'Ms', label: 'Ms' },
                      { value: 'Dr', label: 'Dr' }
                    ],
                    disabled: isSameAsBooker
                  }}
                />
                <FormInput
                  label="Nama Belakang"
                  value={travelerData.lastName}
                  onChange={(value) => handleTravelerDataChange('lastName', value)}
                  placeholder=""
                  required
                  error={getFieldError('lastName', travelerData.lastName)}
                  tooltip="Masukkan nama belakang traveler (contoh: Smith)"
                  disabled={isSameAsBooker}
                />
                <div className="mb-4 md:mb-6">
                  {/* Mobile: Stack vertically, Desktop: Side by side */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-6">
                    <label className="text-lg md:text-2xl lg:text-3xl font-semibold leading-tight md:leading-[47px] text-black">
                      Tanggal Lahir
                      <span className="text-red-500 ml-1">*</span>
                    </label>
                    {/* Mobile: Stack inputs vertically, Desktop: Horizontal */}
                    <div className="w-full md:w-[500px] flex flex-col md:flex-row gap-2 md:gap-4">
                      <div className="w-full md:w-[120px]">
                        <input
                          type="text"
                          value={travelerData.dateOfBirth.day}
                          onChange={(e) => handleTravelerDataChange('dateOfBirth.day', e.target.value)}
                          placeholder="DD"
                          maxLength={2}
                          pattern="[0-9]{1,2}"
                          className={`
                            w-full h-12 md:h-[60px] px-3 md:px-4 py-2 
                            bg-white border-2 rounded-lg md:rounded-[10px]
                            text-base md:text-xl lg:text-2xl font-semibold text-center
                            focus:outline-none transition-all duration-200
                            ${getFieldError('day', travelerData.dateOfBirth.day)
                              ? 'border-red-500 text-red-600 bg-red-50' 
                              : 'border-gray-border text-black focus:border-primary-blue'
                            }
                          `}
                        />
                      </div>
                      <div className="w-full md:w-[120px]">
                        <input
                          type="text"
                          value={travelerData.dateOfBirth.month}
                          onChange={(e) => handleTravelerDataChange('dateOfBirth.month', e.target.value)}
                          placeholder="MM"
                          maxLength={2}
                          pattern="[0-9]{1,2}"
                          className={`
                            w-full h-12 md:h-[60px] px-3 md:px-4 py-2 
                            bg-white border-2 rounded-lg md:rounded-[10px]
                            text-base md:text-xl lg:text-2xl font-semibold text-center
                            focus:outline-none transition-all duration-200
                            ${getFieldError('month', travelerData.dateOfBirth.month)
                              ? 'border-red-500 text-red-600 bg-red-50' 
                              : 'border-gray-border text-black focus:border-primary-blue'
                            }
                          `}
                        />
                      </div>
                      <div className="w-full md:w-[140px]">
                        <input
                          type="text"
                          value={travelerData.dateOfBirth.year}
                          onChange={(e) => handleTravelerDataChange('dateOfBirth.year', e.target.value)}
                          placeholder="YYYY"
                          maxLength={4}
                          pattern="[0-9]{4}"
                          className={`
                            w-full h-12 md:h-[60px] px-3 md:px-4 py-2 
                            bg-white border-2 rounded-lg md:rounded-[10px]
                            text-base md:text-xl lg:text-2xl font-semibold text-center
                            focus:outline-none transition-all duration-200
                            ${getFieldError('year', travelerData.dateOfBirth.year)
                              ? 'border-red-500 text-red-600 bg-red-50' 
                              : 'border-gray-border text-black focus:border-primary-blue'
                            }
                          `}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <FormInput
                  label="E-mail"
                  value={travelerData.email}
                  onChange={(value) => handleTravelerDataChange('email', value)}
                  type="email"
                  placeholder=""
                  pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                  required
                  error={getFieldError('email', travelerData.email)}
                  tooltip="Masukkan alamat email traveler (contoh: john@email.com)"
                  disabled={isSameAsBooker}
                />
              </div>
              <div className="flex justify-end mt-4 md:mt-6">
                <FormButton onClick={() => console.log('Traveler data saved')} variant="secondary">
                  Simpan
                </FormButton>
              </div>
              </FormCard>
            </div>
          </div>
        );

      case 'review':
        return <ReviewStep />;

      case 'pembayaran-1':
        return <PaymentStep1 />;

      case 'pembayaran-2':
        return <PaymentStep2 />;

      case 'pembayaran-3':
        return <PaymentStep3 />;

      case 'pembayaran-6':
        return <PaymentSuccessStep />;

      default:
        return (
          <div className="text-center py-12">
            <h2 className="text-3xl font-bold text-gray-600 mb-4">
              Step: {currentStep}
            </h2>
            <p className="text-lg text-gray-500">
              This step will be implemented next
            </p>
          </div>
        );
    }
  };

  // Don't show navigation buttons on success step or verification step
  const showNavigation = currentStep !== 'pembayaran-6' && currentStep !== 'pembayaran-3';

  return (
    <MainLayout currentStep={currentStep}>
      <div className="flex min-h-screen">
        {/* Left Sidebar - Payment Methods (only show on payment steps) */}
        {currentStep.startsWith('pembayaran') && currentStep !== 'pembayaran-6' && (
          <PaymentSidebar 
            selectedMethod={paymentMethod}
            onMethodChange={handlePaymentMethodChange}
          />
        )}
        
        {/* Main Content Area */}
        <div className="flex-1 p-4 md:p-8 bg-gray-300">
          <div className="max-w-6xl mx-auto">
            {renderCurrentStep()}
            
            {/* Validation Errors Display */}
            {hasAttemptedSubmit && getCurrentStepErrors().length > 0 && (
              <div className="mt-8 p-4 bg-red-50 border border-red-200 rounded-lg">
                <h3 className="text-lg font-semibold text-red-800 mb-3">
                  Mohon periksa data berikut:
                </h3>
                <ul className="list-disc list-inside space-y-1">
                  {getCurrentStepErrors().map((error, index) => (
                    <li key={index} className="text-red-700">{error}</li>
                  ))}
                </ul>
              </div>
            )}
            
            {/* Navigation Buttons */}
            {showNavigation && (
              <div className="flex justify-between mt-12">
                {/* Only show Previous button if not on first step */}
                {currentStep !== 'data-pemesanan' && (
                  <FormButton 
                    onClick={handlePreviousStep}
                    variant="secondary"
                  >
                    Kembali
                  </FormButton>
                )}
                
                {/* Show Next button on right side, or center it if no Previous button */}
                <div className={currentStep === 'data-pemesanan' ? 'w-full flex justify-center' : ''}>
                  <FormButton 
                    onClick={handleNextStep}
                    variant="primary"
                    disabled={!canProceedToNext()}
                  >
                    {currentStep === 'data-pemesanan' ? 'Lanjutkan' : 
                     currentStep === 'review' ? 'Lanjutkan Pembayaran' : 
                     currentStep === 'pembayaran-1' ? 'Verifikasi Pembayaran' : 
                     currentStep === 'pembayaran-2' ? 'Lanjutkan' : 'Next'}
                  </FormButton>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Right Sidebar - Order Summary (only show on payment steps) */}
        {currentStep.startsWith('pembayaran') && currentStep !== 'pembayaran-6' && (
          <OrderSummary 
            flightDetails={flightDetails}
            priceBreakdown={priceBreakdown}
          />
        )}
      </div>
    </MainLayout>
  );
}

// Root component with AppProvider
export default function Home() {
  return (
    <AppProvider>
      <TiketQApp />
    </AppProvider>
  );
}
