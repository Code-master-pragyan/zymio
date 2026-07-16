import React from "react";
import { SearchInput } from "../ui/SearchInput";
import { Badge } from "../ui/Badge";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "../ui/Button";

const trendingChips = [
  "Trending",
  "Quick Meals",
  "Vegetarian",
  "Healthy",
  "Desserts",
];

export function FeedSearch() {
  return (
    <div className="mb-8 flex flex-col gap-4">
      <div className="flex gap-2">
        <SearchInput
          placeholder="Search recipes, ingredients, cuisines..."
          className="flex-1"
        />
        <Button variant="outline" size="icon" className="h-12 w-12 rounded-full shrink-0">
          <SlidersHorizontal className="h-5 w-5 text-text-secondary" />
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {trendingChips.map((chip, index) => (
          <Badge
            key={index}
            variant={index === 0 ? "default" : "outline"}
            className="cursor-pointer hover:bg-primary hover:text-white hover:border-primary transition-colors text-sm px-3 py-1"
          >
            {chip}
          </Badge>
        ))}
      </div>
    </div>
  );
}
