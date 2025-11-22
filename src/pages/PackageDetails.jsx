import React from "react";
import { useParams, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import packages from "../data/packages";

const PackageDetails = () => {
  const { id } = useParams();
  const pkg = packages.find((p) => p.id === parseInt(id));

  if (!pkg) {
    return (
      <div className="text-center py-20 text-2xl font-bold text-red-600">
        Package not found.
      </div>
    );
  }

  return (
    <>
      <Header />

      <div className="max-w-6xl mx-auto p-6 space-y-10">

        {/* Hero Image */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transform transition duration-500">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="w-full h-96 object-cover"
          />
          <div className="absolute bottom-5 left-5 bg-black bg-opacity-40 text-white px-4 py-2 rounded-lg text-lg md:text-xl font-semibold">
            {pkg.title}
          </div>
        </div>

        {/* Info Section */}
        <div className="grid md:grid-cols-2 gap-8 items-start">

          {/* Left Column */}
          <div className="space-y-6">

            {/* Duration & Destination */}
            <div className="bg-gradient-to-r from-blue-50 to-white p-5 rounded-2xl shadow-md border border-gray-200">
              <p className="text-gray-700 text-lg">
                <span className="font-semibold">Duration:</span> {pkg.nights + 1} Days, {pkg.nights} Nights
              </p>
              <p className="text-gray-700 text-lg mt-2">
                <span className="font-semibold">Destination:</span> {pkg.destination}
              </p>
              <p className="text-gray-700 text-lg mt-2">
                <span className="font-semibold">Category:</span> {pkg.category}
              </p>
            </div>

            {/* Themes */}
            <div className="bg-gradient-to-r from-purple-50 to-white p-5 rounded-2xl shadow-md border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Themes</h2>
              <div className="flex flex-wrap gap-2">
                {pkg.themes.map((theme, i) => (
                  <span
                    key={i}
                    className="bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1 rounded-full shadow-sm"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </div>

            {/* Inclusions */}
            <div className="bg-gradient-to-r from-green-50 to-white p-5 rounded-2xl shadow-md border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Inclusions</h2>
              <ul className="space-y-2">
                {pkg.inclusions.map((inc, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 bg-white p-3 rounded-lg shadow hover:shadow-lg transition">
                    <span className="text-green-600 text-lg">✅</span> {inc}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column - Price + Book */}
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-yellow-50 to-white p-6 rounded-3xl shadow-2xl border border-gray-200 flex flex-col items-center text-center">
              <p className="text-gray-700 text-lg mb-3">Starting Price</p>
              <p className="text-3xl font-bold text-green-600 mb-6">INR {pkg.price} / Person</p>
              <Link
                to={`/booking/${pkg.id}`}
                className="bg-orange-500 text-white px-8 py-3 rounded-full shadow-lg hover:bg-orange-600 transition font-semibold text-lg w-full"
              >
                Book Now
              </Link>
            </div>

            <Link
              to="/packages"
              className="block text-center bg-gray-200 text-gray-800 px-6 py-3 rounded-full hover:bg-gray-300 shadow transition font-medium"
            >
              View All Packages
            </Link>
          </div>

        </div>

      </div>

      <Footer />
    </>
  );
};

export default PackageDetails;
