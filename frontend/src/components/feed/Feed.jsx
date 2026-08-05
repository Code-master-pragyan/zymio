 import React, { useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { FeedSearch } from "./FeedSearch";
import { FeedPostCard } from "./FeedPostCard";
import { FeedSkeleton } from "./FeedSkeleton";
import { FeedEmptyState } from "./FeedEmptyState";
import { useFeed } from "../../hooks/useFeed";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../ui/Button";
import { FeedUploadProgress } from "./FeedUploadProgress";

export function Feed() {
  const { isAuthenticated } = useAuth();
  const { posts, loading, loadingMore, hasMore, fetchMore, updatePostLike, updatePostCommentCount } = useFeed();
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
    const option = { threshold: 0.1, rootMargin: '400px' };
    const observer = new IntersectionObserver(handleObserver, option);
    
    if (element) observer.observe(element);
    return () => {
      if (element) observer.unobserve(element);
    };
  }, [handleObserver]);

  // Render for guests
  if (!isAuthenticated) {
    return (
      <div className="flex flex-col gap-6 max-w-2xl mx-auto w-full">
        <FeedSearch />
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center border border-border bg-surface rounded-xl">
          <h3 className="text-xl font-bold text-text-primary mb-2">Log in to see your personalized feed</h3>
          <p className="text-text-secondary max-w-sm mb-6">Discover recipes from chefs and home cooks around the world.</p>
          <div className="flex gap-4">
            <Link to="/login"><Button variant="primary">Log In</Button></Link>
            <Link to="/register"><Button variant="outline">Sign Up</Button></Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-0 sm:gap-6 max-w-2xl mx-auto w-full">
      <div className="px-4 sm:px-0">
        <FeedSearch />
      </div>
      
      {/* Feed Content */}
      <div className="flex flex-col gap-0 w-full">
        <FeedUploadProgress />
        {loading ? (
          <FeedSkeleton count={3} />
        ) : posts.length === 0 ? (
          <FeedEmptyState />
        ) : (
          posts.map((post) => (
            <FeedPostCard 
              key={post._id} 
              post={post} 
              onLikeUpdate={updatePostLike} 
              onCommentCountUpdate={updatePostCommentCount}
            />
          ))
        )}
      </div>

      {/* Infinite Scroll Sentinel */}
      {posts.length > 0 && (
        <div ref={observerTarget} className="h-10 w-full flex items-center justify-center py-4">
          {loadingMore && <Loader2 className="w-6 h-6 animate-spin text-primary" />}
        </div>
      )}
    </div>
  );
}
