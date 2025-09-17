'use client';

import Pesan from './components/Pesan';
import Review from './components/Review';
import Bayar from './components/Bayar';
import Eticket from './components/Eticket';
import PaymentConfigWarning from './components/PaymentConfigWarning';
import { AppProvider, useAppContext } from '@/lib/AppContext';

function PaymentFlow() {
  const { state } = useAppContext();
  const { currentStep } = state;

  return (
    <div className="container mx-auto py-8">
      <PaymentConfigWarning />
      {currentStep === 'data-pemesanan' && <Pesan />}
      {currentStep === 'review' && <Review />}
      {currentStep === 'pembayaran-1' && <Bayar />}
      {currentStep === 'pembayaran-6' && <Eticket />}
    </div>
  );
}

export default function PaymentPage() {
  return (
    <AppProvider>
      <PaymentFlow />
    </AppProvider>
  );
}