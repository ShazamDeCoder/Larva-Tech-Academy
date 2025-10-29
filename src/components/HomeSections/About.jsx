import React from "react";

const About = () => {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-16 lg:px-24 flex flex-col lg:flex-row items-center gap-12">
      {/* Left Section (hidden on mobile) */}
      <div className="relative w-full lg:w-1/2 hidden lg:block">
        <div className="absolute top-[100px] left-[140px] w-[400px] h-[350px] bg-[#f39821] z-1 rounded-2xl"></div>

        <div className="absolute top-[220px] left-[180px] w-[400px] h-[270px] bg-[#7a5dab] z-[2] rounded-2xl"></div>

        <div className="relative z-[3] right-[5px]">
          <img
            src="About image.svg"
            alt="Our Team"
            className="w-[500px] h-[450px] object-cover rounded-2xl shadow-lg"
          />
        </div>

        {/* Orange Follow Us Card */}
        <div className="absolute bottom-8 left-75 bg-[#f39821] w-[250px] text-gray-900 rounded-2xl shadow-lg px-6 py-4 flex flex-col items-center justify-center space-y-3 z-[4]">
          <h3 className="font-semibold text-lg">Follow Us</h3>
          <div className="flex gap-5 text-xl">
            <a href="#">
              <img src="instagram.svg" alt="" />
            </a>
            <a href="#">
              <img src="twitter.svg" alt="" />
            </a>
            <a href="#">
              <img src="facebook.svg" alt="" />
            </a>
            <a href="#">
              <img src="linkedin.svg" alt="" />
            </a>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-1/2">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
          About <span className="text-[#FBAE17]">Us</span>
        </h2>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
          We’re proud to offer <br /> top-quality training
        </h1>

        {/* Divider */}
        <div className="w-40 h-2 bg-gradient-to-r from-[#f39821] to-[#7a5d13] rounded mb-6"></div>

        <p className="text-gray-600 leading-relaxed mb-4 text-justify">
          Our trainers are present full-time in our school with a cumulative
          experience of over 25 years in website design and software
          programming. They are professional developers who want to pass on
          their knowledge and passion for programming to our students.
        </p>
        <p className="text-gray-600 leading-relaxed mb-8 text-justify">
          Our certificate is accredited by the Ministry of Education, Abuja,
          Nigeria and also the Skills Development Council of Canada.
        </p>

        {/* Read More Button */}
        <button className="bg-gradient-to-b from-[#7a5dab] to-[#f39821] text-white px-6 py-3 rounded-xl font-medium hover:opacity-90 transition">
          Read More
        </button>

        {/*my deco goes here */}
        {/* <div className="mt-10 relative">
          <div className="absolute right-0 bottom-0 w-40 h-40 bg-gradient-to-tr from-purple-300 to-transparent opacity-40 rotate-45 rounded-3xl"></div>
        </div> */}
      </div>
    </section>
  );
};

export default About;
