import React from 'react';
import { BadgeCheck } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { formatTimeAgo } from '../../utils/timeAgo';

export function CommentCaption({ author, caption, postedAt }) {
  if (!caption) return null;

  return (
    <div className="flex gap-3 px-4 py-4 border-b border-border shrink-0">
      <Avatar src={author.profileImage} alt={author.username} className="w-8 h-8 shrink-0" />
      <div className="flex-1 flex flex-col pt-0.5">
        <div className="text-sm">
          <span className="font-semibold text-text-primary mr-1.5 inline-flex items-center align-bottom gap-0.5">
            {author.username}
            {author.isVerified && <BadgeCheck className="h-3 w-3 text-primary inline-block" />}
          </span>
          <span className="text-text-primary break-words whitespace-pre-wrap">{caption}</span>
        </div>
        <span className="text-xs text-text-secondary mt-1.5">{formatTimeAgo(postedAt)}</span>
      </div>
    </div>
  );
}
