import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import logo from "/logo.svg";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/About" },
    { name: "Courses", path: "/Courses" },
    { name: "FAQ", path: "/Faqsection" },
    { name: "Contact us", path: "/Contact" },
  ];

  return (
    <nav className="relative bg-white">
      <div className="flex items-center justify-between px-6 md:px-16 py-4">
        {/* Logo */}
        <div className="w-[120px] h-[40px] md:w-[170px] md:h-[40px]">
          <NavLink to="/">
            <img
              src={logo}
              alt="Logo"
              className="w-full h-full object-contain"
            />
          </NavLink>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8 items-center text-[#3d3d3d] font-medium">
            {navLinks.map((link, index) => (
              <li key={index}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    isActive
                      ? "text-purple-600 font-semibold transition"
                      : "hover:text-purple-500 transition"
                  }
                  end
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="bg-gradient-to-t from-orange-400 to-purple-500 text-white font-semibold px-6 py-2 rounded-md hover:opacity-90 transition">
            <button>Login</button>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          {isOpen ? (
            <X
              size={28}
              className="text-gray-800 cursor-pointer"
              onClick={() => setIsOpen(false)}
            />
          ) : (
            <Menu
              size={28}
              className="text-gray-800 cursor-pointer"
              onClick={() => setIsOpen(true)}
            />
          )}
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md md:hidden animate-slideDown">
          <ul className="flex flex-col items-center gap-4 py-6 font-medium">
            {navLinks.map((link, index) => (
              <li key={index}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    isActive
                      ? "text-purple-600 font-semibold transition"
                      : "hover:text-purple-500 transition"
                  }
                  onClick={() => setIsOpen(false)}
                  end
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
            <li>
              <button className="bg-gradient-to-t from-orange-400 to-purple-500 text-white font-semibold px-8 py-2 rounded-md hover:opacity-90 transition">
                Login
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Nav;
