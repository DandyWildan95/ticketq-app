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
      {/* Data Pemesan Review */}
      <FormCard title="Data Pemesan">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-2xl text-gray-500 mb-2">Name</p>
            <p className="text-5xl font-semibold text-black leading-[67px]">
              {bookerData.firstName} {bookerData.lastName}
            </p>
          </div>
          <div>
            <p className="text-2xl text-gray-500 mb-2">Phone</p>
            <p className="text-5xl font-semibold text-black leading-[60px]">
              {bookerData.phone}
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="text-2xl text-gray-500 mb-2">Email</p>
            <p className="text-5xl font-semibold text-black leading-[60px]">
              {bookerData.email}
            </p>
          </div>
        </div>
        <div className="flex justify-end mt-6">
          <button
            onClick={handleEditBooker}
            className="text-4xl font-semibold text-primary-blue hover:underline"
          >
            Ubah Details
          </button>
        </div>
      </FormCard>

      {/* Details Travel Review */}
      <FormCard title="Details Travel">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-2xl text-gray-500 mb-2">Name</p>
            <p className="text-5xl font-semibold text-black leading-[67px]">
              {travelerData.title}. {travelerData.firstName} {travelerData.lastName}
            </p>
          </div>
          <div>
            <p className="text-2xl text-gray-500 mb-2">Date of Birth</p>
            <p className="text-5xl font-semibold text-black leading-[60px]">
              {travelerData.dateOfBirth.day} {travelerData.dateOfBirth.month} {travelerData.dateOfBirth.year}
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="text-2xl text-gray-500 mb-2">Email</p>
            <p className="text-5xl font-semibold text-black leading-[60px]">
              {travelerData.email}
            </p>
          </div>
        </div>
        <div className="flex justify-end mt-6">
          <button
            onClick={handleEditTraveler}
            className="text-4xl font-semibold text-primary-blue hover:underline"
          >
            Ubah Details
          </button>
        </div>
      </FormCard>

      {/* Price Details Review */}
      <FormCard title="Rincian Harga">
        <div className="space-y-6">
          {/* Total Price */}
          <div className="flex justify-between items-center">
            <p className="text-5xl font-semibold text-black leading-[67px]">
              Harga yang Anda bayar
            </p>
            <p className="text-6xl font-semibold text-orange-accent leading-[73px]">
              {formatPrice(priceBreakdown.totalPrice)}
            </p>
          </div>

          {/* Flight Ticket */}
          <div className="flex justify-between items-center">
            <p className="text-5xl font-semibold text-black leading-[67px]">
              Tiket Pesawat x1
            </p>
            <p className="text-5xl font-semibold text-black leading-[60px]">
              {formatPrice(priceBreakdown.flightTicket)}
            </p>
          </div>

          {/* Travel Insurance */}
          <div className="flex justify-between items-center">
            <p className="text-5xl font-semibold text-black leading-[67px]">
              + Asuransi Perjalanan
            </p>
            <p className="text-5xl font-semibold text-black leading-[60px]">
              {formatPrice(priceBreakdown.travelInsurance)}
            </p>
          </div>

          {/* Service Fee (if exists) */}
          {priceBreakdown.serviceFee && (
            <div className="flex justify-between items-center">
              <p className="text-5xl font-semibold text-black leading-[67px]">
                + Biaya Layanan
              </p>
              <p className="text-5xl font-semibold text-black leading-[60px]">
                {formatPrice(priceBreakdown.serviceFee)}
              </p>
            </div>
          )}
        </div>
      </FormCard>

      {/* Continue Payment Button - Removed duplicate, using navigation button below */}
    </div>
  );
}
