'use client';

import { useAppContext } from '@/lib/AppContext';
import FormCard from '@/components/shared/FormCard';
import FormButton from '@/components/shared/FormButton';

export default function PaymentStep2() {
  const { state, dispatch } = useAppContext();
  const { paymentMethod, priceBreakdown } = state;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
    console.log(`${type} copied to clipboard:`, text);
  };

  const getBankDetails = () => {
    switch (paymentMethod.selectedBank) {
      case 'BCA':
        return {
          name: 'Bank Central Asia',
          accountNumber: '8944553',
          recipientName: 'PT.Quetiket'
        };
      case 'Mandiri':
        return {
          name: 'Bank Mandiri',
          accountNumber: '1234567',
          recipientName: 'PT.Quetiket'
        };
      case 'BNI':
        return {
          name: 'Bank BNI',
          accountNumber: '7654321',
          recipientName: 'PT.Quetiket'
        };
      default:
        return {
          name: 'Bank Central Asia',
          accountNumber: '8944553',
          recipientName: 'PT.Quetiket'
        };
    }
  };

  const bankDetails = getBankDetails();
  const totalAmount = priceBreakdown.totalPrice + (priceBreakdown.serviceFee || 0);

  return (
    <div className="space-y-8">
      {/* Bank Transfer Instructions */}
      <div>
        <h1 className="text-5xl font-bold text-primary-blue mb-8">
          Bank Transfer
        </h1>
        <p className="text-4xl font-normal text-primary-blue mb-8">
          Mohon Transfer Ke
        </p>

        {/* Bank Details Card */}
        <div className="bg-white border-4 border-gray-border rounded-[25px] p-8">
          <div className="space-y-6">
            {/* Bank Name */}
            <div className="flex justify-between items-center">
              <span className="text-5xl font-normal text-primary-blue leading-[60px]">
                {bankDetails.name}
              </span>
            </div>

            {/* Account Number */}
            <div className="flex justify-between items-center">
              <span className="text-4xl font-normal text-primary-blue leading-[53px]">
                No. Rekening
              </span>
              <div className="flex items-center space-x-4">
                <span className="text-4xl font-bold text-black leading-[53px]">
                  {bankDetails.accountNumber}
                </span>
                <button
                  onClick={() => handleCopy(bankDetails.accountNumber, 'Account Number')}
                  className="bg-primary-blue bg-opacity-5 border-3 border-gray-border px-4 py-2 rounded text-2xl font-bold text-primary-blue hover:bg-opacity-10 transition-colors"
                >
                  Copy
                </button>
              </div>
            </div>

            {/* Recipient Name */}
            <div className="flex justify-between items-center">
              <span className="text-4xl font-normal text-primary-blue leading-[53px]">
                Nama Penerima
              </span>
              <span className="text-4xl font-bold text-black leading-[53px]">
                {bankDetails.recipientName}
              </span>
            </div>

            {/* Transfer Amount */}
            <div className="flex justify-between items-center">
              <span className="text-4xl font-normal text-primary-blue leading-[53px]">
                Jumlah Transfer
              </span>
              <div className="flex items-center space-x-4">
                <span className="text-4xl font-bold text-black leading-[53px]">
                  {formatPrice(totalAmount)}
                </span>
                <button
                  onClick={() => handleCopy(totalAmount.toString(), 'Amount')}
                  className="bg-primary-blue bg-opacity-5 border-3 border-gray-border px-4 py-2 rounded text-2xl font-bold text-primary-blue hover:bg-opacity-10 transition-colors"
                >
                  Copy
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Confirmation */}
      <div className="space-y-6">
        <h2 className="text-5xl font-bold text-black leading-[67px]">
          Anda Sudah Membayar ?
        </h2>
        
        <div className="bg-white border border-black rounded-lg p-8">
          <p className="text-5xl font-normal italic text-black leading-[67px] text-center">
            Once your payment is confirmed, we will send flights to your email address
          </p>
        </div>

        {/* Already Payment Button - Removed duplicate, using navigation button below */}
      </div>
    </div>
  );
}
