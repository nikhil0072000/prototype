"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CallToActionSection = () => {
  return (
    <section className="py-16 bg-primary text-primary-foreground text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-8 max-w-3xl mx-auto leading-tight">
          Crafting immersive worlds and unforgettable experiences, one game at a time.
        </h2>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Button asChild className="bg-brand-accent hover:bg-brand-accent/90 text-brand-accent-foreground py-3 px-8 text-lg font-semibold rounded-xl transition-colors duration-300">
            <Link to="/our-games">
              Explore Games <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="outline" className="border-brand-secondary-accent text-brand-secondary-accent hover:bg-brand-secondary-accent hover:text-brand-secondary-accent-foreground py-3 px-8 text-lg font-semibold rounded-xl transition-colors duration-300">
            <Link to="/contact">
              Work With Us
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;