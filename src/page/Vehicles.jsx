import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Car from "../assets/assets";
import { GoArrowRight } from "react-icons/go";
import HeroAndFooter from '../Components/Footer';

function Vehicle() {

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
      offset: 80,
    });
  }, []);

  return (
    <div className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Optional Page Title */}
        <div className="text-center mb-16" data-aos="fade-down">
          <h1 className="text-5xl font-bold text-gray-900 mb-3">
            Our Vehicles
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Choose from our wide range of well-maintained vehicles for your journey
          </p>
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Car.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
              data-aos="fade-up"
              data-aos-delay={index * 100}   // Staggered animation
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Price Tag */}
                <div 
                  className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-md"
                  data-aos="zoom-in"
                  data-aos-delay={index * 100 + 200}
                >
                  <p className="text-2xl font-bold text-emerald-600">
                    ${item.price}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h2 className="text-3xl font-semibold text-gray-900 mb-2 tracking-tight">
                  {item.name}
                </h2>
                
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  Available Now
                </div>

                {/* Action Button */}
                <button 
                  className="w-full bg-gray-900 hover:bg-black text-white font-medium py-4 rounded-2xl transition-all active:scale-95 text-lg flex items-center justify-center gap-2 group/btn"
                  data-aos="fade-up"
                  data-aos-delay={index * 100 + 300}
                >
                  View Details
                  <GoArrowRight className="transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Optional Footer Note */}
        <div className="text-center mt-12 text-gray-500 text-sm" data-aos="fade-up" data-aos-delay="400">
          * Prices are starting prices. Final price may vary.
        </div>
      </div>
     
      <HeroAndFooter />
    </div>
  );
}

export default Vehicle;