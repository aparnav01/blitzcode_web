import React from "react";
import {
  FaLaptopCode,
  FaMobileAlt,
  FaPaintBrush,
  FaUserTie,
  FaComments,
  FaPalette,
  FaHandshake,
  FaTools,
  FaCode,
} from "react-icons/fa";
import { MdSchool, MdCloud } from "react-icons/md"; // 👈 add MdCloud for hosting


const ServicesPage = () => {
  const services = [
    {
      icon: <FaPalette className="text-blue-500 text-3xl sm:text-4xl" />,
      title: "Web Design",
      description:
        "Create stunning, responsive websites that captivate your audience and drive conversions with modern design principles.",
      points: ["Responsive Design", "User Experience Focus", "SEO Optimized"],
    },
    {
      icon: <FaCode className="text-green-500 text-2xl sm:text-3xl" />,
      title: "Software Development",
      description:
        "Build robust, scalable software solutions tailored to your business needs using cutting-edge technologies.",
      points: ["Custom Solutions", "Scalable Architecture", "Modern Technologies"],
    },
    {
      icon: <FaMobileAlt className="text-purple-500 text-2xl sm:text-3xl" />,
      title: "Mobile Application",
      description:
        "Develop native and cross-platform mobile apps for exceptional user experiences across all devices.",
      points: ["iOS & Android", "Cross-Platform", "App Store Optimization"],
    },
    {
      icon: <FaTools className="text-orange-500 text-2xl sm:text-3xl" />,
      title: "UI/UX Design",
      description:
        "Design intuitive user interfaces and experiences that engage users and drive results.",
      points: ["User Research", "Prototyping", "Design Systems"],
    },
    {
      icon: <MdSchool className="text-red-500 text-2xl sm:text-3xl" />,
      title: "Internship Program",
      description:
        "Join our internship program to gain hands-on experience and kickstart your career in tech.",
      points: ["Real Projects", "Mentorship", "Career Guidance"],
    },
    {
    icon: <MdCloud className="text-blue-500 text-2xl sm:text-3xl" />,
    title: "Hosting Solutions",
    description:
      "Reliable and scalable hosting solutions to keep your websites and applications running smoothly.",
    points: ["99.9% Uptime", "Scalable Plans", "24/7 Support"],
  },
    // {
    //   icon: <FaHandshake className="text-teal-500 text-2xl sm:text-3xl" />,
    //   title: "Consultation",
    //   description:
    //     "Get expert advice and guidance to make informed decisions for your digital journey.",
    //   points: ["Strategic Planning", "Tech Assessment", "ROI Analysis"],
    // },
  ];

  const processSteps = [
    { step: 1, title: "Discovery", desc: "Understanding your business needs and project requirements" },
    { step: 2, title: "Planning", desc: "Creating detailed project roadmap and timeline" },
    { step: 3, title: "Development", desc: "Building your solution with regular updates and feedback" },
    { step: 4, title: "Launch", desc: "Deploying your project and providing ongoing support" },
  ];

  return (
    <div className="bg-gray-100 text-gray-800 px-4 sm:px-8 md:px-12 py-12 sm:py-16">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">What We Offer</h1>
        <p className="mt-3 text-gray-500 text-sm sm:text-base">
          Comprehensive digital solutions to transform your business and drive growth.
        </p>
      </div>

      {/* Services Grid */}
      <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-lg p-5 sm:p-6 hover:shadow-xl transition duration-300"
          >
            <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-gray-100 rounded-lg mb-4">
              {service.icon}
            </div>
            <h3 className="text-base sm:text-lg font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-600 text-xs sm:text-sm mb-4">{service.description}</p>
            <ul className="space-y-1 mb-4">
              {service.points.map((point, i) => (
                <li key={i} className="flex items-center text-gray-700 text-xs sm:text-sm">
                  <span className="text-green-500 mr-2">✔</span>
                  {point}
                </li>
              ))}
            </ul>
            {/* <a href="#" className="text-blue-500 text-xs sm:text-sm hover:underline">
              Learn More →
            </a> */}
          </div>
        ))}
      </div>

      {/* Process Section */}
      <div className="mt-16 sm:mt-20 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold">Our Process</h2>
        <p className="text-gray-500 mt-3 max-w-lg mx-auto text-sm sm:text-base">
          A proven methodology that ensures successful project delivery and client satisfaction.
        </p>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {processSteps.map((step, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-blue-500 text-white text-base sm:text-lg font-bold">
                {step.step}
              </div>
              <h4 className="mt-3 text-sm sm:text-lg font-semibold">{step.title}</h4>
              <p className="text-gray-500 text-xs sm:text-sm mt-2 px-2 sm:px-4">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
