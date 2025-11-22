import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaGlobeAmericas, FaPlane, FaHeadset } from "react-icons/fa";
import ravindra from "../assets/ravindra.jpg";
import emily from "../assets/emily.jpg";
import durjoy from "../assets/durjoy.jpeg";


import banner from '../assets/Thailandbanner.jpg'
import Banner from "../components/banner";

// Team members data
const team = [
  { id: 1, name: "Ravindra", role: "Travel Expert", image: ravindra },
  { id: 2, name: "Emily", role: "Tour Guide", image: emily },
  { id: 3, name: "Durjoy", role: "Customer Support", image: durjoy },
];

const About = () => {
  return (
    <div>
      <Header />

      {/* Hero Section */}
      <Banner
        bannerImg={banner}
        title="About Us"
        subtitle="Learn more about our journey and mission."
      />
      {/* Section 1: About Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-700">
            TravelSite is your trusted travel companion. We provide amazing travel packages around the world, ensuring comfort, affordability, and unforgettable experiences.
          </p>
        </div>
      </section>

      {/* Section 2: Our Team */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10">Meet Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.id} className="border rounded-lg shadow p-6 hover:shadow-lg transition">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
                />
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border rounded shadow hover:shadow-lg transition">
              <FaGlobeAmericas className="text-4xl mx-auto mb-4 text-blue-600" />
              <h3 className="text-xl font-bold mb-2">Global Destinations</h3>
              <p>We offer travel packages to top destinations worldwide.</p>
            </div>
            <div className="p-6 border rounded shadow hover:shadow-lg transition">
              <FaPlane className="text-4xl mx-auto mb-4 text-blue-600" />
              <h3 className="text-xl font-bold mb-2">Affordable Packages</h3>
              <p>Best price guarantee without compromising quality.</p>
            </div>
            <div className="p-6 border rounded shadow hover:shadow-lg transition">
              <FaHeadset className="text-4xl mx-auto mb-4 text-blue-600" />
              <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
              <p>We provide round-the-clock customer assistance.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
