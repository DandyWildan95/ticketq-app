'use client';

import { useAppContext } from '@/lib/AppContext';

export default function Review() {
  const { state, dispatch } = useAppContext();
  const { bookerData, travelerData, priceBreakdown } = state;

  const handleContinue = () => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: 'pembayaran-1' });
  };

  const handleEditBookerData = () => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: 'data-pemesanan' });
  };

  // Format date of birth
  const formatDOB = () => {
    const { day, month, year } = travelerData.dateOfBirth;
    if (!day || !month || !year) return '';
    
    // Convert month number to month name in Indonesian
    const monthNames = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    
    const monthIndex = parseInt(month, 10) - 1;
    const monthName = monthNames[monthIndex] || month;
    
    return `${day} ${monthName} ${year}`;
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('id-ID');
  };

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white rounded-lg shadow-sm">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold text-gray-800">Pesan - <span className="text-blue-600">Review</span> - Bayar - E-Tiket</h1>
      </div>
      
      {/* Data Pemesan Section */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Data Pemesan</h2>
        <div className="bg-gray-50 p-6 rounded-lg">
          <div className="flex justify-between mb-4">
            <div>
              <h3 className="text-lg font-medium text-gray-800">
                {bookerData.firstName} {bookerData.lastName}
              </h3>
            </div>
            <button 
              onClick={handleEditBookerData}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Ubah Details
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">No. Hp</p>
              <p className="text-base font-medium">+{bookerData.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="text-base font-medium">{bookerData.email}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Details Travel Section */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Details Travel</h2>
        <div className="bg-gray-50 p-6 rounded-lg">
          <div className="flex justify-between mb-4">
            <div>
              <h3 className="text-lg font-medium text-gray-800">
                {travelerData.title}. {travelerData.firstName} {travelerData.lastName}
              </h3>
            </div>
            <button 
              onClick={() => dispatch({ type: 'SET_CURRENT_STEP', payload: 'data-pemesanan' })}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Ubah Details
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Tgl Lahir</p>
              <p className="text-base font-medium">{formatDOB()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="text-base font-medium">{travelerData.email}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Rincian Harga Section */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Rincian Harga</h2>
        <div className="bg-gray-50 p-6 rounded-lg">
          <div className="mb-4">
            <h3 className="text-lg font-medium text-gray-800 mb-2">Harga yang Anda bayar</h3>
            <p className="text-xl font-bold text-orange-500">Rp {formatCurrency(priceBreakdown.totalPrice)}</p>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <p className="text-base">Tiket Pesawat x1</p>
              <p className="text-base font-medium">Rp {formatCurrency(priceBreakdown.flightTicket)}</p>
            </div>
            <div className="flex justify-between">
              <p className="text-base">+ Asuransi Perjalanan</p>
              <p className="text-base font-medium">Rp {formatCurrency(priceBreakdown.travelInsurance)}</p>
            </div>
            {priceBreakdown.serviceFee && (
              <div className="flex justify-between">
                <p className="text-base">+ Biaya Layanan</p>
                <p className="text-base font-medium">Rp {formatCurrency(priceBreakdown.serviceFee)}</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Continue Button */}
      <div className="flex justify-center mt-8">
        <button
          onClick={handleContinue}
          className="bg-orange-500 text-white px-8 py-3 rounded-md text-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
        >
          Lanjutkan Pembayaran
        </button>
      </div>
    </div>
  );
}