import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Footer from '../Components/Footer';
import logo_car from '../assets/CarLogo.png';
import Slidemobilepp from '../views/Slidemobilepp';

const AboutUs = () => {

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
      <div className="pt-16 pb-8 text-center" data-aos="fade-down">
        <h1 className="text-5xl font-bold text-gray-900 mb-3">About Us</h1>
        <p className="text-gray-600 text-lg">Home / About Us</p>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Hero Section */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl font-semibold text-gray-800 mb-4">
            Where every drive feels extraordinary
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100" data-aos="fade-up" data-aos-delay="100">
            <h3 className="text-2xl font-bold mb-3">Variety Brands</h3>
            <p className="text-gray-600 leading-relaxed">
              Platea non auctor fermentum sollicitudin. Eget adipiscing augue sit quam 
              natoque ornare cursus viverra odio.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100" data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-2xl font-bold mb-3">Variety Brands</h3>
            <p className="text-gray-600 leading-relaxed">
              Eget adipiscing augue sit quam natoque ornare cursus viverra odio. 
              Diam quam gravida ultricies velit.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100" data-aos="fade-up" data-aos-delay="300">
            <h3 className="text-2xl font-bold mb-3">Maximum Freedom</h3>
            <p className="text-gray-600 leading-relaxed">
              Diam quam gravida ultricies velit duis consequat integer. Est aliquam 
              posuere vel rhoncus massa volutpat in.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100" data-aos="fade-up" data-aos-delay="400">
            <h3 className="text-2xl font-bold mb-3">Flexibility on the Go</h3>
            <p className="text-gray-600 leading-relaxed">
              Vitae pretium nulla sed quam id nisl semper. Vel non in proin egestas 
              dis faucibus rhoncus. Iaculis dignissim aenean pellentesque nisl.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center mb-20">
          <div data-aos="fade-up" data-aos-delay="100">
            <h2 className="text-5xl font-bold text-blue-600 mb-2">20k+</h2>
            <p className="text-gray-600 text-lg">Happy Customers</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="200">
            <h2 className="text-5xl font-bold text-blue-600 mb-2">540+</h2>
            <p className="text-gray-600 text-lg">Cars Available</p>
          </div>
          <div data-aos="fade-up" data-aos-delay="300">
            <h2 className="text-5xl font-bold text-blue-600 mb-2">25+</h2>
            <p className="text-gray-600 text-lg">Years of Experience</p>
          </div>
        </div>

        {/* Memories Section */}
        <div className="memories grid md:grid-cols-2 gap-12 items-center mb-24">
          <div className="left" data-aos="fade-right">
            <h1 className="text-4xl font-bold leading-tight mb-6">
              Unlock unforgettable memories on the road
            </h1>
            <div className="space-y-6 text-gray-600">
              <p>Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor tristique et gravida. Quis nunc interdum gravida ullamcorper.</p>
              <p>Purus non eu cursus porttitor tristique et gravida. Quis nunc interdum velit semper morbi.</p>
              <p>Iaculis dignissim aenean pellentesque nisl. Vel non in proin egestas dis faucibus rhoncus.</p>
            </div>
          </div>

          <div className="right flex justify-center" data-aos="fade-left" data-aos-delay="200">
            <img 
              src={logo_car} 
              alt="Car Logo" 
              className="w-full max-w-md rounded-3xl shadow-xl"
            />
          </div>
        </div>

        <Slidemobilepp />

        {/* Customer Reviews */}
        <div className="review-customer mb-24">
          <h1 className="text-4xl font-bold text-center mb-12" data-aos="fade-up">
            Reviews from our customers
          </h1>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", location: "Bangkok, Thailand", text: "Best car rental experience I've ever had! The car was clean, delivery was on time...", rating: "★★★★★" },
              { name: "Michael Chen", location: "Singapore", text: "Amazing service and great variety of cars. Will definitely rent again...", rating: "★★★★☆" },
              { name: "Amina Patel", location: "Phnom Penh", text: "Professional team and excellent condition vehicles. Made our family vacation so much easier!", rating: "★★★★★" }
            ].map((review, i) => (
              <div 
                key={i} 
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
                data-aos="fade-up"
                data-aos-delay={i * 150}
              >
                <div className="flex gap-1 text-yellow-400 mb-4">{review.rating}</div>
                <p className="text-gray-700 mb-6">{review.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                  <div>
                    <h4 className="font-semibold">{review.name}</h4>
                    <p className="text-sm text-gray-500">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="question-rental mb-20">
          <h1 className="text-4xl font-bold text-center mb-12" data-aos="fade-up">
            Top Car Rental Questions
          </h1>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              "What documents do I need to rent a car?",
              "Is there a minimum age requirement?",
              "Do you offer one-way rental service?",
              "What is your cancellation policy?",
              "Are there any hidden fees?"
            ].map((q, i) => (
              <div 
                key={i} 
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <h3 className="font-semibold text-lg">{q}</h3>
                <p className="text-gray-600 mt-3">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mx-6 mb-20" data-aos="zoom-in">
          <div className="relative bg-gradient-to-r from-purple-600 to-purple-700 rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:40px_40px]"></div>

            <div className="relative grid md:grid-cols-2 items-center px-8 md:px-16 py-12 md:py-16">
              <div className="space-y-6 text-white" data-aos="fade-right">
                <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                  Looking for a car?
                </h2>
                
                <div className="text-3xl md:text-4xl font-semibold">
                  +537 547-6401
                </div>

                <p className="text-purple-100 text-lg max-w-md">
                  Amet cras hac orci lacus. Faucibus ipsum arcu lectus nibh sapien 
                  bibendum ullamcorper in...
                </p>

                <button 
                  className="bg-orange-500 hover:bg-orange-600 transition-all duration-300 
                             text-white font-semibold px-8 py-4 rounded-2xl text-lg shadow-lg"
                >
                  Book Now
                </button>
              </div>

              <div className="hidden md:flex justify-end" data-aos="fade-left" data-aos-delay="300">
                <img 
                  src={logo_car} 
                  alt="Blue Car"
                  className="w-96 md:w-[420px] opacity-90 drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default AboutUs;