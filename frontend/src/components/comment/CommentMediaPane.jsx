import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { cn } from '../../utils/cn';
import { PostMediaCarousel } from '../media/PostMediaCarousel';

export function CommentMediaPane({ post }) {
  const media = post.recipe; // post is mapped format

  return (
    <div className="w-full h-full bg-black flex items-center justify-center relative overflow-hidden select-none">
      {media?.media && media.media.length > 0 ? (
        <PostMediaCarousel mediaList={media.media} />
      ) : media?.video ? (
        <PostMediaCarousel mediaList={[{ type: 'video', url: media.video }]} />
      ) : media?.image ? (
        <PostMediaCarousel mediaList={[{ type: 'image', url: media.image }]} />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-white/50 p-4 text-center">
           <ImageIcon className="w-16 h-16 mb-4 opacity-30" />
           <span className="text-sm font-medium">Media not available</span>
        </div>
      )}
    </div>
  );
}
