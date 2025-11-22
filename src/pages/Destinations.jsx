import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";  
import thailandImg from "../assets/bali.jpg";
import baliImg from "../assets/bali2.jpg";
import europeImg from "../assets/bg4.jpg";
import dubaiImg from "../assets/bg5.jpg";
import parisImg from "../assets/bg6.jpg";
import goaImg from "../assets/bg7.jpg";
import newyorkImg from "../assets/bg8.jpg";
import sydneyImg from "../assets/bg9.jpg";
import banner from "../assets/Thailandbanner.jpg";
import Banner from "../components/banner";

const destinations = [
  { id: 1, name: "Thailand", image: thailandImg },
  { id: 2, name: "Bali", image: baliImg },
  { id: 3, name: "Europe", image: europeImg },
  { id: 4, name: "Dubai", image: dubaiImg },
  { id: 5, name: "Paris", image: parisImg },
  { id: 6, name: "Goa", image: goaImg },
  { id: 7, name: "New York", image: newyorkImg },
  { id: 8, name: "Sydney", image: sydneyImg },
];

const Destinations = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <Header />

      <main className="flex-grow">
        <Banner
          bannerImg={banner}
          title="Top Destinations 🌍"
          subtitle="Discover the most amazing places around the world with us."
        />

        <section className="py-16">
          <div className="grid grid-cols-1 mt-10 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto px-4">
            {destinations.map((dest) => (
              <Link
                key={dest.id}
                to={`/destinations/${dest.name.toLowerCase()}`}
                className="relative group rounded-xl overflow-hidden shadow-md hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500">
                  <h3 className="text-white text-2xl font-bold tracking-wide">
                    {dest.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

    
      <Footer />
    </div>
  );
};

export default Destinations;
