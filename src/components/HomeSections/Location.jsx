import React from "react";
import MapFrame from "/Map frame.svg";
const Location = () => {
  return (
    <section className="bg-[#f8f8f8] min-h-screen flex items-center justify-center py-10">
      <div className="max-w-6xl w-full px-4 flex justify-center">
        <img
          src={MapFrame}
          alt="Ibadan Map"
          className="w-full h-auto rounded-2xl  object-cover"
        />
      </div>
    </section>
  );
};

export default Location;
