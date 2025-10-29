import React, { useState, useEffect } from "react";
import classImage from "/upcoming.svg";
import locationIcon from "/location.svg";
import timeIcon from "/time.svg";
import calendarIcon from "/calender.svg";
import durationIcon from "/duration.svg";

const classesData = [
  {
    title: "Full Stack Coding",
    description:
      "Don’t miss your chance to learn from top instructors and take the next step in your tech journey. Keep an eye on this section for updates and enrollment dates. Your future in tech starts here! This course offers a perfect blend of theory and hands-on projects designed to help you understand both frontend and backend technologies. Whether you’re a beginner or looking to sharpen your development skills, you’ll gain real-world experience building responsive, scalable applications that prepare you for professional opportunities.",
    details: {
      location: "New Bodija, Ibadan",
      time: "8am - 10am",
      date: "Monday, Tuesday & Wednesday",
      duration: "2 Hours",
    },
  },
  {
    title: "UI/UX Design Masterclass",
    description:
      "Unlock your creative potential by mastering the art and science of user interface and user experience design. This course takes you from basic design principles to advanced prototyping techniques used by top product designers. Learn how to research user needs, create wireframes, and design intuitive interfaces that engage and delight users. Through real-world projects and hands-on exercises, you’ll gain the confidence to design products that not only look beautiful but also solve real user problems effectively.",
    details: {
      location: "Ring Road, Ibadan",
      time: "10am - 12pm",
      date: "Thursday & Friday",
      duration: "2 Hours",
    },
  },
  {
    title: "Frontend Bootcamp",
    description:
      "Join this intensive, project-based program designed to turn you into a professional frontend developer. You’ll learn HTML, CSS, JavaScript, and React everything you need to create modern, responsive, and interactive websites. Each module builds on the previous one, guiding you from beginner-friendly lessons to advanced web development concepts. By the end of this course, you’ll have a strong portfolio filled with real-world projects and the skills to confidently take on freelance or full-time frontend roles.",
    details: {
      location: "Orita UI, Ibadan",
      time: "2pm - 4pm",
      date: "Weekends",
      duration: "2 Hours",
    },
  },
  {
    title: "Backend Engineering",
    description:
      "Explore the engine that powers every modern web application the backend. This course covers Node.js, Express, and database technologies like MongoDB and PostgreSQL. You’ll learn how to build secure APIs, manage data flow, and integrate authentication systems that keep applications efficient and safe. With practical lessons, team projects, and one-on-one guidance, you’ll gain the technical and problem-solving skills needed to create high-performance web services that scale effortlessly.",
    details: {
      location: "Eleyele, Ibadan",
      time: "9am - 11am",
      date: "Monday & Wednesday",
      duration: "2 Hours",
    },
  },
];

const UpcomingClasses = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-scroll every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) =>
        prev === classesData.length - 1 ? 0 : prev + 1
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const currentClass = classesData[activeIndex];

  return (
    <section className="bg-white py-16 px-6 md:px-20 flex flex-col text-center overflow-hidden">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-10">
        Upcoming <span className="text-[#f39821]">Classes</span>
      </h2>
      {/* Image */}
      <div className="w-full flex justify-center mb-10">
        <img
          src={classImage}
          alt="Class illustration"
          className="w-full max-w-3xl transition-transform duration-700"
        />
      </div>

      {/* Course Info */}
      <div className="max-w-6xl mx-auto text-left">
        <h3 className="text-2xl font-semibold text-gray-800 mb-3">
          {currentClass.title}
        </h3>
        <p className="text-gray-600 text-sm md:text-base mb-10 leading-relaxed">
          {currentClass.description}
        </p>

        {/* Details Section */}
        <div className="grid grid-cols-2 gap-y-4 gap-x-6 max-w-4xl">
          {[
            {
              icon: locationIcon,
              label: "Location",
              value: currentClass.details.location,
            },
            {
              icon: timeIcon,
              label: "Start & Stop Time",
              value: currentClass.details.time,
            },
            {
              icon: calendarIcon,
              label: "Start Date",
              value: currentClass.details.date,
            },
            {
              icon: durationIcon,
              label: "Duration",
              value: currentClass.details.duration,
            },
          ].map((item, i) => (
            <React.Fragment key={i}>
              <div className="flex items-center gap-2">
                <img src={item.icon} alt={item.label} className="w-5 h-5" />
                <span className="text-gray-700 text-sm md:text-base">
                  {item.label}
                </span>
              </div>
              <p className="text-gray-700 text-sm md:text-base">{item.value}</p>
            </React.Fragment>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-10">
          {classesData.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === index ? "bg-[#f39821] w-6" : "bg-gray-300 w-2.5"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingClasses;
