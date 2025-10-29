import React, { useState } from "react";
import faqImage from "/faq.svg";

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What programming languages do you teach?",
      answer:
        "We offer courses in Python, JavaScript, Java, C++, and other in-demand languages based on your learning track.",
    },
    {
      question: "How long are the courses?",
      answer:
        "Our courses range from 4 weeks to 6 months, depending on the level and program type beginner, intermediate, or advanced.",
    },
    {
      question: "Are your certifications recognized internationally?",
      answer:
        "Yes. Our certifications are industry-recognized and can be used globally to demonstrate your technical skills.",
    },
    {
      question: "Are there any discounts or scholarships available?",
      answer:
        "Yes, we offer merit-based scholarships and occasional discount programs for students and professionals.",
    },
    {
      question: "What teaching materials do you provide?",
      answer:
        "Students receive access to video lessons, downloadable PDFs, assignments, and hands-on coding projects.",
    },
    {
      question: "Do you offer career support or job placement assistance?",
      answer:
        "Absolutely! We provide resume reviews, interview preparation, and direct job placement support through our partner network.",
    },
    {
      question: "Is there an age or educational qualification requirement?",
      answer:
        "No strict requirements anyone with a passion to learn can enroll. However, basic computer literacy is helpful.",
    },
  ];

  return (
    <section className="bg-[#f3f3f3] text-white py-16 px-6 md:px-20 flex flex-col items-center">
      {/* Centered Heading */}
      <div className="text-center mb-12 max-w-6xl">
        <h2 className="text-3xl md:text-4xl text-[#3d3d3d] font-bold mb-4">
          Frequently <span className="text-[#f39821]">Asked Questions?</span>
        </h2>
        <p className="text-[#6d6d6d] text-sm md:text-base">
          Checkout answers for your questions from the listed categories. Please
          contact us if you are not getting what you are looking for.
        </p>
      </div>

      {/* Content Area */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 w-full">
        {/* FAQ List */}
        <div className="flex-1 flex flex-col gap-4 w-full">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="bg-white text-[#3d3d3d] px-6 py-4 rounded-xl hover:shadow-lg transition-all cursor-pointer"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-sm md:text-base">
                  {item.question}
                </span>
                <span className="text-[#f39821] text-lg font-bold">
                  {openIndex === index ? "−" : "+"}
                </span>
              </div>

              {openIndex === index && (
                <p className="mt-3 text-[#6d6d6d] text-sm md:text-base">
                  {item.answer}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Right Illustration */}
        <div className="hidden flex-1 md:flex justify-center relative">
          <img
            src={faqImage}
            alt="FAQ illustration"
            className="w-[90%] md:w-[80%] max-w-sm"
          />
        </div>
      </div>
      {/* Ready to Get Started Section */}
      <div className="w-full h-screen flex items-center justify-center">
        <div className="relative bg-[#7a5da8] text-white rounded-3xl w-[90%] max-w-6xl h-[500px] md:h-[500px] flex flex-col items-center justify-center px-6 text-center lg:h-[450px] overflow-hidden">
          {/* Title */}
          <h2 className="text-2xl justify-center md:text-6xl font-bold mb-6">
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
    </section>
  );
};

export default FaqSection;
