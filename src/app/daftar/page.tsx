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
      // Handle registration errors silently - no console logging for better UX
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
              setError('Terjadi gangguan pada sistem. Silakan coba lagi dalam beberapa saat.');
              break;
            case 0:
              setError('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
              break;
            default:
              let errorMessage = error.message;
              if (errorMessage.includes('User already exists')) {
                errorMessage = 'Email sudah terdaftar';
              }
              setError(errorMessage);
          }
        }
      } else {
        // Only log unexpected non-API errors for debugging
        console.error('Unexpected registration error:', error);
        setError('Terjadi kesalahan yang tidak diketahui. Silakan coba lagi.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Blue Background with Logo */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary-blue relative overflow-hidden">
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
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-sm text-red-700 font-medium">{error}</p>
              </div>
              {error.includes('Email sudah terdaftar') && (
                <p className="text-xs text-red-600 mt-2 ml-8">
                  Sudah punya akun?{' '}
                  <a 
                    href="/login" 
                    className="text-blue-600 hover:text-blue-800 underline font-medium"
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
