import React, { useState, useEffect, useRef, useCallback } from "react";
import { PageContainer } from "../../components/layout/PageContainer";
import { Sidebar } from "../../components/layout/Sidebar";
import { SavedRecipeEmpty } from "./components/SavedRecipeEmpty";
import { SavedFilters } from "./components/SavedFilters";
import { FeedPostCard } from "../../components/feed/FeedPostCard";
import { FeedSkeleton } from "../../components/feed/FeedSkeleton";
import { useSavedRecipes } from "../../hooks/useSavedRecipes";
import { Loader2 } from "lucide-react";

export function SavedRecipes() {
  const [sortBy, setSortBy] = useState("newest_saved");
  
  const { 
    recipes, 
    loading, 
    loadingMore, 
    hasMore, 
    fetchMore, 
    updatePostLike, 
    updatePostCommentCount,
    updatePostSave 
  } = useSavedRecipes(sortBy);

  const observerTarget = useRef(null);

  const handleObserver = useCallback((entries) => {
    const target = entries[0];
    if (target.isIntersecting && hasMore && !loadingMore) {
      fetchMore();
    }
  }, [hasMore, loadingMore, fetchMore]);

  useEffect(() => {
    const element = observerTarget.current;
    const option = { threshold: 0.1, rootMargin: '400px' };
    const observer = new IntersectionObserver(handleObserver, option);
    
    if (element) observer.observe(element);
    return () => {
      if (element) observer.unobserve(element);
    };
  }, [handleObserver]);

  return (
    <PageContainer className="flex-1 min-h-0 py-8 px-0 sm:px-6 lg:px-8">
      <div className="w-full h-full overflow-y-auto feed-scrollbar pr-0 lg:pr-4 pb-8 flex flex-col max-w-2xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-2 px-4 sm:px-0 mt-4 sm:mt-0">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Saved Recipes</h1>
          <p className="text-text-secondary flex items-center justify-between">
            <span>Your favourite recipes saved for later.</span>
            {!loading && <span className="font-medium text-text-primary">{recipes.length} Saved {recipes.length === 1 ? 'Recipe' : 'Recipes'}</span>}
          </p>
        </div>

        {/* Controls Section */}
        <div className="flex justify-end mb-4 px-4 sm:px-0">
          <SavedFilters currentSort={sortBy} onSortChange={setSortBy} />
        </div>

        {/* Content Section */}
        <div className="flex flex-col gap-0 w-full">
          {loading ? (
            <FeedSkeleton count={3} />
          ) : recipes.length === 0 ? (
            <SavedRecipeEmpty />
          ) : (
            recipes.map((recipe) => (
              <FeedPostCard 
                key={recipe._id} 
                post={recipe} 
                onLikeUpdate={updatePostLike} 
                onCommentCountUpdate={updatePostCommentCount}
                onSaveUpdate={updatePostSave}
              />
            ))
          )}
        </div>

        {/* Infinite Scroll Sentinel */}
        {recipes.length > 0 && (
          <div ref={observerTarget} className="h-10 w-full flex items-center justify-center py-4">
            {loadingMore && <Loader2 className="w-6 h-6 animate-spin text-primary" />}
          </div>
        )}

      </div>
      
      <Sidebar className="h-full overflow-y-auto no-scrollbar pr-2 pb-8" />
    </PageContainer>
  );
}
