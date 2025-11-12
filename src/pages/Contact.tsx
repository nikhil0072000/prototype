"use client";

import React from "react";
import { Mail, Phone, MapPin, Linkedin, Instagram, Play } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Banner */}
      <section className="relative py-24 text-center bg-gradient-to-br from-neutral-dark to-primary text-neutral-light overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/30 to-brand-secondary-accent/30 animate-gradient-shift"></div>
          <div className="absolute inset-0 bg-[url('/assets/images/hero-bg-d0123456.webp')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Get in Touch</h1>
          <p className="text-lg md:text-xl text-primary-foreground max-w-2xl mx-auto">
            We'd love to hear from you! Reach out to us for inquiries, partnerships, or just to say hello.
          </p>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Form */}
        <div className="bg-card p-8 rounded-lg shadow-lg border border-border">
          <h2 className="text-3xl font-bold text-card-foreground mb-8 text-center lg:text-left">Send Us a Message</h2>
          <form className="space-y-6">
            <div>
              <Label htmlFor="name" className="text-card-foreground text-base">Your Name</Label>
              <Input id="name" type="text" placeholder="John Doe" className="mt-2 bg-input text-foreground border-border focus:ring-brand-accent" />
            </div>
            <div>
              <Label htmlFor="email" className="text-card-foreground text-base">Your Email</Label>
              <Input id="email" type="email" placeholder="john.doe@example.com" className="mt-2 bg-input text-foreground border-border focus:ring-brand-accent" />
            </div>
            <div>
              <Label htmlFor="subject" className="text-card-foreground text-base">Subject</Label>
              <Input id="subject" type="text" placeholder="Inquiry about partnership" className="mt-2 bg-input text-foreground border-border focus:ring-brand-accent" />
            </div>
            <div>
              <Label htmlFor="message" className="text-card-foreground text-base">Your Message</Label>
              <Textarea id="message" placeholder="Type your message here..." rows={5} className="mt-2 bg-input text-foreground border-border focus:ring-brand-accent" />
            </div>
            <Button type="submit" className="w-full bg-brand-accent hover:bg-brand-accent/90 text-brand-accent-foreground py-3 text-lg font-semibold transition-colors duration-300">
              Send Message
            </Button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="bg-card p-8 rounded-lg shadow-lg border border-border flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold text-card-foreground mb-8 text-center lg:text-left">Contact Information</h2>
            <div className="space-y-6 text-card-foreground">
              <div className="flex items-center gap-4">
                <Mail size={24} className="text-brand-accent" />
                <div>
                  <h3 className="font-semibold text-lg">Email Us</h3>
                  <p className="text-muted-foreground">info@alonesherproductions.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={24} className="text-brand-accent" />
                <div>
                  <h3 className="font-semibold text-lg">Call Us</h3>
                  <p className="text-muted-foreground">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin size={24} className="text-brand-accent mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">Our Office</h3>
                  <p className="text-muted-foreground">123 Game Dev Street, Suite 400</p>
                  <p className="text-muted-foreground">Creative City, CA 90210</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="mt-12 text-center lg:text-left">
            <h3 className="text-2xl font-bold text-card-foreground mb-4">Follow Us</h3>
            <div className="flex justify-center lg:justify-start space-x-6">
              <a
                href="https://www.linkedin.com/company/alonesher-productions/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-brand-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={32} />
              </a>
              <a
                href="https://www.instagram.com/alonesherproductions/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-brand-accent transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={32} />
              </a>
              <a
                href="https://play.google.com/store/apps/dev?id=8000000000000000000" // Placeholder link
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-brand-accent transition-colors"
                aria-label="Google Play Store"
              >
                <Play size={32} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;