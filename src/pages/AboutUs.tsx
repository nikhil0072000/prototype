"use client";

import React from "react";
import { Users, Rocket, Lightbulb, Handshake } from "lucide-react"; // Icons for values, added Handshake
import OurVision from "@/components/OurVision"; // Import OurVision component
import TeamMemberCard from "@/components/TeamMemberCard"; // Import TeamMemberCard component

const teamMembers = [
  {
    name: "Samiullah Khan",
    role: "Founder & Lead Game Designer",
    description: "Samiullah Khan is a self-taught game designer and developer specializing in Unity 3D, with a focus on mobile game development for Android and iOS platforms. From 2018 to 2023, he has successfully developed over 25 games, particularly in the hyper-casual and hybrid casual genres. With strong skills in UI/UX design and 3D art/modeling, Samiullah has formed valuable publisher partnerships and is trained in Artificial Intelligence and Machine Learning through IBM. He is dedicated to innovation and excellence in game design and development.",
    imageUrl: "https://ui-avatars.com/api/?name=Samiullah+Khan&background=random&color=fff", // Placeholder
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/samiullah-shaik-b7b7b71b7/",
    },
  },
  {
    name: "Karthik",
    role: "Lead Digital Artist",
    description: "Karthik is a skilled digital artist specializing in Adobe Photoshop, with proficiency in visual effects using Adobe After Effects and Premiere Pro. He excels in 3D modeling and animation through AutoDesk Maya and brings his expertise as a Technical Artist in Unity3D game development. As a pivotal member of Alonesher Productions, Karthik has significantly contributed to the successful launch of multiple mobile games on the Play Store, enhancing the visual appeal and technical execution of our projects.",
    imageUrl: "https://ui-avatars.com/api/?name=Karthik&background=random&color=fff", // Placeholder
    socialLinks: {
      // Add social links for Karthik if available
    },
  },
  {
    name: "Nikhil",
    role: "Senior Game Developer",
    description: "Nikhil is a dedicated and skilled game developer with a rich background in both 2D and 3D game development. As a key member of Alonesher Productions since its inception in 2018, he has significantly contributed to the creation of numerous engaging mobile games. His passion for the gaming industry, combined with a strong technical foundation, has been instrumental in driving the success of our projects. Nikhil’s expertise ensures the seamless integration of innovative technologies in our games.",
    imageUrl: "https://ui-avatars.com/api/?name=Nikhil&background=random&color=fff", // Placeholder
    socialLinks: {
      // Add social links for Nikhil if available
    },
  },
];

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Banner */}
      <section className="relative py-24 text-center bg-gradient-to-br from-neutral-dark to-primary text-neutral-light overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/30 to-brand-secondary-accent/30 animate-gradient-shift"></div>
          <div className="absolute inset-0 bg-[url('/assets/images/hero-bg-d0123456.webp')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">About Alonesher Productions</h1>
          <p className="text-lg md:text-xl text-primary-foreground max-w-3xl mx-auto">
            Alonesher Productions is a dynamic game development studio dedicated to crafting immersive and engaging hyper-casual and hybrid casual games for players worldwide.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 bg-card text-card-foreground">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="md:order-2">
            <img
              src="/assets/images/placeholder.svg" // Replace with an actual image for your story
              alt="Our Story"
              className="rounded-lg shadow-xl w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
          <div className="md:order-1 text-center md:text-left">
            <h2 className="text-4xl font-bold mb-6">Our Story</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Founded in 2017 by Samiullah, Alonesher Productions began with a singular vision: to create games that resonate with players globally. From humble beginnings, we’ve grown into a passionate team of innovators, designers, and developers, all united by a shared love for gaming. Our journey is marked by a relentless pursuit of excellence and a commitment to pushing the boundaries of mobile entertainment.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe in the power of play to connect people and spark imagination. Every game we craft is a testament to our commitment to quality, creativity, and endless fun.
            </p>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-16 bg-background text-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our mission is to develop and publish hyper-casual and hybrid casual games that are not only entertaining but also innovative and accessible. We strive to create memorable experiences that resonate with a global audience, constantly pushing the boundaries of mobile gaming.
          </p>
        </div>
      </section>

      {/* Our Vision Section (reusing existing component) */}
      <OurVision />

      {/* Our Values Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 bg-card rounded-lg shadow-lg border border-border transform hover:scale-105 transition-transform duration-300">
              <Users size={48} className="text-brand-accent mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-card-foreground mb-2">Player-Centric</h3>
              <p className="text-muted-foreground">
                We put our players first, designing games that are intuitive, enjoyable, and rewarding.
              </p>
            </div>
            <div className="p-6 bg-card rounded-lg shadow-lg border border-border transform hover:scale-105 transition-transform duration-300">
              <Lightbulb size={48} className="text-brand-accent mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-card-foreground mb-2">Innovation</h3>
              <p className="text-muted-foreground">
                We embrace creativity and new ideas, constantly seeking fresh ways to engage and delight.
              </p>
            </div>
            <div className="p-6 bg-card rounded-lg shadow-lg border border-border transform hover:scale-105 transition-transform duration-300">
              <Rocket size={48} className="text-brand-accent mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-card-foreground mb-2">Excellence</h3>
              <p className="text-muted-foreground">
                We are committed to delivering high-quality games through meticulous craftsmanship and attention to detail.
              </p>
            </div>
            <div className="p-6 bg-card rounded-lg shadow-lg border border-border transform hover:scale-105 transition-transform duration-300">
              <Handshake size={48} className="text-brand-accent mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-card-foreground mb-2">Collaboration</h3>
              <p className="text-muted-foreground">
                We believe in the power of teamwork and foster an environment where diverse talents thrive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Team Section */}
      <section className="py-16 bg-background text-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"> {/* Changed to lg:grid-cols-3 for 3 members */}
            {teamMembers.map((member, index) => (
              <TeamMemberCard key={index} {...member} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;