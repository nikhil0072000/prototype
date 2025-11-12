"use client";

import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import VideoHoverCard from "./VideoHoverCard"; // Import the new component

const gamesForCarousel = [
  {
    thumbnail: "/assets/carousel-media/1.webp",
    video: "/assets/carousel-media/carousel-game-1.webm",
    alt: "Game Screenshot 1",
  },
  {
    thumbnail: "/assets/carousel-media/2.webp",
    video: "/assets/carousel-media/SummerSavings-game-2.webm",
    alt: "Game Screenshot 2",
  },
  {
    thumbnail: "/assets/carousel-media/3.webp",
    video: "/assets/carousel-media/SaveCrops-3.webm",
    alt: "Game Screenshot 3",
  },
  // You can add more entries here if you have more videos/thumbnails
  // For now, I'll keep the existing placeholder structure for the remaining items
  {
    thumbnail: "/assets/images/placeholder.svg", // Replace with actual game thumbnail
    video: "/assets/carousel-media/carousel-video-4.mp4", // Replace with actual game video
    alt: "Game Screenshot 4",
  },
  {
    thumbnail: "/assets/images/placeholder.svg", // Replace with actual game thumbnail
    video: "/assets/carousel-media/carousel-video-5.mp4", // Replace with actual game video
    alt: "Game Screenshot 5",
  },
  {
    thumbnail: "/assets/images/placeholder.svg", // Replace with actual game thumbnail
    video: "/assets/carousel-media/carousel-video-6.mp4", // Replace with actual game video
    alt: "Game Screenshot 6",
  },
];

const GameCarousel = () => {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );

  return (
    <section className="py-20 px-4 bg-background text-foreground"> {/* Added px-4 here */}
      <div> {/* Removed container mx-auto px-4 */}
        <Carousel
          plugins={[plugin.current]}
          className="w-full" 
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent className="-ml-4">
            {gamesForCarousel.map((game, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <VideoHoverCard
                    videoSrc={game.video}
                    thumbnailSrc={game.thumbnail}
                    alt={game.alt}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground hover:bg-primary/80 hover:text-primary-foreground" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground hover:bg-primary/80 hover:text-primary-foreground" />
        </Carousel>
      </div>
    </section>
  );
};

export default GameCarousel;