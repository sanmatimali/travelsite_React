import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/footer";
import blogBanner from "../assets/bg9.jpg"; // ← your banner image

const blogs = [
  {
    id: 1,
    title: "Top 10 Places to Visit in Bali",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    description:
      "Discover the most beautiful temples, beaches, and cultural spots in Bali — from Uluwatu to Seminyak.",
  },
  {
    id: 2,
    title: "Why Paris is the City of Love",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80",
    description:
      "Romantic experiences, charming cafes, and the Eiffel Tower make Paris unforgettable for travelers.",
  },
  {
    id: 3,
    title: "Dubai Travel Guide 2025",
    image:
      "https://images.unsplash.com/photo-1504270997636-07ddfbd48945?auto=format&fit=crop&w=900&q=80",
    description:
      "Explore Dubai’s futuristic skyline, desert safaris, luxury shopping, and vibrant nightlife in this modern oasis.",
  },
  {
    id: 4,
    title: "Explore the Beauty of Thailand",
    image:
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=900&q=80",
    description:
      "Thailand offers stunning islands, temples, street food, and tropical beaches that make every trip unforgettable.",
  },
];

const Blog = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      {/* 🌍 Banner Section with Your Image */}
      <section
        className="relative py-28 text-center text-white"
        style={{
          backgroundImage: `url(${blogBanner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* dark overlay for visibility */}
        <div className="absolute bg-opacity-50"></div>

        <div className="relative z-10">
          <h1 className="text-5xl font-extrabold mb-4 drop-shadow-md">
            Travel Blogs & Stories 🌍
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-100">
            Explore breathtaking destinations, guides, and inspiring travel
            experiences from around the world.
          </p>
        </div>
      </section>

      {/* ✈️ Blog Cards Section */}
      <main className="flex-grow py-16 px-6 max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl overflow-hidden transform hover:-translate-y-2 transition-all duration-500 border border-gray-100"
            >
              <div className="relative overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-56 object-cover transform hover:scale-110 transition-transform duration-700 ease-in-out"
                />
              </div>

              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-3 hover:text-blue-600 transition-colors">
                  {blog.title}
                </h2>
                <p className="text-gray-600 text-sm mb-5 leading-relaxed line-clamp-3">
                  {blog.description}
                </p>
                <Link
                  to={`/blog/${blog.id}`}
                  className="inline-block bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2 rounded-full shadow-md transition-all duration-300"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
