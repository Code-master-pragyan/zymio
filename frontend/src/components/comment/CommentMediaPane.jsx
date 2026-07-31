import React, { useRef, useEffect } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

export function CommentMediaPane({ post }) {
  const videoRef = useRef(null);
  const media = post.recipe; // post is mapped format

  // Clean up video when component unmounts to ensure it stops playing
  useEffect(() => {
    const videoElement = videoRef.current;
    return () => {
      if (videoElement) {
        videoElement.pause();
        videoElement.removeAttribute('src'); // force cleanup
        videoElement.load();
      }
    };
  }, []);

  return (
    <div className="w-full h-full bg-black flex items-center justify-center relative overflow-hidden select-none">
      {/* 
        This is a simplified media pane. A real production app would support 
        carousels for multiple images. Here we display the main recipe image or video.
      */}
      {media?.video ? (
        <video
          ref={videoRef}
          src={media.video}
          className="w-full h-full object-contain"
          autoPlay
          muted
          loop
          playsInline
        />
      ) : media?.image ? (
        <img
          src={media.image}
          alt={media.title || 'Post media'}
          className="w-full h-full object-contain"
          draggable={false}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-white/50 p-4 text-center">
           <ImageIcon className="w-16 h-16 mb-4 opacity-30" />
           <span className="text-sm font-medium">Media not available</span>
        </div>
      )}
    </div>
  );
}
