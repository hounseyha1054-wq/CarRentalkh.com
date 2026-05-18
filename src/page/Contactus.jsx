import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import HeroAndFooter from '../Components/Footer';

const Contactus = () => {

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
      {/* Header */}
      <div className="pt-16 pb-10 text-center bg-white" data-aos="fade-down">
        <h1 className="text-5xl font-bold text-gray-900 mb-3">Contact Us</h1>
        <p className="text-gray-600 text-lg">Home / Contact Us</p>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-16">
          
          {/* Left - Contact Form */}
          <div data-aos="fade-right">
            <h2 className="text-3xl font-bold mb-8" data-aos="fade-up">Get In Touch</h2>
            <p className="text-gray-600 mb-10" data-aos="fade-up" data-aos-delay="100">
              Have questions or need help? Fill out the form and our team will get back to you shortly.
            </p>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-purple-600 transition-colors"
                  data-aos="fade-up"
                  data-aos-delay="200"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-purple-600 transition-colors"
                  data-aos="fade-up"
                  data-aos-delay="300"
                />
              </div>

              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-purple-600 transition-colors"
                data-aos="fade-up"
                data-aos-delay="400"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-6 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-purple-600 transition-colors"
                data-aos="fade-up"
                data-aos-delay="500"
              />

              <textarea
                placeholder="Your Message"
                rows="6"
                className="w-full px-6 py-4 border border-gray-300 rounded-3xl focus:outline-none focus:border-purple-600 transition-colors resize-none"
                data-aos="fade-up"
                data-aos-delay="600"
              />

              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 rounded-2xl text-lg transition-all duration-300 shadow-lg"
                data-aos="zoom-in"
                data-aos-delay="700"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right - Contact Info */}
          <div className="space-y-10" data-aos="fade-left">
            <div>
              <h2 className="text-3xl font-bold mb-8" data-aos="fade-up">Contact Information</h2>

              <div className="space-y-8">
                <div className="flex items-start gap-5" data-aos="fade-up" data-aos-delay="100">
                  <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
                    📞
                  </div>
                  <div>
                    <p className="font-medium text-lg">Phone</p>
                    <p className="text-2xl font-semibold text-gray-800">+537 547-6401</p>
                  </div>
                </div>

                <div className="flex items-start gap-5" data-aos="fade-up" data-aos-delay="200">
                  <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
                    ✉️
                  </div>
                  <div>
                    <p className="font-medium text-lg">Email</p>
                    <p className="text-xl text-gray-800">info@yourcarrental.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-5" data-aos="fade-up" data-aos-delay="300">
                  <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
                    📍
                  </div>
                  <div>
                    <p className="font-medium text-lg">Office Address</p>
                    <p className="text-gray-700 leading-relaxed">
                      #123 Street 210, Phnom Penh,<br />
                      Cambodia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5" data-aos="fade-up" data-aos-delay="400">
                  <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
                    🕒
                  </div>
                  <div>
                    <p className="font-medium text-lg">Working Hours</p>
                    <p className="text-gray-700">Monday - Sunday: 7:00 AM - 10:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div data-aos="fade-up" data-aos-delay="500">
              <h3 className="font-semibold mb-4">Our Location</h3>
              <div className="bg-gray-200 border border-gray-300 h-80 rounded-3xl flex items-center justify-center text-gray-500 font-medium">
                📍 Google Map Embed Here
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Banner */}
      <div className="mx-6 mb-20" data-aos="zoom-in" data-aos-delay="300">
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-3xl overflow-hidden shadow-2xl text-white py-16 px-10 text-center">
          <h2 className="text-4xl font-bold mb-4" data-aos="fade-up">Ready to hit the road?</h2>
          <p className="text-xl mb-8" data-aos="fade-up" data-aos-delay="200">
            Book your car today and enjoy hassle-free travel
          </p>
          <button 
            className="bg-orange-500 hover:bg-orange-600 px-10 py-4 rounded-2xl text-lg font-semibold transition-all"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            Book Now
          </button>
        </div>
      </div>

      <HeroAndFooter />
    </div>
  );
};

export default Contactus;