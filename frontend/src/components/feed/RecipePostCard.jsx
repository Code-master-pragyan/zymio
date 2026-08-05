import React, { useState, useCallback, useRef, useEffect } from "react";
import { MoreHorizontal, Clock, ChefHat, Utensils, Flame, BadgeCheck, Heart, BookOpen } from "lucide-react";
import { toast } from "react-hot-toast";
import { Avatar } from "../ui/Avatar";
import { Badge } from "../ui/Badge";
import { RecipePostActions } from "./RecipePostActions";
import { toggleLike } from "../../api/like";
import { getRecipe } from "../../api/recipe";
import { RecipeDetailsPanel } from "../profile/RecipeDetailsPanel";
import { PostMediaCarousel } from "../media/PostMediaCarousel";
import { getDietLabel } from "../../utils/dietary.constants";
import { NutritionSummary } from "../nutrition/NutritionSummary";

export function RecipePostCard({ post, rawRecipe, onLikeUpdate, onCommentClick, onSaveUpdate }) {
  const { creator, recipe, engagement, postedAt, caption } = post;
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [fullRecipe, setFullRecipe] = useState(null);
  const [isLoadingFullRecipe, setIsLoadingFullRecipe] = useState(false);
  const overlayTimeoutRef = useRef(null);

  useEffect(() => {
    if (showDetailsModal) {
      document.body.style.overflow = 'hidden';
      if (!fullRecipe) {
        setIsLoadingFullRecipe(true);
        getRecipe(post.id)
          .then((data) => setFullRecipe(data))
          .catch((err) => {
            console.error(err);
            toast.error("Failed to load complete recipe details");
          })
          .finally(() => setIsLoadingFullRecipe(false));
      }
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [showDetailsModal, fullRecipe, post.id]);

  const handleDoubleClick = useCallback(async () => {
    if (engagement.isLiked) {
      triggerHeartOverlay();
      return;
    }
    triggerHeartOverlay();
    const newCount = (engagement.likeCount || 0) + 1;
    if (onLikeUpdate) onLikeUpdate(post.id, true, newCount);
    try {
      const result = await toggleLike(post.id);
      if (onLikeUpdate) onLikeUpdate(post.id, result.liked, result.likeCount);
    } catch (err) {
      if (onLikeUpdate) onLikeUpdate(post.id, false, engagement.likeCount || 0);
      toast.error(err.response?.data?.message || 'Failed to like post');
    }
  }, [engagement.isLiked, engagement.likeCount, post.id, onLikeUpdate]);

  const triggerHeartOverlay = () => {
    if (overlayTimeoutRef.current) {
      clearTimeout(overlayTimeoutRef.current);
    }
    setShowHeartOverlay(true);
    overlayTimeoutRef.current = setTimeout(() => {
      setShowHeartOverlay(false);
    }, 900);
  };

  return (
    <>
      <article className="bg-surface transition-all border-b border-border pb-4 sm:overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 sm:px-5 sm:py-4">
          <div className="flex items-center gap-3">
            <Avatar src={creator.avatar} alt={creator.name} className="w-8 h-8 sm:w-10 sm:h-10 border border-border" />
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="font-bold text-sm sm:text-base text-text-primary leading-tight">{creator.username}</span>
                {creator.isVerified && <BadgeCheck className="h-4 w-4 text-primary" />}
                <span className="text-text-secondary text-sm ml-1 hidden sm:inline">• {postedAt}</span>
              </div>
              {creator.name !== creator.username && <span className="text-xs text-text-secondary sm:hidden">{creator.name} • {postedAt}</span>}
            </div>
          </div>
          <button className="rounded-full p-2 hover:bg-gray-100 transition-colors -mr-2 cursor-pointer">
            <MoreHorizontal className="h-5 w-5 text-text-secondary" />
          </button>
        </div>

        {/* Recipe Content (Media) */}
        <div className="relative w-full overflow-hidden bg-black flex items-center justify-center">
          <PostMediaCarousel 
            mediaList={recipe.media && recipe.media.length > 0 
              ? recipe.media 
              : [{ type: 'image', url: recipe.image }]} 
            onDoubleClick={handleDoubleClick}
          />
          {showHeartOverlay && (
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-20">
              <Heart
                className="heart-burst absolute top-1/2 left-1/2 h-24 w-24 text-white drop-shadow-2xl"
                fill="white"
                strokeWidth={0}
              />
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="px-4 sm:px-5">
          <RecipePostActions 
            engagement={engagement} 
            postId={post.id}
            recipe={rawRecipe}
            onLikeUpdate={onLikeUpdate} 
            onCommentClick={onCommentClick}
            onSaveUpdate={onSaveUpdate}
          />
        </div>

        {/* Caption & Details Section */}
        <div className="px-4 sm:px-5 mt-1 sm:pb-5">

          {/* Caption */}
          {caption && (
            <div className="mb-2">
              <p className="text-sm text-text-primary inline">
                <span className="font-bold mr-2">{creator.username}</span>
                {caption}
              </p>
            </div>
          )}

          {/* Recipe Details Trigger */}
          <div className="mt-2">
            <button 
              onClick={() => setShowDetailsModal(true)}
              className="text-sm font-medium text-text-secondary hover:text-primary transition-colors flex items-center gap-1.5 cursor-pointer text-left"
            >
              <span className="font-bold text-primary flex items-center gap-1.5"><BookOpen className="w-4 h-4" /> View Recipe:</span>
              <span className="truncate">{recipe.title}</span>
            </button>
          </div>
        </div>

      </article>

      {/* Recipe Details Modal */}
      {showDetailsModal && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setShowDetailsModal(false)}
        >
          <div 
            className="bg-surface rounded-2xl w-full max-w-lg h-[80vh] flex flex-col overflow-hidden relative shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
             {isLoadingFullRecipe ? (
               <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-4">
                 <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
                 <p className="text-sm font-semibold text-text-secondary animate-pulse">Fetching recipe details...</p>
               </div>
             ) : fullRecipe ? (
               <RecipeDetailsPanel recipe={fullRecipe} onClose={() => setShowDetailsModal(false)} />
             ) : (
               <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-4">
                 <p className="text-sm font-semibold text-text-secondary">Failed to load details.</p>
                 <button 
                   onClick={() => setShowDetailsModal(false)}
                   className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-bold transition-colors cursor-pointer"
                 >
                   Close
                 </button>
               </div>
             )}
          </div>
        </div>
      )}
    </>
  );
}

