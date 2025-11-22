import React from "react";
import { useParams } from "react-router-dom";
import PackageCard from "../components/PackageCard";
import Header from "../components/Header";
import Footer from "../components/Footer";

// Import destination images
import thailandImg from "../assets/bali.jpg";
import baliImg from "../assets/bg8.jpg";
import dubaiImg from "../assets/bg4.jpg";
import parisImg from "../assets/bg5.jpg";
import goaImg from "../assets/bali2.jpg";
import newyorkImg from "../assets/bg7.jpg";
import sydneyImg from "../assets/bali3.jpg";
import londonImg from "../assets/bg6.jpg";
import romeImg from "../assets/bg9.jpg";

// Destination data (3 cards each)
const packagesData = {
  thailand: [
    {
      id: 1,
      title: "Bangkok City Tour",
      price: 400,
      duration: 4,
      image: thailandImg,
      description:
        "Explore Bangkok’s temples, street markets, and floating river life.",
    },
    {
      id: 2,
      title: "Phuket Beach Escape",
      price: 600,
      duration: 5,
      image: thailandImg,
      description:
        "Relax on Phuket’s white sandy beaches with water adventures.",
    },
    {
      id: 3,
      title: "Chiang Mai Adventure",
      price: 750,
      duration: 6,
      image: thailandImg,
      description:
        "Elephant sanctuaries, mountain trekking, and cultural heritage.",
    },
  ],

  bali: [
    {
      id: 4,
      title: "Bali Temple Tour",
      price: 450,
      duration: 4,
      image: baliImg,
      description: "Visit Uluwatu, Tanah Lot, and ancient Balinese temples.",
    },
    {
      id: 5,
      title: "Bali Adventure Trip",
      price: 700,
      duration: 6,
      image: baliImg,
      description: "Rafting, ATV rides, and volcano trekking experience.",
    },
    {
      id: 6,
      title: "Nusa Penida Getaway",
      price: 550,
      duration: 5,
      image: baliImg,
      description: "Crystal Bay, Kelingking Beach, and snorkeling fun.",
    },
  ],

  dubai: [
    {
      id: 7,
      title: "Desert Safari Adventure",
      price: 500,
      duration: 3,
      image: dubaiImg,
      description: "Dune bashing, camel rides, and Arabic BBQ dinner.",
    },
    {
      id: 8,
      title: "Dubai City Tour",
      price: 450,
      duration: 4,
      image: dubaiImg,
      description: "Burj Khalifa, Dubai Mall, Marina and Gold Souk.",
    },
    {
      id: 9,
      title: "Luxury Dubai Stay",
      price: 1000,
      duration: 6,
      image: dubaiImg,
      description: "5-star stay with luxury dining and yacht cruise.",
    },
  ],

  paris: [
    {
      id: 10,
      title: "Romantic Paris Tour",
      price: 950,
      duration: 5,
      image: parisImg,
      description:
        "Eiffel Tower, Seine River cruise, and the charming city lights.",
    },
    {
      id: 11,
      title: "Paris Art & Culture",
      price: 850,
      duration: 4,
      image: parisImg,
      description: "Museums, art galleries, and French cuisine exploration.",
    },
    {
      id: 12,
      title: "Paris Shopping Spree",
      price: 1100,
      duration: 5,
      image: parisImg,
      description: "Luxury shopping experience in Champs-Élysées.",
    },
  ],

  goa: [
    {
      id: 13,
      title: "Goa Beach Tour",
      price: 350,
      duration: 3,
      image: goaImg,
      description: "Enjoy beaches, shacks, and nightlife of Goa.",
    },
    {
      id: 14,
      title: "Goa Adventure Trip",
      price: 500,
      duration: 4,
      image: goaImg,
      description: "Water sports, parasailing, and dolphin watching.",
    },
    {
      id: 15,
      title: "South Goa Serenity",
      price: 450,
      duration: 4,
      image: goaImg,
      description: "Colva Beach, Palolem, and peaceful resorts.",
    },
  ],

  "new york": [
    {
      id: 16,
      title: "New York Highlights",
      price: 1200,
      duration: 5,
      image: newyorkImg,
      description:
        "Statue of Liberty, Times Square, and Central Park experience.",
    },
    {
      id: 17,
      title: "NYC Shopping & Broadway",
      price: 1400,
      duration: 6,
      image: newyorkImg,
      description: "Broadway shows and 5th Avenue shopping experience.",
    },
    {
      id: 18,
      title: "New York Nightlife Tour",
      price: 1000,
      duration: 4,
      image: newyorkImg,
      description: "Clubs, rooftop bars, and city lights adventure.",
    },
  ],

  sydney: [
    {
      id: 19,
      title: "Sydney City Tour",
      price: 900,
      duration: 4,
      image: sydneyImg,
      description:
        "Sydney Opera House, Harbour Bridge, and Darling Harbour visit.",
    },
    {
      id: 20,
      title: "Blue Mountains Adventure",
      price: 1100,
      duration: 5,
      image: sydneyImg,
      description: "Hiking, waterfalls, and scenic lookout experience.",
    },
    {
      id: 21,
      title: "Sydney Coastal Tour",
      price: 950,
      duration: 5,
      image: sydneyImg,
      description: "Bondi, Coogee, and Manly beach visits.",
    },
  ],
};

const DestinationDetails = () => {
  const { name } = useParams();
  const destinationPackages = packagesData[name] || [];

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <Header />

      <main className="flex-grow py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 capitalize text-center text-gray-800">
            {name} Packages
          </h1>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
            Explore the best packages and trips available for {name}. Find your perfect adventure!
          </p>

          {destinationPackages.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {destinationPackages.map((pkg) => (
                <PackageCard key={pkg.id} {...pkg} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 text-lg mt-10">
              No packages available for {name}.
            </p>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DestinationDetails;
