'use client';

import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { authApi } from '@/lib/api';
import { useUser } from '@/lib/useUser';

interface GlobalHeaderProps {
  showMobileMenu?: boolean;
}

export default function GlobalHeader({ 
  showMobileMenu = true
}: GlobalHeaderProps) {
  const router = useRouter();
  const { user, loading, clearUserCache } = useUser();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('IDR');
  const headerRef = useRef<HTMLElement>(null);

  const currencies = [
    { code: 'IDR', name: 'Indonesian Rupiah', flag: '🇮🇩' },
    { code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
    { code: 'SGD', name: 'Singapore Dollar', flag: '🇸🇬' },
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
        setIsCurrencyOpen(false);
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await authApi.logout();
      clearUserCache(); // Clear cached user data
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
      // Force redirect even if logout fails and clear cache
      clearUserCache();
      router.push('/login');
    }
  };

  // Show loading state if user data is still being fetched
  if (loading) {
    return (
      <header ref={headerRef} className="w-full" style={{ backgroundColor: '#4267B2' }}>
        <div className="h-16 flex items-center justify-between px-4">
          {/* Left - Hamburger Menu */}
          {showMobileMenu && (
            <button className="text-white p-2">
              <div className="w-6 h-6 bg-white/20 rounded animate-pulse"></div>
            </button>
          )}

          {/* Center - TiketQ Logo */}
          <div className="flex-1 flex justify-center">
            <span className="text-white text-2xl font-bold tracking-wide">TiketQ</span>
          </div>

          {/* Right - Loading */}
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-white/20 rounded-full animate-pulse"></div>
          </div>
        </div>
      </header>
    );
  }

  // Get user info with fallbacks
  const userName = user?.name || 'User';
  const userEmail = user?.email || '';
  const userAvatar = user?.avatar;

  return (
    <header ref={headerRef} className="w-full" style={{ backgroundColor: '#4267B2' }}>
      <div className="h-16 flex items-center justify-between px-4">
        {/* Left - Hamburger Menu (only show on mobile/dashboard) */}
        {showMobileMenu && (
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Menu"
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M4 6h16M4 12h16M4 18h16" 
              />
            </svg>
          </button>
        )}

        {/* Center - TiketQ Logo */}
        <div className="flex-1 flex justify-center">
          <button 
            onClick={() => router.push('/dashboard')}
            className="flex items-center hover:opacity-80 transition-opacity"
          >
            <span className="text-white text-2xl font-bold tracking-wide">TiketQ</span>
          </button>
        </div>

        {/* Right - Currency Selector & User Menu */}
        <div className="flex items-center gap-4">
          {/* Currency Selector */}
          <div className="relative">
            <button
              onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
              className="flex items-center gap-2 text-white hover:bg-white/10 rounded-lg px-2 py-1 transition-colors"
            >
              <div className="flex items-center gap-1">
                {/* Indonesian Flag */}
                <div className="w-6 h-4 rounded-sm overflow-hidden relative border border-white/20">
                  <div className="absolute top-0 left-0 w-full h-1/2 bg-red-500"></div>
                  <div className="absolute bottom-0 left-0 w-full h-1/2 bg-white"></div>
                </div>
                <span className="text-sm font-medium">{selectedCurrency}</span>
                <svg 
                  className={`w-4 h-4 transition-transform ${isCurrencyOpen ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M19 9l-7 7-7-7" 
                  />
                </svg>
              </div>
            </button>

            {/* Currency Dropdown */}
            {isCurrencyOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-gray-200 min-w-[180px] z-50">
                <div className="py-2">
                  {currencies.map((currency) => (
                    <button
                      key={currency.code}
                      onClick={() => {
                        setSelectedCurrency(currency.code);
                        setIsCurrencyOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-gray-50 transition-colors ${
                        selectedCurrency === currency.code ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                      }`}
                    >
                      <span className="text-lg">{currency.flag}</span>
                      <div>
                        <div className="font-medium">{currency.code}</div>
                        <div className="text-xs text-gray-500">{currency.name}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center gap-2 text-white hover:bg-white/10 rounded-lg px-3 py-2 transition-colors"
            >
              {/* User Avatar */}
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center overflow-hidden">
                {userAvatar ? (
                  <Image
                    src={userAvatar}
                    alt={userName}
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-white font-semibold text-sm">
                    {userName.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
                  </span>
                )}
              </div>
              
              {/* User Name */}
              <span className="text-sm font-medium hidden md:block">{userName}</span>
              
              {/* Dropdown Arrow */}
              <svg 
                className={`w-4 h-4 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M19 9l-7 7-7-7" 
                />
              </svg>
            </button>

            {/* User Dropdown Menu */}
            {isUserMenuOpen && (
              <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 min-w-[220px] z-50 overflow-hidden">
                <div className="py-2">
                  {/* User Info Header */}
                  <div className="px-4 py-4 border-b border-gray-100 bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center overflow-hidden shadow-sm">
                        {userAvatar ? (
                          <Image
                            src={userAvatar}
                            alt={userName}
                            width={48}
                            height={48}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-white font-bold text-lg">
                            {userName.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
                          </span>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900 text-sm">{userName}</div>
                        <div className="text-xs text-gray-600 truncate">{userEmail}</div>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="py-1">
                    {/* Pesanan Saya */}
                    <button
                      onClick={() => {
                        router.push('/pesanan');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors text-left group"
                    >
                      <Image
                        src="/assets/icon_pesanan_saya.webp"
                        alt="Pesanan Saya"
                        width={20}
                        height={20}
                        className="w-5 h-5 group-hover:scale-110 transition-transform"
                      />
                      <span className="text-sm font-medium">Pesanan Saya</span>
                    </button>

                    {/* Daftar Pembelian */}
                    <button
                      onClick={() => {
                        router.push('/transaksi');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors text-left group"
                    >
                      <Image
                        src="/assets/icon_daftar_pembelian.webp"
                        alt="Daftar Pembelian"
                        width={20}
                        height={20}
                        className="w-5 h-5 group-hover:scale-110 transition-transform"
                      />
                      <span className="text-sm font-medium">Daftar Pembelian</span>
                    </button>

                    {/* Riwayat Perjalanan */}
                    <button
                      onClick={() => {
                        router.push('/riwayat');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors text-left group"
                    >
                      <Image
                        src="/assets/icon_riwayat.svg"
                        alt="Riwayat Perjalanan"
                        width={20}
                        height={20}
                        className="w-5 h-5 group-hover:scale-110 transition-transform"
                      />
                      <span className="text-sm font-medium">Riwayat Perjalanan</span>
                    </button>

                    {/* Notifikasi */}
                    <button
                      onClick={() => {
                        router.push('/notifikasi');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors text-left group"
                    >
                      <Image
                        src="/assets/icon_notifikasi.svg"
                        alt="Notifikasi"
                        width={20}
                        height={20}
                        className="w-5 h-5 group-hover:scale-110 transition-transform"
                      />
                      <div className="flex items-center justify-between flex-1">
                        <span className="text-sm font-medium">Notifikasi</span>
                        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">3</span>
                      </div>
                    </button>

                    {/* Divider */}
                    <hr className="my-2 border-gray-200" />

                    {/* Ubah Profile */}
                    <button
                      onClick={() => {
                        router.push('/profile');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors text-left group"
                    >
                      <Image
                        src="/assets/icon_ubah_profile.webp"
                        alt="Ubah Profile"
                        width={20}
                        height={20}
                        className="w-5 h-5 group-hover:scale-110 transition-transform"
                      />
                      <span className="text-sm font-medium">Ubah Profile</span>
                    </button>

                    {/* Pengaturan */}
                    <button
                      onClick={() => {
                        router.push('/pengaturan');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors text-left group"
                    >
                      <Image
                        src="/assets/icon_pengaturan.svg"
                        alt="Pengaturan"
                        width={20}
                        height={20}
                        className="w-5 h-5 group-hover:scale-110 transition-transform"
                      />
                      <span className="text-sm font-medium">Pengaturan</span>
                    </button>

                    {/* Divider */}
                    <hr className="my-2 border-gray-200" />

                    {/* Keluar */}
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors text-left group"
                    >
                      <Image
                        src="/assets/icon_keluar.webp"
                        alt="Keluar"
                        width={20}
                        height={20}
                        className="w-5 h-5 group-hover:scale-110 transition-transform"
                      />
                      <span className="text-sm font-medium">Keluar</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {showMobileMenu && isMenuOpen && (
        <div className="bg-white shadow-lg border-t border-gray-200">
          <nav className="py-4">
            <button
              onClick={() => {
                router.push('/dashboard');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left px-6 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Dashboard
            </button>
            <button
              onClick={() => {
                router.push('/transaksi');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left px-6 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Transaksi
            </button>
            <button
              onClick={() => {
                router.push('/profile');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left px-6 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Profile
            </button>
            <button 
              onClick={handleLogout}
              className="block w-full text-left px-6 py-3 text-red-600 hover:bg-red-50 transition-colors"
            >
              Logout
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
