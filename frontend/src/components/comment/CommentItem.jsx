import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { formatTimeAgo } from '../../utils/timeAgo';
import { cn } from '../../utils/cn';
import { ReplyItem } from './ReplyItem';

export const CommentItem = React.memo(function CommentItem({ comment, onReply, onLike }) {
  const [showReplies, setShowReplies] = useState(false);
  const author = comment.author || {};
  const hasReplies = comment.replies && comment.replies.length > 0;

  return (
    <div className={cn("flex flex-col animate-in fade-in", comment.isPending && "opacity-70")}>
      {/* Top level comment */}
      <div className="flex gap-3 px-4 py-2.5 group">
        <Avatar src={author.profileImage} alt={author.username} className="w-8 h-8 shrink-0" />
        
        <div className="flex-1 flex flex-col pt-0.5 min-w-0">
          <div className="text-sm">
            <span className="font-semibold text-text-primary mr-1.5 inline-block">{author.username}</span>
            <span className="text-text-primary break-words whitespace-pre-wrap">{comment.content}</span>
          </div>
          
          <div className="flex items-center gap-4 mt-1.5">
            <span className="text-xs text-text-secondary">{formatTimeAgo(comment.createdAt)}</span>
            
            {comment.likesCount > 0 && (
              <span className="text-xs font-medium text-text-secondary">
                {comment.likesCount} like{comment.likesCount !== 1 ? 's' : ''}
              </span>
            )}
            
            <button 
              onClick={() => onReply(comment)}
              className="text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors"
            >
              Reply
            </button>
          </div>

          {/* View Replies Toggle */}
          {hasReplies && !showReplies && (
            <button 
              onClick={() => setShowReplies(true)}
              className="flex items-center gap-3 mt-3 mb-1 text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors w-fit"
            >
              <div className="h-[1px] w-8 bg-border"></div>
              View replies ({comment.replyCount})
            </button>
          )}

          {/* Hide Replies Toggle */}
          {hasReplies && showReplies && (
            <button 
              onClick={() => setShowReplies(false)}
              className="flex items-center gap-3 mt-3 mb-1 text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors w-fit"
            >
              <div className="h-[1px] w-8 bg-border"></div>
              Hide replies
            </button>
          )}
        </div>

        {/* Like Button */}
        <button
          onClick={() => onLike(comment._id)}
          disabled={comment.isPending}
          className="pt-2 px-1 text-text-secondary hover:text-red-500 transition-colors shrink-0 disabled:opacity-50"
        >
          <Heart
            className={cn(
              "w-3.5 h-3.5 transition-transform active:scale-75",
              comment.isLiked ? "fill-red-500 text-red-500" : ""
            )}
          />
        </button>
      </div>

      {/* Render Replies */}
      {showReplies && hasReplies && (
        <div className="flex flex-col pb-1">
          {comment.replies.map(reply => (
            <ReplyItem 
              key={reply._id} 
              reply={reply} 
              onLike={(replyId) => onLike(replyId, true, comment._id)} 
            />
          ))}
          {/* Note: We are only showing the latest 2 replies initially based on the backend fetch. 
              Full infinite scrolling of replies is beyond the current spec but could be added here. */}
        </div>
      )}
    </div>
  );
});
