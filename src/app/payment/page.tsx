'use client';

import Bayar from './components/Bayar';
import PaymentConfigWarning from './components/PaymentConfigWarning';
import { AppProvider } from '@/lib/AppContext';

export default function PaymentPage() {
  return (
    <AppProvider>
      <div className="container mx-auto py-8">
        <PaymentConfigWarning />
        <Bayar />
      </div>
    </AppProvider>
  );
}