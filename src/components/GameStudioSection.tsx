"use client";

import React from "react";

const GameStudioSection = () => {
  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-12">Game Studio</h2>

        <div className="relative flex justify-center items-center mb-12 h-[400px] md:h-[500px] lg:h-[600px]">
          {/* Background gradient for the phone mockups */}
          <div className="absolute inset-0 flex justify-center items-center">
            <div className="w-full max-w-3xl h-full bg-gradient-to-br from-brand-accent/50 to-brand-secondary-accent/50 rounded-3xl rotate-3 scale-105 opacity-70 blur-xl"></div>
          </div>

          {/* Mobile Phone Mockups */}
          <div className="relative flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 lg:gap-16">
            {/* Phone 1 */}
            <div className="relative w-48 h-80 md:w-56 md:h-96 bg-black rounded-[2.5rem] shadow-2xl flex items-center justify-center p-2 transform -rotate-6 translate-x-4 md:-translate-x-8 lg:-translate-x-12 z-20">
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-4 bg-gray-800 rounded-full"></div> {/* Notch */}
              <video
                src="/assets/videos/vid1.mp4" // Updated video path
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover rounded-[2rem]"
              />
            </div>

            {/* Phone 2 (Center) */}
            <div className="relative w-56 h-96 md:w-64 md:h-[420px] bg-black rounded-[3rem] shadow-2xl flex items-center justify-center p-2 z-30">
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-4 bg-gray-800 rounded-full"></div> {/* Notch */}
              <video
                src="/assets/videos/vid2.mp4" // Updated video path
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover rounded-[2.5rem]"
              />
              <div className="absolute -top-16 left-1/2 -translate-x-1/2 text-3xl font-bold text-neutral-light whitespace-nowrap hidden md:block">
                WHERE CREATIVITY
              </div>
              <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-3xl font-bold text-neutral-light whitespace-nowrap hidden md:block">
                MEETS CODE
              </div>
            </div>

            {/* Phone 3 */}
            <div className="relative w-48 h-80 md:w-56 md:h-96 bg-black rounded-[2.5rem] shadow-2xl flex items-center justify-center p-2 transform rotate-6 -translate-x-4 md:translate-x-8 lg:-translate-x-12 z-20">
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-4 bg-gray-800 rounded-full"></div> {/* Notch */}
              <video
                src="/assets/videos/vid3.mp4" // Updated video path
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover rounded-[2rem]"
              />
            </div>
          </div>
        </div>

        <p className="text-lg md:text-xl text-primary-foreground/90 max-w-4xl mx-auto leading-relaxed mt-16">
          Alonesher Productions leads in AR/VR game design, crafting captivating hyper & hybrid casual games. Over 25+ titles since 2017, we push tech boundaries. Our passion for innovation drives us to create immersive experiences that redefine mobile gaming.
        </p>
      </div>
    </section>
  );
};

export default GameStudioSection;