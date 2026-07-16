import React, { useState } from "react";
import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react";
import { cn } from "../../utils/cn";

export function RecipePostActions({ engagement }) {
  const [isLiked, setIsLiked] = useState(engagement.isLiked);
  const [isSaved, setIsSaved] = useState(engagement.isSaved);
  const [likeCount, setLikeCount] = useState(engagement.likeCount);
  const [saveCount, setSaveCount] = useState(engagement.shareCount); // Using shareCount as placeholder for saveCount if needed

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1));
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleShare = () => {
    alert("Share menu opened! (Mock)");
  };

  const handleComment = () => {
    alert("Comment section expanded! (Mock)");
  };

  return (
    <div className="flex items-center justify-between border-t border-border pt-4 mt-4">
      <div className="flex gap-1">
        <button
          onClick={handleLike}
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 hover:bg-gray-100 transition-colors group"
        >
          <Heart
            className={cn(
              "h-5 w-5 transition-transform group-active:scale-90",
              isLiked ? "fill-primary text-primary" : "text-text-secondary group-hover:text-primary"
            )}
          />
          <span className={cn("text-sm font-medium", isLiked ? "text-primary" : "text-text-secondary")}>
            {likeCount}
          </span>
        </button>
        
        <button
          onClick={handleComment}
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 hover:bg-gray-100 transition-colors group"
        >
          <MessageCircle className="h-5 w-5 text-text-secondary group-hover:text-primary transition-transform group-active:scale-90" />
          <span className="text-sm font-medium text-text-secondary">
            {engagement.commentCount}
          </span>
        </button>

        <button
          onClick={handleShare}
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 hover:bg-gray-100 transition-colors group"
        >
          <Share2 className="h-5 w-5 text-text-secondary group-hover:text-primary transition-transform group-active:scale-90" />
        </button>
      </div>

      <button
        onClick={handleSave}
        className="flex items-center gap-1.5 rounded-full px-3 py-1.5 hover:bg-gray-100 transition-colors group"
      >
        <Bookmark
          className={cn(
            "h-5 w-5 transition-transform group-active:scale-90",
            isSaved ? "fill-primary text-primary" : "text-text-secondary group-hover:text-primary"
          )}
        />
      </button>
    </div>
  );
}
