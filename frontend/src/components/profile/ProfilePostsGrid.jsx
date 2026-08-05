import React, { useState } from "react";
import { ProfilePostCard } from "./ProfilePostCard";
import { ProfileEmptyState } from "./ProfileEmptyState";
import { PostFeedOverlay } from "./PostFeedOverlay";

export function ProfilePostsGrid({ recipes, isOwner, onDeleteSuccess }) {
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!recipes || recipes.length === 0) {
    return <ProfileEmptyState isOwner={isOwner} />;
  }

  const handlePostClick = (index) => {
    setSelectedIndex(index);
    setOverlayOpen(true);
  };

  return (
    <>
      <div className="flex flex-col mt-4 sm:mt-8 mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-text-primary border-b border-border/50 pb-4 mb-4 px-4 sm:px-0">
          Posts
        </h2>
        
        <div className="grid grid-cols-3 gap-1">
          {recipes.map((recipe, index) => (
            <ProfilePostCard 
              key={recipe._id} 
              recipe={recipe} 
              isOwner={isOwner} 
              onDeleteSuccess={onDeleteSuccess}
              onClick={() => handlePostClick(index)}
            />
          ))}
        </div>
      </div>

      {overlayOpen && (
        <PostFeedOverlay
          recipes={recipes}
          initialIndex={selectedIndex}
          isOwner={isOwner}
          onClose={() => setOverlayOpen(false)}
          onDeleteSuccess={onDeleteSuccess}
        />
      )}
    </>
  );
}
