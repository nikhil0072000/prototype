"use client";

import React, { useState } from "react";
import GameCard from "@/components/GameCard";
import GameFilter from "@/components/GameFilter";
import GameBanner from "@/components/GameBanner";

const allGames = [
  {
    title: "Battle Maze",
    description: "Navigate treacherous mazes and outsmart your foes.",
    thumbnail: "/assets/images/BattleMaze.webp",
    gameIcon: "/assets/images/BattleMaze.webp", // Placeholder, ideally a smaller icon
    category: "Hyper-Casual",
    appleStoreLink: "#", // Placeholder
    googlePlayLink: "https://play.google.com/store/apps/details?id=com.Alonesher.BattleMaze",
  },
  {
    title: "Summer Savings",
    description: "Match and merge items to save big in this casual puzzler.",
    thumbnail: "/assets/images/SummerSavings.webp",
    gameIcon: "/assets/images/SummerSavings.webp", // Placeholder
    category: "Hybrid Casual",
    appleStoreLink: "#", // Placeholder
    googlePlayLink: "https://play.google.com/store/apps/details?id=com.Alonesher.SummerSavings",
  },
  {
    title: "Soap Sort",
    description: "Organize colorful soaps in a satisfying sorting challenge.",
    thumbnail: "/assets/images/SoapSort.webp",
    gameIcon: "/assets/images/SoapSort.webp", // Placeholder
    category: "Hyper-Casual",
    appleStoreLink: "#", // Placeholder
    googlePlayLink: "https://play.google.com/store/apps/details?id=com.Alonesher.SoapSort",
  },
  {
    title: "DIY Wands",
    description: "Craft magical wands and cast spells in a creative adventure.",
    thumbnail: "/assets/images/DIYWands.webp",
    gameIcon: "/assets/images/DIYWands.webp", // Placeholder
    category: "Simulation",
    appleStoreLink: "#", // Placeholder
    googlePlayLink: "https://play.google.com/store/apps/details?id=com.Alonesher.DIYWands",
  },
  {
    title: "Cannon Blast Blitz",
    description: "Aim, shoot, and destroy obstacles in an explosive arcade game.",
    thumbnail: "/assets/images/CannonBlastBlitz.webp",
    gameIcon: "/assets/images/CannonBlastBlitz.webp", // Placeholder
    category: "Hyper-Casual",
    appleStoreLink: "#", // Placeholder
    googlePlayLink: "https://play.google.com/store/apps/details?id=com.Alonesher.CannonBlastBlitz",
  },
  {
    title: "Save Crops",
    description: "Protect your farm from pests in this fast-paced defense game.",
    thumbnail: "/assets/images/SaveCrops.webp",
    gameIcon: "/assets/images/SaveCrops.webp", // Placeholder
    category: "Hyper-Casual",
    appleStoreLink: "#", // Placeholder
    googlePlayLink: "https://play.google.com/store/apps/details?id=com.Alonesher.SaveCrops",
  },
  {
    title: "One Piece",
    description: "Embark on a grand adventure with your favorite pirate crew.",
    thumbnail: "/assets/images/OnePieces.jpg", // Using the existing banner image as a placeholder thumbnail
    gameIcon: "/assets/images/OnePieces.jpg", // Placeholder
    category: "Hybrid Casual",
    appleStoreLink: "#", // Placeholder
    googlePlayLink: "#", // Placeholder link
  },
  {
    title: "Color Sort",
    description: "Sort vibrant colors into their correct tubes in this relaxing puzzle game.",
    thumbnail: "/assets/images/ColorSort.webp",
    gameIcon: "/assets/images/ColorSort.webp", // Placeholder
    category: "Hyper-Casual",
    appleStoreLink: "#", // Placeholder
    googlePlayLink: "https://play.google.com/store/apps/details?id=com.Alonesher.ColorSort",
  },
  {
    title: "Car Parking",
    description: "Master the art of parking in challenging urban environments.",
    thumbnail: "/assets/images/CarParking.webp",
    gameIcon: "/assets/images/CarParking.webp", // Placeholder
    category: "Simulation",
    appleStoreLink: "#", // Placeholder
    googlePlayLink: "https://play.google.com/store/apps/details?id=com.Alonesher.CarParking",
  },
  {
    title: "Car Stunt",
    description: "Perform gravity-defying stunts and race through impossible tracks.",
    thumbnail: "/assets/images/CarStunt.webp",
    gameIcon: "/assets/images/CarStunt.webp", // Placeholder
    category: "Simulation",
    appleStoreLink: "#", // Placeholder
    googlePlayLink: "https://play.google.com/store/apps/details?id=com.Alonesher.CarStunt",
  },
];

const OurGames = () => {
  const [filter, setFilter] = useState("all");

  const filteredGames = allGames.filter((game) => {
    if (filter === "all") {
      return true;
    }
    // Ensure category matches filter value (case-insensitive and hyphenated)
    return game.category.toLowerCase().replace(/\s/g, '-') === filter;
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Game Banner */}
      <GameBanner
        title="Our Games"
        description="Dive into our diverse collection of hyper-casual and hybrid casual games."
        imageUrl="/assets/images/OnePieces.jpg"
      />

      <section className="py-16 container mx-auto px-4">
        <GameFilter onFilterChange={setFilter} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGames.map((game, index) => (
            <GameCard key={index} {...game} />
          ))}
        </div>
        {filteredGames.length === 0 && (
          <p className="text-center text-muted-foreground text-xl mt-8">No games found for this category.</p>
        )}
      </section>
    </div>
  );
};

export default OurGames;