'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import RegisterForm from '@/components/auth/RegisterForm';
import TiketQLogo from '../../components/auth/TiketQLogo';
import { ApiError } from '@/lib/api';

export default function DaftarPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (email: string, password: string, confirmPassword: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // TODO: Implement register API call when backend is ready
      // This is a placeholder - you'll guide me on the backend integration later
      console.log('Register attempt:', { email, password, confirmPassword });
      
      // For now, show a success message
      setError('Fitur registrasi akan segera tersedia. Silakan gunakan akun yang sudah ada untuk login.');
      
    } catch (error) {
      console.error('Register failed:', error);
      
      if (error instanceof ApiError) {
        // Handle specific API errors
        switch (error.status) {
          case 400:
            setError('Data registrasi tidak valid');
            break;
          case 409:
            setError('Email sudah terdaftar');
            break;
          case 500:
            setError('Server error. Pastikan backend berjalan');
            break;
          case 0:
            setError('Tidak dapat terhubung ke server');
            break;
          default:
            setError(`Registrasi gagal: ${error.message}`);
        }
      } else {
        setError('Terjadi kesalahan yang tidak diketahui');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Blue Background with Logo */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden" style={{background: 'linear-gradient(to bottom right, #4267B2, #2c4a7a)'}}>
        <div className="flex items-center justify-center w-full relative z-10">
          <TiketQLogo />
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 bg-gray-50">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <TiketQLogo variant="compact" />
          </div>
          
          {/* Error Message */}
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}
          
          <RegisterForm onSubmit={handleRegister} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}
