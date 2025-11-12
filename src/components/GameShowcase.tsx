"use client";

import React from "react";
import GameCard from "./GameCard";

const games = [
  {
    title: "Battle Maze",
    description: "Navigate treacherous mazes and outsmart your foes.",
    thumbnail: "/assets/images/BattleMaze.webp", // Replace with actual game image
    gameIcon: "/assets/images/BattleMaze.webp", // Using thumbnail as icon placeholder
    category: "Hyper-Casual",
    googlePlayLink: "#", // Placeholder
  },
  {
    title: "Summer Savings",
    description: "Match and merge items to save big in this casual puzzler.",
    thumbnail: "/assets/images/SummerSavings.webp", // Replace with actual game image
    gameIcon: "/assets/images/SummerSavings.webp", // Using thumbnail as icon placeholder
    category: "Hybrid Casual",
    googlePlayLink: "#", // Placeholder
  },
  {
    title: "Soap Sort",
    description: "Organize colorful soaps in a satisfying sorting challenge.",
    thumbnail: "/assets/images/SoapSort.webp", // Replace with actual game image
    gameIcon: "/assets/images/SoapSort.webp", // Using thumbnail as icon placeholder
    category: "Hyper-Casual",
    googlePlayLink: "#", // Placeholder
  },
  {
    title: "DIY Wands",
    description: "Craft magical wands and cast spells in a creative adventure.",
    thumbnail: "/assets/images/DIYWands.webp", // Replace with actual game image
    gameIcon: "/assets/images/DIYWands.webp", // Using thumbnail as icon placeholder
    category: "Simulation",
    googlePlayLink: "#", // Placeholder
  },
  {
    title: "Cannon Blast Blitz",
    description: "Aim, shoot, and destroy obstacles in an explosive arcade game.",
    thumbnail: "/assets/images/CannonBlastBlitz.webp", // Replace with actual game image
    gameIcon: "/assets/images/CannonBlastBlitz.webp", // Using thumbnail as icon placeholder
    category: "Hyper-Casual",
    googlePlayLink: "#", // Placeholder
  },
];

const GameShowcase = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-primary to-neutral-dark text-neutral-light">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Our Best Games</h2>
        <p className="text-lg md:text-xl text-primary-foreground/80 mb-12 max-w-2xl mx-auto">
          Dive into our collection of hyper-casual and hybrid casual hits.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {games.map((game, index) => (
            <GameCard key={index} {...game} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GameShowcase;