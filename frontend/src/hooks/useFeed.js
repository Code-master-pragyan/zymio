import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getFeed } from '../api/feed';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';

export function useFeed() {
  const { isAuthenticated, currentUser } = useAuth();
  const { socket } = useSocket();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [nextCursor, setNextCursor] = useState(null);
  const [error, setError] = useState(null);
  const [newPostCount, setNewPostCount] = useState(0);

  const [searchParams] = useSearchParams();
  const activeDiet = searchParams.get('diet') || '';
  const activeTags = searchParams.get('tags') || '';
  // Note: 'q' search param is typically for Search page, but if Feed Search also filters feed,
  // we would need to pass it. The plan says Feed filtering (not full text search here).
  // Wait, FeedSearch sets 'q', does it trigger search page or just feed?
  // Let's assume feed doesn't use 'q' unless we add it, but it's fine for now.

  const fetchFeed = useCallback(async () => {
    if (!isAuthenticated) return;
    
    setLoading(true);
    setError(null);
    try {
      const data = await getFeed(null, 10, activeDiet, activeTags);
      setPosts(data.posts);
      setHasMore(data.hasMore);
      setNextCursor(data.nextCursor);
      setNewPostCount(0);
    } catch (err) {
      setError('Failed to load feed');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, activeDiet, activeTags]);

  const fetchMore = useCallback(async () => {
    if (loadingMore || !hasMore || !nextCursor || !isAuthenticated) return;
    
    setLoadingMore(true);
    try {
      const data = await getFeed(nextCursor, 10, activeDiet, activeTags);
      setPosts(prev => {
        // Prevent duplicates just in case
        const existingIds = new Set(prev.map(p => p._id));
        const newPosts = data.posts.filter(p => !existingIds.has(p._id));
        return [...prev, ...newPosts];
      });
      setHasMore(data.hasMore);
      setNextCursor(data.nextCursor);
    } catch (err) {
      console.error('Failed to load more posts', err);
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, hasMore, nextCursor, isAuthenticated, activeDiet, activeTags]);

  // Optimistic like update — called by FeedPostCard before/after API call
  const updatePostLike = useCallback((postId, liked, likeCount) => {
    setPosts(prev => prev.map(p => {
      if (p._id !== postId) return p;
      return { ...p, isLiked: liked, likesCount: likeCount };
    }));
  }, []);

  // Optimistic comment count update
  const updatePostCommentCount = useCallback((postId, change) => {
    setPosts(prev => prev.map(p => {
      if (p._id !== postId) return p;
      return { ...p, commentsCount: Math.max((p.commentsCount || 0) + change, 0) };
    }));
  }, []);

  // Initial load
  useEffect(() => {
    fetchFeed();
  }, [fetchFeed]);

  // Socket listener for real-time new posts
  useEffect(() => {
    if (!socket) return;

    const handleNewPost = (post) => {
      setPosts(prev => {
        // Prevent duplicate if we somehow already got it
        if (prev.some(p => p._id === post._id)) {
          return prev;
        }

        // Frontend compatibility check for new posts
        if (activeDiet) {
          const compatibleDiets = {
            vegetarian: ['vegetarian', 'vegan'],
            vegan: ['vegan'],
            eggetarian: ['eggetarian', 'vegetarian', 'vegan'],
            pescatarian: ['pescatarian', 'vegetarian', 'vegan', 'eggetarian'],
            non_vegetarian: ['non_vegetarian', 'vegetarian', 'vegan', 'eggetarian', 'pescatarian']
          };
          const allowed = compatibleDiets[activeDiet] || [];
          if (!allowed.includes(post.primaryDiet)) {
            return prev;
          }
        }
        
        if (activeTags) {
          const tagArray = activeTags.split(',');
          const hasAllTags = tagArray.every(tag => post.dietaryTags?.includes(tag));
          if (!hasAllTags) {
            return prev;
          }
        }

        return [post, ...prev];
      });
      
      // If user is scrolled down, we might want to show a toast/banner
      // instead of jarring their scroll position, but for now we prepend it.
      // We'll expose newPostCount in case the UI wants to use it.
      setNewPostCount(prev => prev + 1);
    };

    socket.on('new-post', handleNewPost);

    return () => {
      socket.off('new-post', handleNewPost);
    };
  }, [socket, activeDiet, activeTags]);

  // Socket listener for real-time like updates
  useEffect(() => {
    if (!socket) return;

    const handlePostLiked = (data) => {
      const { postId, likedBy, likeCount } = data;
      
      // Skip if this is the current user's own action — they already have optimistic update
      if (currentUser && likedBy === currentUser._id) return;

      setPosts(prev => prev.map(p => {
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
    posts,
    loading,
    loadingMore,
    hasMore,
    error,
    newPostCount,
    fetchMore,
    refresh: fetchFeed,
    updatePostLike,
    updatePostCommentCount
  };
}

