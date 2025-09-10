'use client';

import HomepageHeader from '../../components/homepage/HomepageHeader';
import Sidebar from '../../components/homepage/Sidebar';
import Breadcrumb from '../../components/homepage/Breadcrumb';

interface HomepageLayoutProps {
  children: React.ReactNode;
}

export default function HomepageLayout({ children }: HomepageLayoutProps) {
  const breadcrumbItems = [
    { label: 'Home' }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <HomepageHeader />
      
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
