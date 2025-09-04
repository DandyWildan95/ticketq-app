'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarItem {
  label: string;
  href: string;
  icon?: string;
}

const sidebarItems: SidebarItem[] = [
  { label: 'Home', href: '/homepage' },
  { label: 'Frontend', href: '/frontend' },
  { label: 'Pengiklanan', href: '/pengiklanan' },
  { label: 'Produk', href: '/produk' },
  { label: 'Transaksi', href: '/transaksi' },
  { label: 'Deposit', href: '/deposit' },
  { label: 'Laporan', href: '/laporan' },
  { label: 'Layanan Konsumen', href: '/layanan-konsumen' },
  { label: 'Logout', href: '/logout' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-gray-200 min-h-screen">
      <nav className="py-4">
        <ul className="space-y-1">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href || (item.href === '/homepage' && pathname === '/homepage');
            
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`
                    block px-6 py-3 text-gray-700 hover:bg-gray-300 transition-colors duration-200
                    ${isActive ? 'bg-gray-400 font-medium' : ''}
                  `}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
