'use client';

import GlobalHeader from '@/components/shared/GlobalHeader';
import Sidebar from '@/components/dashboard/Sidebar';
import Breadcrumb from '@/components/dashboard/Breadcrumb';

interface DashboardLayoutProps {
  children: React.ReactNode;
  userName?: string;
  userEmail?: string;
  userAvatar?: string;
}

export default function DashboardLayout({ 
  children, 
  userName,
  userEmail,
  userAvatar 
}: DashboardLayoutProps) {
  const breadcrumbItems = [
    { label: 'Home' }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Global Header */}
      <GlobalHeader 
        userName={userName}
        userEmail={userEmail}
        userAvatar={userAvatar}
        showMobileMenu={true}
      />
      
      {/* Main Content Area */}
      <div className="flex">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content */}
        <div className="flex-1">
          {/* Breadcrumb */}
          <Breadcrumb items={breadcrumbItems} />
          
          {/* Page Content */}
          <main className="p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
