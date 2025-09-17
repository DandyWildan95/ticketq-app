'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import PaymentConfirmationForm from '@/components/admin/PaymentConfirmationForm';
import { PageHeader } from '@/components/shared';
import { paymentApi, ApiError } from '@/lib/api';
import { useUser } from '@/lib/useUser';

export default function PaymentAdminPage() {
  const { user, loading: userLoading } = useUser();
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if user is admin
  const isAdmin = user?.role === 'admin';

  // Fetch admin token
  const fetchAdminToken = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Fetching admin payment token...');
      const token = await paymentApi.getAdminToken();
      
      console.log('Admin token retrieved successfully');
      setAdminToken(token);
      
    } catch (err) {
      console.error('Failed to fetch admin token:', err);
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Failed to fetch admin token. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Load token on component mount if user is admin
  useEffect(() => {
    if (!userLoading && isAdmin) {
      fetchAdminToken();
    }
  }, [userLoading, isAdmin]);

  // Show loading state while checking user
  if (userLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Show access denied if user is not admin
  if (!isAdmin) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto">
          <PageHeader
            title="Payment Admin"
            subtitle="Admin-only payment management and confirmation tools"
          />
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <svg className="mx-auto h-12 w-12 text-red-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <h2 className="text-xl font-bold text-red-800 mb-2">Access Denied</h2>
            <p className="text-red-700">
              This page is restricted to administrators only. You need admin privileges to access payment management tools.
            </p>
            <div className="mt-4 text-sm text-red-600">
              Current role: <strong>{user?.role || 'Unknown'}</strong>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <PageHeader
          title="Payment Admin"
          subtitle="Manage payment tokens and manually confirm user payments"
        />

        {/* Admin Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-center">
            <svg className="h-5 w-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-blue-800 font-medium">
                Logged in as Administrator
              </p>
              <p className="text-blue-700 text-sm">
                {user?.email} • Access to payment management tools
              </p>
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <svg className="h-5 w-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <div>
                <p className="text-red-700 font-medium">Error</p>
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Payment Management Tools */}
        <PaymentConfirmationForm
          adminToken={adminToken}
          onRefreshToken={fetchAdminToken}
          loading={loading}
        />

        {/* Additional Admin Tools */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => window.open('/transaksi', '_blank')}
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
            >
              <div className="flex items-center space-x-3">
                <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <div>
                  <h3 className="font-medium text-gray-900">View Transactions</h3>
                  <p className="text-sm text-gray-600">Manage all transactions</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => window.open('/pesanan', '_blank')}
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
            >
              <div className="flex items-center space-x-3">
                <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <div>
                  <h3 className="font-medium text-gray-900">View Orders</h3>
                  <p className="text-sm text-gray-600">Manage all orders</p>
                </div>
              </div>
            </button>

            <button
              onClick={fetchAdminToken}
              disabled={loading}
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left disabled:opacity-50"
            >
              <div className="flex items-center space-x-3">
                <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <div>
                  <h3 className="font-medium text-gray-900">Refresh Token</h3>
                  <p className="text-sm text-gray-600">Get new admin token</p>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-8 bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-3">
            Payment Admin Guide
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-600">
            <div>
              <h4 className="font-medium text-gray-800 mb-2">Admin Token</h4>
              <ul className="space-y-1">
                <li>• Obtain token for backend payment operations</li>
                <li>• Token expires periodically for security</li>
                <li>• Copy token for use in external tools</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-800 mb-2">Payment Confirmation</h4>
              <ul className="space-y-1">
                <li>• Manually confirm payments when needed</li>
                <li>• Use Transaction ID or Order Number</li>
                <li>• Add notes for audit trail</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}