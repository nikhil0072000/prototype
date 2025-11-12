"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface BlogPostCardProps {
  imageUrl: string;
  date: string;
  title: string;
  link: string;
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({ imageUrl, date, title, link }) => {
  return (
    <Card className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-2 hover:scale-[1.02] bg-card text-card-foreground border-border">
      <div className="relative w-full h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <span className="absolute bottom-3 left-3 text-sm font-medium text-white bg-brand-accent px-3 py-1 rounded-full">
          {date}
        </span>
      </div>
      <CardHeader className="p-4">
        <CardTitle className="text-xl font-bold text-card-foreground line-clamp-2">{title}</CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        {/* Optional: Add a short description here if available */}
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild variant="outline" className="w-full border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-white transition-colors duration-300">
          <Link to={link}>Read More</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BlogPostCard;