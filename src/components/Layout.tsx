"use client";

import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="flex-grow pt-[72px]"> {/* Adjust padding-top to account for fixed navbar height */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;