"use client";

import React from "react";
import BlogPostCard from "./BlogPostCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const blogPosts = [
  {
    imageUrl: "/assets/images/placeholder.svg", // Replace with actual blog image
    date: "05 April 2024",
    title: "Animate Your Epic Adventure: Storytelling with Game Mechanics",
    link: "/blog/post-1",
  },
  {
    imageUrl: "/assets/images/placeholder.svg", // Replace with actual blog image
    date: "04 April 2024",
    title: "Capturing Real & Virtual: The Powerful Essence of Motion in Gaming",
    link: "/blog/post-2",
  },
  {
    imageUrl: "/assets/images/placeholder.svg", // Replace with actual blog image
    date: "29 March 2024",
    title: "Unlocking Game Magic: The Captivating Power of Animation",
    link: "/blog/post-3",
  },
  {
    imageUrl: "/assets/images/placeholder.svg", // Replace with actual blog image
    date: "28 March 2024",
    title: "AI in Animation: Can Robots Master Storytelling?",
    link: "/blog/post-4",
  },
  {
    imageUrl: "/assets/images/placeholder.svg", // Replace with actual blog image
    date: "20 March 2024",
    title: "The Future of Gaming: Trends to Watch in 2024",
    link: "/blog/post-5",
  },
];

const RecentBlogsSection = () => {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false })
  );

  return (
    <section className="py-16 bg-background text-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-12">Recent Blogs</h2>
        <Carousel
          plugins={[plugin.current]}
          className="w-full max-w-6xl mx-auto"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent className="-ml-4">
            {blogPosts.map((post, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/4">
                <div className="p-1">
                  <BlogPostCard {...post} />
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

export default RecentBlogsSection;