"use client";

import React, { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface VideoHoverCardProps {
  videoSrc: string;
  thumbnailSrc: string;
  alt: string;
}

const VideoHoverCard: React.FC<VideoHoverCardProps> = ({ videoSrc, thumbnailSrc, alt }) => {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.play().catch(error => console.error("Error playing video:", error));
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0; // Reset video to start
    }
  };

  return (
    <Card
      className="bg-card border-border shadow-lg rounded-xl overflow-hidden cursor-pointer" // Added rounded-xl here
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <CardContent className="flex aspect-[9/16] items-center justify-center p-0 relative">
        {isHovered ? (
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay={false} // Controlled by JS
            loop
            muted
            playsInline
            className="w-full h-full object-cover absolute inset-0 rounded-lg" // Added rounded-lg here
            aria-label={alt}
          />
        ) : (
          <img
            src={thumbnailSrc}
            alt={alt}
            className="w-full h-full object-cover absolute inset-0 rounded-lg" // Added rounded-lg here
            loading="lazy"
          />
        )}
        {/* Optional: Add a play icon overlay when not hovered */}
        {!isHovered && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="0"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-play-circle"
            >
              <circle cx="12" cy="12" r="10" />
              <polygon points="10 8 16 12 10 16 10 8" />
            </svg>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default VideoHoverCard;