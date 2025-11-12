"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Linkedin, Instagram, Play, Mail, Phone, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-brand-dark-purple text-primary-foreground py-16">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Important Links */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold mb-6 text-brand-accent">IMPORTANT LINK</h3>
          <ul className="space-y-3">
            <li>
              <Link to="/terms-of-service" className="text-muted-foreground hover:text-neutral-light transition-colors">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="text-muted-foreground hover:text-neutral-light transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/about-us" className="text-muted-foreground hover:text-neutral-light transition-colors">
                About Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold mb-6 text-brand-accent">SOCIAL MEDIA</h3>
          <ul className="space-y-3">
            <li>
              <a
                href="https://www.instagram.com/alonesherproductions/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground hover:text-neutral-light transition-colors"
              >
                <Instagram size={20} /> Instagram
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/alonesherproductions/" // Placeholder link
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground hover:text-neutral-light transition-colors"
              >
                <img src="/assets/images/facebook-icon.svg" alt="Facebook" className="h-5 w-5" /> Facebook
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/company/alonesher-productions/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground hover:text-neutral-light transition-colors"
              >
                <Linkedin size={20} /> LinkedIn
              </a>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold mb-6 text-brand-accent">RESOURCES</h3>
          <ul className="space-y-3">
            <li>
              <Link to="/blog" className="text-muted-foreground hover:text-neutral-light transition-colors">
                Blog
              </Link>
            </li>
            <li>
              <Link to="/store" className="text-muted-foreground hover:text-neutral-light transition-colors">
                Store
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-muted-foreground hover:text-neutral-light transition-colors">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Details */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold mb-6 text-brand-accent">CONTACT DETAILS</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
              <Phone size={20} /> +91 6301771624
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
              <Mail size={20} /> samiullah@alonesherproductions.com
            </div>
            <div className="flex items-start justify-center md:justify-start gap-2 text-muted-foreground">
              <MapPin size={20} className="mt-1" />
              <span>
                Kadapa, Andhra Pradesh 516001
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Subscription */}
      <div className="container mx-auto px-4 mt-16 text-center">
        <h3 className="text-2xl font-bold mb-6">Join us in our future endeavors!</h3>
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

      {/* Copyright */}
      <div className="container mx-auto px-4 text-center mt-12 pt-8 border-t border-primary-foreground/20">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Alonesher Productions. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;