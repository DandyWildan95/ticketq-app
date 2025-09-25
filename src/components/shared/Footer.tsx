'use client';

export default function Footer() {
  return (
    <>
      {/* Line before footer */}
      <div className="border-t border-gray-400"></div>
      
        <footer className="text-white py-8" style={{backgroundColor: '#4267B2'}}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Main Footer Content */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="font-bold text-lg mb-4">TiketQ</h3>
                <p className="text-sm text-blue-200">Platform booking tiket pesawat terpercaya di Indonesia</p>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Layanan</h4>
                <ul className="space-y-2 text-sm text-blue-200">
                  <li>Tiket Pesawat</li>
                  <li>Hotel</li>
                  <li>Paket Wisata</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Bantuan</h4>
                <ul className="space-y-2 text-sm text-blue-200">
                  <li>Pusat Bantuan</li>
                  <li>Hubungi Kami</li>
                  <li>FAQ</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Kontak</h4>
                <ul className="space-y-2 text-sm text-blue-200">
                  <li>Email: info@tiketq.com</li>
                  <li>Phone: 0804-1-500-777</li>
                </ul>
              </div>
            </div>

        {/* Social Media Icons */}
        <div className="flex justify-center space-x-6 mb-8">
          <a
            href="#"
            className="text-blue-200 hover:text-white transition-colors duration-200"
            aria-label="Facebook"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a
            href="#"
            className="text-blue-200 hover:text-white transition-colors duration-200"
            aria-label="Twitter"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
          </a>
          <a
            href="#"
            className="text-blue-200 hover:text-white transition-colors duration-200"
            aria-label="Instagram"
          >
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.618 5.367 11.986 11.988 11.986 6.618 0 11.986-5.368 11.986-11.986C24.003 5.367 18.635.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.73-3.016-1.804-.568-1.075-.404-2.418.428-3.317.832-.899 2.15-1.304 3.446-.961 1.297.343 2.274 1.437 2.548 2.85.274 1.414-.274 2.85-1.43 3.745-.693.537-1.565.487-1.976-.513zm7.138 0c-1.297 0-2.448-.73-3.016-1.804-.568-1.075-.404-2.418.428-3.317.832-.899 2.15-1.304 3.446-.961 1.297.343 2.274 1.437 2.548 2.85.274 1.414-.274 2.85-1.43 3.745-.693.537-1.565.487-1.976-.513z"/>
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <div className="border-t border-blue-400 pt-6 text-center">
          <p className="text-blue-200 text-sm">&copy; 2023 TiketQ. All rights reserved.</p>
        </div>
          </div>
        </footer>
      
      {/* Line after footer */}
      <div className="border-t border-gray-400"></div>
    </>
  );
}
