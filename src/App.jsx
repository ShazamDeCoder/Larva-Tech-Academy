import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./Pages/Home";
import CoursesPage from "./Pages/CoursesPage";
import Contact from "./Pages/Contact";
import FaqSection from "./Pages/FaqSection";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="Courses" element={<CoursesPage />} />
        <Route path="Contact" element={<Contact />} />
        <Route path="FaqSection" element={<FaqSection />} />
      </Route>
    </Routes>
  );
};

export default App;
