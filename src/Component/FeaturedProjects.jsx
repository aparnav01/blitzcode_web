import React, { useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeContext";

const FeaturedProjects = () => {
  const [activeTab, setActiveTab] = useState("All Projects");
  const [flippedCard, setFlippedCard] = useState(null);
    const { theme } = useTheme();

  const tabs = [
    "All Projects",
    "Web Design",
    "Mobile Apps",
    "Software",
    "UI/UX",
  ];

  const projects = [
    { 
      title: "Upcoming Project: Veterinary Management System" ,
      description:
        "A modern e-commerce platform with intuitive user experience and seamless checkout process.",
      image: "/Vet.jpg",
      category: "Software",
      details:
        "A cloud-based SaaS platform for veterinary hospitals and customers, enabling hospitals to manage products, inventory, and billing while giving customers a smooth, intuitive shopping and checkout experience.",
    },
    {
      title: "Online Delivery Application",
      description:
        "An online delivery platform with real-time tracking and instant notifications that ensure timely deliveries and smooth communication between customers, drivers, and merchants.",
      image: "/Delivery.jpg",
      category: "Mobile Apps",
      details:
        "Our app is currently under construction. Stay tuned for updates and exciting features coming soon!",
    },
    {
      title: "Custom Web Design",
      description:
        "Responsive, SEO-friendly websites for businesses and startups.",
      image: "/customeweb.png",
      category: "Web Design",
      details:
        "Responsive, SEO-optimized websites tailored for businesses and startups, designed to boost online presence and engagement.",
    },
    {
      title: "Architecture Website Design",
      description:
        "Responsive, SEO-friendly websites tailored for architecture firms and studios, designed to showcase projects and attract clients effectively.",
      image: "/Architecture.jpg",
      category: "Web Design",
      details:
        "Responsive, SEO-optimized websites tailored for architecture firms and studios, designed to showcase portfolios, boost online presence, and attract potential clients.",
    },
    {
      title: "UI / UX Design",
      description:
        "UI/UX design focuses on creating digital experiences that are visually engaging, user-friendly, and functional.",
      image: "/uiux.jpg",
      category: "UI/UX",
      details:
        "We craft unique, responsive designs from scratch, tailored to your brand and built to stand out on any device.",
    },
  ];

  const filteredProjects =
    activeTab === "All Projects"
      ? projects
      : projects.filter((project) => project.category === activeTab);

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.3 } },
  };

  return (
    <section className="px-4 sm:px-8 md:px-16 lg:px-24 py-12 sm:py-16 bg-white -mt-2">
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Featured Projects
        </h2>
        <p className="text-gray-600 max-w-xl sm:max-w-2xl mx-auto text-sm sm:text-base font-semibold">
          Explore our latest projects, showcasing innovative solutions and
          creative problem-solving across industries.
        </p>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="flex justify-center flex-wrap gap-3 sm:gap-4 mt-8"
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              setFlippedCard(null);
            }}
            className={`px-4 sm:px-5 py-2 text-xs sm:text-sm rounded-full border font-medium transition-all duration-300 shadow-sm
               ${
              activeTab === tab ?
              ` ${theme === "light" ? 'bg-blue-500':'bg-[#172be7]'}  ${theme === "light" ? "text-white":'text-white'} shadow-md scale-105`
                :  `${theme === "light" ? 'bg-gray-100':'bg-gray-100' }   ${theme === "light" ? "text-black":'text-[#e11616]'} hover:bg-gray-200`
            }
            
            `}
          >
            {tab}
          </button>
        ))}
      </motion.div>

      {/* Project Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          variants={containerVariants}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-10"
        >
          {filteredProjects.map((project, index) => {
            const isFlipped = flippedCard === index;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                whileHover={{ scale: 1.02 }}
                className="relative [perspective:1000px] w-full h-80 sm:h-96 transition-all duration-500 hover:shadow-2xl rounded-xl"
              >
                <div
                  className="relative w-full h-full transition-transform duration-500"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                  }}
                >
                  {/* Front Side */}
                  <div
                    className="absolute w-full h-full bg-white rounded-xl shadow-md flex flex-col overflow-hidden transition-transform duration-300 hover:shadow-lg"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <div className="overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-40 sm:h-48 object-cover rounded-t-xl transform transition-transform duration-500 hover:scale-110"
                      />
                    </div>
                    <div className="p-4 sm:p-5 flex flex-col flex-grow">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 text-xs sm:text-sm mt-2 flex-grow">
                        {project.description}
                      </p>
                      <div className="flex justify-between items-center mt-3 sm:mt-4 text-xs sm:text-sm ">
                        <span className="flex items-center gap-1">
                          {/* <FaCalendarAlt /> {project.year} */}
                        </span>
                        <button
                          onClick={() =>
                            setFlippedCard(isFlipped ? null : index)
                          }
                          className={` font-medium hover:underline cursor-pointer ${theme==="light"?"text-gray-800 ":"text-white"} `}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Back Side */}
                  <div
                    className="absolute w-full h-full  rounded-xl shadow-md flex flex-col justify-center items-center text-center p-3 sm:p-4 overflow-hidden transition-transform duration-300 hover:shadow-xl"
                    style={{
                      transform: "rotateY(180deg)",
                      backfaceVisibility: "hidden",
                    }}
                  >
                    <h4 className={`text-base sm:text-lg font-bold ${theme==="light"?"text-red-800":"text-black"}   `}>
                      Project Details
                    </h4>
                    <p className={`${ theme==="light"?`text-gray-600`:'text-black'} text-xs sm:text-lg mt-3 max-w-xs`}>
                      {project.details}
                    </p>
                    <button
                      onClick={() => setFlippedCard(null)}
                      className="mt-4 px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-500 text-white text-2xl sm:text-sm rounded-full hover:bg-blue-600 transition"
                    >
                      Back
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* View All Button (Hidden when already in All Projects) */}
      {activeTab !== "All Projects" && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="flex justify-center mt-10 sm:mt-12"
        >
          <button
            onClick={() => {
              setActiveTab("All Projects");
              setFlippedCard(null);
            }}
            className="px-5 sm:px-6 py-2.5 sm:py-3 bg-blue-500 text-white text-sm sm:text-base rounded-full flex items-center gap-2 hover:bg-blue-600 transition-all shadow-md hover:shadow-lg transform hover:scale-105"
          >
            View All Projects
          </button>
        </motion.div>
      )}
    </section>
  );
};

export default FeaturedProjects;
