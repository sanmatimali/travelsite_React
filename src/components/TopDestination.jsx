import React from 'react';
import bali from '../assets/bali2.jpg';
import bg4 from '../assets/bg4.jpg';
import bg5 from '../assets/bg5.jpg';
import bg6 from '../assets/bg6.jpg';

const destinations = [
  { id: 1, name: "Bali", image: bali },
  { id: 2, name: "Paris", image: bg4 },
  { id: 3, name: "Dubai", image: bg5 },
  { id: 4, name: "Goa", image: bg6 },
];

const TopDestinations = () => {
  return (
    <section className="mt-20 max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold mb-6 text-center">Top Destinations</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {destinations.map(dest => (
          <div key={dest.id} className="border rounded shadow p-2">
            <img src={dest.image} alt={dest.name} className="w-full h-40 object-cover rounded" />
            <h3 className="text-lg font-bold mt-2 text-center">{dest.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopDestinations;
