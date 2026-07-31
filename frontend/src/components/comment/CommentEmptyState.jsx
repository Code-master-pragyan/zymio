import React from 'react';
import { MessageCircle } from 'lucide-react';

export function CommentEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full py-10 px-4 text-center">
      <MessageCircle className="w-12 h-12 text-gray-300 mb-3" strokeWidth={1} />
      <h3 className="text-lg font-bold text-text-primary mb-1">No comments yet.</h3>
      <p className="text-sm text-text-secondary">Be the first to comment.</p>
    </div>
  );
}
