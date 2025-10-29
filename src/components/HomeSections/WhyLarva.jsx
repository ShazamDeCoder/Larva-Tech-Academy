import React from "react";
import image1 from "/Group1.svg";
import image2 from "/Group2.svg";
import image3 from "/Group3.svg";
import image4 from "/Group4.svg";
import image5 from "/Group5.svg";
import image6 from "/Line.svg";

const WhyLarva = () => {
  const cardData = [
    {
      image: image1,
      title: "Remote Learning",
      description:
        "We offer remote learning options that allow you to learn from anywhere.",
    },
    {
      image: image2,
      title: "Hands-on Projects",
      description:
        "Gain practical experience by working on real-world projects and challenges.",
    },
    {
      image: image3,
      title: "Expert Mentors",
      description:
        "Learn from experienced tech professionals who guide you every step of the way.",
    },
    {
      image: image4,
      title: "Collaborative Community",
      description:
        "Join a community of learners and collaborate on exciting tech solutions.",
    },
    {
      image: image5,
      title: "Career Growth",
      description:
        "We help you build a portfolio and connect with top companies for internships and jobs.",
    },
  ];

  return (
    <div className="relative bg-white">
      <section className="relative z-10 flex flex-col items-center py-16 ">
        <div className="w-full max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
          {/* === GRID CONTAINER === */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 justify-items-center">
            {/* === FIRST CARD (Standalone) === */}
            <div className="w-[300px] lg:w-[450px] h-[350px] lg:mr-4 flex flex-col rounded-2xl p-6">
              <h1 className="text-3xl font-semibold mb-3">
                Why{" "}
                <span className="text-[#f39821] font-bold tracking-wide">
                  Larva?
                </span>
              </h1>
              <h2 className="text-4xl font-bold leading-snug text-gray-800 mb-6">
                A Place Where Tech Experts Meet
              </h2>
              <img src={image6} alt="line" className="w-24" />
              <p className="text-[14px] font-light leading-4 mt-5">
                Larva Coding Academy stands out as one of the best institution
                for anyone passionate about technology.With an industry-focused
                curriculum and expert instructors
              </p>
            </div>

            {/* === MAPPED CARDS === */}
            {cardData.map((card, index) => (
              <div
                key={index}
                className="w-[300px] lg:w-[450px]  h-[350px] relative"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-[300px] object-cover rounded-lg absolute lg:left-15"
                />
                <div className="w-[95%] h-[135px] absolute bg-[#7a5dab] md:left-[46%] left-[38%] -translate-x-1/2 top-[68%] rounded-xl shadow-2xl p-6 flex items-start gap-6">
                  <span className="block mt-8 w-20 h-2 rounded-full bg-gradient-to-l from-[#f39821] to-[#8d5813]"></span>
                  <div>
                    <h3 className="text-white text-sm font-semibold">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-white text-sm leading-snug">
                      {card.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* === SEE MORE BUTTON === */}
          <h1 className="text-center mt-20 text-lg font-semibold cursor-pointer text-[#f39821] underline">
            See More
          </h1>
        </div>
      </section>
    </div>
  );
};

export default WhyLarva;
