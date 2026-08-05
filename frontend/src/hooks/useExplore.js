import { useState, useEffect, useCallback } from 'react';
import { getExplore } from '../api/explore';
import { useAuth } from '../context/AuthContext';

export function useExplore() {
  const { isAuthenticated } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [nextCursor, setNextCursor] = useState(null);
  const [error, setError] = useState(null);

  const fetchExploreFeed = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getExplore(null, 10);
      setPosts(data.posts || []);
      setHasMore(data.hasMore || false);
      setNextCursor(data.nextCursor || null);
    } catch (err) {
      setError('Failed to load explore feed');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMore = useCallback(async () => {
    if (loadingMore || !hasMore || !nextCursor) return;
    
    setLoadingMore(true);
    try {
      const data = await getExplore(nextCursor, 10);
      setPosts(prev => {
        // Prevent duplicate posts defensively
        const existingIds = new Set(prev.map(p => p._id));
        const newPosts = (data.posts || []).filter(p => !existingIds.has(p._id));
        return [...prev, ...newPosts];
      });
      setHasMore(data.hasMore || false);
      setNextCursor(data.nextCursor || null);
    } catch (err) {
      console.error('Failed to load more explore posts:', err);
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, hasMore, nextCursor]);

  // Handle optimistic updates for likes
  const updatePostLike = useCallback((postId, liked, likeCount) => {
    setPosts(prev => prev.map(p => {
      if (p._id !== postId) return p;
      return { ...p, isLiked: liked, likesCount: likeCount };
    }));
  }, []);

  // Handle optimistic updates for comment count
  const updatePostCommentCount = useCallback((postId, change) => {
    setPosts(prev => prev.map(p => {
      if (p._id !== postId) return p;
      return { ...p, commentsCount: Math.max((p.commentsCount || 0) + change, 0) };
    }));
  }, []);

  useEffect(() => {
    fetchExploreFeed();
  }, [fetchExploreFeed]);

  return {
    posts,
    loading,
    loadingMore,
    hasMore,
    error,
    fetchMore,
    refresh: fetchExploreFeed,
    updatePostLike,
    updatePostCommentCount
  };
}
