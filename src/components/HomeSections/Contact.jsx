import React from "react";
import contactImage from "/contact-image.svg";

const ContactSection = () => {
  return (
    <section className="flex justify-center bg-white py-12 md:py-20 px-4">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-8">
        {/* Left: Image */}
        <div className="hidden md:block w-full md:w-1/2 h-[500px] rounded-2xl overflow-hidden">
          <img
            src={contactImage}
            alt="Contact team"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Right: Form */}
        <div className="w-full md:w-1/2 h-[500px] flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-gray-800">
            Get In <span className="text-[#f39821]">Touch</span>
          </h2>
          <p className="text-gray-500 mb-6">
            Contact our friendly reception staff with any enquiry
          </p>

          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Name"
              className="border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#f39821]"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#f39821]"
            />
            <textarea
              placeholder="Message"
              rows="5"
              className="border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#f39821] resize-none"
            ></textarea>

            <button
              type="submit"
              className="bg-gradient-to-b from-[#7a5dab] via-[#f39821] to-[#f39821] text-white py-3 rounded-lg font-medium hover:opacity-90 transition-all duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
