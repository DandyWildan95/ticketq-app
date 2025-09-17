'use client';

import Image from 'next/image';
import Link from 'next/link';

/**
 * Public Navbar component for pages that don't require authentication
 * Shows logo and login button only
 */
export default function PublicNavbar() {
  return (
    <nav className="bg-primary-blue shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <Image 
                src="/assets/tiketq_logo.webp" 
                alt="TiketQ Logo" 
                width={120} 
                height={36} 
                priority
                className="h-9 w-auto drop-shadow-sm"
              />
            </Link>
          </div>

          {/* Login Button */}
          <div className="flex items-center space-x-4">
            <Link
              href="/login"
              className="bg-white text-primary-blue px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200 shadow-sm"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
