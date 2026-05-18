import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import image_car from '../assets/CarLogo.png';

function Enjoyeverymile() {

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: 'ease-out-cubic',
      offset: 100,
    });
  }, []);

  return (
    <div>
      <div className="bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-3xl mx-4 md:mx-8 mt-8 overflow-hidden relative">
        <div className="grid md:grid-cols-2 gap-8 px-8 md:px-16 py-16 items-center">
          
          {/* Left Content */}
          <div className="space-y-6" data-aos="fade-right">
            <h1 
              className="text-5xl md:text-6xl font-bold leading-tight"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Enjoy every mile with<br />adorable companionship.
            </h1>
            
            <p 
              className="text-lg text-purple-100 max-w-md"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              Amet cras hac orci lacus. Faucibus ipsum arcu lectus nibh sapien 
              bibendum ullamcorper in. Diam tincidunt tincidunt erat at semper fermentum.
            </p>

            {/* Search Bar */}
            <div 
              className="flex items-center bg-white rounded-2xl p-2 max-w-md"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <input
                type="text"
                placeholder="City"
                className="flex-1 bg-transparent px-6 py-4 outline-none text-gray-900 placeholder-gray-500 text-lg"
              />
              <button 
                className="bg-orange-500 hover:bg-orange-600 transition-colors text-white font-semibold px-10 py-4 rounded-xl"
                data-aos="zoom-in"
                data-aos-delay="700"
              >
                Search
              </button>
            </div>
          </div>

          {/* Right Side - Car Image */}
          <div 
            className="flex justify-center md:justify-end"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            <img 
              src={image_car} 
              alt="Car" 
              className="w-full max-w-[420px] drop-shadow-2xl transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Enjoyeverymile;