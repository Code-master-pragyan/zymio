import React, { useMemo, useState } from "react";
import { RecipePostCard } from "./RecipePostCard";
import { formatTimeAgo } from "../../utils/timeAgo";
import { CommentModal } from "../comment/CommentModal";

export const FeedPostCard = React.memo(function FeedPostCard({ post, onLikeUpdate, onCommentCountUpdate, onSaveUpdate }) {
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);

  // Transform real Recipe document into the format expected by RecipePostCard
  const mappedPost = useMemo(() => {
    return {
      id: post._id,
      creator: {
        id: post.author?._id,
        name: post.author?.fullName || 'Unknown',
        username: `@${post.author?.username || 'unknown'}`,
        avatar: post.author?.profileImage,
        isVerified: post.author?.isVerified || false,
      },
      postedAt: formatTimeAgo(post.createdAt),
      caption: post.thought || "",
      recipe: {
        id: post._id,
        title: post.title,
        description: post.description,
        image: post.recipeImage || "https://images.unsplash.com/photo-1495195134817-aeb325a55b65?auto=format&fit=crop&w=800&q=80", // fallback
        video: post.recipeVideo || null,
        cookTime: `${post.cookTime} mins`,
        difficulty: post.difficulty?.charAt(0).toUpperCase() + post.difficulty?.slice(1) || 'Medium',
        cuisine: post.cuisine || "Global",
        servings: post.servings,
        calories: post.nutrition?.calories ? `${post.nutrition.calories} kcal` : "N/A",
        tags: post.dietaryTags || [],
      },
      engagement: {
        likeCount: post.likesCount || 0,
        commentCount: post.commentsCount || 0,
        shareCount: post.sharesCount || 0,
        savedCount: post.savedCount || 0,
        isLiked: post.isLiked || false,
        isSaved: post.isSaved || false,
      },
    };
  }, [post]);

  return (
    <>
      <RecipePostCard 
        post={mappedPost} 
        onLikeUpdate={onLikeUpdate} 
        onCommentClick={() => setIsCommentModalOpen(true)}
        onSaveUpdate={onSaveUpdate}
      />
      
      <CommentModal 
        isOpen={isCommentModalOpen}
        onClose={() => setIsCommentModalOpen(false)}
        post={mappedPost}
        onCommentCountUpdate={onCommentCountUpdate}
      />
    </>
  );
});

