'use client';

import { AppProvider } from '@/lib/AppContext';
import { ReactNode } from 'react';

export default function PaymentLayout({ children }: { children: ReactNode }) {
  return (
    <AppProvider>
      {children}
    </AppProvider>
  );
}