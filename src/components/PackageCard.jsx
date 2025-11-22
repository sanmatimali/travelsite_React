import React from "react";
import { Link } from "react-router-dom";

const PackageCard = ({ id, title, price, duration, image, description }) => {
  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-transform duration-300">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>

        <p className="text-gray-600 text-sm mb-3">{description}</p>

        <div className="flex justify-between items-center text-sm text-gray-700 mb-4">
          <span>💰 ${price}</span>
          <span>🕒 {duration} days</span>
        </div>

        <div className="flex items-center gap-3">
          {/* View Details Button */}
          <Link
            to={`/packages/${id}`}
            className="bg-blue-400 text-white w-full text-center px-4 py-2 rounded-lg text-sm hover:bg-blue-300 transition"
          >
            View Details
          </Link>

          {/* Book Now Button */}
          <Link
            to={`/booking/${id}`}
            className="bg-orange-500 text-white w-full text-center px-4 py-2 rounded-lg text-sm hover:bg-orange-600 transition"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;
