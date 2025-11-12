"use client";

import React from "react";

const Blog = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Banner */}
      <section className="relative py-24 text-center bg-gradient-to-br from-neutral-dark to-primary text-neutral-light overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/30 to-brand-secondary-accent/30 animate-gradient-shift"></div>
          <div className="absolute inset-0 bg-[url('/assets/images/hero-bg-d0123456.webp')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Our Blog</h1>
          <p className="text-lg md:text-xl text-primary-foreground max-w-2xl mx-auto">
            Insights, updates, and stories from our studio.
          </p>
        </div>
      </section>

      {/* Blog Posts Section */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Placeholder for individual blog post cards */}
          <div className="bg-card rounded-lg shadow-lg border border-border p-6 text-center transform hover:scale-105 transition-transform duration-300">
            <h3 className="text-2xl font-semibold text-card-foreground mb-2">Coming Soon!</h3>
            <p className="text-muted-foreground">Stay tuned for exciting news and articles.</p>
          </div>
          <div className="bg-card rounded-lg shadow-lg border border-border p-6 text-center transform hover:scale-105 transition-transform duration-300">
            <h3 className="text-2xl font-semibold text-card-foreground mb-2">Game Development Insights</h3>
            <p className="text-muted-foreground">Learn about our creative process.</p>
          </div>
          <div className="bg-card rounded-lg shadow-lg border border-border p-6 text-center transform hover:scale-105 transition-transform duration-300">
            <h3 className="text-2xl font-semibold text-card-foreground mb-2">Company Updates</h3>
            <p className="text-muted-foreground">The latest from Alonesher Productions.</p>
          </div>
        </div>
        {/* You can add pagination or more blog posts here */}
        <p className="text-center text-muted-foreground text-xl mt-12">More blog posts coming soon!</p>
      </section>
    </div>
  );
};

export default Blog;