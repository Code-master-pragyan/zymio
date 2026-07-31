import React, { useState, useRef, useCallback } from "react";
import { Heart, MessageCircle, Share2, Bookmark, ChefHat, Image as ImageIcon, MoreVertical, X, Trash2, Edit2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { deleteRecipe } from "../../api/recipe";
import { toggleLike } from "../../api/like";
import { Avatar } from "../ui/Avatar";
import { CommentModal } from "../comment/CommentModal";
import { cn } from "../../utils/cn";

function timeAgo(dateString) {
  const now = new Date();
  const date = new Date(dateString);
  const seconds = Math.floor((now - date) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return `${weeks}w ago`;
  return date.toLocaleDateString();
}

export function PostFeedItem({ recipe, onShowRecipeDetails, isOwner, onDeleteSuccess }) {
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(recipe.isLiked || false);
  const [isSaved, setIsSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(recipe.likesCount || 0);
  const [imageError, setImageError] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [showHeartOverlay, setShowHeartOverlay] = useState(false);
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [commentsCount, setCommentsCount] = useState(recipe.commentsCount || 0);
  const heartRef = useRef(null);
  const overlayTimeoutRef = useRef(null);

  const author = recipe.author || {};

  const handleCommentCountUpdate = useCallback((postId, change) => {
    setCommentsCount(prev => Math.max(prev + change, 0));
  }, []);

  const triggerHeartOverlay = () => {
    if (overlayTimeoutRef.current) {
      clearTimeout(overlayTimeoutRef.current);
    }
    setShowHeartOverlay(true);
    overlayTimeoutRef.current = setTimeout(() => {
      setShowHeartOverlay(false);
    }, 900);
  };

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

    // Trigger pop animation on like
    if (newLiked && heartRef.current) {
      heartRef.current.classList.remove('heart-pop');
      void heartRef.current.offsetWidth;
      heartRef.current.classList.add('heart-pop');
    }

    try {
      const result = await toggleLike(recipe._id);
      setIsLiked(result.liked);
      setLikeCount(result.likeCount);
    } catch (err) {
      // Rollback
      setIsLiked(prevLiked);
      setLikeCount(prevCount);
      toast.error(err.response?.data?.message || 'Failed to update like');
    } finally {
      setIsLiking(false);
    }
  }, [isLiked, likeCount, isLiking, recipe._id]);

  const handleDoubleClick = useCallback(async () => {
    // Only like on double-click, never unlike (Instagram behavior)
    if (isLiked) {
      triggerHeartOverlay();
      return;
    }

    triggerHeartOverlay();

    if (isLiking) return;
    setIsLiking(true);

    const prevCount = likeCount;
    setIsLiked(true);
    setLikeCount(prev => prev + 1);

    try {
      const result = await toggleLike(recipe._id);
      setIsLiked(result.liked);
      setLikeCount(result.likeCount);
    } catch (err) {
      setIsLiked(false);
      setLikeCount(prevCount);
      toast.error(err.response?.data?.message || 'Failed to like post');
    } finally {
      setIsLiking(false);
    }
  }, [isLiked, likeCount, isLiking, recipe._id]);

  const handleEdit = () => {
    setShowOptions(false);
    navigate(`/edit-recipe/${recipe._id}`);
  };

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      await deleteRecipe(recipe._id);
      toast.success("Recipe deleted successfully");
      setShowOptions(false);
      if (onDeleteSuccess) {
        onDeleteSuccess(recipe._id);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete recipe");
    } finally {
      setIsDeleting(false);
    }
  };

  const mappedPost = React.useMemo(() => ({
    id: recipe._id,
    creator: {
      id: author._id,
      name: author.fullName || 'Unknown',
      username: `@${author.username || 'unknown'}`,
      avatar: author.profileImage,
      isVerified: author.isVerified || false,
    },
    postedAt: recipe.createdAt,
    caption: recipe.thought || recipe.description || "",
    recipe: {
      id: recipe._id,
      title: recipe.title,
      image: recipe.recipeImage,
      video: recipe.recipeVideo
    }
  }), [recipe, author]);

  return (
    <article className="w-full bg-surface border-b border-border last:border-b-0">
      {/* Author Header */}
      <div className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <Avatar
            src={author.profileImage}
            alt={author.username}
            className="w-9 h-9 border border-orange-200"
          />
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-text-primary">{author.username || 'user'}</span>
            <span className="text-xs text-text-secondary">•</span>
            <span className="text-xs text-text-secondary">{timeAgo(recipe.createdAt)}</span>
          </div>
        </div>
        
        {isOwner && (
          <button 
            onClick={() => setShowOptions(true)}
            className="p-2 -mr-2 text-text-secondary hover:text-text-primary rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <MoreVertical className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Media — double-click to like */}
      <div
        className="relative w-full bg-gray-100 flex items-center justify-center overflow-hidden min-h-[300px] cursor-pointer select-none"
        onDoubleClick={handleDoubleClick}
      >
        {!imageError && recipe.recipeImage ? (
          <img
            src={recipe.recipeImage}
            alt={recipe.title}
            className="w-full max-h-[700px] object-contain"
            onError={() => setImageError(true)}
            draggable={false}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50 text-text-secondary p-4 text-center absolute inset-0">
             <ImageIcon className="w-12 h-12 mb-3 opacity-30" />
             <span className="text-sm font-medium">Image could not be loaded</span>
             <span className="text-xs mt-1 opacity-70">for {recipe.title || 'this recipe'}</span>
          </div>
        )}

        {/* Heart Overlay Animation */}
        {showHeartOverlay && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10">
            <Heart
              className="heart-burst absolute top-1/2 left-1/2 h-24 w-24 text-white drop-shadow-lg"
              fill="white"
              strokeWidth={0}
            />
          </div>
        )}

        {/* Recipe Details Icon — bottom right of media */}
        <button
          onClick={() => onShowRecipeDetails(recipe)}
          className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm text-text-primary pl-2.5 pr-3 py-1.5 rounded-full shadow-md hover:bg-white transition-all cursor-pointer border border-border/50 group z-10"
        >
          <ChefHat className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
          <span className="text-xs font-medium">Recipe</span>
        </button>
      </div>

      {/* Actions Row */}
      <div className="flex items-center justify-between px-4 pt-3">
        <div className="flex gap-4">
          <button
            onClick={handleLike}
            disabled={isLiking}
            className="flex items-center gap-1.5 group cursor-pointer disabled:opacity-70"
          >
            <Heart
              ref={heartRef}
              className={cn(
                "h-6 w-6 transition-transform group-active:scale-75",
                isLiked ? "fill-red-500 text-red-500" : "text-text-primary hover:text-gray-600"
              )}
            />
            <span className="text-sm font-semibold text-text-primary group-hover:text-gray-600">{likeCount > 0 ? likeCount.toLocaleString() : ''}</span>
          </button>
          
          <button 
            onClick={() => setShowCommentModal(true)}
            className="flex items-center gap-1.5 group cursor-pointer"
          >
            <MessageCircle className="h-6 w-6 text-text-primary hover:text-gray-600 transition-transform group-active:scale-90" />
            <span className="text-sm font-semibold text-text-primary group-hover:text-gray-600">{commentsCount > 0 ? commentsCount.toLocaleString() : ''}</span>
          </button>
          
          <button className="flex items-center gap-1.5 group cursor-pointer">
            <Share2 className="h-6 w-6 text-text-primary hover:text-gray-600 transition-transform group-active:scale-90" />
            <span className="text-sm font-semibold text-text-primary group-hover:text-gray-600">{recipe.sharesCount > 0 ? recipe.sharesCount.toLocaleString() : ''}</span>
          </button>
        </div>
        <button
          onClick={() => setIsSaved(!isSaved)}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer group"
        >
          <Bookmark
            className={cn(
              "h-6 w-6 transition-transform group-active:scale-90",
              isSaved ? "fill-text-primary text-text-primary" : "text-text-primary"
            )}
          />
        </button>
      </div>

      {/* Caption / Thought */}
      <div className="px-4 pb-5">
        {(recipe.thought || recipe.description) && (
          <p className="text-sm text-text-primary leading-relaxed">
            <span className="font-semibold mr-1.5">{author.username || 'user'}</span>
            {recipe.thought || recipe.description}
          </p>
        )}
        {recipe.commentsCount > 0 && (
          <button className="text-sm text-text-secondary mt-1 cursor-pointer hover:text-text-primary transition-colors">
            View all {recipe.commentsCount} comments
          </button>
        )}
      </div>

      {/* Options Popup (Bottom Sheet) */}
      <div 
        className={cn(
          "fixed inset-0 z-[100] flex flex-col justify-end items-center transition-all duration-300",
          showOptions ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        )}
      >
        {/* Dark Backdrop */}
        <div 
          className={cn(
            "absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300",
            showOptions ? "opacity-100" : "opacity-0"
          )} 
          onClick={() => setShowOptions(false)}
        />

        {/* Bottom Sheet Container */}
        <div 
          className={cn(
            "w-full max-w-[700px] flex flex-col items-center relative z-10 transition-transform duration-300 ease-out",
            showOptions ? "translate-y-0" : "translate-y-full"
          )}
          onClick={e => e.stopPropagation()}
        >
          {/* Floating X Button above the popup */}
          <button 
            onClick={() => setShowOptions(false)} 
            className="mb-4 p-2 text-white/70 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-8 h-8" />
          </button>
          
          {/* Options List */}
          <div className="w-full bg-white rounded-t-2xl overflow-hidden pb-4">
            <div className="flex flex-col">
              <button 
                onClick={() => setShowOptions(false)}
                className="flex items-center gap-4 px-6 py-4 text-left font-medium hover:bg-gray-50 transition-colors text-text-primary border-b border-gray-100 cursor-pointer w-full"
              >
                <Share2 className="w-5 h-5 text-text-secondary" />
                <span>Share</span>
              </button>
              <button 
                onClick={handleEdit}
                className="flex items-center gap-4 px-6 py-4 text-left font-medium hover:bg-gray-50 transition-colors text-text-primary border-b border-gray-100 cursor-pointer w-full"
              >
                <Edit2 className="w-5 h-5 text-text-secondary" />
                <span>Edit</span>
              </button>
              <button 
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex items-center gap-4 px-6 py-4 text-left font-bold hover:bg-gray-50 transition-colors text-red-500 cursor-pointer w-full disabled:opacity-50"
              >
                <Trash2 className="w-5 h-5" />
                <span>{isDeleting ? 'Deleting...' : 'Delete'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <CommentModal 
        isOpen={showCommentModal}
        onClose={() => setShowCommentModal(false)}
        post={mappedPost}
        onCommentCountUpdate={handleCommentCountUpdate}
      />
    </article>
  );
}

