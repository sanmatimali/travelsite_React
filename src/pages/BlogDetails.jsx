import React from "react";
import { useParams, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const blogs = [
  {
    id: 1,
    title: "Top 10 Places to Visit in Bali",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    description:
      "Discover the most beautiful temples, beaches, and cultural spots in Bali.",
    content: `Bali is famous for its beautiful beaches, spiritual temples, and 
unique culture. You can visit Uluwatu Temple, Tanah Lot, and relax on beaches like Kuta and Seminyak. 
Don't miss trying Balinese food and experiencing local festivals.`,
    gallery: [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=60",
      "https://images.unsplash.com/photo-1549887534-3db1bd59dcca?auto=format&fit=crop&w=600&q=60",
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=60",
    ],
  },
  {
    id: 2,
    title: "Why Paris is the City of Love",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    description:
      "Romantic experiences, cafes, and the Eiffel Tower make Paris unforgettable.",
    content: `Paris offers romantic walks along the Seine, charming cafes, and 
iconic landmarks like the Eiffel Tower and Louvre. The city's art, food, 
and culture make it the ultimate romantic destination.`,
    gallery: [
      "https://images.unsplash.com/photo-1522098543979-ffc7f79d2d1d?auto=format&fit=crop&w=600&q=60",
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=60",
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=60",
    ],
  },
  {
    id: 3,
    title: "Dubai Travel Guide 2025",
    image:
      "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1200&q=80",
    description:
      "Explore Dubai’s skyscrapers, luxury shopping, and desert safaris.",
    content: `Dubai combines modern skyscrapers with traditional souks. 
Visit Burj Khalifa, Dubai Mall, and enjoy a desert safari. 
Dubai is also a hub for luxury shopping and global cuisine.`,
    gallery: [
      "https://images.unsplash.com/photo-1504270997636-07ddfbd48945?auto=format&fit=crop&w=600&q=60",
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=60",
      "https://images.unsplash.com/photo-1529270295957-fec2a0aa3c7e?auto=format&fit=crop&w=600&q=60",
    ],
  },
  {
    id: 4,
    title: "Explore the Beauty of Thailand",
    image:
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1200&q=80",
    description:
      "Thailand’s beaches, temples, and street food make it a top destination.",
    content: `Thailand offers a mix of adventure, spirituality, and relaxation. 
Visit Bangkok’s Grand Palace, Chiang Mai’s temples, and the islands of Phuket and Krabi.`,
    gallery: [
      "https://images.unsplash.com/photo-1505735444064-6d70f6a4aa3e?auto=format&fit=crop&w=600&q=60",
      "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=60",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=60",
    ],
  },
];

const BlogDetails = () => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog)
    return <div className="text-center mt-10 text-gray-600">Blog not found</div>;

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-72 md:h-96">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 drop-shadow-lg">
            {blog.title}
          </h1>
          <p className="max-w-2xl text-lg opacity-90">{blog.description}</p>
        </div>
      </section>

      {/* Blog Content */}
      <main className="max-w-4xl mx-auto px-6 py-12 text-gray-800">
        <article className="prose prose-lg max-w-none">
          <p className="leading-relaxed text-gray-700 whitespace-pre-line">
            {blog.content}
          </p>
        </article>

        {/* Gallery Section */}
        {blog.gallery && blog.gallery.length > 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
              More Views from{" "}
              {blog.title.split(" ")[blog.title.split(" ").length - 1]}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {blog.gallery.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${blog.title} view ${index + 1}`}
                  className="rounded-xl shadow-md hover:shadow-xl object-cover w-full h-48 transform hover:scale-105 transition-all duration-500"
                />
              ))}
            </div>
          </div>
        )}

        {/* Back Button */}
        <div className="mt-12 text-center">
          <Link to="/blog">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-medium transition">
              ← Back to Blogs
            </button>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogDetails;
