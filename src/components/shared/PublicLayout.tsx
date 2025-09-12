'use client';

import PublicNavbar from './PublicNavbar';
import Footer from './Footer';

interface PublicLayoutProps {
  children: React.ReactNode;
}

/**
 * Layout component for public pages (no authentication required)
 * Includes public navbar and footer
 */
export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Public Navbar */}
      <PublicNavbar />
      
      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}
