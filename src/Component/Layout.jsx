import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet, useLocation } from "react-router-dom";

const Layout = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar always visible */}
      <Navbar />

      {/* Main content - no padding on home */}
      <main className={`flex-1 mt-[100px] ${isHome ? "p-0" : "py-8"}`}>
        {/* mt-[100px] ensures content doesn’t overlap with fixed Navbar */}
        <Outlet />
      </main>

      {/* Footer always visible */}
      <Footer />
    </div>
  );
};

export default Layout;
