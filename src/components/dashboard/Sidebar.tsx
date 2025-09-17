'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { authApi } from '@/lib/api';
import { useState } from 'react';

interface SidebarItem {
  label: string;
  href: string;
  icon?: string;
  isLogout?: boolean;
}

const sidebarItems: SidebarItem[] = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Frontend', href: '/frontend' },
  { label: 'Pengiklanan', href: '/pengiklanan' },
  { label: 'Produk', href: '/produk' },
  { label: 'Transaksi', href: '/transaksi' },
  { label: 'Pesanan', href: '/pesanan' },
  { label: 'Payment Admin', href: '/payment-admin' },
  { label: 'Deposit', href: '/deposit' },
  { label: 'Laporan', href: '/laporan' },
  { label: 'Layanan Konsumen', href: '/layanan-konsumen' },
  { label: 'Logout', href: '/logout', isLogout: true },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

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
          {sidebarItems.map((item) => {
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
                    `}
                  >
                    {item.label}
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
