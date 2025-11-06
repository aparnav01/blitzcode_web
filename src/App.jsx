// import React, { Suspense, lazy } from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { HashLink as Link } from "react-router-hash-link";
// import "./App.css";

// // Layout (Navbar + Footer)
// import Layout from "./Component/Layout";

// // Lazy-loaded pages
// const DigitalGrowthSection = lazy(() =>
//   import("./Component/DigitalGrowthSection")
// );
// const AboutBlitzCode = lazy(() => import("./Component/AboutBlitzCode"));
// const FeaturedProjects = lazy(() => import("./Component/FeaturedProjects"));
// const InternshipPage = lazy(() => import("./Component/InternshipPage"));
// const ServicesPage = lazy(() => import("./Component/ServicesPage"));
// const Technologies = lazy(() => import("./Component/Technologies"));
// const ContactPage = lazy(() => import("./Component/ContactPage"));
// const WhatsAppButton = lazy(() => import("./Component/WhatsAppButton"));
// const ContactAcademy = lazy(() => import("./Component/ContactAcademy"));

// const LoadingFallback = () => (
//   <div className="flex items-center justify-center min-h-screen text-gray-500">
//     Loading...
//   </div>
// );

// const App = () => {
//   return (
//     <BrowserRouter>
//       <Suspense fallback={<LoadingFallback />}>
//         {/* Floating WhatsApp Button (Visible on all pages) */}
//         <WhatsAppButton />

//         <Routes>
//           <Route element={<Layout />}>
//             {/* Home route with scroll-based sections */}
//             <Route
//               path="/"
//               element={
//                 <div className="scroll-container">
//                   <section className="scroll-section">
//                     <DigitalGrowthSection />
//                   </section>
//                   <section className="scroll-section">
//                     <AboutBlitzCode />
//                   </section>
//                   <section className="scroll-section">
//                     <FeaturedProjects />
//                   </section>
//                   <section className="scroll-section">
//                     <InternshipPage />
//                   </section>
//                   <section className="scroll-section">
//                     <ServicesPage />
//                   </section>
//                   <section className="scroll-section">
//                     <Technologies />
//                   </section>
//                 </div>
//               }
//             />
            
//             {/* Individual pages */}
//             <Route path="/about" element={<AboutBlitzCode />} />
//             <Route path="/projects" element={<FeaturedProjects />} />
//             <Route path="/internship" element={<InternshipPage />} />
//             <Route path="/services" element={<ServicesPage />} />
//             <Route path="/technologies" element={<Technologies />} />
//             <Route path="/contact" element={<ContactPage />} />
//             <Route path="/ContactAcademy" element={<ContactAcademy />} />
//           </Route>
//         </Routes>
//       </Suspense>
//     </BrowserRouter>
//   );
// };

// export default App;



// // import React, { Suspense, lazy } from "react";
// // import { BrowserRouter, Routes, Route } from "react-router-dom";
// // import "./App.css";

// // // Layout (Navbar + Footer)
// // import Layout from "./Component/Layout";
// // import { ThemeProvider } from "./context/ThemeContext";
// // // Lazy-loaded pages
// // const DigitalGrowthSection = lazy(() =>
// //   import("./Component/DigitalGrowthSection")
// // );
// // const AboutBlitzCode = lazy(() => import("./Component/AboutBlitzCode"));
// // const FeaturedProjects = lazy(() => import("./Component/FeaturedProjects"));
// // const InternshipPage = lazy(() => import("./Component/InternshipPage"));
// // const ServicesPage = lazy(() => import("./Component/ServicesPage"));
// // const Technologies = lazy(() => import("./Component/Technologies"));
// // const ContactPage = lazy(() => import("./Component/ContactPage"));
// // const WhatsAppButton = lazy(() => import("./Component/WhatsAppButton"));
// // const ContactAcademy = lazy(() => import("./Component/ContactAcademy"));

// // const LoadingFallback = () => (
// //   <div className="flex items-center justify-center min-h-screen text-gray-500">
// //     Loading...
// //   </div>
// // );

// // const App = () => {
// //   return (
// //   <ThemeProvider>
// //     <BrowserRouter>
// //       <Suspense fallback={<LoadingFallback />}>
// //         {/* Floating WhatsApp Button (Visible on all pages) */}
// //         <WhatsAppButton />

// //         <Routes>
// //           <Route element={<Layout />}>
// //             {/* Home route with scroll-based sections */}
// //             <Route
// //               path="/"
// //               element={
// //                 <div className="scroll-container">
// //                   <section className="scroll-section">
// //                     <DigitalGrowthSection />
// //                   </section>
// //                   <section className="scroll-section">
// //                     <AboutBlitzCode />
// //                   </section>
// //                   <section className="scroll-section">
// //                     <FeaturedProjects />
// //                   </section>
// //                   <section className="scroll-section">
// //                     <InternshipPage />
// //                   </section>
// //                   <section className="scroll-section">
// //                     <ServicesPage />
// //                   </section>
// //                   <section className="scroll-section">
// //                     <Technologies />
// //                   </section>
// //                 </div>
// //               }
// //             />

// //             {/* Individual pages */}
// //             <Route path="/about" element={<AboutBlitzCode />} />
// //             <Route path="/projects" element={<FeaturedProjects />} />
// //             <Route path="/internship" element={<InternshipPage />} />
// //             <Route path="/services" element={<ServicesPage />} />
// //             <Route path="/technologies" element={<Technologies />} />
// //             <Route path="/contact" element={<ContactPage />} />
// //             <Route path="/ContactAcademy" element={<ContactAcademy />} />
// //           </Route>
// //         </Routes>
// //       </Suspense>
// //     </BrowserRouter>
// //   </ThemeProvider>
// //   );
// // };

// // export default App;

import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import { ThemeProvider } from "./Component/ThemeContext";

// Layout (Navbar + Footer)
import Layout from "./Component/Layout";

// Lazy-loaded pages
const DigitalGrowthSection = lazy(() => import("./Component/DigitalGrowthSection"));
const AboutBlitzCode = lazy(() => import("./Component/AboutBlitzCode"));
const FeaturedProjects = lazy(() => import("./Component/FeaturedProjects"));
const InternshipPage = lazy(() => import("./Component/InternshipPage"));
const ServicesPage = lazy(() => import("./Component/ServicesPage"));
const Technologies = lazy(() => import("./Component/Technologies"));
const ContactPage = lazy(() => import("./Component/ContactPage"));
const ContactAcademy = lazy(() => import("./Component/ContactAcademy"));
const WhatsAppButton = lazy(() => import("./Component/WhatsAppButton"));

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen text-gray-500">
    Loading...
  </div>
);

const App = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Suspense fallback={<LoadingFallback />}>
          {/* Floating WhatsApp Button (Visible on all pages) */}
          <WhatsAppButton />

          <Routes>
            {/* Parent Layout route */}
            <Route path="/" element={<Layout />}>
              {/* Home sections */}
              <Route
                index
                element={
                  <div className="scroll-container">
                    <section className="scroll-section">
                      <DigitalGrowthSection />
                    </section>
                    <section className="scroll-section">
                      <AboutBlitzCode />
                    </section>
                    <section className="scroll-section">
                      <FeaturedProjects />
                    </section>
                    <section className="scroll-section">
                      <InternshipPage />
                    </section>
                    <section className="scroll-section">
                      <ServicesPage />
                    </section>
                    <section className="scroll-section">
                      <Technologies />
                    </section>
                  </div>
                }
              />

              {/* Individual pages */}
              <Route path="about" element={<AboutBlitzCode />} />
              <Route path="projects" element={<FeaturedProjects />} />
              <Route path="internship" element={<InternshipPage />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="technologies" element={<Technologies />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="ContactAcademy" element={<ContactAcademy />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;


