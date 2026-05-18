import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import HeroAndFooter from '../Components/Footer';

const Details = () => {

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: 'ease-out-cubic',
      offset: 80,
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="pt-16 pb-6 px-6 max-w-6xl mx-auto" data-aos="fade-down">
        <p className="text-gray-500 text-sm">Home / Cars / Toyota Camry 2024</p>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Left - Images */}
          <div data-aos="fade-right">
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm mb-6">
              <img 
                src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800" 
                alt="Toyota Camry" 
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="grid grid-cols-4 gap-4">
              {[1,2,3,4].map((i) => (
                <img 
                  key={i}
                  src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=300" 
                  alt={`View ${i}`}
                  className="rounded-2xl cursor-pointer hover:ring-2 hover:ring-purple-500 transition-all"
                  data-aos="fade-up"
                  data-aos-delay={i * 100}
                />
              ))}
            </div>
          </div>

          {/* Right - Details */}
          <div className="space-y-8" data-aos="fade-left">
            <div data-aos="fade-up">
              <h1 className="text-4xl font-bold text-gray-900">Toyota Camry 2024</h1>
              <p className="text-gray-500 text-lg mt-1">Luxury Sedan • Automatic • 5 Seats</p>
            </div>

            {/* Price Card */}
            <div className="bg-white p-6 rounded-3xl shadow-sm" data-aos="fade-up" data-aos-delay="100">
              <p className="text-gray-600">From</p>
              <div className="flex items-end gap-2">
                <span className="text-5xl font-bold text-purple-600">$45</span>
                <span className="text-gray-500 mb-2">/day</span>
              </div>
              <p className="text-green-600 text-sm font-medium">✓ Free cancellation up to 48 hours</p>
            </div>

            {/* Key Features */}
            <div data-aos="fade-up" data-aos-delay="200">
              <h3 className="font-semibold text-xl mb-4">Key Features</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-3" data-aos="fade-up" data-aos-delay="250">
                  <span className="text-xl">⛽</span>
                  <div>
                    <p className="font-medium">Fuel Type</p>
                    <p className="text-gray-600">Petrol</p>
                  </div>
                </div>
                <div className="flex items-center gap-3" data-aos="fade-up" data-aos-delay="300">
                  <span className="text-xl">🚘</span>
                  <div>
                    <p className="font-medium">Transmission</p>
                    <p className="text-gray-600">Automatic</p>
                  </div>
                </div>
                <div className="flex items-center gap-3" data-aos="fade-up" data-aos-delay="350">
                  <span className="text-xl">👥</span>
                  <div>
                    <p className="font-medium">Seats</p>
                    <p className="text-gray-600">5 Passengers</p>
                  </div>
                </div>
                <div className="flex items-center gap-3" data-aos="fade-up" data-aos-delay="400">
                  <span className="text-xl">🧳</span>
                  <div>
                    <p className="font-medium">Luggage</p>
                    <p className="text-gray-600">4 Bags</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div data-aos="fade-up" data-aos-delay="300">
              <h3 className="font-semibold text-xl mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed">
                Experience comfort and reliability with the Toyota Camry 2024. 
                This elegant sedan offers smooth performance, advanced safety features, 
                and premium interior comfort perfect for both city driving and long trips.
              </p>
            </div>

            {/* Book Button */}
            <div className="pt-6" data-aos="fade-up" data-aos-delay="400">
              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-5 rounded-3xl text-xl font-semibold transition-all duration-300 shadow-lg">
                Book This Car - $45/day
              </button>
              <p className="text-center text-sm text-gray-500 mt-4">
                Or call us: <span className="font-medium text-purple-600">+537 547-6401</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Cards */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl" data-aos="fade-up" data-aos-delay="100">
            <h4 className="font-semibold mb-4">What's Included</h4>
            <ul className="space-y-3 text-gray-600">
              <li>✓ Unlimited Mileage</li>
              <li>✓ Full Insurance</li>
              <li>✓ 24/7 Roadside Assistance</li>
              <li>✓ GPS Navigation</li>
              <li>✓ Child Seat Available</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl" data-aos="fade-up" data-aos-delay="200">
            <h4 className="font-semibold mb-4">Requirements</h4>
            <ul className="space-y-3 text-gray-600">
              <li>• Valid Driving License</li>
              <li>• Minimum Age: 23 years</li>
              <li>• Passport/ID</li>
              <li>• Credit Card for Deposit</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl" data-aos="fade-up" data-aos-delay="300">
            <h4 className="font-semibold mb-4">Pickup Location</h4>
            <p className="text-gray-700">
              Phnom Penh International Airport<br />
              Or our downtown office
            </p>
            <button className="mt-6 text-purple-600 font-medium hover:underline">
              View on Map →
            </button>
          </div>
        </div>
      </div>

      <HeroAndFooter />
    </div>
  );
};

export default Details;