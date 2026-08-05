import React, { useState, useRef, useCallback } from "react";
import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react";
import { toast } from "react-hot-toast";
import { cn } from "../../utils/cn";
import { toggleLike } from "../../api/like";
import { toggleSaveRecipe } from "../../api/saved";
import { ShareModal } from "../share/ShareModal";
import { TipModal } from "../tips/TipModal";
import { useAuth } from "../../context/AuthContext";
import { DollarSign } from "lucide-react";

export function RecipePostActions({ engagement, postId, recipe, onLikeUpdate, onCommentClick, onSaveUpdate }) {
  const [isLiked, setIsLiked] = useState(engagement.isLiked);
  const [isSaved, setIsSaved] = useState(engagement.isSaved);
  const [likeCount, setLikeCount] = useState(engagement.likeCount);
  const [isLiking, setIsLiking] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isTipModalOpen, setIsTipModalOpen] = useState(false);
  const heartRef = useRef(null);
  const { currentUser } = useAuth();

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
    setIsShareModalOpen(true);
  };

  const handleComment = () => {
    if (onCommentClick) onCommentClick();
  };

  const handleTip = () => {
    setIsTipModalOpen(true);
  };
  
  // Author could be an object or a string depending on population
  const authorId = typeof recipe.author === 'object' ? recipe.author._id : recipe.author;
  const isAuthor = currentUser?._id === authorId;

  return (
    <>
      <div className="flex items-center justify-between pt-2">
        <div className="flex gap-1 -ml-2">
          <button
            onClick={handleLike}
            disabled={isLiking}
            className="flex items-center gap-1.5 rounded-full px-2 py-1.5 hover:bg-gray-100 transition-colors group disabled:opacity-70 cursor-pointer"
          >
            <Heart
              ref={heartRef}
              className={cn(
                "h-6 w-6 transition-transform group-active:scale-90",
                isLiked ? "fill-primary text-primary" : "text-text-primary group-hover:text-primary"
              )}
            />
            {likeCount > 0 && (
              <span className={cn("text-sm font-semibold", isLiked ? "text-primary" : "text-text-primary group-hover:text-primary")}>
                {likeCount >= 1000 ? (likeCount / 1000).toFixed(1) + 'K' : likeCount}
              </span>
            )}
          </button>
          
          <button
            onClick={handleComment}
            className="flex items-center gap-1.5 rounded-full px-2 py-1.5 hover:bg-gray-100 transition-colors group cursor-pointer"
          >
            <MessageCircle className="h-6 w-6 text-text-primary group-hover:text-primary transition-transform group-active:scale-90" />
            {engagement.commentCount > 0 && (
              <span className="text-sm font-semibold text-text-primary group-hover:text-primary">
                {engagement.commentCount >= 1000 ? (engagement.commentCount / 1000).toFixed(1) + 'K' : engagement.commentCount}
              </span>
            )}
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 rounded-full px-2 py-1.5 hover:bg-gray-100 transition-colors group cursor-pointer"
          >
            <Share2 className="h-6 w-6 text-text-primary group-hover:text-primary transition-transform group-active:scale-90" />
            {engagement.shareCount > 0 && (
               <span className="text-sm font-semibold text-text-primary group-hover:text-primary">
                 {engagement.shareCount >= 1000 ? (engagement.shareCount / 1000).toFixed(1) + 'K' : engagement.shareCount}
               </span>
            )}
          </button>
          
          {!isAuthor && (
            <button
              onClick={handleTip}
              className="flex items-center justify-center rounded-full p-2 hover:bg-yellow-50 transition-colors group cursor-pointer"
            >
              <DollarSign className="h-6 w-6 text-text-primary group-hover:text-[#FF9F1C] transition-transform group-active:scale-90" />
            </button>
          )}
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center justify-center rounded-full p-2 hover:bg-gray-100 transition-colors group disabled:opacity-70 -mr-2 cursor-pointer"
        >
          <Bookmark
            className={cn(
              "h-6 w-6 transition-transform group-active:scale-90",
              isSaved ? "fill-primary text-primary" : "text-text-primary group-hover:text-primary"
            )}
          />
        </button>
      </div>
      
      <ShareModal 
        isOpen={isShareModalOpen} 
        onClose={() => setIsShareModalOpen(false)} 
        recipe={recipe} 
      />
      
      {!isAuthor && (
        <TipModal
          isOpen={isTipModalOpen}
          onClose={() => setIsTipModalOpen(false)}
          postId={postId}
          creatorName={recipe.author?.username || "Creator"}
        />
      )}
    </>
  );
}

