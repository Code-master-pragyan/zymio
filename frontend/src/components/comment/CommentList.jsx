import React, { useEffect, useRef, useCallback } from 'react';
import { Loader2 } from 'lucide-react';
import { CommentItem } from './CommentItem';
import { CommentSkeleton } from './CommentSkeleton';
import { CommentEmptyState } from './CommentEmptyState';

export function CommentList({ 
  comments, 
  loading, 
  loadingMore, 
  hasMore, 
  fetchMore, 
  onReply, 
  onLike 
}) {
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
    const option = { threshold: 0.1, rootMargin: '200px' };
    const observer = new IntersectionObserver(handleObserver, option);
    
    if (element) observer.observe(element);
    return () => {
      if (element) observer.unobserve(element);
    };
  }, [handleObserver]);

  if (loading) {
    return <CommentSkeleton />;
  }

  if (comments.length === 0) {
    return <CommentEmptyState />;
  }

  return (
    <div className="flex flex-col py-2">
      {comments.map((comment) => (
        <CommentItem 
          key={comment._id} 
          comment={comment} 
          onReply={onReply}
          onLike={(commentId, isReply, parentId) => onLike(commentId, isReply, parentId)}
        />
      ))}
      
      {/* Infinite Scroll Sentinel */}
      {hasMore && (
        <div ref={observerTarget} className="h-12 w-full flex items-center justify-center">
          {loadingMore && <Loader2 className="w-5 h-5 animate-spin text-text-secondary" />}
        </div>
      )}
    </div>
  );
}
