'use client';

import { AppProvider } from '@/lib/AppContext';
import Eticket from '../components/Eticket';

export default function EticketPage() {
  return (
    <AppProvider>
      <div className="container mx-auto py-8">
        <Eticket />
      </div>
    </AppProvider>
  );
}