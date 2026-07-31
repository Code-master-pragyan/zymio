import React from 'react';
import { Heart } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { formatTimeAgo } from '../../utils/timeAgo';
import { cn } from '../../utils/cn';

export const ReplyItem = React.memo(function ReplyItem({ reply, onLike }) {
  const author = reply.author || {};

  return (
    <div className="flex gap-3 px-4 py-2 pl-12 group animate-in fade-in">
      <Avatar src={author.profileImage} alt={author.username} className="w-6 h-6 shrink-0" />
      
      <div className="flex-1 flex flex-col pt-0.5 min-w-0">
        <div className="text-sm">
          <span className="font-semibold text-text-primary mr-1.5 inline-block">{author.username}</span>
          <span className="text-text-primary break-words whitespace-pre-wrap">{reply.content}</span>
        </div>
        
        <div className="flex items-center gap-4 mt-1">
          <span className="text-[11px] text-text-secondary">{formatTimeAgo(reply.createdAt)}</span>
          
          {reply.likesCount > 0 && (
            <span className="text-[11px] font-medium text-text-secondary">
              {reply.likesCount} like{reply.likesCount !== 1 ? 's' : ''}
            </span>
          )}
        </div>
      </div>

      <button
        onClick={() => onLike(reply._id)}
        disabled={reply.isPending}
        className="pt-1.5 px-2 text-text-secondary hover:text-red-500 transition-colors shrink-0 disabled:opacity-50"
      >
        <Heart
          className={cn(
            "w-3 h-3 transition-transform active:scale-75",
            reply.isLiked ? "fill-red-500 text-red-500" : ""
          )}
        />
      </button>
    </div>
  );
});
