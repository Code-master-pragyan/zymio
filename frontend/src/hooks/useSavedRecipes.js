import { useState, useEffect, useCallback } from 'react';
import { getSavedRecipes } from '../api/saved';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';

export function useSavedRecipes(sortBy) {
  const { isAuthenticated, currentUser } = useAuth();
  const { socket } = useSocket();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [nextCursor, setNextCursor] = useState(null);
  const [error, setError] = useState(null);

  const fetchRecipes = useCallback(async () => {
    if (!isAuthenticated) return;
    
    setLoading(true);
    setError(null);
    try {
      const data = await getSavedRecipes({ sortBy });
      setRecipes(data.posts || []);
      setHasMore(data.hasMore);
      setNextCursor(data.nextCursor);
    } catch (err) {
      setError('Failed to load saved recipes');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, sortBy]);

  const fetchMore = useCallback(async () => {
    if (loadingMore || !hasMore || !nextCursor || !isAuthenticated) return;
    
    setLoadingMore(true);
    try {
      const data = await getSavedRecipes({ cursor: nextCursor, sortBy });
      setRecipes(prev => {
        const existingIds = new Set(prev.map(p => p._id));
        const newPosts = data.posts.filter(p => !existingIds.has(p._id));
        return [...prev, ...newPosts];
      });
      setHasMore(data.hasMore);
      setNextCursor(data.nextCursor);
    } catch (err) {
      console.error('Failed to load more saved recipes', err);
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, hasMore, nextCursor, isAuthenticated, sortBy]);

  const updatePostLike = useCallback((postId, liked, likeCount) => {
    setRecipes(prev => prev.map(p => {
      if (p._id !== postId) return p;
      return { ...p, isLiked: liked, likesCount: likeCount };
    }));
  }, []);

  const updatePostCommentCount = useCallback((postId, change) => {
    setRecipes(prev => prev.map(p => {
      if (p._id !== postId) return p;
      return { ...p, commentsCount: Math.max((p.commentsCount || 0) + change, 0) };
    }));
  }, []);
  
  const updatePostSave = useCallback((postId, saved) => {
    if (!saved) {
       // Optimistically remove it from the list
       setRecipes(prev => prev.filter(p => p._id !== postId));
    }
  }, []);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  // Socket listener for real-time like updates (optional, for consistency with feed)
  useEffect(() => {
    if (!socket) return;

    const handlePostLiked = (data) => {
      const { postId, likedBy, likeCount } = data;
      if (currentUser && likedBy === currentUser._id) return;

      setRecipes(prev => prev.map(p => {
        if (p._id !== postId) return p;
        return { ...p, likesCount: likeCount };
      }));
    };

    socket.on('post-liked', handlePostLiked);
    return () => {
      socket.off('post-liked', handlePostLiked);
    };
  }, [socket, currentUser]);

  return {
    recipes,
    loading,
    loadingMore,
    hasMore,
    error,
    fetchMore,
    refresh: fetchRecipes,
    updatePostLike,
    updatePostCommentCount,
    updatePostSave
  };
}
