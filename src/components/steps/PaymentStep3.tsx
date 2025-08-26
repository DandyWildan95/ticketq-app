'use client';

import { useAppContext } from '@/lib/AppContext';
import FormButton from '@/components/shared/FormButton';

export default function PaymentStep3() {
  const { dispatch } = useAppContext();

  const handleUpload = () => {
    // In a real app, this would handle file upload
    // For now, we'll simulate successful upload
    dispatch({ type: 'SET_PAYMENT_VERIFIED', payload: true });
    
    // Auto-advance to next step after a short delay
    setTimeout(() => {
      dispatch({ type: 'SET_CURRENT_STEP', payload: 'pembayaran-6' });
    }, 2000);
  };

  return (
    <div className="space-y-8">
      {/* Payment Verification Header */}
      <div className="text-center">
        <h1 className="text-5xl font-semibold text-primary-blue leading-[67px] mb-8">
          Waiting Payment Verification
        </h1>
      </div>

      {/* Upload Instructions */}
      <div className="bg-white border border-black rounded-lg p-8 max-w-4xl mx-auto">
        <p className="text-4xl font-semibold text-primary-blue leading-[47px] text-center">
          Please upload your proof of payment to speed up the payment verification process.
        </p>
      </div>

      {/* Upload Button */}
      <div className="flex justify-center">
        <FormButton
          onClick={handleUpload}
          variant="primary"
          size="small"
          className="w-[200px] h-[68px]"
        >
          Upload
        </FormButton>
      </div>

      {/* Upload Progress (shown after clicking upload) */}
      <div className="text-center">
        <p className="text-2xl text-gray-600">
          Simulating file upload... You will be redirected to the confirmation page shortly.
        </p>
      </div>
    </div>
  );
}
