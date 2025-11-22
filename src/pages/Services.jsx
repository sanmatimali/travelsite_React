import React from 'react';
import Header from '../components/Header';
import Footer from '../components/footer';
import FeatureCard from '../components/Features'; // You can reuse Features component
import TopDestinations from '../components/TopDestination';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';
import Banner from '../components/banner';
import banner from '../components/Banner';

const Services = () => {
  return (
    <div>
      {/* Header */}
      <Header />

      {/* 1. Hero Section */}
<Banner
        bannerImg={banner}
        title="Our Services"
        subtitle="Explore our premium travel services tailored just for you!"
      />

     
      <section className="py-20 bg-gradient-to-r from-orange-100 via-white to-orange-100">
  <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">What We Offer</h2>
  
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4">
    
    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
      <div className="text-orange-500 mb-4 text-5xl">
        ✈️
      </div>
      <h3 className="font-bold text-xl mb-2">Flight Booking</h3>
      <p className="text-gray-600">Book the best flights with exclusive discounts.</p>
    </div>
    
    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
      <div className="text-orange-500 mb-4 text-5xl">
        🏨
      </div>
      <h3 className="font-bold text-xl mb-2">Hotel Reservations</h3>
      <p className="text-gray-600">Stay in top-rated hotels at affordable prices.</p>
    </div>
    
    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
      <div className="text-orange-500 mb-4 text-5xl">
        🧳
      </div>
      <h3 className="font-bold text-xl mb-2">Custom Packages</h3>
      <p className="text-gray-600">Create personalized travel itineraries for your trips.</p>
    </div>
    
    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
      <div className="text-orange-500 mb-4 text-5xl">
        🛡️
      </div>
      <h3 className="font-bold text-xl mb-2">Travel Insurance</h3>
      <p className="text-gray-600">Secure your travel with comprehensive insurance plans.</p>
    </div>
    
  </div>
</section>


      <FeatureCard />

   
   

     
      <section className="py-20 bg-yellow-50">
        <h2 className="text-3xl font-bold text-center mb-10">Special Offers</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
          <div className="border rounded shadow p-6 text-center">
            <h3 className="font-bold text-xl mb-2">Bali Getaway</h3>
            <p>20% off this month! Relax on Bali beaches.</p>
          </div>
          <div className="border rounded shadow p-6 text-center">
            <h3 className="font-bold text-xl mb-2">Paris Romantic Tour</h3>
            <p>Book now and get free Eiffel Tower tickets.</p>
          </div>
          <div className="border rounded shadow p-6 text-center">
            <h3 className="font-bold text-xl mb-2">Dubai Luxury Trip</h3>
            <p>Luxury stays with 15% discount for early bookings.</p>
          </div>
          <div className="border rounded shadow p-6 text-center">
            <h3 className="font-bold text-xl mb-2">Egypt Pyramid Tour</h3>
            <p>Exclusive Nile cruise included with bookings.</p>
          </div>
        </div>
      </section>

     

    
      <section className="py-20 bg-gray-50">
  <h2 className="text-3xl font-bold text-center mb-10">Our Trusted Partners</h2>
  <div className="flex justify-center items-center flex-wrap max-w-6xl mx-auto px-4 gap-8">
    {[ 
      { src: "/src/assets/preeti.jpg", alt: "Partner 1" },
      { src: "/src/assets/durjoy.jpeg", alt: "Partner 2" },
      { src: "/src/assets/emily.jpg", alt: "Partner 3" },
      { src: "/src/assets/ravindra.jpg", alt: "Partner 4" }
    ].map((partner, index) => (
      <div 
        key={index} 
        className="w-40 h-40 flex items-center justify-center bg-white rounded-xl shadow-lg p-4 transition-transform transform hover:scale-105 hover:shadow-2xl"
      >
        <img 
          src={partner.src} 
          alt={partner.alt} 
          className="max-h-24 max-w-full object-contain rounded-lg"
        />
      </div>
    ))}
  </div>
</section>


      

      

      {/* Newsletter */}
      <Newsletter />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Services;
