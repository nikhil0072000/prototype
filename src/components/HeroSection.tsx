"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-[50vh] md:min-h-[70vh] bg-brand-dark-purple text-neutral-light overflow-hidden flex items-center justify-center">
      {/* The banner image */}
      <img
        src="/assets/images/WebsiteBanner.jpg"
        alt="Alonesher Productions Banner"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center justify-center gap-4 text-center">
        {/* Removed the logo and text from here */}
      </div>
    </section>
  );
};

export default HeroSection;