import React from "react";
import { ProfilePostCard } from "./ProfilePostCard";
import { ProfileEmptyState } from "./ProfileEmptyState";

export function ProfilePostsGrid({ recipes }) {
  if (!recipes || recipes.length === 0) {
    return <ProfileEmptyState />;
  }

  return (
    <div className="flex flex-col mt-4 sm:mt-8">
      <h2 className="text-xl sm:text-2xl font-bold text-text-primary border-b border-border/50 pb-4 mb-4">
        Posts
      </h2>
      
      <div className="grid grid-cols-3 gap-px">
        {recipes.map((recipe) => (
          <ProfilePostCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );

}
