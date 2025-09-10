'use client';

import { useAppContext } from '@/lib/AppContext';

export default function Eticket() {
  const { state } = useAppContext();
  const { bookerData, travelerData, flightDetails, priceBreakdown } = state;
  
  return (
    <div className="max-w-4xl mx-auto bg-white">
      <div className="bg-blue-600 text-white p-4 text-center">
        <h1 className="text-2xl font-semibold">Pesan - Review - Pembayaran - <span className="underline">E-Tiket</span></h1>
      </div>
      
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">Flight E-ticket</h2>
        <p className="mb-2">Penerbangan Pergi</p>
        <p className="text-sm text-gray-600 mb-6">Order ID : {flightDetails.orderNumber || '00001'}</p>
        
        <div className="flex justify-between text-sm text-blue-600 mb-6">
          <div>
            <p>Perubahan 1 kali saja diperbolehkan</p>
          </div>
          <div className="text-center">
            <p>Check-in online dimulai 48 jam sebelum keberangkatan</p>
          </div>
          <div className="text-right">
            <p>Mohon harap menggunakan Masker selama di Bandara dan Pesawat</p>
          </div>
        </div>
        
        <div className="flex justify-between items-center mb-8">
          <div className="text-center">
            <p className="text-2xl font-bold">08.25</p>
            <p className="text-sm">Batam (BTH)</p>
            <p className="text-xs text-gray-600">Hang Nadim</p>
          </div>
          
          <div className="flex flex-col items-center">
            <p className="text-sm text-gray-600">1j 35m</p>
            <div className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-orange-500"></div>
              <div className="w-24 h-0.5 bg-gray-300"></div>
              <div className="w-2 h-2 rounded-full bg-orange-500"></div>
            </div>
            <div className="flex items-center mt-2">
              <div className="bg-orange-100 rounded-full p-1">
                <span className="text-orange-600 text-xs font-bold">S</span>
              </div>
              <p className="ml-2 text-sm font-medium">Super Air Jet</p>
            </div>
            <p className="text-sm mt-1">QG-945</p>
            <p className="text-xs text-gray-600">Airbus A320</p>
          </div>
          
          <div className="text-center">
            <p className="text-2xl font-bold">10.00</p>
            <p className="text-sm">Jakarta (CGK)</p>
            <p className="text-xs text-gray-600">Soekarno Hatta International Airport</p>
          </div>
        </div>
        
        <div className="mb-8">
          <h3 className="font-semibold mb-4">Detail Penumpang</h3>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2 text-left">No.</th>
                <th className="border p-2 text-left">Nama Penumpang</th>
                <th className="border p-2 text-left">No. Penerbangan & Tiket</th>
                <th className="border p-2 text-left">Fasilitas</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">01</td>
                <td className="border p-2">{travelerData.title}. {travelerData.firstName} {travelerData.lastName}</td>
                <td className="border p-2">QG-945 / {flightDetails.orderNumber || '7458894842'}</td>
                <td className="border p-2">Bagasi - 20 kg</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="mb-8">
          <h3 className="font-semibold mb-2">Catatan Penting</h3>
          <div className="text-xs text-gray-700 space-y-2">
            <p>Mohon perhatikan peraturan keamanan penerbangan yang berlaku.Dilarang membawa barang-barang berbahaya seperti dibawah kedalam kabin pesawat:</p>
            <p>Benda tajam, senjata api & mainan menyerupai senjata api, alat pemukul, barang dengan bahan peledak & mudah terbakar, bahan kimia & racun, senjata mainan, alat-alat bela diri, barang cair, aerosol & gel (LAGs) lebih dari 100ml. Untuk informasi lebih lanjut, silakan lihat <a href="#" className="text-blue-600">https://tiketq.com</a></p>
            <p>Penumpang yang memerlukan penanganan khusus seperti ibu hamil, orang sakit, orang cacat, anak-anak yang bepergian sendiri, dan penumpang berusia lanjut, harap menghubungi maskapai penerbangan sebelum pemesanan.</p>
            <p>Penumpang yang berusia di atas 21 hari dan di bawah 2 tahun dapat melakukan perjalanan dengan tarif bayi (infant) dengan duduk di pangkuan orang dewasa. Penumpang yang berusia di atas 2 tahun harus melakukan perjalanan dengan tarif anak-anak atau dewasa dan duduk di kursi terpisah.</p>
            <p>Penumpang yang berusia di bawah 21 hari tidak diperbolehkan melakukan perjalanan udara.</p>
            <p>Penumpang yang berusia di atas 2 tahun harus melakukan perjalanan dengan tarif anak-anak atau dewasa dan duduk di kursi terpisah.</p>
            <p>Penumpang yang berusia di bawah 12 tahun tidak diperbolehkan melakukan perjalanan sendiri.</p>
            <p>Penumpang yang berusia di atas 12 tahun dan di bawah 18 tahun yang melakukan perjalanan sendiri harus menyerahkan formulir persetujuan orang tua/wali yang telah ditandatangani.</p>
            <p>Penumpang yang berusia di atas 18 tahun dianggap dewasa.</p>
            <p>Penumpang yang memerlukan kursi roda harus memberi tahu maskapai penerbangan sebelum pemesanan.</p>
            <p>Penumpang yang memerlukan oksigen harus memberi tahu maskapai penerbangan sebelum pemesanan.</p>
            <p>Penumpang yang memerlukan perawatan medis harus memberi tahu maskapai penerbangan sebelum pemesanan.</p>
            <p>Penumpang yang memerlukan diet khusus harus memberi tahu maskapai penerbangan sebelum pemesanan.</p>
            <p>Penumpang yang memerlukan bantuan khusus harus memberi tahu maskapai penerbangan sebelum pemesanan.</p>
          </div>
        </div>
        
        <div className="mb-8">
          <h3 className="font-semibold mb-2">Syarat dan ketentuan pembatalan dan perubahan data tiket penerbangan:</h3>
          <div className="text-xs text-gray-700 space-y-2">
            <p>1. Pembatalan dan perubahan data tiket dapat dilakukan dengan ketentuan sebagai berikut:</p>
            <p>- Tiket yang sudah dipesan tidak dapat dibatalkan dan tidak dapat dikembalikan (non-refundable).</p>
            <p>- Perubahan jadwal penerbangan (reschedule) dikenakan biaya sebesar Rp 300.000 per penumpang per sekali perubahan.</p>
            <p>- Perubahan nama penumpang tidak diperbolehkan.</p>
            <p>2. Pembatalan dan perubahan data tiket harus dilakukan sebelum jadwal keberangkatan.</p>
            <p>3. Pembatalan dan perubahan data tiket dapat dilakukan melalui:</p>
            <p>- Website TiketQ.com</p>
            <p>- Aplikasi TiketQ</p>
            <p>- Customer Service TiketQ di nomor 0800-1-000-000</p>
            <p>4. Pengembalian dana (refund) akan diproses dalam waktu 7-14 hari kerja setelah pembatalan disetujui oleh maskapai penerbangan.</p>
            <p>5. Biaya layanan TiketQ tidak dapat dikembalikan.</p>
            <p>6. Untuk informasi lebih lanjut, silakan hubungi Customer Service TiketQ di nomor 0800-1-000-000.</p>
          </div>
        </div>
        
        <div className="flex justify-center">
          <button className="bg-orange-500 text-white px-8 py-3 rounded-md text-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2">
            CETAK E-TICKET
          </button>
        </div>
      </div>
      
      {/* Footer */}
      <div className="mt-12 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-semibold mb-2">Contact Us</h3>
            <ul className="text-xs space-y-1 text-gray-600">
              <li>Customer Service</li>
              <li>Help Center</li>
              <li>Feedback Form Web</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-2">About Us</h3>
            <ul className="text-xs space-y-1 text-gray-600">
              <li>About TiketQ</li>
              <li>How to Book</li>
              <li>Payments and Refunds</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-2">Get The App</h3>
            <ul className="text-xs space-y-1 text-gray-600">
              <li>Android App</li>
              <li>iPhone App</li>
            </ul>
          </div>
        </div>
        
        <div className="flex justify-center space-x-4 mt-6">
          <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center">f</div>
          <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center">t</div>
          <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center">i</div>
        </div>
        
        <div className="text-center text-xs text-gray-500 mt-4">
          <p>© 2018 TiketQcom Travel Pte. Ltd. All rights reserved</p>
          <p>PT. TIKETQ | Batam, Indonesia</p>
        </div>
      </div>
    </div>
  );
}