import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom"; // Import navigation hook

const DigitalGrowthSection = () => {
  const navigate = useNavigate(); // Initialize navigation

  const textContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const textItem = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-4 sm:px-8 md:px-16 lg:px-24 py-12 sm:py-16 lg:py-20 bg-white dark:bg-gray-900 transition-colors duration-500 -mt-4">
      {/* Left Content */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={textContainer}
        className="max-w-lg sm:max-w-xl text-center md:text-left mb-10 md:mb-0"
      >
        {/* Main Heading */}
        <motion.h2
          variants={textItem}
          className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-snug"
        >
          Meet your{" "}
          <span className="text-sky-500 text-3xl sm:text-5xl font-partner">
            Partner
          </span>{" "}
          in digital growth.
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={textItem}
          className="mt-4 sm:mt-6 text-gray-600 dark:text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed"
        >
          BlitzCode IT Solutions helps{" "}
          <strong>businesses, startups, and enterprises </strong>
          scale with{" "}
          <strong>
            cutting-edge technologies, tailored IT strategies, and innovative
            solutions
          </strong>{" "}
          to maximize efficiency, growth, and success.{" "}
          <strong>Innovate, optimize, and succeed.</strong>
        </motion.p>

        {/* Bullet Points */}
       <motion.ul
          variants={textItem}
          className="mt-5 sm:mt-6 space-y-3 sm:space-y-4 lg:space-y-1 text-gray-700 dark:text-gray-400 text-sm sm:text-base text-left"
        >
          <li className="flex items-start gap-2 leading-relaxed">
            <span className="text-sky-500 text-xl">•</span> Scalable software
            and web solutions.
          </li>
          <li className="flex items-start gap-2 leading-relaxed">
            <span className="text-sky-500 text-xl">•</span> Hands-on training
            with latest technologies.
          </li>
          <li className="flex items-start gap-2 leading-relaxed">
            <span className="text-sky-500 text-xl">•</span> Expert guidance for
            digital transformation.
          </li>
        </motion.ul>

        {/* Buttons */}
        <motion.div
          variants={textItem}
          className="mt-6 sm:mt-8 flex flex-wrap gap-3 sm:gap-4 justify-center md:justify-start"
        >
          {/* Explore Services Button */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate("/services")} // Navigate to Services page
            className="px-5 sm:px-6 py-2.5 sm:py-3 bg-[#1497E8] text-white text-sm sm:text-base font-medium rounded-lg shadow hover:bg-blue-600 transition"
          >
            Explore Services
          </motion.button>

          {/* Get Started Button */}
          {/* <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate("/about")} // Navigate to About page
            className="px-5 sm:px-6 py-2.5 sm:py-3 border border-sky-500 text-sky-500 text-sm sm:text-base font-medium rounded-lg hover:bg-sky-50 dark:hover:bg-gray-800 transition"
          >
            Get Started
          </motion.button> */}
        </motion.div>
      </motion.div>

      {/* Right Image */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative flex justify-center md:justify-end w-full md:w-1/2"
      >
        <motion.img
          src="/LP img.png"
          alt="Digital Growth"
          className="w-full max-w-xs sm:max-w-md md:max-w-lg object-contain"
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          }}
        />
      </motion.div>
    </section>
  );
};

export default DigitalGrowthSection;
