'use client';

import Header from './Header';
import Footer from './Footer';

interface MainLayoutProps {
  children: React.ReactNode;
  currentStep: string;
}

export default function MainLayout({ children, currentStep }: MainLayoutProps) {
  // Show timer for payment steps
  const showTimer = currentStep.startsWith('pembayaran') && currentStep !== 'pembayaran-6';
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-300 overflow-x-hidden">
      <Header currentStep={currentStep} showTimer={showTimer} />
      <main className="flex-1 bg-gray-300 w-full px-4 sm:px-6 md:px-8">
        {children}
      </main>
      <Footer />
    </div>
  );
}
