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
      console.error('Login failed:', error);
      
      if (error instanceof ApiError) {
        // Handle specific API errors
        switch (error.status) {
          case 401:
            setError('Username atau password salah');
            break;
          case 400:
            setError('Data login tidak valid');
            break;
          case 500:
            setError('Server error. Pastikan backend berjalan di localhost:8001');
            break;
          case 0:
            setError('Tidak dapat terhubung ke server');
            break;
          default:
            setError(`Login gagal: ${error.message}`);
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
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}
          
          <LoginForm onSubmit={handleLogin} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}
