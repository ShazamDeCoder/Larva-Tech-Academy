import React from "react";

const Ready = () => {
  return (
    <div>
      <div className="w-full h-screen flex items-center justify-center">
        <div className="relative bg-[#7a5da8] text-white rounded-3xl w-[90%] max-w-6xl h-[500px] md:h-[500px] flex flex-col items-center justify-center px-6 text-center lg:h-[450px] overflow-hidden">
          {/* Title */}
          <h2 className="text-2xl md:text-6xl font-bold mb-6">
            Ready to get started?
          </h2>
          <p className="text-xl max-w-4xl font-normal mb-6">
            Join us at Larva Tech Academy to be one of the tech experts. Make
            your tech dreams come true.
          </p>
          <p className="text-xl max-w-3xl font-normal mb-6 leading-2">
            A trial will convince you.
          </p>
          <button className="bg-white text-black text-xl font-normal p-2 rounded-lg">
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Ready;
