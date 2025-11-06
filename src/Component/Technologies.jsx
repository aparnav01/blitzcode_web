import React from "react";
import { TiTick } from "react-icons/ti";
import {
  FaChalkboardTeacher,
  FaProjectDiagram,
  FaUsers,
  FaCertificate,
} from "react-icons/fa";
import { motion } from "framer-motion";
import img2 from "../assets/img2.jpg";

const learningSteps = ["Python Basics", "Backend Development", "Frontend & APIs", "Deployment"];

const techData = [
  {
    name: "Python",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    desc: "Master Python fundamentals, OOP, data structures, and advanced programming techniques.",
    points: ["Advanced & Core features", "Data Structures & Algorithms", "Object-Oriented Programming"],
  },
  {
    name: "Django",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
    desc: "Build robust web apps with models, views, templates, and authentication systems.",
    points: ["Models & ORM", "Authentication", "REST APIs"],
  },
  {
    name: "React JS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    desc: "Create dynamic UIs with components, hooks, and state management.",
    points: ["Components & JSX", "State & Props", "Hooks & Lifecycle"],
  },
  {
    name: "JavaScript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    desc: "Learn ES6+, DOM manipulation, and asynchronous programming.",
    points: ["Syntax and Control Flow", "Functions and Events", "DOM Manipulation"],
  },
  {
    name: "Tailwind CSS",
    logo: "https://raw.githubusercontent.com/tailwindlabs/tailwindcss/master/.github/logo-light.svg",
    desc: "Quickly design modern, responsive websites with utility-first styling.",
    points: ["Utility Classes", "Responsive Design", "Components"],
  },
  {
    name: "MySQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    desc: "Understand database design, queries, and backend integration.",
    points: ["Database Design", "SQL Queries", "Integration"],
  },
];

const Technologies = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white px-4 sm:px-6 md:px-10">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 text-center mt-6"
      >
        Our Core Technologies
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-sm sm:text-base md:text-lg text-gray-600 text-center max-w-lg sm:max-w-2xl mb-10 mt-4"
      >
        Master the most in-demand technologies in web development with our expertly crafted curriculum.
      </motion.p>

      {/* Tech Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl mb-16">
        {techData.map((tech, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md text-center transition-transform duration-300"
          >
            <img
              src={tech.logo}
              alt={tech.name}
              className="h-12 sm:h-16 w-12 sm:w-16 mx-auto mb-3 sm:mb-4"
            />
            <h2 className="text-lg sm:text-xl font-semibold text-black mb-2">{tech.name}</h2>
            <p className="text-gray-700 text-xs sm:text-sm md:text-[13px] mb-4">{tech.desc}</p>
            {tech.points.map((point, i) => (
              <div key={i} className="text-green-500 flex items-center mt-1">
                <TiTick size={18} />
                <span className="text-xs sm:text-sm font-medium text-black ml-2">{point}</span>
              </div>
            ))}
            {/* <button className="bg-blue-500 text-white text-xs sm:text-sm px-6 sm:px-10 py-2 rounded-lg mt-4 hover:bg-blue-600 transition-colors">
              Learn More
            </button> */}
          </motion.div>
        ))}
      </div>

      {/* Learning Journey */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="flex flex-col items-center justify-center bg-gray-300 py-8 sm:py-10 w-full"
      >
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 text-center">
          Your Learning Journey
        </h2>
        <p className="text-gray-600 text-xs sm:text-sm md:text-base mt-1 text-center">
          Follow our structured path from beginner to full-stack developer
        </p>
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10 mt-6">
          {learningSteps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.4 }}
              className="flex flex-col items-center"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-blue-600 text-white text-sm sm:text-base md:text-lg font-bold shadow-lg">
                {idx + 1}
              </div>
              <p className="mt-2 text-gray-700 text-xs sm:text-sm md:text-base font-medium text-center">
                {step}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Why Choose Section */}
      <section className="py-10 sm:py-16 bg-white w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Text Section */}
          <div className="flex-1">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Why Choose Our Academy?
            </h2>
            <div className="space-y-4 sm:space-y-6">
              {[
                { icon: <FaChalkboardTeacher />, title: "Expert Instructors", text: "Learn from professionals with years of experience." },
                { icon: <FaProjectDiagram />, title: "Hands-on Projects", text: "Work on real applications to build your portfolio." },
                { icon: <FaUsers />, title: "Community Support", text: "Collaborate with peers and mentors for guidance." },
                { icon: <FaCertificate />, title: "Industry Certification", text: "Earn credentials recognized by leading companies." },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.5 }}
                  className="flex items-start gap-4"
                >
                  <div className="bg-blue-600 p-2 sm:p-3 rounded-lg text-white text-lg sm:text-xl">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-gray-600 text-xs sm:text-sm md:text-base">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          {/* Image Section */}
          <div className="flex-1">
            <motion.img
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              src={img2}
              alt="Academy"
              className="rounded-xl shadow-lg w-full max-w-md mx-auto"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Technologies;