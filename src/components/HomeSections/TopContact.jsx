import React from "react";
import mailIcon from "/mail(2).svg";
import clockIcon from "/clock.svg";
import locationIcon from "/location(2).svg";
//import shapeImage from "/shape.svg";
const TopContact = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-20 relative overflow-hidden">
      {/* Decorative Shape */}
      {/* <img
        src={shapeImage}
        alt="decor shape"
        className="absolute top-6 left-1/2 transform -translate-x-1/2 w-20 md:w-24 opacity-90"
      /> */}

      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
          Contact <span className="text-[#FFA500]">Us</span>
        </h2>
      </div>

      {/* Contact Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        {/* Contact Us */}
        <div className="flex items-start gap-4 justify-center md:justify-start">
          <img src={mailIcon} alt="Mail Icon" className="w-10 h-10 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Contact Us
            </h3>
            <p className="text-gray-600">
              Call/WhatsApp: <span className="font-medium">09158476665</span>
            </p>
            <p className="text-gray-600">Email: Larvanigeria@gmail.com</p>
          </div>
        </div>

        {/* Opening Hours */}
        <div className="flex items-start gap-4 justify-center md:justify-start">
          <img src={clockIcon} alt="Clock Icon" className="w-10 h-10 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Opening Hours
            </h3>
            <p className="text-gray-600">Mon - Sat: 8am - 4pm</p>
            <p className="text-gray-600">Sunday: 2pm - 4pm</p>
          </div>
        </div>

        {/* Office Address */}
        <div className="flex items-start gap-4 justify-center md:justify-start">
          <img
            src={locationIcon}
            alt="Location Icon"
            className="w-10 h-10 mt-1"
          />
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Our Office
            </h3>
            <p className="text-gray-600">
              Ibadan Address: NO 5, Akinsehinwa Street, Beside Adis Hotel, Off
              Favos bus stop, New Bodija, Ibadan.
            </p>
            <p className="text-gray-600 mt-3">
              Abuja Address: Inside Rosa Mystica School, Plot 216 Ave Maria
              Cottage, Waterboard Road, Off Liberty Junction, Byazhin, Kubwa,
              Abuja.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopContact;
