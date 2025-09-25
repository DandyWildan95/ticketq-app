'use client';

import React from 'react';
import { BookingData } from '../../../types/booking';

interface ETiketSectionProps {
  bookingData: BookingData;
  renderFooter: () => React.ReactNode;
}

const ETiketSection: React.FC<ETiketSectionProps> = ({
  bookingData,
  renderFooter
}) => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="text-white py-6 shadow-lg" style={{backgroundColor: '#4267B2'}}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-3 text-white tracking-tight">TiketQ</h1>
            <div className="text-sm text-white font-medium">
              <span className="text-white">Pesan</span> <span className="text-white">-</span> <span className="text-white">Review</span> <span className="text-white">-</span> <span className="text-white">Pembayaran</span> <span className="text-white">-</span> <span className="font-semibold text-white">E-Tiket</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* E-Ticket Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-black mb-2">Flight E-ticket</h2>
          <h3 className="text-lg font-semibold text-black mb-2">Penerbangan Pergi</h3>
          <p className="font-medium" style={{color: '#4267B2'}}>Order ID : 00001</p>
        </div>

        {/* Flight Information Cards */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div className="text-xs text-gray-600 space-x-4">
              <span className="bg-gray-100 px-2 py-1 rounded" style={{color: '#4267B2'}}>Perlihatkan E-ticket dan indentitas diri saat check-in</span>
              <span className="bg-gray-100 px-2 py-1 rounded" style={{color: '#4267B2'}}>Check-in paling lambat 90 menit sebelum keberangkatan</span>
              <span className="bg-gray-100 px-2 py-1 rounded" style={{color: '#4267B2'}}>Waktu tertera merupakan Waktu bandara setempat</span>
            </div>
          </div>
        </div>

        {/* Flight Details */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-black mb-1">08.25</div>
              <div className="text-lg font-semibold text-black">Batam (BTH)</div>
              <div className="text-sm text-gray-600">Hang Nadim</div>
            </div>
            
            <div className="flex-1 mx-8">
              <div className="flex items-center justify-center mb-2">
                <div className="bg-orange-400 rounded-full p-2 mr-3">
                  <span className="text-white font-bold text-sm">SJ</span>
                </div>
                <div>
                  <div className="font-semibold text-black">Super Air Jet</div>
                </div>
                <div className="ml-auto text-sm text-gray-600">1j 35m</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-black">QG-945</div>
                <div className="text-sm text-gray-600">Airbus A320</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-black mb-1">10.00</div>
              <div className="text-lg font-semibold text-black">Jakarta (CGK)</div>
              <div className="text-sm text-gray-600">Soekarno Hatta International Airport</div>
            </div>
          </div>
        </div>

        {/* Passenger Details */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-black mb-4">Detail Penumpang</h3>
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-black">No.</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-black">Nama Penumpang</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-black">No. Penerbangan & Tiket</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-black">Fasilitas</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="px-4 py-3 text-black">1</td>
                  <td className="px-4 py-3 font-medium" style={{color: '#4267B2'}}>QTiket</td>
                  <td className="px-4 py-3 text-black">ID 000001 745889662</td>
                  <td className="px-4 py-3 text-black">Bagasi : 20 Kg</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-black mb-4">Catatan Penting :</h3>
          <div className="text-sm text-black space-y-2 leading-relaxed">
            <p>• Untuk penerbangan domestik dan internasional, penumpang wajib memperlihatkan dan melengkapi persyaratan perjalanan seperti dokumen kesehatan, tiket COVID-19, ketentuan negara & visa, kartu identitas, ketentuan karantina, dll. Ketentuan regulasi dari negara dapat berubah sewaktu-waktu, sehingga penumpang wajib mempersiapkan dokumen perjalanan sebelum keberangkatan.</p>
            <p>• Penumpang diharapkan tiba di terminal keberangkatan setidaknya-tidaknya 2 (empat) jam sebelum waktu keberangkatan pada penerbangan domestik.</p>
            <p>• Penumpang diharapkan tiba di terminal keberangkatan setidaknya-tidaknya 3 (tiga) jam sebelum waktu keberangkatan pada penerbangan internasional.</p>
            <p>• Penumpang diharapkan tiba di gedung keberangkatan (Boarding Gate) 45 menit sebelum waktu keberangkatan.</p>
            <p>• Penumpang yang terlambat melakukan check-in atau terlambat tiba di gedung keberangkatan akan kehilangan haknya untuk terbang dan tidak berhak atas pengembalian uang dan biaya.</p>
            <p>• Perubahan jadwal penerbangan oleh maskapai dapat terjadi sewaktu-waktu. Jika terdapat perubahan jadwal penerbangan, Jika terdapat perubahan nama pemilik tiket dengan KTP atau paspor maka akan mengikuti ketentuan dan/atau regulasi maskapai yang berlaku.</p>
            <p>• Untuk tiket yang tidak dapat diubah/dikembalikan (non-refundable), penumpang tidak dapat melakukan perubahan jadwal atau nama penumpang dan tidak berhak atas pengembalian uang, kecuali masalah dari pihak maskapai. Untuk tiket yang dapat diubah/dikembalikan, penumpang dapat melakukan perubahan jadwal atau nama penumpang dengan mengikuti ketentuan dan/atau regulasi maskapai yang berlaku.</p>
            <p>• Dalam hal terdapat pembatalan penerbangan oleh maskapai, maka maskapai penerbangan akan memberikan ganti rugi sesuai dengan ketentuan yang berlaku, termasuk opsi penggantian tanggal penerbangan atau refund sesuai dengan ketentuan yang berlaku.</p>
            <p>• Bagasi kabin maksimal 7 kg dengan ukuran maksimal 56 x 36 x 23 cm. Bagasi check-in maksimal sesuai dengan ketentuan maskapai.</p>
            <p>• Penumpang wajib membawa identitas yang sah (KTP/SIM/Paspor) saat melakukan check-in dan boarding.</p>
            <p>• Penumpang yang membawa barang berbahaya (seperti senjata tajam, bahan peledak, dll.) akan ditolak untuk terbang sesuai dengan ketentuan keamanan penerbangan.</p>
          </div>
        </div>

        {/* Terms Section */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-black mb-4">Syarat atau ketentuan pembatalan dan perubahan data tiket penerbangan :</h3>
          <div className="text-sm text-black space-y-2 leading-relaxed">
            <p>• Pembatalan pemesanan tiket penerbangan dapat dilakukan kapan saja sebelum jadwal penerbangan yang telah ditetapkan dengan menghubungi Customer Care tiket.com untuk informasi lebih lanjut.</p>
            <p>• Jika terdapat pembatalan penerbangan oleh pihak maskapai, pengguna dapat menghubungi Customer Care tiket.com di 0804 1500 777 dan email ke customercare@tiket.com.</p>
            <p>• Nama penumpang yang telah terdaftar</p>
            <p>• Dalam tiket tidak dapat diubah</p>
            <p>• Perubahan tanggal dan waktu penerbangan dapat dilakukan dengan menghubungi Customer Care tiket.com. Fasilitas ini tidak dapat digunakan untuk semua jenis tiket penerbangan.</p>
            <p>• Pembatalan dan tidak dapat digunakan/dikembalikan uangnya untuk tiket yang sudah dipesan jika tiket tersebut pernah melakukan web check-in.</p>
            <p>• Tiket yang telah dibeli tidak dapat dikembalikan atau ditukar dengan uang tunai.</p>
            <p>• Dalam hal terdapat pembatalan penerbangan oleh maskapai, maka maskapai penerbangan akan memberikan ganti rugi sesuai dengan ketentuan yang berlaku, termasuk opsi penggantian tanggal penerbangan atau refund sesuai dengan ketentuan yang berlaku. Untuk informasi lebih lanjut, silakan menghubungi Customer Care tiket.com di 0804 1500 777 dan email ke customercare@tiket.com. Ketentuan refund ini menggunakan sesuai ketentuan refund yang dinyatakan di dokumen tiket.</p>
          </div>
        </div>

        {/* Print Button */}
        <div className="text-center">
          <button 
            className="bg-orange-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
            onClick={() => window.print()}
          >
            Cetak E-Ticket
          </button>
        </div>
      </div>
      
      {renderFooter()}
    </div>
  );
};

export default ETiketSection;