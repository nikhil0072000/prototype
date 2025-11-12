"use client";

import React, { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

interface GameFilterProps {
  onFilterChange: (filter: string) => void;
  initialFilter?: string;
}

const GameFilter: React.FC<GameFilterProps> = ({ onFilterChange, initialFilter = "all" }) => {
  const [activeFilter, setActiveFilter] = useState(initialFilter);

  const handleFilterClick = (filter: string) => {
    setActiveFilter(filter);
    onFilterChange(filter);
  };

  return (
    <div className="flex justify-center mb-12">
      <ToggleGroup
        type="single"
        value={activeFilter}
        onValueChange={(value) => value && handleFilterClick(value)}
        className="bg-card p-2 rounded-lg shadow-md border border-border flex-wrap gap-2"
      >
        <ToggleGroupItem
          value="all"
          aria-label="All Games"
          className={cn(
            "px-6 py-3 text-lg font-medium rounded-md transition-all duration-300",
            activeFilter === "all"
              ? "bg-brand-accent text-brand-accent-foreground shadow-lg"
              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          )}
        >
          All
        </ToggleGroupItem>
        <ToggleGroupItem
          value="hyper-casual"
          aria-label="Hyper-Casual Games"
          className={cn(
            "px-6 py-3 text-lg font-medium rounded-md transition-all duration-300",
            activeFilter === "hyper-casual"
              ? "bg-brand-accent text-brand-accent-foreground shadow-lg"
              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          )}
        >
          Hyper-Casual
        </ToggleGroupItem>
        <ToggleGroupItem
          value="hybrid"
          aria-label="Hybrid Casual Games"
          className={cn(
            "px-6 py-3 text-lg font-medium rounded-md transition-all duration-300",
            activeFilter === "hybrid"
              ? "bg-brand-accent text-brand-accent-foreground shadow-lg"
              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          )}
        >
          Hybrid Casual
        </ToggleGroupItem>
        <ToggleGroupItem
          value="simulation"
          aria-label="Simulation Games"
          className={cn(
            "px-6 py-3 text-lg font-medium rounded-md transition-all duration-300",
            activeFilter === "simulation"
              ? "bg-brand-accent text-brand-accent-foreground shadow-lg"
              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          )}
        >
          Simulation
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
};

export default GameFilter;