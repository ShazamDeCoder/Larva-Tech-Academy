import React from "react";
import Hero from "../components/HomeSections/Hero";
import WhyLarva from "../components/HomeSections/WhyLarva";
import Courses from "../components/HomeSections/Courses";
import FeedbackCard from "../components/HomeSections/FeedbackCard";
import About from "../components/HomeSections/About";
import UpcomingClasses from "../components/HomeSections/UpcomingClasses";

const Home = () => {
  return (
    <div>
      <Hero />
      <WhyLarva />
      <Courses />
      <FeedbackCard />
      <About />
      <UpcomingClasses />
    </div>
  );
};

export default Home;
