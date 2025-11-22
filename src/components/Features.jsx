import React from 'react';
import { FaTags, FaHeadset, FaSuitcase } from 'react-icons/fa';

const features = [
  { id: 1, title: "Best Price Guarantee", description: "We offer the best deals for your trips.", icon: <FaTags className="text-4xl text-blue-600 mb-4 mx-auto" /> },
  { id: 2, title: "24/7 Customer Support", description: "We are here to help anytime.", icon: <FaHeadset className="text-4xl text-blue-600 mb-4 mx-auto" /> },
  { id: 3, title: "Handpicked Packages", description: "Carefully curated trips for your comfort.", icon: <FaSuitcase className="text-4xl text-blue-600 mb-4 mx-auto" /> },
];

const Features = () => {
  return (
    <section className="py-20 bg-gray-50">
      <h2 className="text-3xl font-bold mb-12 text-center">Why Choose Us</h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        {features.map(f => (
          <div
            key={f.id}
            className="bg-white border rounded-lg shadow-lg p-8 text-center transition-transform transform hover:scale-105 hover:shadow-2xl"
          >
            {f.icon}
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-600">{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
