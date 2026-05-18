import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS styles

import { LuMapPin, LuWallet } from 'react-icons/lu';
import { FaCarSide } from 'react-icons/fa6';

import Choosecar from '../views/Choosecar';
import FactsSection from '../views/FactsSection';
import Slidemobilepp from '../views/Slidemobilepp';
import Enjoyeverymile from "../views/Enjoyeverymile";
import HeroAndFooter from '../Components/Footer';

const Home = () => {

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 800,        // Animation duration
      once: true,           // Animate only once
      easing: 'ease-out-cubic',
      offset: 50,           // Trigger point
    });
  }, []);

  return (
    <div>
      <div className="min-h-screen antialiased text-gray-900">
        
        {/* Hero Section */}
        <div className="relative min-h-[90vh] flex items-center bg-gray-900 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920" 
              alt="Hero Car" 
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              
              {/* Left Content */}
              <div 
                className="lg:w-1/2 text-white space-y-6"
                data-aos="fade-right"
                data-aos-duration="1000"
              >
                <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
                  Experience the road <br />
                  <span className="text-blue-500">like never before</span>
                </h2>
                <p className="text-lg text-gray-300 max-w-lg leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Velit consequuntur 
                  quidem eligendi sed alias omnis doloremque aliquam minima vero laboriosam.
                </p>
                <div className="pt-4">
                  <button 
                    className="bg-blue-600 hover:bg-blue-700 transition-colors px-8 py-4 rounded-lg font-bold uppercase tracking-wider text-sm"
                    data-aos="zoom-in"
                    data-aos-delay="300"
                  >
                    View All Cars
                  </button>
                </div>
              </div>

              {/* Booking Form */}
              <div 
                className="lg:w-1/3 w-full"
                data-aos="fade-left"
                data-aos-duration="1000"
                data-aos-delay="200"
              >
                <div className="bg-white p-8 rounded-2xl shadow-2xl">
                  <h3 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-4">
                    Book your car
                  </h3>
                  
                  <form action="#" method="POST" className="space-y-4">
                    {/* ... your form fields (unchanged) ... */}
                    <div className="space-y-1">
                      <label className="text-xs font-semibold uppercase text-gray-500">Car Type</label>
                      <input 
                        type="text" 
                        placeholder="e.g. SUV, Luxury, Sedan" 
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold uppercase text-gray-500">Pickup Place</label>
                        <input 
                          type="text" 
                          placeholder="Location" 
                          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold uppercase text-gray-500">Return Place</label>
                        <input 
                          type="text" 
                          placeholder="Location" 
                          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold uppercase text-gray-500">Pickup Date</label>
                        <input 
                          type="date" 
                          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold uppercase text-gray-500">Return Date</label>
                        <input 
                          type="date" 
                          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg mt-4 transition-transform active:scale-95 shadow-lg shadow-blue-200"
                    >
                      Search Availability
                    </button>
                  </form>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-100 py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

          <div 
            className="bg-white p-8 rounded-3xl shadow-lg text-center hover:shadow-2xl transition duration-300"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div className="flex justify-center mb-5">
              <div className="bg-black text-white p-5 rounded-full text-4xl">
                <LuMapPin />
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-4">Availability</h2>
            <p className="text-gray-600 leading-7">
              Diam tincidunt tincidunt erat at semper fermentum. Id ultricies quis.
            </p>
          </div>

          <div 
            className="bg-white p-8 rounded-3xl shadow-lg text-center hover:shadow-2xl transition duration-300"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="flex justify-center mb-5">
              <div className="bg-black text-white p-5 rounded-full text-4xl">
                <FaCarSide />
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-4">Comfort</h2>
            <p className="text-gray-600 leading-7">
              Gravida auctor fermentum morbi vulputate ac egestas orcietium convallis.
            </p>
          </div>

          <div 
            className="bg-white p-8 rounded-3xl shadow-lg text-center hover:shadow-2xl transition duration-300"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div className="flex justify-center mb-5">
              <div className="bg-black text-white p-5 rounded-full text-4xl">
                <LuWallet />
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-4">Savings</h2>
            <p className="text-gray-600 leading-7">
              Pretium convallis id diam sed commodo vestibulum lobortis volutpat.
            </p>
          </div>

        </div>
      </div>

      {/* Other Sections */}
      <Choosecar />
      <FactsSection />
      <Slidemobilepp />
      <Enjoyeverymile />
      <HeroAndFooter />
    </div>
  );
};

export default Home;