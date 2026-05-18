import React from 'react';
import { FaCar } from 'react-icons/fa';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi';
 
function HeroAndFooter() {
  return (
    <>
     

      {/* Footer Section */}
      <footer className="bg-white pt-16 pb-10 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Top Info Bar */}
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 bg-blue-50 rounded-2xl py-4 px-8 mb-12 text-sm">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <FaCar className="text-2xl text-black" />
                <span className="font-semibold">Car Rental</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-gray-700">
              <div className="flex items-center gap-2">
                📍 <span>Oxford Ave. Cary, NC 27511</span>
              </div>
              <div className="flex items-center gap-2">
                ✉️ <span>nwigerr@yahoo.com</span>
              </div>
              <div className="flex items-center gap-2">
                📞 <span>+537 547-6401</span>
              </div>
            </div>

            <div className="bg-blue-600 text-white text-sm font-medium px-6 py-2.5 rounded-2xl">
              1440 Fill × 535 Hug
            </div>
          </div>

          {/* Main Footer Content */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            
            {/* Description */}
            <div>
              <p className="text-gray-600 leading-relaxed">
                Faucibus faucibus pellentesque dictum turpis. 
                Id pellentesque turpis massa a id iaculis lorem t...
              </p>
              <div className="flex gap-4 mt-6 text-2xl text-gray-600">
                <FiFacebook className="cursor-pointer hover:text-black" />
                <FiInstagram className="cursor-pointer hover:text-black" />
                <FiTwitter className="cursor-pointer hover:text-black" />
                <FiYoutube className="cursor-pointer hover:text-black" />
              </div>
            </div>

            {/* Useful Links */}
            <div>
              <h4 className="font-semibold mb-4">Useful links</h4>
              <ul className="space-y-3 text-gray-600">
                <li>About us</li>
                <li>Contact us</li>
                <li>Gallery</li>
                <li>Blog</li>
                <li>F.A.Q</li>
              </ul>
            </div>

            {/* Vehicles */}
            <div>
              <h4 className="font-semibold mb-4">Vehicles</h4>
              <ul className="space-y-3 text-gray-600">
                <li>Sedan</li>
                <li>Cabriolet</li>
                <li>Pickup</li>
                <li>Minivan</li>
                <li>SUV</li>
              </ul>
            </div>

            {/* Download App */}
            <div>
              <h4 className="font-semibold mb-4">Download App</h4>
              <div className="space-y-4">
                <button className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-xl w-full hover:scale-105 transition-transform">
                  <FaApple className="text-3xl" />
                  <div className="text-left">
                    <p className="text-xs">Download on the</p>
                    <p className="font-medium">App Store</p>
                  </div>
                </button>

                <button className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-xl w-full hover:scale-105 transition-transform">
                  <FaGooglePlay className="text-3xl" />
                  <div className="text-left">
                    <p className="text-xs">GET IT ON</p>
                    <p className="font-medium">Google Play</p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center text-gray-500 text-sm mt-16">
            © Copyright Car Rental 2024. Design by Figma.guru
          </div>
        </div>
      </footer>
    </>
  );
}

export default HeroAndFooter;