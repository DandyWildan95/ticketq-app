'use client';

import Pesan from './components/Pesan';
import Review from './components/Review';
import Bayar from './components/Bayar';
import Eticket from './components/Eticket';
import PaymentConfigWarningBanner from './components/PaymentConfigWarningBanner';
import { AppProvider, useAppContext } from '@/lib/AppContext';

// Separate the PaymentFlow component to be used inside the AppProvider
function PaymentFlow() {
  // Only use the context after being wrapped by the provider
  const { state } = useAppContext();
  const { currentStep } = state;

  return (
    <div className="container mx-auto py-8">
      <PaymentConfigWarningBanner />
      {currentStep === 'data-pemesanan' && <Pesan />}
      {currentStep === 'review' && <Review />}
      {currentStep === 'pembayaran-1' && <Bayar />}
      {currentStep === 'pembayaran-6' && <Eticket />}
    </div>
  );
}

export default function PaymentPage() {
  return <PaymentFlow />;
}