import React, { useState, useCallback, useRef } from "react";
import { MoreHorizontal, Clock, ChefHat, Utensils, Flame, BadgeCheck, Heart } from "lucide-react";
import { toast } from "react-hot-toast";
import { Avatar } from "../ui/Avatar";
import { Badge } from "../ui/Badge";
import { RecipePostActions } from "./RecipePostActions";
import { toggleLike } from "../../api/like";

export function RecipePostCard({ post, onLikeUpdate, onCommentClick, onSaveUpdate }) {
  const { creator, recipe, engagement, postedAt, caption } = post;
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);
  const overlayTimeoutRef = useRef(null);

  const handleDoubleClick = useCallback(async () => {
    // Only like on double-click, never unlike (Instagram behavior)
    if (engagement.isLiked) {
      // Still show heart animation even if already liked
      triggerHeartOverlay();
      return;
    }

    triggerHeartOverlay();

    // Optimistic update via parent
    const newCount = (engagement.likeCount || 0) + 1;
    if (onLikeUpdate) onLikeUpdate(post.id, true, newCount);

    try {
      const result = await toggleLike(post.id);
      if (onLikeUpdate) onLikeUpdate(post.id, result.liked, result.likeCount);
    } catch (err) {
      // Rollback
      if (onLikeUpdate) onLikeUpdate(post.id, false, engagement.likeCount || 0);
      toast.error(err.response?.data?.message || 'Failed to like post');
    }
  }, [engagement.isLiked, engagement.likeCount, post.id, onLikeUpdate]);

  const triggerHeartOverlay = () => {
    // Clear any existing timeout
    if (overlayTimeoutRef.current) {
      clearTimeout(overlayTimeoutRef.current);
    }
    setShowHeartOverlay(true);
    overlayTimeoutRef.current = setTimeout(() => {
      setShowHeartOverlay(false);
    }, 900);
  };

  return (
    <article className="rounded-xl border border-border bg-surface p-4 sm:p-5 shadow-sm transition-all hover:shadow-md">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Avatar src={creator.avatar} alt={creator.name} />
          <div>
            <div className="flex items-center gap-1">
              <span className="font-semibold text-text-primary">{creator.name}</span>
              {creator.isVerified && <BadgeCheck className="h-4 w-4 text-primary" />}
            </div>
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <span>{creator.username}</span>
              <span>•</span>
              <span>{postedAt}</span>
            </div>
          </div>
        </div>
        <button className="rounded-full p-2 hover:bg-gray-100 transition-colors">
          <MoreHorizontal className="h-5 w-5 text-text-secondary" />
        </button>
      </div>

      {/* Caption */}
      {caption && <p className="mb-4 text-sm text-text-primary leading-relaxed">{caption}</p>}

      {/* Recipe Content */}
      <div className="rounded-xl overflow-hidden border border-border">
        {/* Recipe Image — double-click to like */}
        <div
          className="relative aspect-[16/9] w-full bg-gray-100 overflow-hidden group cursor-pointer select-none"
          onDoubleClick={handleDoubleClick}
        >
          <img
            src={recipe.image}
            alt={recipe.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            draggable={false}
          />

          {/* Heart Overlay Animation */}
          {showHeartOverlay && (
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
              <Heart
                className="heart-burst absolute top-1/2 left-1/2 h-20 w-20 text-white drop-shadow-lg"
                fill="white"
                strokeWidth={0}
              />
            </div>
          )}
        </div>

        {/* Recipe Details */}
        <div className="p-4 bg-gray-50/50">
          <h3 className="text-xl font-bold text-text-primary mb-1">{recipe.title}</h3>
          <p className="text-sm text-text-secondary mb-4 line-clamp-2">{recipe.description}</p>
          
          <div className="grid grid-cols-2 sm:flex sm:flex-row flex-wrap gap-4 mb-4">
            <div className="flex items-center gap-1.5 text-sm text-text-primary font-medium">
              <Clock className="h-4 w-4 text-primary" />
              <span>{recipe.cookTime}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-text-primary font-medium">
              <ChefHat className="h-4 w-4 text-primary" />
              <span>{recipe.difficulty}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-text-primary font-medium">
              <Utensils className="h-4 w-4 text-primary" />
              <span>{recipe.servings} Servings</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-text-primary font-medium">
              <Flame className="h-4 w-4 text-primary" />
              <span>{recipe.calories}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">{recipe.cuisine}</Badge>
            {recipe.tags.map((tag) => (
              <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <RecipePostActions 
        engagement={engagement} 
        postId={post.id} 
        onLikeUpdate={onLikeUpdate} 
        onCommentClick={onCommentClick}
        onSaveUpdate={onSaveUpdate}
      />
    </article>
  );
}

