'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { authApi } from '@/lib/api';
import { useUser } from '@/lib/useUser';
import { useState } from 'react';

interface SidebarItem {
  label: string;
  href: string;
  icon?: string;
  isLogout?: boolean;
  adminOnly?: boolean; // New property for admin-only items
}

const sidebarItems: SidebarItem[] = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Frontend', href: '/frontend' },
  { label: 'Pengiklanan', href: '/pengiklanan' },
  { label: 'Produk', href: '/produk' },
  { label: 'Transaksi', href: '/transaksi' },
  { label: 'Pesanan', href: '/pesanan' },
  { label: 'Payment Admin', href: '/payment-admin', adminOnly: true }, // Admin-only menu item
  { label: 'Deposit', href: '/deposit' },
  { label: 'Laporan', href: '/laporan' },
  { label: 'Layanan Konsumen', href: '/layanan-konsumen' },
  { label: 'Logout', href: '/logout', isLogout: true },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useUser(); // Get user data to check role
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Check if user is admin
  const isAdmin = user?.role === 'admin';

  // Filter sidebar items based on user role
  const visibleItems = sidebarItems.filter(item => {
    // Show admin-only items only to admin users
    if (item.adminOnly) {
      return isAdmin;
    }
    // Show all other items to everyone
    return true;
  });

  const handleLogout = async () => {
    if (isLoggingOut) return; // Prevent double clicks
    
    setIsLoggingOut(true);
    
    try {
      // Call logout API to clear httpOnly cookies
      await authApi.logout();
      console.log('User logged out successfully');
      
      // Redirect to login (middleware will handle further protection)
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
      // Even if logout API fails, redirect to login
      router.push('/login');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <aside className="w-64 bg-gray-200 min-h-screen">
      <nav className="py-4">
        <ul className="space-y-1">
          {visibleItems.map((item) => {
            const isActive = pathname === item.href || (item.href === '/dashboard' && pathname === '/dashboard');
            
            return (
              <li key={item.href}>
                {item.isLogout ? (
                  <button
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="w-full text-left block px-6 py-3 text-gray-700 hover:bg-gray-300 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoggingOut ? 'Logging out...' : item.label}
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={`
                      block px-6 py-3 text-gray-700 hover:bg-gray-300 transition-colors duration-200
                      ${isActive ? 'bg-gray-400 font-medium' : ''}
                      ${item.adminOnly ? 'border-l-4 border-red-500' : ''} // Visual indicator for admin items
                    `}
                  >
                    {item.label}
                    {item.adminOnly && (
                      <span className="ml-2 text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">
                        Admin
                      </span>
                    )}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
