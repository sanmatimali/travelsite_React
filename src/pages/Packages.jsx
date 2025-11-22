import React, { useState } from 'react';
import Header from '../components/Header';
import PackageCard from '../components/PackageCard';
import Footer from '../components/Footer';
import thailandImg from '../assets/bali.jpg';
import goaImg from '../assets/bali2.jpg';
import dubaiImg from '../assets/bg4.jpg';
import parisImg from '../assets/bg5.jpg';
import londonImg from '../assets/bg6.jpg';
import newyorkImg from '../assets/bg7.jpg';
import baliImg from '../assets/bg8.jpg';
import romeImg from '../assets/bg9.jpg';
import sydneyImg from '../assets/bali3.jpg';

const dummyPackages = [
  { id: 1, title: "Thailand Tour", price: 500, duration: 5, image: thailandImg, description: "Explore Thailand's beaches and temples." },
  { id: 2, title: "Goa Beach Trip", price: 300, duration: 3, image: goaImg, description: "Relax at Goa's sunny beaches." },
  { id: 3, title: "Dubai Luxury Trip", price: 800, duration: 7, image: dubaiImg, description: "Enjoy Dubai's luxury experiences." },
  { id: 4, title: "Paris Romantic Tour", price: 1000, duration: 6, image: parisImg, description: "Romantic tour to Paris, Eiffel Tower and Louvre." },
  { id: 5, title: "London City Tour", price: 900, duration: 5, image: londonImg, description: "Explore London’s iconic landmarks and culture." },
  { id: 6, title: "New York Adventure", price: 1100, duration: 7, image: newyorkImg, description: "Visit Times Square, Central Park and Broadway." },
  { id: 7, title: "Bali Island Getaway", price: 700, duration: 6, image: baliImg, description: "Relax on Bali’s beautiful beaches and temples." },
  { id: 8, title: "Rome Historical Tour", price: 950, duration: 5, image: romeImg, description: "Discover the Colosseum, Vatican and Roman history." },
];

const Packages = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = dummyPackages.filter(pkg =>
    pkg.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Header />
      <h1 className="text-3xl font-bold text-center mt-4">All Packages</h1>

      {/* Search Bar */}
      <div className="flex justify-center mt-4">
        <input
          type="text"
          placeholder="Search packages..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="border p-2 rounded w-1/3"
        />
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-6 max-w-6xl mx-auto px-4">
        {filtered.length > 0 ? filtered.map(pkg => (
          <PackageCard key={pkg.id} {...pkg} />
        )) : <p className="col-span-4 text-center mt-4">No packages found</p>}
      </div>

      <Footer />
    </div>
  );
};

export default Packages;
