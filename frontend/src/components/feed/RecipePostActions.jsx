import React, { useState, useRef, useCallback } from "react";
import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react";
import { toast } from "react-hot-toast";
import { cn } from "../../utils/cn";
import { toggleLike } from "../../api/like";
import { toggleSaveRecipe } from "../../api/saved";

export function RecipePostActions({ engagement, postId, onLikeUpdate, onCommentClick, onSaveUpdate }) {
  const [isLiked, setIsLiked] = useState(engagement.isLiked);
  const [isSaved, setIsSaved] = useState(engagement.isSaved);
  const [likeCount, setLikeCount] = useState(engagement.likeCount);
  const [isLiking, setIsLiking] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const heartRef = useRef(null);

  const handleLike = useCallback(async () => {
    if (isLiking) return;
    setIsLiking(true);

    // Optimistic update
    const prevLiked = isLiked;
    const prevCount = likeCount;
    const newLiked = !isLiked;
    const newCount = newLiked ? likeCount + 1 : Math.max(likeCount - 1, 0);

    setIsLiked(newLiked);
    setLikeCount(newCount);
    if (onLikeUpdate) onLikeUpdate(postId, newLiked, newCount);

    // Trigger pop animation
    if (newLiked && heartRef.current) {
      heartRef.current.classList.remove('heart-pop');
      // Force reflow to restart animation
      void heartRef.current.offsetWidth;
      heartRef.current.classList.add('heart-pop');
    }

    try {
      const result = await toggleLike(postId);
      // Reconcile with server response
      setIsLiked(result.liked);
      setLikeCount(result.likeCount);
      if (onLikeUpdate) onLikeUpdate(postId, result.liked, result.likeCount);
    } catch (err) {
      // Rollback on failure
      setIsLiked(prevLiked);
      setLikeCount(prevCount);
      if (onLikeUpdate) onLikeUpdate(postId, prevLiked, prevCount);
      toast.error(err.response?.data?.message || 'Failed to update like');
    } finally {
      setIsLiking(false);
    }
  }, [isLiked, likeCount, isLiking, postId, onLikeUpdate]);

  const handleSave = async () => {
    if (isSaving) return;
    setIsSaving(true);
    
    const prevSaved = isSaved;
    const newSaved = !isSaved;
    
    setIsSaved(newSaved);
    if (onSaveUpdate) onSaveUpdate(postId, newSaved);
    
    try {
      const result = await toggleSaveRecipe(postId);
      setIsSaved(result.isSaved);
      if (onSaveUpdate) onSaveUpdate(postId, result.isSaved);
    } catch (err) {
      setIsSaved(prevSaved);
      if (onSaveUpdate) onSaveUpdate(postId, prevSaved);
      toast.error(err.response?.data?.message || 'Failed to save recipe');
    } finally {
      setIsSaving(false);
    }
  };

  const handleShare = () => {
    alert("Share menu opened! (Mock)");
  };

  const handleComment = () => {
    console.log("Comment button clicked, calling onCommentClick...");
    if (onCommentClick) onCommentClick();
  };

  return (
    <div className="flex items-center justify-between border-t border-border pt-4 mt-4">
      <div className="flex gap-1">
        <button
          onClick={handleLike}
          disabled={isLiking}
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 hover:bg-gray-100 transition-colors group disabled:opacity-70"
        >
          <Heart
            ref={heartRef}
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
        disabled={isSaving}
        className="flex items-center gap-1.5 rounded-full px-3 py-1.5 hover:bg-gray-100 transition-colors group disabled:opacity-70"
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

