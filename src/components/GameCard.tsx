"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Apple, Play } from "lucide-react"; // Import Apple and Play icons

interface GameCardProps {
  title: string;
  description: string;
  thumbnail: string;
  gameIcon: string; // New prop for game icon
  category: string; // New prop for game category
  appleStoreLink?: string; // Optional link for Apple App Store
  googlePlayLink?: string; // Optional link for Google Play Store
}

const GameCard: React.FC<GameCardProps> = ({ title, description, thumbnail, gameIcon, category, appleStoreLink, googlePlayLink }) => {
  return (
    <Card className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-2 hover:scale-[1.02] bg-card text-card-foreground border-border">
      <div className="relative w-full h-48 overflow-hidden rounded-t-xl">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent group-hover:from-black/80 transition-all duration-300"></div>
      </div>
      <CardHeader className="p-4 flex flex-row items-center gap-4">
        <img src={gameIcon} alt={`${title} icon`} className="w-16 h-16 rounded-xl object-cover shadow-md" />
        <div>
          <CardTitle className="text-xl font-bold text-card-foreground">{title}</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">{category}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-2 pt-0">
        <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex flex-col sm:flex-row gap-3">
        {appleStoreLink && (
          <Button asChild variant="outline" className="w-full border-border text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-300 rounded-xl">
            <a href={appleStoreLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
              <Apple size={18} /> Get it on Apple Store
            </a>
          </Button>
        )}
        {googlePlayLink && (
          <Button asChild className="w-full bg-brand-accent hover:bg-brand-accent/90 text-brand-accent-foreground transition-colors duration-300 rounded-xl">
            <a href={googlePlayLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
              <Play size={18} /> Get it on Google Play
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default GameCard;