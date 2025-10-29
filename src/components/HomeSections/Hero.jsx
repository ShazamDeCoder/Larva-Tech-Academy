import React from "react";
import heroImage from "/hero side img.svg";
import techImage from "/Tech.svg";
import Shadow from "/Ellipse.svg";

const HeroSection = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-20 max-h-screen flex flex-col md:flex-row items-center justify-between">
      {/* Left Content */}
      <div className="max-w-xl text-center md:text-left space-y-5">
        <p className="text-xl text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-gray-700 font-medium">
          Perfect Place to Begin or Grow Your Tech Career
        </p>

        <h1 className="text-3xl md:text-6xl font-bold text-gray-900 leading-tight flex flex-wrap items-center justify-center md:justify-start gap-3">
          <span>Your Gateway to the</span>
          <img
            src={techImage}
            alt="Tech text"
            className="h-16 md:h-20 object-contain inline-block"
          />
          <span>World</span>
        </h1>

        <p className="text-gray-500 text-xl">
          News, reviews, tutorials and more. Elevate your Tech knowledge today.
        </p>

        <button className="bg-gradient-to-t from-orange-400 to-purple-500 text-white font-semibold px-8 py-3 rounded-md hover:opacity-90 transition-all">
          Join now
        </button>
      </div>

      {/* Right Image (hidden on mobile) */}
      <div className="hidden md:block mt-10 md:mt-20">
        <img
          src={heroImage}
          alt="Tech illustration"
          className="w-full max-w-2xl mx-auto drop-shadow-2xl md:scale-110 lg:scale-115"
        />
      </div>
    </section>
  );
};

export default HeroSection;
