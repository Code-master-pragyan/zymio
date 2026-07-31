import { useState, useEffect, useCallback } from 'react';
import { getComments, createComment, createReply, toggleCommentLike } from '../api/comment';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';

export function useComments(postId, onCommentCountUpdate) {
  const { isAuthenticated, currentUser } = useAuth();
  const { socket } = useSocket();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [nextCursor, setNextCursor] = useState(null);
  const [error, setError] = useState(null);

  const fetchComments = useCallback(async () => {
    if (!postId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await getComments(postId);
      setComments(data.comments);
      setHasMore(data.hasMore);
      setNextCursor(data.nextCursor);
    } catch (err) {
      setError('Failed to load comments');
    } finally {
      setLoading(false);
    }
  }, [postId]);

  const fetchMore = useCallback(async () => {
    if (loadingMore || !hasMore || !nextCursor || !postId) return;
    
    setLoadingMore(true);
    try {
      const data = await getComments(postId, nextCursor);
      setComments(prev => {
        const existingIds = new Set(prev.map(c => c._id));
        const newComments = data.comments.filter(c => !existingIds.has(c._id));
        return [...prev, ...newComments];
      });
      setHasMore(data.hasMore);
      setNextCursor(data.nextCursor);
    } catch (err) {
      console.error('Failed to load more comments', err);
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, hasMore, nextCursor, postId]);

  const addComment = useCallback(async (content) => {
    if (!isAuthenticated || !content.trim()) return;

    // Optimistic insert
    const optimisticId = `temp-${Date.now()}`;
    const optimisticComment = {
      _id: optimisticId,
      content,
      author: currentUser,
      createdAt: new Date().toISOString(),
      likesCount: 0,
      isLiked: false,
      replies: [],
      replyCount: 0,
      hasMoreReplies: false,
      isPending: true
    };

    setComments(prev => [optimisticComment, ...prev]);
    if (onCommentCountUpdate) onCommentCountUpdate(postId, 1);

    try {
      const newComment = await createComment(postId, content);
      setComments(prev => prev.map(c => c._id === optimisticId ? newComment : c));
    } catch (err) {
      setComments(prev => prev.filter(c => c._id !== optimisticId));
      if (onCommentCountUpdate) onCommentCountUpdate(postId, -1);
      throw err;
    }
  }, [isAuthenticated, currentUser, postId, onCommentCountUpdate]);

  const addReply = useCallback(async (parentCommentId, content) => {
    if (!isAuthenticated || !content.trim()) return;

    const optimisticId = `temp-${Date.now()}`;
    const optimisticReply = {
      _id: optimisticId,
      content,
      author: currentUser,
      createdAt: new Date().toISOString(),
      likesCount: 0,
      isLiked: false,
      isPending: true,
      parentComment: parentCommentId
    };

    // Optimistic insert
    setComments(prev => prev.map(c => {
      if (c._id !== parentCommentId) return c;
      return {
        ...c,
        replies: [...(c.replies || []), optimisticReply],
        replyCount: c.replyCount + 1
      };
    }));
    if (onCommentCountUpdate) onCommentCountUpdate(postId, 1);

    try {
      const newReply = await createReply(parentCommentId, content);
      setComments(prev => prev.map(c => {
        if (c._id !== parentCommentId) return c;
        return {
          ...c,
          replies: c.replies.map(r => r._id === optimisticId ? newReply : r)
        };
      }));
    } catch (err) {
      setComments(prev => prev.map(c => {
        if (c._id !== parentCommentId) return c;
        return {
          ...c,
          replies: c.replies.filter(r => r._id !== optimisticId),
          replyCount: c.replyCount - 1
        };
      }));
      if (onCommentCountUpdate) onCommentCountUpdate(postId, -1);
      throw err;
    }
  }, [isAuthenticated, currentUser, postId, onCommentCountUpdate]);

  const toggleLike = useCallback(async (commentId, isReply, parentId = null) => {
    if (!isAuthenticated) return;
    
    // Optimistic update
    setComments(prev => {
      if (isReply) {
        return prev.map(c => {
          if (c._id !== parentId) return c;
          return {
            ...c,
            replies: c.replies.map(r => {
              if (r._id !== commentId) return r;
              const newLiked = !r.isLiked;
              return {
                ...r,
                isLiked: newLiked,
                likesCount: newLiked ? r.likesCount + 1 : Math.max(r.likesCount - 1, 0)
              };
            })
          };
        });
      }
      
      return prev.map(c => {
        if (c._id !== commentId) return c;
        const newLiked = !c.isLiked;
        return {
          ...c,
          isLiked: newLiked,
          likesCount: newLiked ? c.likesCount + 1 : Math.max(c.likesCount - 1, 0)
        };
      });
    });

    try {
      const result = await toggleCommentLike(commentId);
      // Reconcile
      setComments(prev => {
        if (isReply) {
          return prev.map(c => {
            if (c._id !== parentId) return c;
            return {
              ...c,
              replies: c.replies.map(r => r._id === commentId ? { ...r, isLiked: result.liked, likesCount: result.likesCount } : r)
            };
          });
        }
        return prev.map(c => c._id === commentId ? { ...c, isLiked: result.liked, likesCount: result.likesCount } : c);
      });
    } catch (err) {
      // Revert optimistic if needed, handled lazily here
      console.error('Failed to toggle like', err);
    }
  }, [isAuthenticated]);

  // Initial fetch
  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  // Socket room management and listeners
  useEffect(() => {
    if (!socket || !postId) return;

    socket.emit('join-post', { postId });

    const handleNewComment = (comment) => {
      if (currentUser && comment.author._id === currentUser._id) return;
      setComments(prev => {
        if (prev.some(c => c._id === comment._id)) return prev;
        return [comment, ...prev];
      });
      if (onCommentCountUpdate) onCommentCountUpdate(postId, 1);
    };

    const handleNewReply = (data) => {
      const { parentCommentId, reply } = data;
      if (currentUser && reply.author._id === currentUser._id) return;
      setComments(prev => prev.map(c => {
        if (c._id !== parentCommentId) return c;
        if (c.replies?.some(r => r._id === reply._id)) return c;
        return {
          ...c,
          replies: [...(c.replies || []), reply],
          replyCount: c.replyCount + 1
        };
      }));
      if (onCommentCountUpdate) onCommentCountUpdate(postId, 1);
    };

    socket.on('new-comment', handleNewComment);
    socket.on('new-reply', handleNewReply);

    return () => {
      socket.emit('leave-post', { postId });
      socket.off('new-comment', handleNewComment);
      socket.off('new-reply', handleNewReply);
    };
  }, [socket, postId, currentUser, onCommentCountUpdate]);

  return {
    comments,
    loading,
    loadingMore,
    hasMore,
    error,
    fetchMore,
    addComment,
    addReply,
    toggleLike
  };
}
