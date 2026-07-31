import React, { useState, useRef, useEffect } from 'react';
import { Smile, X } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../utils/cn';

export function CommentInput({ replyTarget, onClearReply, onSubmit }) {
  const { currentUser } = useAuth();
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef(null);

  // Focus input when reply target changes
  useEffect(() => {
    if (replyTarget && inputRef.current) {
      inputRef.current.focus();
    }
  }, [replyTarget]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      if (replyTarget) {
        await onSubmit(content, replyTarget._id);
        onClearReply();
      } else {
        await onSubmit(content);
      }
      setContent('');
    } catch (error) {
      // Error is handled by hook/toast
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex flex-col border-t border-border bg-surface shrink-0">
      {replyTarget && (
        <div className="flex items-center justify-between px-4 py-2.5 bg-gray-50 border-b border-border text-sm animate-in slide-in-from-bottom-4 duration-200">
          <span className="text-text-secondary">
            Replying to <span className="font-semibold text-text-primary">{replyTarget.author?.username}</span>
          </span>
          <button 
            onClick={onClearReply}
            className="p-1 hover:bg-gray-200 rounded-full transition-colors text-text-secondary"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="flex items-center gap-3 px-4 py-3 min-h-[60px]">
        <Avatar src={currentUser?.profileImage} alt={currentUser?.username} className="w-8 h-8 shrink-0" />
        
        <div className="flex-1 relative flex items-center">
          <input
            ref={inputRef}
            type="text"
            placeholder={replyTarget ? `Add a reply...` : "Add a comment..."}
            className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-sm placeholder:text-text-secondary/70 p-0"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isSubmitting}
            autoComplete="off"
          />
        </div>

        <button 
          type="button"
          className="text-text-secondary hover:text-text-primary transition-colors p-1"
          title="Emoji (mock)"
        >
          <Smile className="w-5 h-5" />
        </button>

        <button
          type="submit"
          disabled={!content.trim() || isSubmitting}
          className={cn(
            "text-sm font-semibold transition-colors px-1",
            content.trim() && !isSubmitting ? "text-primary hover:text-primary-hover" : "text-primary/50"
          )}
        >
          Post
        </button>
      </form>
    </div>
  );
}
