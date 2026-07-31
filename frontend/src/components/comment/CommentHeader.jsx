import React from 'react';
import { BadgeCheck, MoreHorizontal, X } from 'lucide-react';
import { Avatar } from '../ui/Avatar';

export function CommentHeader({ author, onClose }) {
  return (
    <div className="flex items-center justify-between border-b border-border px-4 py-3 sticky top-0 bg-surface z-10 shrink-0">
      <div className="flex items-center gap-3">
        <Avatar src={author.profileImage} alt={author.username} className="w-8 h-8" />
        <div className="flex items-center gap-1">
          <span className="font-semibold text-text-primary text-sm">{author.username}</span>
          {author.isVerified && <BadgeCheck className="h-4 w-4 text-primary" />}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button className="p-1.5 text-text-secondary hover:text-text-primary rounded-full hover:bg-gray-100 transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
        <button 
          onClick={onClose}
          className="p-1.5 text-text-secondary hover:text-text-primary rounded-full hover:bg-gray-100 transition-colors md:hidden"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
