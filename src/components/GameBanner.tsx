"use client";

import React from "react";

interface GameBannerProps {
  title: string;
  description: string;
  imageUrl: string;
}

const GameBanner: React.FC<GameBannerProps> = ({ title, description, imageUrl }) => {
  return (
    <section className="relative py-24 text-center bg-gradient-to-br from-neutral-dark to-primary text-neutral-light overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/30 to-brand-secondary-accent/30 animate-gradient-shift"></div>
        <div className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay" style={{ backgroundImage: `url(${imageUrl})` }}></div>
      </div>
      <div className="relative z-10 container mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">{title}</h1>
        <p className="text-lg md:text-xl text-primary-foreground max-w-2xl mx-auto">
          {description}
        </p>
      </div>
    </section>
  );
};

export default GameBanner;