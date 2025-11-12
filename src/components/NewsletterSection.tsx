"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const NewsletterSection = () => {
  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-6">Join us in our future endeavors!</h2>
        <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Stay updated with our latest games, news, and exclusive content.
        </p>
        <form className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-lg mx-auto">
          <Input
            type="email"
            placeholder="Your email address"
            className="w-full sm:w-2/3 p-3 rounded-xl bg-input text-foreground border-border focus:ring-brand-accent"
          />
          <Button type="submit" className="w-full sm:w-1/3 bg-brand-accent hover:bg-brand-accent/90 text-brand-accent-foreground py-3 text-lg font-semibold rounded-xl transition-colors duration-300">
            Subscribe Now
          </Button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSection;