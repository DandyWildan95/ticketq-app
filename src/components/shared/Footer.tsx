'use client';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-4 md:px-8 py-8 md:py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
          {/* Contact Us */}
          <div>
            <h3 className="text-lg md:text-2xl font-semibold text-black mb-4">Contact Us</h3>
            <div className="space-y-2 md:space-y-3 text-sm md:text-base text-gray-600">
              <p>Customer Service</p>
              <p>Service Protection</p>
              <p>Feedback</p>
              <p>Situs Web</p>
            </div>
          </div>
          
          {/* About Us */}
          <div>
            <h3 className="text-lg md:text-2xl font-semibold text-black mb-4">About Us</h3>
            <div className="space-y-2 md:space-y-3 text-sm md:text-base text-gray-600">
              <p>About TiketQ</p>
              <p>News</p>
              <p>Resources and Policies</p>
            </div>
          </div>
          
          {/* Get The App */}
          <div>
            <h3 className="text-lg md:text-2xl font-semibold text-black mb-4">Get The App</h3>
            <div className="space-y-2 md:space-y-3 text-sm md:text-base text-gray-600">
              <p>Android App</p>
              <p>iPhone App</p>
            </div>
          </div>
        </div>
        
        {/* Social Media & Copyright */}
        <div className="border-t border-gray-200 pt-6 md:pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Social Media Icons */}
            <div className="flex space-x-4">
              <div className="w-10 h-10 md:w-[60px] md:h-[60px] bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-600 text-xs md:text-sm">FB</span>
              </div>
              <div className="w-10 h-10 md:w-[60px] md:h-[60px] bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-600 text-xs md:text-sm">TW</span>
              </div>
              <div className="w-10 h-10 md:w-[60px] md:h-[60px] bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-600 text-xs md:text-sm">IG</span>
              </div>
            </div>
            
            {/* Copyright */}
            <div className="text-center md:text-right">
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                Hak cipta © 2018 TiketQ.com Travel Pte. Ltd. All rights reserved<br />
                PT. INITIKETQUE | Batam, Indonesia
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
