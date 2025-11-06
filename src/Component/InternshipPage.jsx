import React from "react";
import { useNavigate } from "react-router-dom";
import land4 from "../assets/land4.jpg";
import syllabusPDF from "../assets/Full Stack Web Development Curriculum.pdf"; // Import PDF for download
import {
  FaUserTie,
  FaProjectDiagram,
  FaGraduationCap,
  FaPython,
  FaDocker,
  FaAws,
  FaServer,
  FaDatabase,
} from "react-icons/fa";
import { SiPostgresql, SiMongodb, SiReact, SiGraphql } from "react-icons/si";
import { MdSecurity } from "react-icons/md";
import { SiNetlify } from "react-icons/si";
import { useTheme } from "./ThemeContext";

const InternshipPage = () => {
  const navigate = useNavigate();

  const handleEnrollClick = () => {
    navigate("/ContactAcademy");
  };

  const { theme } = useTheme();

  return (
    <div className="bg-white min-h-screen text-gray-900">
      {/* Header Section */}
      <div className="text-center px-4 sm:px-8 md:px-20 py-10 sm:py-12">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          Launch Your Tech Career
        </h1>
        <p className="text-gray-600 max-w-lg sm:max-w-2xl mx-auto mt-3 sm:mt-4 text-sm sm:text-base">
          Join our internship program and gain{" "}
          <strong>hands-on experience</strong> with cutting-edge technologies
          while learning from industry experts.
        </p>
      </div>

      {/* Why Intern With Us Section */}
      <div className="flex flex-col md:flex-row md:items-center gap-8 sm:gap-10 px-4 sm:px-8 md:px-20">
        {/* Left Side */}
        <div className="flex-1 space-y-5 sm:space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold">Why Intern With Us?</h2>
          <div className="space-y-5 sm:space-y-6 text-sm sm:text-base">
            <div className="flex gap-4 items-start">
              <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                <FaUserTie className="text-blue-600 text-lg sm:text-xl" />
              </div>
              <p>
                <span className="font-semibold">Mentorship Program</span>
                <br /> Work directly with senior developers for guidance.
              </p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                <FaProjectDiagram className="text-blue-600 text-lg sm:text-xl" />
              </div>
              <p>
                <span className="font-semibold">Real Projects</span>
                <br /> Contribute to <strong>live client projects</strong>.
              </p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                <FaGraduationCap className="text-blue-600 text-lg sm:text-xl" />
              </div>
              <p>
                <span className="font-semibold">Skill Development</span>
                <br /> Access workshops and certification programs.
              </p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 relative rounded-xl overflow-hidden shadow-lg">
          <img
            src={land4}
            alt="Internship"
            className="w-full h-56 sm:h-72 md:h-80 object-cover rounded-xl transform transition-transform duration-300 hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-colors duration-300"></div>
        </div>
      </div>

      {/* Course Tracks */}
      <div className="py-12 sm:py-16 px-4 sm:px-8 md:px-20">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-3 sm:mb-4">
          Course Tracks
        </h2>
        <p className="text-center text-gray-600 mb-8 sm:mb-12 text-sm sm:text-lg">
          Choose your <strong>specialization path</strong>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 max-w-7xl mx-auto">
          {/* Python Full Stack */}
          <div className="flex flex-col justify-between bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow-lg hover:shadow-2xl transition border border-transparent hover:border-yellow-400 min-h-[450px]">
            <div>
              <h3 className="text-lg sm:text-2xl font-bold flex items-center gap-3 mb-4">
                <span className="bg-yellow-500 text-white p-3 rounded-full shadow">
                  <FaPython />
                </span>
                Python Full Stack
              </h3>
              <p className="text-gray-600 mb-5 sm:mb-6 text-xs sm:text-sm">
                Full-stack with Python, Django, React, and databases.
              </p>
              <ul className="space-y-2 sm:space-y-3 text-gray-700 text-sm sm:text-base">
                <li className="flex items-center gap-3">
                  <FaServer className="text-yellow-500" /> Python & Django
                </li>
                <li className="flex items-center gap-3">
                  <FaDatabase className="text-yellow-500" /> MySQL & MongoDB
                </li>
                <li className="flex items-center gap-3">
                  <SiReact className="text-yellow-500" /> React & JavaScript
                </li>
                <li className="flex items-center gap-3">
                  <SiGraphql className="text-yellow-500" /> APIs (REST)
                </li>
                <li className="flex items-center gap-3">
                  <MdSecurity className="text-yellow-500" /> Security Essentials
                </li>
                <li className="flex items-center gap-3">
                  <SiNetlify className="text-yellow-500" /> Zero-Cost Hosting
                  Solutions
                </li>
              </ul>
            </div>
            <div>
              <div className="bg-gray-50 p-4 sm:p-5 mt-6 sm:mt-8 rounded-lg">
                <h4 className="font-semibold mb-2">Projects You’ll Build:</h4>
                <ul className="list-disc list-inside text-gray-600 space-y-1 text-xs sm:text-sm">
                  <li>E-commerce Platform</li>
                  <li>Task Management System</li>
                  <li>Inventory Management System</li>
                </ul>
              </div>
              <button
                onClick={handleEnrollClick}
                className="mt-6 sm:mt-8 w-full bg-yellow-500 text-white py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-semibold hover:bg-yellow-600"
              >
                Enroll Now
              </button>
            </div>
          </div>

          {/* AWS & Docker Full Stack */}
          <div className="flex flex-col justify-between bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow-lg hover:shadow-2xl transition border border-transparent hover:border-orange-400 min-h-[450px]">
            <div>
              <h3 className="text-lg sm:text-2xl font-bold flex items-center gap-3 mb-4">
                <span className="bg-orange-500 text-white p-3 rounded-full shadow">
                  <FaAws />
                </span>
                Full Stack + AWS & Docker
              </h3>
              <p className="text-gray-600 mb-5 sm:mb-6 text-xs sm:text-sm">
                Cloud deployment, containerization, and scaling.
              </p>
              <ul className="space-y-2 sm:space-y-3 text-gray-700 text-sm sm:text-base">
                <li className="flex items-center gap-3">
                  <FaServer className="text-orange-500" /> Python & Django
                </li>
                <li className="flex items-center gap-3">
                  <FaDatabase className="text-orange-500" /> MySQL & MongoDB
                </li>
                <li className="flex items-center gap-3">
                  <SiReact className="text-orange-500" /> React & JavaScript
                </li>
                <li className="flex items-center gap-3">
                  <SiGraphql className="text-orange-500" /> APIs (REST)
                </li>
                <li className="flex items-center gap-3">
                  <MdSecurity className="text-orange-500" /> Security Essentials
                </li>
                <li className="flex items-center gap-3">
                  <FaAws className="text-orange-500" /> We focus on delivering
                  industry-ready, essential AWS solutions
                </li>
                <li className="flex items-center gap-3">
                  <FaDocker className="text-orange-500" /> Docker
                </li>
              </ul>
            </div>
            <div>
              <div className="bg-gray-50 p-4 sm:p-5 mt-6 sm:mt-8 rounded-lg">
                <h4 className="font-semibold mb-2">Hosting You’ll Work on:</h4>
                <ul className="list-disc list-inside text-gray-600 space-y-1 text-xs sm:text-sm">
                  <li>
                    Projects may vary based on company needs and available
                    opportunities.
                  </li>
                </ul>
              </div>
              <button
                onClick={handleEnrollClick}
                className={`mt-6 sm:mt-8 w-full ${theme} bg-orange-500 text-white py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-semibold hover:bg-orange-600`}
              >
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-500 to-indigo-500 text-center py-10 sm:py-12 px-4 sm:px-6 space-y-5 sm:space-y-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
          Ready to Start Your Journey?
        </h2>
        <p className="text-purple-100 max-w-md sm:max-w-xl mx-auto text-sm sm:text-base">
          Join <strong>thousands of students</strong> who transformed their
          careers.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          <button
            onClick={handleEnrollClick}
            className={` ${
              theme==="light" ? 'bg-[#ffffff]':'bg-[#ffffff]'
            } text-purple-700 px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base rounded-lg font-semibold cursor-pointer`}
          >
            Enroll Now
          </button>
          {/* PDF Download */}
          {/* <a
            href={syllabusPDF}
            download="BlitzCode_FullStack_Curriculum.pdf"
            className="bg-purple-800 text-white px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base rounded-lg font-semibold hover:bg-purple-900"
          >
            Download Syllabus
          </a> */}
        </div>
      </div>
    </div>
  );
};

export default InternshipPage;
