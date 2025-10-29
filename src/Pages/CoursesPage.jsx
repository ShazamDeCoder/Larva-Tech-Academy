import React from "react";
import image1 from "/Frame1.svg";
import image2 from "/Frame2.svg";
import image3 from "/Frame3.svg";
import image4 from "/Frame4.svg";
import image5 from "/Frame5.svg";
import image6 from "/Frame6.svg";
import image7 from "/Frame7.svg";
import image8 from "/Frame8.svg";
import image9 from "/Frame9.svg";
import image10 from "/Frame10.svg";
import image11 from "/Frame11.svg";
import image12 from "/Frame12.svg";
import image13 from "/Frame13.svg";
import image14 from "/Frame14.svg";
import image15 from "/Frame15.svg";
import verifyIcon from "/verify.svg";

const CoursesPage = () => {
  const courses = [
    {
      id: 1,
      image: image1,
      title: "Full Stack Coding",
      duration: "3 Months",
      description:
        "Full-Stack development involves both front-end and back-end coding, allowing developers to build complete web applications.",
    },
    {
      id: 2,
      image: image2,
      title: "Front End Development",
      duration: "2 Months",
      description:
        "Learn how to create the visual and interactive elements of a website using HTML, CSS, and JavaScript.",
    },
    {
      id: 3,
      image: image3,
      title: "Back End Development",
      duration: "2 Months",
      description:
        "Learn Python and databases such as MySQL or MongoDB to manage data and ensure smooth and secure website functionality.",
    },
    {
      id: 4,
      image: image4,
      title: "Product Design",
      duration: "3 Months",
      description:
        "Gain a deep understanding of essential design techniques and tools like user research, prototyping, testing, and more.",
    },
    {
      id: 5,
      image: image5,
      title: "Cyber Security",
      duration: "3 Months",
      description:
        "Learn essential cybersecurity skills to protect data, prevent threats, and secure online environments with hands-on training.",
    },
    {
      id: 6,
      image: image6,
      title: "Web Design",
      duration: "3 Months",
      description:
        "Master web design and create visually appealing, user-friendly websites with modern tools and design principles.",
    },
    {
      id: 7,
      image: image7,
      title: "Graphics Design",
      duration: "2 Months",
      description:
        "Unleash your creativity with graphic design. Learn the tools and techniques to create stunning visuals and professional designs.",
    },
    {
      id: 8,
      image: image8,
      title: "Data Analysis",
      duration: "2 Months",
      description:
        "Unlock the power of data. Learn to analyze, interpret, and visualize data to make informed decisions and drive insights.",
    },
    {
      id: 9,
      image: image9,
      title: "Software Design",
      duration: "2 Months",
      description:
        "Learn software design and create efficient, scalable applications with best practices for seamless user experience.",
    },
    {
      id: 10,
      image: image10,
      title: "Software Development",
      duration: "4 Months",
      description: "Master sofware development and build robust.",
    },
    {
      id: 11,
      image: image11,
      title: "Mobile App Development",
      duration: "2 Months",
      description:
        "Learn software design and create efficient, scalable applications with best practices for seamless user experience.",
    },
    {
      id: 12,
      image: image12,
      title: "Full Enterprenuership",
      duration: "4 Months",
      description:
        "Learn software design and create efficient, scalable applications with best practices for seamless user experience.",
    },
    {
      id: 13,
      image: image13,
      title: "Web3 & Blockchain",
      duration: "4 Months",
      description:
        "Learn software design and create efficient, scalable applications with best practices for seamless user experience.",
    },
    {
      id: 14,
      image: image14,
      title: "Kids Coding",
      duration: "2 Months",
      description:
        "Learn software design and create efficient, scalable applications with best practices for seamless user experience.",
    },
    {
      id: 15,
      image: image15,
      title: "Basic Computer Skill",
      duration: "2 Months",
      description:
        "Learn software design and create efficient, scalable applications with best practices for seamless user experience.",
    },
  ];

  return (
    <div className="relative bg-[#f3f3f3]">
      <div className="absolute inset-0 z-0">
        {/* background shapes if needed */}
      </div>

      <section className="relative z-10 min-h-screen flex flex-col justify-center items-center py-16">
        <div className="w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-22">
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-10 justify-items-center">
            {courses.map((course) => (
              <div key={course.id} className="w-[350px] h-[500px] relative">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-[300px] object-cover rounded-lg"
                />
                <div className="w-[320px] h-[270px] absolute left-4 top-[253px] bg-white rounded-lg">
                  <div className="flex gap-2 justify-center items-center mt-8 font-bold text-xl text-gray-800">
                    <img src={verifyIcon} alt="verify" />
                    {course.title}
                  </div>
                  <h1 className="justify-center flex mt-2">
                    <span>{course.duration}</span>
                  </h1>
                  <p className="ml-8 mr-8 mt-3 text-[16px] text-center text-gray-500">
                    {course.description}
                  </p>
                  <a
                    href="#"
                    className="text-orange-400 font-bold justify-center flex mt-5"
                  >
                    LEARN MORE
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CoursesPage;
