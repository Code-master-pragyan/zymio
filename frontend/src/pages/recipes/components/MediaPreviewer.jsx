import React from 'react';
import { Image as ImageIcon, Video } from 'lucide-react';

export function MediaPreviewer({ media }) {
  if (!media) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-text-secondary bg-gray-50">
        <ImageIcon className="w-12 h-12 mb-2 opacity-50" />
        <p>No media selected</p>
      </div>
    );
  }

  const { preview, meta } = media;

  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-100 overflow-hidden relative group">
      {meta?.type === 'video' ? (
        <div className="relative w-full h-full flex items-center justify-center">
          <video
            src={preview}
            controls
            controlsList="nodownload"
            className="max-w-full max-h-full object-contain"
            style={{ maxHeight: '100%' }}
          />
        </div>
      ) : (
        <img
          src={preview}
          alt="Preview"
          className="max-w-full max-h-full object-contain shadow-sm transition-all duration-300"
          style={{ maxHeight: '100%' }}
        />
      )}
      
      {/* Optional: Add future crop tools or indicators here */}
      {meta && (
        <div className="absolute top-2 left-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm pointer-events-none">
          {meta.width} x {meta.height} ({meta.orientation})
        </div>
      )}
    </div>
  );
}
