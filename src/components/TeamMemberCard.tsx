"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"; // Using Lucide icons for social media

interface TeamMemberCardProps {
  name: string;
  role: string;
  description: string;
  imageUrl: string;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({
  name,
  role,
  description,
  imageUrl,
  socialLinks,
}) => {
  const getInitials = (name: string) => {
    return name.split(" ").map((n) => n[0]).join("").toUpperCase();
  };

  return (
    <Card className="bg-card text-card-foreground border-border rounded-xl shadow-lg p-6 flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300">
      <Avatar className="h-28 w-28 mb-4 border-4 border-brand-accent shadow-md">
        <AvatarImage src={imageUrl} alt={name} />
        <AvatarFallback className="bg-brand-accent text-brand-accent-foreground text-3xl font-bold">
          {getInitials(name)}
        </AvatarFallback>
      </Avatar>
      <h3 className="text-2xl font-bold text-card-foreground mb-1">{name}</h3>
      <p className="text-brand-accent text-lg font-semibold mb-3">{role}</p>
      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
        {description}
      </p>
      {socialLinks && (
        <div className="flex space-x-4 mt-auto">
          {socialLinks.facebook && (
            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted-foreground hover:text-brand-accent transition-colors">
              <Facebook size={24} />
            </a>
          )}
          {socialLinks.twitter && (
            <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-muted-foreground hover:text-brand-accent transition-colors">
              <Twitter size={24} />
            </a>
          )}
          {socialLinks.instagram && (
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-brand-accent transition-colors">
              <Instagram size={24} />
            </a>
          )}
          {socialLinks.linkedin && (
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-brand-accent transition-colors">
              <Linkedin size={24} />
            </a>
          )}
        </div>
      )}
    </Card>
  );
};

export default TeamMemberCard;