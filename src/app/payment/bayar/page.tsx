'use client';

import { AppProvider } from '@/lib/AppContext';
import Bayar from '../components/Bayar';

export default function BayarPage() {
  return (
    <AppProvider>
      <div className="container mx-auto py-8">
        <Bayar />
      </div>
    </AppProvider>
  );
}