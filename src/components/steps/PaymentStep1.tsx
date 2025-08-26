'use client';

import { useAppContext } from '@/lib/AppContext';
import FormCard from '@/components/shared/FormCard';
import FormButton from '@/components/shared/FormButton';

export default function PaymentStep1() {
  const { state, dispatch } = useAppContext();
  const { paymentMethod, priceBreakdown } = state;

  const handleBankSelection = (bank: 'BCA' | 'Mandiri' | 'BNI') => {
    dispatch({
      type: 'UPDATE_PAYMENT_METHOD',
      payload: { ...paymentMethod, selectedBank: bank }
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const banks = [
    { id: 'BCA', label: 'Transfer BCA' },
    { id: 'Mandiri', label: 'Transfer Mandiri' },
    { id: 'BNI', label: 'Transfer BNI' }
  ];

  return (
    <div className="space-y-8">
      {/* Bank Transfer Selection */}
      <div>
        <h1 className="text-5xl font-bold text-primary-blue mb-8">
          Bank Transfer
        </h1>
        <p className="text-4xl font-normal text-primary-blue mb-8">
          Pilih Rekening Tujuan
        </p>

        {/* Bank Options */}
        <div className="space-y-4">
          {banks.map((bank) => (
            <div
              key={bank.id}
              className="bg-white border-4 border-primary-blue rounded-[25px] p-6 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => handleBankSelection(bank.id as 'BCA' | 'Mandiri' | 'BNI')}
            >
              <div className="flex items-center justify-between">
                <span className="text-5xl font-normal text-primary-blue leading-[60px]">
                  {bank.label}
                </span>
                <div className="w-[60px] h-[60px] border-2 border-primary-blue rounded-full flex items-center justify-center">
                  {paymentMethod.selectedBank === bank.id && (
                    <div className="w-[40px] h-[40px] bg-orange-accent border-2 border-primary-blue rounded-full"></div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Price Details */}
      <FormCard title="Rincian Harga">
        <div className="space-y-6">
          {/* Total Price */}
          <div className="flex justify-between items-center">
            <p className="text-5xl font-semibold text-black leading-[67px]">
              Harga yang Anda bayar
            </p>
            <p className="text-6xl font-semibold text-orange-accent leading-[73px]">
              {formatPrice(priceBreakdown.totalPrice + (priceBreakdown.serviceFee || 0))}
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

          {/* Service Fee */}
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

      {/* Verify Payment Button - Removed duplicate, using navigation button below */}
    </div>
  );
}
