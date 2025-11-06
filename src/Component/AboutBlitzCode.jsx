import React from "react";
import { motion } from "framer-motion";
import { FaLightbulb, FaUsers } from "react-icons/fa";
import { useTheme } from "./ThemeContext";

const AboutBlitzCode = () => {
    const { theme } = useTheme();
  
  return (
    <section className="px-4 sm:px-6 md:px-12 lg:px-20 py-12 sm:py-16 bg-white -mt-8">
      {/* About Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-10 sm:mb-12"
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
          About BlitzCode
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
          <strong>BlitzCode IT Solutions</strong> is a growing software startup
          company, building custom applications, scalable websites and reliable
          IT services, while also providing real-world internships for aspiring
          developers.
        </p>
      </motion.div>

      {/* Mission & Values Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 text-center">
            Our Mission & Values
          </h3>
          <p className="text-gray-600 mb-8 leading-relaxed text-sm sm:text-base md:text-lg text-center">
            As a growing IT startup, our mission is to empower businesses with
            affordable, scalable solutions while helping young developers grow
            through structured training and real-world projects.
          </p>

          {/* Values Icons */}
          <div className="flex flex-col sm:flex-row gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-start text-left cursor-pointer flex-1"
            >
              <div className={ `${theme==='light' ? "bg-blue-100":'bg-blue-600'} p-4 sm:p-5 rounded-full shadow-md mb-3 sm:mb-4`}>
                <FaLightbulb className="text-blue-600 text-2xl sm:text-3xl" />
              </div>
              <h4 className="font-semibold text-gray-900 text-base sm:text-lg">
                Innovation
              </h4>
              <p className="text-gray-600 text-xs sm:text-sm">
                Creative, practical solutions for evolving businesses.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-start text-left cursor-pointer flex-1"
            >
              <div className={ `${theme==='light' ? "bg-blue-100":'bg-blue-600'}  p-4 sm:p-5 rounded-full shadow-md mb-3 sm:mb-4`}>
                <FaUsers className="text-blue-600 text-2xl sm:text-3xl" />
              </div>
              <h4 className="font-semibold text-gray-900 text-base sm:text-lg">
                Growth
              </h4>
              <p className="text-gray-600 text-xs sm:text-sm">
                Helping startups thrive & mentoring future developers.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center md:justify-end"
        >
          <motion.img
            whileHover={{ scale: 1.03 }}
            src="/colleagues.jpg" // Replace with your image path
            alt="BlitzCode Team"
            className="rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutBlitzCode;
