import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "./ThemeContext";

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // desktop academy
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileAcademyOpen, setIsMobileAcademyOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const { theme } = useTheme();

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Services", path: "/services" },
  ];

  const academyItems = [
    { name: "Internship", path: "/internship" },
    { name: "Enquiry", path: "/ContactAcademy" },
  ];

  const handleMouseEnter = () => setIsDropdownOpen(true);
  const handleMouseLeave = () => setIsDropdownOpen(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const bgColor = theme === "light" ? "bg-white" : "bg-gray-900";
  const textColor = theme === "light" ? "text-gray-900" : "text-gray-200";
  const hoverColor =
    theme === "light" ? "hover:text-blue-600" : "hover:text-blue-400";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-4
                  ${bgColor} transition-all duration-500
                  ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 -translate-y-5"
                  }`}
    >
      {/* Logo */}
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => navigate("/")}
      >
        {theme === "light" ? (
          <img
            src="/blitz_logo.png"
            alt="BlitzCode Logo"
            className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
          />
        ) : (
          <img
            src="/blitz_white.png"
            alt="BlitzCode Logo"
            className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
          />
        )}
        <h1 className={`text-lg sm:text-2xl font-semibold ${textColor}`}>
          BlitzCode IT Solutions
        </h1>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex space-x-8 text-lg font-medium relative">
        {menuItems.map((item) => (
          <li
            key={item.name}
            className={`relative cursor-pointer transition-all duration-300 ${hoverColor} hover:scale-105`}
          >
            <Link className={textColor} to={item.path}>
              {item.name}
            </Link>
          </li>
        ))}

        {/* Academy Dropdown */}
        <li
          className={`relative cursor-pointer transition-all duration-300 ${hoverColor} hover:scale-105`}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          ref={dropdownRef}
        >
          <span className={textColor}>Academy</span>
          {isDropdownOpen && (
            <ul
              className={`absolute top-8 left-0 shadow-lg rounded-lg py-2 w-48 text-base z-50
                             ${
                               theme === "light"
                                 ? "bg-white text-gray-800"
                                 : "bg-gray-800 text-gray-200"
                             }`}
            >
              {academyItems.map((option) => (
                <li
                  key={option.name}
                  className="px-4 py-2 hover:bg-blue-50 dark:hover:bg-gray-700 transition-all duration-200"
                >
                  <Link to={option.path}>{option.name}</Link>
                </li>
              ))}
            </ul>
          )}
        </li>
      </ul>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/contact")}
          className="hidden md:block bg-blue-500 text-white px-6 py-2 rounded-full font-medium
                     transition-all duration-300 transform hover:scale-105 hover:bg-blue-600 shadow-md hover:shadow-lg"
        >
          Let’s Connect
        </button>
        <ThemeToggle />
      </div>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden">
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className={`absolute top-full left-0 w-full bg-white dark:bg-gray-900 shadow-md flex flex-col items-start px-6 py-4 space-y-4 md:hidden`}
        >
          {/* Menu Items */}
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`text-lg font-medium ${textColor} ${hoverColor}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}

          {/* Academy Mobile Dropdown */}
          <div className="w-full">
            <button
              onClick={() => setIsMobileAcademyOpen(!isMobileAcademyOpen)}
              className={`w-full text-left text-lg font-medium ${textColor} ${hoverColor} flex justify-between items-center`}
            >
              Academy
              <span>{isMobileAcademyOpen ? "−" : "+"}</span>
            </button>

            {isMobileAcademyOpen && (
              <ul className="mt-2 space-y-2 pl-4">
                {academyItems.map((option) => (
                  <li key={option.name}>
                    <Link
                      to={option.path}
                      className={`${hoverColor} ${textColor}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {option.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Contact Button */}
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              navigate("/contact");
            }}
            className="w-full bg-blue-500 text-white py-2 rounded-lg font-medium hover:bg-blue-600 transition"
          >
            Let’s Connect
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
