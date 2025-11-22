import React from "react";
import banner from '../assets/Thailandbanner.jpg';

const Banner = ({ bannerImg, title, subtitle }) => {
  return (
    <section
      className="bg-cover bg-center text-black py-24 text-center px-4"
      style={{ backgroundImage: `url(${banner})` }}
    >
      <div className="bg-white/70 p-6 rounded-lg inline-block">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
        <p className="text-lg md:text-xl mb-6">{subtitle}</p>
      </div>
    </section>
  );
};

export default Banner;
