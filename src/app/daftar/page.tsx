'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import RegisterForm from '@/components/auth/RegisterForm';
import TiketQLogo from '../../components/auth/TiketQLogo';
import { ApiError, authApi } from '@/lib/api';

export default function DaftarPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (email: string, password: string, confirmPassword: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Call the register API
      const response = await authApi.register(email, password);
      
      // Registration successful - redirect to dashboard
      console.log('Registration successful:', response);
      router.push('/dashboard');
      
    } catch (error) {
      console.error('Register failed:', error);
      
      if (error instanceof ApiError) {
        // Check for specific error messages first, then status codes
        if (error.message.includes('User already exists') || error.message.includes('already exists')) {
          setError('Email sudah terdaftar. Silakan gunakan email lain atau login jika Anda sudah memiliki akun.');
        } else if (error.message.includes('not a valid email') || error.message.includes('@-sign') || error.message.includes('email address')) {
          setError('Format email tidak valid. Pastikan email menggunakan format yang benar (contoh: nama@domain.com).');
        } else if (error.message.includes('Field required') || error.message.includes('required')) {
          setError('Semua field wajib diisi. Pastikan email dan password sudah terisi.');
        } else if (error.message.includes('Email and password are required')) {
          setError('Email dan password wajib diisi untuk mendaftar.');
        } else {
          // Handle specific API errors by status code
          switch (error.status) {
            case 400:
              setError('Data registrasi tidak valid. Periksa format email dan password.');
              break;
            case 409:
              setError('Email sudah terdaftar. Silakan gunakan email lain atau login jika Anda sudah memiliki akun.');
              break;
            case 422:
              // 422 is often used for validation errors, check if it's email related
              if (error.message.toLowerCase().includes('email')) {
                setError('Format email tidak valid. Pastikan email menggunakan format yang benar (contoh: nama@domain.com).');
              } else {
                setError('Format data tidak sesuai. Pastikan email valid dan password minimal 6 karakter');
              }
              break;
            case 500:
              setError('Server error. Pastikan backend berjalan di localhost:8001');
              break;
            case 0:
              setError('Tidak dapat terhubung ke server. Pastikan backend API berjalan');
              break;
            default:
              setError(`Registrasi gagal: ${error.message}`);
          }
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
              {error.includes('Email sudah terdaftar') && (
                <p className="text-xs text-red-500 mt-2">
                  Sudah punya akun?{' '}
                  <a 
                    href="/login" 
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    Login di sini
                  </a>
                </p>
              )}
            </div>
          )}
          
          <RegisterForm onSubmit={handleRegister} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}
