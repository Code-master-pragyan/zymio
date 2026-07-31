import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { CommentMediaPane } from './CommentMediaPane';
import { CommentHeader } from './CommentHeader';
import { CommentCaption } from './CommentCaption';
import { CommentList } from './CommentList';
import { CommentInput } from './CommentInput';
import { useComments } from '../../hooks/useComments';
import { cn } from '../../utils/cn';

export function CommentModal({ isOpen, onClose, post, onCommentCountUpdate }) {
  const [replyTarget, setReplyTarget] = useState(null);
  const [isRendered, setIsRendered] = useState(isOpen);
  const scrollRef = useRef(null);

  // useComments manages fetching, optimistic updates, and socket listeners for this specific post
  const { 
    comments, 
    loading, 
    loadingMore, 
    hasMore, 
    fetchMore, 
    addComment, 
    addReply, 
    toggleLike 
  } = useComments(isOpen ? post?.id : null, onCommentCountUpdate);

  // Mount/unmount animation logic
  useEffect(() => {
    let timeoutId;
    if (isOpen) {
      setIsRendered(true);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      timeoutId = setTimeout(() => setIsRendered(false), 300); // match transition duration
    }
    return () => {
      document.body.style.overflow = '';
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isOpen]);

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isRendered || !post) return null;

  const handleReplyClick = (comment) => {
    setReplyTarget(comment);
  };

  const handleClearReply = () => {
    setReplyTarget(null);
  };

  const handleSubmit = async (content, parentId = null) => {
    if (parentId) {
      await addReply(parentId, content);
    } else {
      await addComment(content);
      // Optional: scroll to top on new comment
      if (scrollRef.current) {
        scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return createPortal(
    <div 
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-10 lg:p-16",
      )}
    >
      {/* Backdrop */}
      <div 
        className={cn(
          "absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0"
        )}
        onClick={onClose}
      />

      {/* Modal Container */}
      <div 
        className={cn(
          "relative w-full h-full md:max-w-5xl lg:max-w-6xl md:h-[calc(100vh-80px)] bg-surface md:rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row transition-all duration-300 transform",
          isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-4"
        )}
        onClick={e => e.stopPropagation()}
      >
        {/* Left Side: Media (hidden on small screens, or stacked on top) */}
        <div className="hidden md:block md:flex-[1.2] lg:flex-[1.5] h-[40vh] md:h-full bg-black border-b md:border-b-0 md:border-r border-border shrink-0">
          <CommentMediaPane post={post} />
        </div>

        {/* Right Side: Comments UI */}
        <div className="flex-1 flex flex-col h-full bg-surface relative min-w-0">
          <CommentHeader author={post.creator} onClose={onClose} />
          
          {/* Scrollable area: Caption + Comments */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto overflow-x-hidden feed-scrollbar flex flex-col"
          >
            <CommentCaption author={post.creator} caption={post.caption} postedAt={post.postedAt} />
            
            <CommentList 
              comments={comments}
              loading={loading}
              loadingMore={loadingMore}
              hasMore={hasMore}
              fetchMore={fetchMore}
              onReply={handleReplyClick}
              onLike={toggleLike}
            />
          </div>

          <CommentInput 
            replyTarget={replyTarget}
            onClearReply={handleClearReply}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
