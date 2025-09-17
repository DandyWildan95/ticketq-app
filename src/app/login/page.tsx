'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import LoginForm from '@/components/auth/LoginForm';
import TiketQLogo from '../../components/auth/TiketQLogo';
import { authApi, tokenManager, ApiError } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (username: string, password: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Call the authentication API (now using cookies)
      const response = await authApi.login({ username, password });
      
      console.log('Login successful:', {
        success: response.success,
        message: response.message,
        token_type: response.token_type
      });
      
      // No need to manually store tokens - they're in httpOnly cookies
      // Redirect to dashboard (middleware will handle protection)
      router.push('/dashboard');
    } catch (error) {
      // Handle login errors silently - no console logging for better UX
      if (error instanceof ApiError) {
        // Handle specific API errors
        switch (error.status) {
          case 401:
            setError('Username atau password salah. Silakan periksa kembali.');
            break;
          case 400:
            setError('Data login tidak valid. Pastikan username dan password sudah diisi.');
            break;
          case 422:
            setError('Format data tidak valid. Periksa kembali username dan password.');
            break;
          case 500:
            setError('Terjadi gangguan pada sistem. Silakan coba lagi dalam beberapa saat.');
            break;
          case 0:
            setError('Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
            break;
          default:
            // Extract user-friendly message from error
            let errorMessage = error.message;
            if (errorMessage.includes('Invalid credentials')) {
              errorMessage = 'Username atau password salah';
            }
            setError(errorMessage);
        }
      } else {
        // Only log unexpected non-API errors for debugging
        console.error('Unexpected login error:', error);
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

      {/* Right Side - Login Form */}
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
            </div>
          )}
          
          <LoginForm onSubmit={handleLogin} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}
