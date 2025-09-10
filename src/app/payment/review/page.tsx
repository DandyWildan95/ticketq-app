'use client';

import { AppProvider } from '@/lib/AppContext';
import Review from '../components/Review';

export default function ReviewPage() {
  return (
    <AppProvider>
      <div className="container mx-auto py-8">
        <Review />
      </div>
    </AppProvider>
  );
}