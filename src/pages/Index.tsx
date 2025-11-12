"use client";

import React from "react";
import HeroSection from "@/components/HeroSection";
import CallToActionSection from "@/components/CallToActionSection"; // New import
import GameCarousel from "@/components/GameCarousel";
import GameStudioSection from "@/components/GameStudioSection";
import RecentBlogsSection from "@/components/RecentBlogsSection";
import NewsletterSection from "@/components/NewsletterSection";
import AchievementsSection from "@/components/AchievementsSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <CallToActionSection /> {/* Added the new section here */}
      <GameCarousel />
      <GameStudioSection />
      <AchievementsSection />
      <RecentBlogsSection />
      <NewsletterSection />
    </div>
  );
};

export default Index;