"use client";

import React from "react";

const OurVision = () => {
  return (
    <section className="relative py-24 bg-fixed bg-cover bg-center" style={{ backgroundImage: "url('/assets/images/hero-bg-d0123456.webp')" }}>
      <div className="absolute inset-0 bg-neutral-dark/70 backdrop-blur-sm"></div> {/* Dark overlay for text readability */}
      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-neutral-light mb-6">Our Vision</h2>
        <p className="text-lg md:text-xl text-primary-foreground max-w-3xl mx-auto leading-relaxed">
          At Alonesher Productions, we envision a future where gaming is accessible, engaging, and endlessly fun for everyone. We are committed to pushing the boundaries of hyper-casual and hybrid casual games, leveraging cutting-edge technology and boundless creativity to deliver unforgettable experiences that resonate with players worldwide.
        </p>
      </div>
    </section>
  );
};

export default OurVision;