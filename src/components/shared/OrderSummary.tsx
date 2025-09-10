'use client';

import { FlightDetails, PriceBreakdown } from '@/types';

interface OrderSummaryProps {
  flightDetails: FlightDetails;
  priceBreakdown: PriceBreakdown;
}

export default function OrderSummary({ flightDetails, priceBreakdown }: OrderSummaryProps) {
  return (
    <div className="bg-white border border-gray-300 rounded-lg p-4 md:p-6">
      <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-4 md:mb-6">
        Ringkasan Pesanan
      </h3>
      
      {/* Order Number */}
      <div className="mb-4 md:mb-6 p-3 md:p-4 bg-gray-50 rounded-lg">
        <p className="text-sm md:text-base text-gray-600">Nomor Pesanan</p>
        <p className="text-lg md:text-xl font-semibold text-gray-800">{flightDetails.orderNumber}</p>
      </div>
      
      {/* Flight Details */}
      <div className="mb-4 md:mb-6">
        <h4 className="text-lg md:text-xl font-semibold text-gray-800 mb-3">Detail Penerbangan</h4>
        <div className="space-y-2 md:space-y-3">
          <div className="flex justify-between">
            <span className="text-sm md:text-base text-gray-600">Rute</span>
            <span className="text-sm md:text-base font-medium text-gray-800">{flightDetails.route}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm md:text-base text-gray-600">Tanggal</span>
            <span className="text-sm md:text-base font-medium text-gray-800">{flightDetails.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm md:text-base text-gray-600">Penumpang</span>
            <span className="text-sm md:text-base font-medium text-gray-800">{flightDetails.passengerName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm md:text-base text-gray-600">Tipe</span>
            <span className="text-sm md:text-base font-medium text-gray-800">{flightDetails.passengerType}</span>
          </div>
        </div>
      </div>
      
      {/* Price Breakdown */}
      <div className="border-t border-gray-200 pt-4">
        <h4 className="text-lg md:text-xl font-semibold text-gray-800 mb-3">Rincian Harga</h4>
        <div className="space-y-2 md:space-y-3">
          <div className="flex justify-between">
            <span className="text-sm md:text-base text-gray-600">Tiket Pesawat</span>
            <span className="text-sm md:text-base font-medium text-gray-800">Rp {priceBreakdown.flightTicket.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm md:text-base text-gray-600">Asuransi</span>
            <span className="text-sm md:text-base font-medium text-gray-800">Rp {priceBreakdown.travelInsurance.toLocaleString()}</span>
          </div>
          {priceBreakdown.serviceFee && (
            <div className="flex justify-between">
              <span className="text-sm md:text-base text-gray-600">Biaya Layanan</span>
              <span className="text-sm md:text-base font-medium text-gray-800">Rp {priceBreakdown.serviceFee.toLocaleString()}</span>
            </div>
          )}
          <div className="border-t border-gray-200 pt-2 mt-3">
            <div className="flex justify-between">
              <span className="text-lg md:text-xl font-bold text-gray-800">Total</span>
              <span className="text-lg md:text-xl font-bold text-orange-accent">Rp {priceBreakdown.totalPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
