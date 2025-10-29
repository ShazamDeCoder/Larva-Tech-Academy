import React, { useEffect, useState } from "react";

const feedbacks = [
  {
    id: 1,
    name: "Elly Dion",
    role: "Product Designer",
    image: "https://via.placeholder.com/50",
    paragraphs: [
      `I am thrilled to share my experience as a proud graduate of Larva Coding Academy, 
      a school I regard as one of the best tech institutions ever. My time at Larva Tech 
      was transformative, equipping me with cutting-edge skills and knowledge that have shaped my career path.`,
      `The academy’s hands-on learning approach, dedicated instructors, and supportive community 
      provided an environment where I could thrive and push my limits.`,
      `I am deeply grateful for the opportunities and growth Larva Tech Academy has afforded me. 
      It’s more than a school it’s a launchpad for success, and I highly recommend it 
      to anyone passionate about technology and innovation.`,
    ],
  },
  {
    id: 2,
    name: "Basit.A",
    role: "Frontend Developer",
    image: "https://via.placeholder.com/50",
    paragraphs: [
      `Larva Tech Academy gave me the confidence and skills to land my first tech job. 
      The mentors were incredibly supportive and made learning fun.`,
      `The structure of their programs makes complex concepts easy to understand.`,
      `I’ll always be grateful for the solid foundation I got from this amazing academy.`,
    ],
  },
  {
    id: 3,
    name: "Jane Doe",
    role: "UI/UX Designer",
    image: "https://via.placeholder.com/50",
    paragraphs: [
      `My time at Larva Tech Academy completely transformed my design thinking process.`,
      `The projects were challenging but rewarding, and I loved the collaborative environment.`,
      `It truly feels like a community built to help everyone succeed in tech.`,
    ],
  },
];

const FeedbackCard = () => {
  const [index, setIndex] = useState(0);

  // Auto-scroll
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % feedbacks.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const feedback = feedbacks[index];

  return (
    <div className="w-full h-screen flex items-center justify-center bg-white">
      <div className="relative bg-[#7a5da8] text-white rounded-3xl w-[90%] max-w-6xl h-[600px] flex flex-col items-center justify-center px-6 text-center lg:h-[450px] overflow-hidden">
        {/* Title */}
        <h2 className="text-3xl font-bold mb-6">Graduates Feedback</h2>

        {/* Feedback Content */}
        <div
          key={feedback.id}
          className="transition-opacity duration-700 ease-in-out opacity-100 animate-fade-in "
        >
          {feedback.paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-sm sm:text-base leading-relaxed max-w-4xl mb-4"
            >
              {p}
            </p>
          ))}

          {/* Profile */}
          <div className="flex flex-col items-center mt-6 mb-6">
            <div className="flex items-center gap-3 justify-center">
              <img
                src={feedback.image}
                alt={feedback.name}
                className="w-12 h-12 rounded-full border-2 border-white"
              />
              <div className="text-left">
                <h3 className="font-bold text-lg">{feedback.name}</h3>
                <p className="text-sm opacity-80">{feedback.role}</p>
              </div>
            </div>

            {/* Pagination Dots - fixed near profile */}
            <div className="flex items-center gap-2 mt-5">
              {feedbacks.map((_, i) => (
                <span
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`cursor-pointer transition-all ${
                    index === i
                      ? "w-4 h-1.5 rounded-full bg-white"
                      : "w-2 h-1.5 rounded-full bg-white/50"
                  }`}
                ></span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackCard;
