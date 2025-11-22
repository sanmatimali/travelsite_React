import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PackageCard from '../components/PackageCard';
import SearchBar from '../components/SearchBar';
import TopDestinations from '../components/TopDestination';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';
import Features from '../components/Features';

import packagesData from "../data/packages"; // Firebase se bhi fetch kar sakte ho
import slide from '../assets/slider7.jpg';

const Home = () => {
  const [filteredPackages, setFilteredPackages] = useState(packagesData);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    nights: [],
    category: [],
    destination: [],
    price: [],
  });

  const nightsOptions = [2, 3, 4, 5, 6, 7];
  const categories = [...new Set(packagesData.map(p => p.category))];
  const destinations = [...new Set(packagesData.map(p => p.destination))];
  const priceOptions = ["20000-30000", "30001-40000", "40001-50000", "50001-60000"];

  const handleCheckbox = (type, value) => {
    const newValues = filters[type].includes(value)
      ? filters[type].filter(v => v !== value)
      : [...filters[type], value];
    setFilters({ ...filters, [type]: newValues });
  };

  const handleReset = () => {
    setFilters({ nights: [], category: [], destination: [], price: [] });
    setSearch("");
    setFilteredPackages(packagesData);
  };

  useEffect(() => {
    let result = packagesData;

    if (search) {
      result = result.filter(pkg =>
        pkg.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filters.nights.length)
      result = result.filter(pkg => filters.nights.includes(pkg.nights));

    if (filters.category.length)
      result = result.filter(pkg => filters.category.includes(pkg.category));

    if (filters.destination.length)
      result = result.filter(pkg => filters.destination.includes(pkg.destination));

    if (filters.price.length) {
      result = result.filter(pkg =>
        filters.price.some(range => {
          const [min, max] = range.split("-").map(Number);
          return pkg.price >= min && pkg.price <= max;
        })
      );
    }

    setFilteredPackages(result);
  }, [search, filters]);

  return (
    <div>
      <Header />

      {/* Hero Section */}
      <section className="relative h-[80vh] flex flex-col justify-center items-center text-white px-4">
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 -z-10"></div>
        {/* Hero Image */}
        <img src={slide} alt="Hero" className="absolute inset-0 w-full h-full object-cover -z-20" />
        <div className="relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Explore the World with TravelSite
          </h1>
          <p className="text-md sm:text-lg mb-6">
            Discover amazing travel packages and adventures!
          </p>
          <a
            href="/packages"
            className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition duration-300 ease-in-out transform hover:scale-105 inline-block"
          >
            View Packages
          </a>
        </div>
      </section>

      {/* Sidebar + Packages */}
      <div className="max-w-7xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-5 gap-6 px-4">
        {/* Left Sidebar */}
        <div className="bg-white shadow-xl rounded-xl p-4 h-fit space-y-4 md:col-span-1">
          <SearchBar onSearch={setSearch} />

          <h3 className="font-semibold mt-4">Number of Nights</h3>
          {nightsOptions.map(n => (
            <label key={n} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={filters.nights.includes(n)}
                onChange={() => handleCheckbox("nights", n)}
              />
              {n} Nights
            </label>
          ))}

          <h3 className="font-semibold mt-4">Category</h3>
          {categories.map(c => (
            <label key={c} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={filters.category.includes(c)}
                onChange={() => handleCheckbox("category", c)}
              />
              {c}
            </label>
          ))}

          <h3 className="font-semibold mt-4">Destination</h3>
          {destinations.map(d => (
            <label key={d} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={filters.destination.includes(d)}
                onChange={() => handleCheckbox("destination", d)}
              />
              {d}
            </label>
          ))}

          <h3 className="font-semibold mt-4">Price</h3>
          {priceOptions.map(p => (
            <label key={p} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={filters.price.includes(p)}
                onChange={() => handleCheckbox("price", p)}
              />
              Rs {p}
            </label>
          ))}

          <button
            onClick={handleReset}
            className="mt-4 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
          >
            Reset Filters
          </button>
        </div>

        {/* Packages Grid */}
        <div className="md:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPackages.length > 0 ? (
            filteredPackages.map(pkg => <PackageCard key={pkg.id} {...pkg} />)
          ) : (
            <p className="col-span-3 text-center text-gray-500 mt-4">
              No packages found
            </p>
          )}
        </div>
      </div>

      <TopDestinations />
      <Features />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Home;
