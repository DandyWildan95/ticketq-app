'use client';

import { useAppContext } from '@/lib/AppContext';
import FormCard from '@/components/shared/FormCard';
import FormButton from '@/components/shared/FormButton';

export default function ReviewStep() {
  const { state, dispatch } = useAppContext();
  const { bookerData, travelerData, priceBreakdown } = state;

  const handleEditBooker = () => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: 'data-pemesanan' });
  };

  const handleEditTraveler = () => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: 'data-pemesanan' });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="space-y-8">
      {/* Data Pemesan Section */}
      <div>
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-black leading-tight mb-4">
          Data Pemesan
        </h2>
        <FormCard 
          title="" 
          subtitle=""
        >
          <div className="relative">
            <button
              onClick={handleEditBooker}
              className="absolute top-0 right-0 text-sm md:text-xl lg:text-2xl font-semibold text-primary-blue hover:underline"
            >
              Ubah Details
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black">
                  {bookerData.firstName} {bookerData.lastName}
                </p>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black mb-1">
                    No. Hp
                  </p>
                  <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black">
                    {bookerData.phone}
                  </p>
                </div>
                <div>
                  <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black mb-1">
                    Email
                  </p>
                  <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black">
                    {bookerData.email}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FormCard>
      </div>

      {/* Details Travel Section */}
      <div>
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-black leading-tight mb-4">
          Details Travel
        </h2>
        <FormCard 
          title="" 
          subtitle=""
        >
          <div className="relative">
            <button
              onClick={handleEditTraveler}
              className="absolute top-0 right-0 text-sm md:text-xl lg:text-2xl font-semibold text-primary-blue hover:underline"
            >
              Ubah Details
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black">
                  {travelerData.title}. {travelerData.firstName} {travelerData.lastName}
                </p>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black mb-1">
                    Tgl Lahir
                  </p>
                  <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black">
                    {travelerData.dateOfBirth.day} {travelerData.dateOfBirth.month} {travelerData.dateOfBirth.year}
                  </p>
                </div>
                <div>
                  <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black mb-1">
                    Email
                  </p>
                  <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black">
                    {travelerData.email}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FormCard>
      </div>

      {/* Rincian Harga Section */}
      <div>
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-black leading-tight mb-4">
          Rincian Harga
        </h2>
        <FormCard 
          title="" 
          subtitle=""
        >
          <div className="space-y-6">
            {/* Total Price */}
            <div className="flex justify-between items-center">
              <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black">
                Harga yang Anda bayar
              </p>
              <p className="text-sm md:text-xl lg:text-2xl font-semibold text-orange-accent">
                {formatPrice(priceBreakdown.totalPrice)}
              </p>
            </div>

            {/* Flight Ticket */}
            <div className="flex justify-between items-center">
              <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black">
                Tiket Pesawat x1
              </p>
              <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black">
                {formatPrice(priceBreakdown.flightTicket)}
              </p>
            </div>

            {/* Travel Insurance */}
            <div className="flex justify-between items-center">
              <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black">
                + Asuransi Perjalanan
              </p>
              <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black">
                {formatPrice(priceBreakdown.travelInsurance)}
              </p>
            </div>

            {/* Service Fee (if exists) */}
            {priceBreakdown.serviceFee && (
              <div className="flex justify-between items-center">
                <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black">
                  + Biaya Layanan
                </p>
                <p className="text-sm md:text-xl lg:text-2xl font-semibold text-black">
                  {formatPrice(priceBreakdown.serviceFee)}
                </p>
              </div>
            )}
          </div>
        </FormCard>
      </div>
    </div>
  );
}
