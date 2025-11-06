// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { FaTwitter, FaGithub, FaInstagram } from "react-icons/fa";
// import { MdEmail, MdLocationOn } from "react-icons/md";
// import { FaPhoneAlt } from "react-icons/fa";

// const Footer = () => {
//   const navigate = useNavigate();

//   // Handle navigation clicks
//   const handleNavigation = (path) => {
//     navigate(path);
//     window.scrollTo(0, 0); // Scroll to top for smooth UX
//   };

//   return (
//     <footer className="bg-black text-white border-t mt-auto">
//       {/* Main Footer Content */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-xs sm:text-sm">

//         {/* Brand Section */}
//         <div>
//           <h2 className="text-lg sm:text-xl font-bold">BlitzCode</h2>
//           <p className="mt-3 text-white max-w-xs text-xs sm:text-sm">
//             Building digital excellence through innovative software solutions.
//           </p>
//           {/* Social Links */}
//           <div className="flex space-x-4 mt-4 text-lg sm:text-xl text-white">
//             <a
//               href="https://www.instagram.com/blitzcodeitsolutions?igsh=MWFubTFvdG41bGN2cw=="
//               target="_blank"
//               rel="noopener noreferrer"
//               className="hover:text-pink-500 transition-colors"
//             >
//               <FaInstagram />
//             </a>
//           </div>
//         </div>

//         {/* Services */}
//         <div className="space-y-2 text-gray-300">
//   <span
//     onClick={() => handleNavigation("/services#ourservices")}
//     className="hover:text-blue-500 cursor-pointer transition-colors block w-fit"
//   >
//     Web Development
//   </span>
//   <span
//     onClick={() => handleNavigation("/services#ourservices")}
//     className="hover:text-blue-500 cursor-pointer transition-colors block w-fit"
//   >
//     Mobile Apps
//   </span>
//   <span
//     onClick={() => handleNavigation("/services#ourservices")}
//     className="hover:text-blue-500 cursor-pointer transition-colors block w-fit"
//   >
//     Cloud Solutions
//   </span>
//   <span
//     onClick={() => handleNavigation("/services#ourservices")}
//     className="hover:text-blue-500 cursor-pointer transition-colors block w-fit"
//   >
//     Internship
//   </span>
// </div>

//         {/* Navigation */}
//         <div className="space-y-2 text-gray-300">
//           <span
//             onClick={() => handleNavigation("/about")}
//             className="hover:text-blue-500 cursor-pointer transition-colors block w-fit"
//           >
//             About Us
//           </span>
//           <span
//             onClick={() => handleNavigation("/projects")}
//             className="hover:text-blue-500 cursor-pointer transition-colors block w-fit"
//           >
//             Projects
//           </span>
//           <span
//             onClick={() => handleNavigation("/services")}
//             className="hover:text-blue-500 cursor-pointer transition-colors block w-fit"
//           >
//             Services
//           </span>
//           <span
//             onClick={() => handleNavigation("/internship")}
//             className="hover:text-blue-500 cursor-pointer transition-colors block w-fit"
//           >
//             Academy
//           </span>
//         </div>

//         {/* Contact Info */}
//         <div className="space-y-3 text-gray-300">
//           <div className="flex items-center gap-2 hover:text-blue-500 transition-colors">
//             <MdEmail className="text-base sm:text-lg" />
//             <a
//               href="mailto:info@blitzcodeitsolutions.com"
//               className="text-xs sm:text-sm hover:underline"
//             >
//               info@blitzcodeitsolutions.com
//             </a>
//           </div>
//           <div className="flex items-center gap-2 hover:text-blue-500 transition-colors">
//             <FaPhoneAlt className="text-sm sm:text-base" />
//             <a
//               href="tel:+919747858223"
//               className="text-xs sm:text-sm hover:underline"
//             >
//               +91 9747858223
//             </a>
//           </div>
//           <div className="flex items-center gap-2">
//             <MdLocationOn className="text-base sm:text-lg" />
//             <span className="text-xs sm:text-sm">Calicut, Kerala</span>
//           </div>
//         </div>
//       </div>

//       {/* Divider */}
//       <div className="border-t border-gray-700"></div>

//       {/* Bottom Text */}
//       <div className="text-center py-3 sm:py-4 text-gray-400 text-[10px] sm:text-xs">
//         © 2025 BlitzCode. All rights reserved.
//       </div>
//     </footer>
//   );
// };

// export default Footer;

// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { FaLinkedin, FaTwitter, FaGithub, FaInstagram } from "react-icons/fa";
// import { MdEmail, MdLocationOn } from "react-icons/md";
// import { FaPhoneAlt } from "react-icons/fa";

// const Footer = () => {
//   const navigate = useNavigate();

//   // Handle navigation clicks
//   const handleNavigation = (path) => {
//     navigate(path);
//     window.scrollTo(0, 0); // Scroll to top for smooth UX
//   };

//   return (
//     <footer className="bg-black text-white border-t mt-auto">
//       {/* Main Footer Content */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-xs sm:text-sm">
//         {/* Brand Section */}
//         <div>
//           <h2 className="text-lg sm:text-xl font-bold">BlitzCode</h2>
//           <p className="mt-3 text-white max-w-xs text-xs sm:text-sm">
//             Building digital excellence through innovative software solutions.
//           </p>
//           {/* Social Links */}
//           <div className="flex space-x-4 mt-4 text-lg sm:text-xl text-white">
//             <a href="#" className="hover:text-blue-500 transition-colors">
//               <FaLinkedin />
//             </a>
//             {/* <a href="#" className="hover:text-blue-400 transition-colors">
//               <FaTwitter />
//             </a> */}
//             <a href="https://www.instagram.com/blitzcodeitsolutions?igsh=MWFubTFvdG41bGN2cw==" className="hover:text-pink-500 transition-colors">
//               <FaInstagram />
//             </a>
//             {/* <a href="#" className="hover:text-gray-400 transition-colors">
//               <FaGithub />
//             </a> */}
//           </div>
//         </div>

//         {/* Services */}
//         <div className="space-y-2 text-gray-300">
//           <p className="hover:text-blue-500 cursor-pointer transition-colors">
//             Web Development
//           </p>
//           <p className="hover:text-blue-500 cursor-pointer transition-colors">
//             Mobile Apps
//           </p>
//           <p className="hover:text-blue-500 cursor-pointer transition-colors">
//             Cloud Solutions
//           </p>
//           <p className="hover:text-blue-500 cursor-pointer transition-colors">
//             Internship
//           </p>
//         </div>

//         {/* Navigation */}
//         <div className="space-y-2 text-gray-300">
//           <p
//             onClick={() => handleNavigation("/about")}
//             className="hover:text-blue-500 cursor-pointer transition-colors"
//           >
//             About Us
//           </p>
//           <p
//             onClick={() => handleNavigation("/projects")}
//             className="hover:text-blue-500 cursor-pointer transition-colors"
//           >
//             Projects
//           </p>
//           <p
//             onClick={() => handleNavigation("/services")}
//             className="hover:text-blue-500 cursor-pointer transition-colors"
//           >
//             Services
//           </p>
//           <p
//             onClick={() => handleNavigation("/internship")}
//             className="hover:text-blue-500 cursor-pointer transition-colors"
//           >
//             Academy
//           </p>
//         </div>

//         {/* Contact Info */}
//         <div className="space-y-3 text-gray-300">
//           <p className="flex items-center gap-2 cursor-pointer hover:text-blue-500 transition-colors">
//             <MdEmail className="text-base sm:text-lg" />
//             <a
//               href="mailto:info@blitzcodeitsolutions.com"
//               className="text-xs sm:text-sm hover:underline"
//             >
//               info@blitzcodeitsolutions.com
//             </a>
//           </p>
//           <p className="flex items-center gap-2">
//             <FaPhoneAlt className="text-sm sm:text-base" />
//             <span className="text-xs sm:text-sm">+91 9747858223</span>
//           </p>
//           <p className="flex items-center gap-2">
//             <MdLocationOn className="text-base sm:text-lg" />
//             <span className="text-xs sm:text-sm">Calicut, Kerala</span>
//           </p>
//         </div>
//       </div>

//       {/* Divider */}
//       <div className="border-t border-gray-700"></div>

//       {/* Bottom Text */}
//       <div className="text-center py-3 sm:py-4 text-gray-400 text-[10px] sm:text-xs">
//         © 2025 BlitzCode. All rights reserved.
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import React from "react";
import { useNavigate } from "react-router-dom";
import { FaLinkedin, FaTwitter, FaGithub, FaInstagram } from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { useTheme } from "../Component/ThemeContext"; // import theme context

const Footer = () => {
  const navigate = useNavigate();
  const { theme } = useTheme(); // get current theme

  // Handle navigation clicks
  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo(0, 0); // Scroll to top for smooth UX
  };

  // Set dynamic classes based on theme
  const bgColor = theme === "light" ? "bg-black" : "bg-white";
  const textColor = theme === "light" ? "text-white" : "text-white";
  const textSecondary = theme === "light" ? "text-white" : "text-white";
  const hoverColor = "hover:text-blue-600 dark:hover:text-red-900";

  // 

  return (
    <footer
      className={`${bgColor} ${textColor} border-t mt-auto transition-colors duration-300 font-semibold`}
    >
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-xs sm:text-sm">
        {/* Brand Section */}
        <div>
          <h2 className="text-lg sm:text-xl font-semibold">BlitzCode</h2>
          <p
            className={`mt-3 max-w-xs text-xs sm:text-sm ${textSecondary} font-semibold`}
          >
            Building digital excellence through innovative software solutions.
          </p>
          {/* Social Links */}
          <div
            className={`flex space-x-4 mt-4 text-lg sm:text-xl ${textColor} font-semibold`}
          >
            <a href="#" className={`${hoverColor} transition-colors`}>
              <FaLinkedin />
            </a>
            <a
              href="https://www.instagram.com/blitzcodeitsolutions?igsh=MWFubTFvdG41bGN2cw=="
              className={`${hoverColor} transition-colors`}
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Services */}
        <div className={`space-y-2 ${textSecondary} font-semibold`}>
          {[
            "Web Development",
            "Mobile Apps",
            "Cloud Solutions",
            "Internship",
          ].map((service) => (
            <p
              key={service}
              className={`cursor-pointer ${hoverColor} transition-colors  font-semibold `}
            >
              {service}
            </p>
          ))}
        </div>

        {/* Navigation */}
        <div
          className={`space-y-2 flex flex-col ${textSecondary} font-semibold`}
        >
          {[
            { name: "About Us", path: "/about" },
            { name: "Projects", path: "/projects" },
            { name: "Services", path: "/services" },
            { name: "Academy", path: "/internship" },
          ].map((nav) => (
            <span
              key={nav.name}
              onClick={() => handleNavigation(nav.path)}
              className={`cursor-pointer ${hoverColor} transition-colors  font-semibold `}
            >
              {nav.name}
            </span>
          ))}
        </div>

        {/* Contact Info */}
        <div className={`space-y-3 ${textSecondary} font-semibold`}>
          <p
            className={`flex items-center gap-2  ${hoverColor}  transition-colors font-semibold`}
          >
            <MdEmail className="text-base sm:text-lg" />
            <a
              href="mailto:info@blitzcodeitsolutions.com"
              className={`text-xs sm:text-sm hover:underline font-semibold`}
            >
              info@blitzcodeitsolutions.com
            </a>
          </p>
          <p className="flex items-center gap-2 font-semibold">
            <FaPhoneAlt className="text-sm sm:text-base" />
            <span className="text-xs sm:text-sm font-semibold">
              +91 8848458223
            </span>
          </p>
          <p className="flex items-center gap-2 font-semibold">
            <MdLocationOn className="text-base sm:text-lg" />
            <span className="text-xs sm:text-sm font-semibold">
              Calicut, Kerala
            </span>
          </p>
        </div>
      </div>

      {/* Divider */}
      <div
        className={`border-t ${theme === "light" ? "border-gray-300" : "border-gray-700"
          }`}
      ></div>

      {/* Bottom Text */}
      <div
        className={`text-center py-3 sm:py-4 text-[10px] sm:text-xs ${textSecondary} font-semibold`}
      >
        © 2025 BlitzCode. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
