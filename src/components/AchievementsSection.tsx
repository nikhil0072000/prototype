"use client";

import React from "react";

// For simplicity, these are static numbers. Animated counters would require a separate library or more complex state management.
const achievements = [
  { label: "Games Published", value: "25+", suffix: "" },
  { label: "Years of Experience", value: "5+", suffix: "" },
  { label: "Total Downloads", value: "10,000+", suffix: "" },
];

const AchievementsSection = () => {
  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-12">Our Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <div key={index} className="p-6 bg-card rounded-lg shadow-lg border border-border transform hover:scale-105 transition-transform duration-300">
              <p className="text-6xl font-bold text-brand-accent mb-4">{achievement.value}</p>
              <h3 className="text-xl font-semibold text-card-foreground">{achievement.label}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;