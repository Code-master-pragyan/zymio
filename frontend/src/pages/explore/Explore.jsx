import React, { useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { Loader2, Compass, AlertCircle } from "lucide-react";
import { PageContainer } from "../../components/layout/PageContainer";
import { Sidebar } from "../../components/layout/Sidebar";
import { FeedPostCard } from "../../components/feed/FeedPostCard";
import { FeedSkeleton } from "../../components/feed/FeedSkeleton";
import { Button } from "../../components/ui/Button";
import { useExplore } from "../../hooks/useExplore";

export function Explore() {
  const { 
    posts, 
    loading, 
    loadingMore, 
    hasMore, 
    error, 
    fetchMore, 
    refresh, 
    updatePostLike, 
    updatePostCommentCount 
  } = useExplore();
  
  const observerTarget = useRef(null);

  // Infinite scroll observer setup
  const handleObserver = useCallback((entries) => {
    const target = entries[0];
    if (target.isIntersecting && hasMore && !loadingMore) {
      fetchMore();
    }
  }, [hasMore, loadingMore, fetchMore]);

  useEffect(() => {
    const element = observerTarget.current;
    const option = { threshold: 0.1, rootMargin: '300px' };
    const observer = new IntersectionObserver(handleObserver, option);
    
    if (element) observer.observe(element);
    return () => {
      if (element) observer.unobserve(element);
    };
  }, [handleObserver]);

  const ExploreFeedContent = () => {
    if (loading) {
      return (
        <div className="flex flex-col gap-0 w-full">
          <FeedSkeleton count={3} />
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center border border-border bg-surface rounded-xl">
          <AlertCircle className="w-12 h-12 text-red-500 mb-3" />
          <h3 className="text-lg font-bold text-text-primary mb-1">Couldn't load Explore</h3>
          <p className="text-sm text-text-secondary mb-4">There was a network or server issue loading the public feed.</p>
          <Button variant="outline" onClick={refresh}>Try Again</Button>
        </div>
      );
    }

    if (posts.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center border border-border bg-surface rounded-xl">
          <Compass className="w-12 h-12 text-gray-300 mb-4" />
          <h3 className="text-xl font-bold text-text-primary mb-2">No recipes to explore yet</h3>
          <p className="text-text-secondary max-w-sm mb-6">Be the first to share something delicious with the Zymio community.</p>
          <Link to="/post-recipe">
            <Button variant="primary">Share a Recipe</Button>
          </Link>
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-0 w-full">
        {posts.map((post) => (
          <FeedPostCard 
            key={post._id} 
            post={post} 
            onLikeUpdate={updatePostLike} 
            onCommentCountUpdate={updatePostCommentCount}
          />
        ))}

        {/* Infinite Scroll Sentinel */}
        <div ref={observerTarget} className="h-14 w-full flex items-center justify-center py-4">
          {loadingMore && <Loader2 className="w-6 h-6 animate-spin text-primary" />}
          {!loadingMore && !hasMore && posts.length > 0 && (
            <p className="text-xs text-text-secondary font-medium">You're all caught up.</p>
          )}
        </div>
      </div>
    );
  };

  return (
    <PageContainer className="flex-1 min-h-0 py-8 px-0 sm:px-6 lg:px-8">
      {/* Left Feed Column */}
      <div className="w-full h-full overflow-y-auto feed-scrollbar pr-0 lg:pr-4 pb-8">
        <div className="mb-6 px-4 sm:px-0">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary flex items-center gap-2">
            <Compass className="text-primary w-8 h-8" />
            Explore
          </h1>
          <p className="text-text-secondary mt-1 text-sm sm:text-base">
            Discover recipes shared publicly by the entire Zymio community.
          </p>
        </div>
        
        <ExploreFeedContent />
      </div>
      
      {/* Right Sidebar Column */}
      <Sidebar className="h-full overflow-y-auto no-scrollbar pr-2 pb-8" />
    </PageContainer>
  );
}
