import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { Pagination, Autoplay } from "swiper/modules";
import { FaQuoteLeft } from "react-icons/fa";
import priti from "../assets/preeti.jpg";
import ravindra from "../assets/ravindra.jpg";
import emily from "../assets/emily.jpg";
import durjoy from "../assets/durjoy.jpeg";

const testimonials = [
  { id: 1, name: "Priti", review: "Amazing experience! Highly recommend TravelSite.", avatar: priti },
  { id: 2, name: "Ravindra", review: "Best travel packages and great support.", avatar: ravindra },
  { id: 3, name: "Emily", review: "I loved the Goa trip! Everything was perfect.", avatar: emily },
  { id: 4, name: "Durjoy", review: "Excellent service and amazing destinations.", avatar: durjoy },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-50 to-blue-100">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-800">What Our Travelers Say</h2>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 4 }, // 4 cards per row
          }}
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="bg-white border rounded-lg shadow-md p-4 flex flex-col items-center text-center hover:shadow-xl hover:scale-105 transition-transform duration-300 m-2">
                <FaQuoteLeft className="text-2xl text-blue-500 mb-3" />
                <p className="text-gray-700 mb-4 text-sm">{t.review}</p>
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-16 h-16 rounded-full mb-2 object-cover"
                />
                <h3 className="font-semibold text-md text-gray-900">{t.name}</h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
