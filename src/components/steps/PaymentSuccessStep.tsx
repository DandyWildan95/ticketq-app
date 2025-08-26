'use client';

import { useAppContext } from '@/lib/AppContext';
import FormButton from '@/components/shared/FormButton';

export default function PaymentSuccessStep() {
  const { state } = useAppContext();
  const { flightDetails } = state;

  const handleCheckETicket = () => {
    // In a real app, this would navigate to e-ticket page or open e-ticket
    alert('E-Ticket functionality will be implemented with backend integration');
  };

  return (
    <div className="space-y-8 text-center">
      {/* Success Illustration */}
      <div className="flex justify-center">
        <div className="w-[500px] h-[500px] bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
          <div className="text-center">
            <div className="text-8xl mb-4">✅</div>
            <p className="text-2xl text-gray-600">Payment Success</p>
          </div>
        </div>
      </div>

      {/* Success Messages */}
      <div className="space-y-4">
        <h1 className="text-5xl font-semibold text-primary-blue leading-[67px]">
          Pembayaran Diterima
        </h1>
        
        <p className="text-4xl font-bold text-black leading-[47px]">
          No Pesanan : {flightDetails.orderNumber}
        </p>
        
        <p className="text-5xl font-semibold text-primary-blue leading-[67px]">
          Terima Kasih atas Pembelian Anda
        </p>
      </div>

      {/* Check E-Ticket Button */}
      <div className="flex justify-center">
        <FormButton
          onClick={handleCheckETicket}
          variant="primary"
          size="medium"
          className="w-[300px] h-[100px]"
        >
          Cek e-ticket
        </FormButton>
      </div>

      {/* Additional Information */}
      <div className="text-center text-gray-600">
        <p className="text-xl">
          Your e-ticket has been sent to your email address.
        </p>
        <p className="text-lg mt-2">
          Have a great trip!
        </p>
      </div>
    </div>
  );
}
