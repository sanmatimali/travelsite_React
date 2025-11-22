import React from "react";

const Footer = () => (
  <footer className="bg-gray-900 text-white py-10 px-6 ">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Column 1 - Logo + description */}
      <div>
        <h2 className="text-2xl font-bold mb-3">TravelSite</h2>
        <p className="text-gray-400 text-sm">
          Discover amazing destinations around the world with us. Your journey
          starts here.
        </p>
      </div>

      {/* Column 2 - Links */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
        <ul className="space-y-2 text-gray-300">
          <li><a href="home" className="hover:text-white">Home</a></li>
          <li><a href="about" className="hover:text-white">About</a></li>
          <li><a href="services" className="hover:text-white">Services</a></li>
          <li><a href="blog" className="hover:text-white">Blog</a></li>
          
          <li><a href="contact" className="hover:text-white">Contact</a></li>
          
        </ul>
      </div>

      {/* Column 3 - Subscribe */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Subscribe</h3>
        <p className="text-gray-400 text-sm mb-3">
          Get the latest travel deals and updates directly in your inbox.
        </p>
        <form className="flex">
          <input
            type="email"
            placeholder="Enter your email"
            className="p-2 rounded-l-md w-full text-black"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-r-md"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>

    {/* Bottom bar */}
    <div className="text-center text-gray-500 text-sm mt-8 border-t border-gray-700 pt-4">
      © 2025 TravelSite. All rights reserved.
    </div>
  </footer>
);

export default Footer;
