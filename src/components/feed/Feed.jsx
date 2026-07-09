import React from "react";
import { FeedSearch } from "./FeedSearch";
import { RecipePostCard } from "./RecipePostCard";
import { mockFeed } from "../../data/mockFeed";

export function Feed() {
  return (
    <div className="flex flex-col gap-6 max-w-2xl mx-auto w-full">
      <FeedSearch />
      
      <div className="flex flex-col gap-6">
        {mockFeed.map((post) => (
          <RecipePostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
