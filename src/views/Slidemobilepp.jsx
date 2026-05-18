import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import phone from '../assets/phone.png';    
import { FaApple, FaGooglePlay } from 'react-icons/fa';

function Slidemobilepp() {

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: 'ease-out-cubic',
      offset: 100,
    });
  }, []);

  return (
    <div className="bg-black py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Content */}
          <div className="lg:w-1/2 text-white space-y-8" data-aos="fade-right">
            <h1 
              className="text-5xl md:text-6xl font-bold tracking-tight leading-tight"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Download Our <br />
              Mobile App
            </h1>

            <p 
              className="text-gray-400 text-lg max-w-lg"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              Imperdiet ut tristique viverra nunc. Ultrices orci vel auctor cursus turpis nibh placerat massa. 
              Fermentum urna ut at et in. Turpis aliquet cras hendrerit enim condimentum.
            </p>

            {/* App Store Buttons */}
            <div 
              className="flex flex-wrap gap-4"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <button 
                className="flex items-center gap-3 bg-white text-black px-8 py-4 rounded-2xl hover:bg-gray-200 transition-all active:scale-95"
                data-aos="zoom-in"
                data-aos-delay="600"
              >
                <FaApple className="text-3xl" />
                <div className="text-left">
                  <p className="text-xs">Download on the</p>
                  <p className="font-semibold text-lg -mt-1">App Store</p>
                </div>
              </button>

              <button 
                className="flex items-center gap-3 bg-white text-black px-8 py-4 rounded-2xl hover:bg-gray-200 transition-all active:scale-95"
                data-aos="zoom-in"
                data-aos-delay="700"
              >
                <FaGooglePlay className="text-3xl" />
                <div className="text-left">
                  <p className="text-xs">Get it on</p>
                  <p className="font-semibold text-lg -mt-1">Google Play</p>
                </div>
              </button>
            </div>
          </div>

          {/* Right Side - Phone Image */}
          <div 
            className="lg:w-1/2 flex justify-center lg:justify-end"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            <div className="relative">
              <img 
                src={phone} 
                alt="Mobile App Preview" 
                className="w-full max-w-[320px] md:max-w-[380px] drop-shadow-2xl transition-transform duration-700 hover:scale-105"
              />
              
              {/* Glow Effect */}
              <div className="absolute -inset-10 bg-gradient-to-br from-blue-500 to-purple-600 opacity-20 blur-3xl -z-10 rounded-[4rem]"></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Slidemobilepp;