import React, { useRef, useState } from 'react';
import { X, ImagePlus, GripVertical } from 'lucide-react';
import { cn } from '../../../utils/cn';

export function MediaStrip({ 
  mediaFiles, 
  activeIndex, 
  setActiveIndex, 
  onRemove, 
  onReorder,
  onAddMore 
}) {
  const [draggedIndex, setDraggedIndex] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    // Firefox requires data to be set
    e.dataTransfer.setData('text/plain', index);
    
    // Add a ghost image or just slight opacity
    setTimeout(() => {
      e.target.classList.add('opacity-50');
    }, 0);
  };

  const handleDragEnd = (e) => {
    e.target.classList.remove('opacity-50');
    setDraggedIndex(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === dropIndex) return;
    onReorder(draggedIndex, dropIndex);
  };

  return (
    <div className="p-4 border-t border-border bg-white shrink-0">
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 items-center">
        {mediaFiles.map((media, index) => (
          <div
            key={media.preview}
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, index)}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "relative w-20 h-20 shrink-0 rounded-md overflow-hidden border-2 cursor-pointer group transition-all duration-200",
              activeIndex === index ? "border-primary" : "border-transparent opacity-80 hover:opacity-100"
            )}
          >
            {media.meta?.type === 'video' ? (
              <video src={media.preview} className="w-full h-full object-cover pointer-events-none" />
            ) : (
              <img src={media.preview} alt="thumb" className="w-full h-full object-cover pointer-events-none" />
            )}
            
            {/* Overlay controls */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-start justify-between p-1">
              <div className="text-white opacity-70 cursor-grab active:cursor-grabbing">
                <GripVertical className="w-4 h-4" />
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(index);
                }}
                className="bg-black/60 hover:bg-black/80 rounded-full p-1 text-white transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
        
        {/* Add More Button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-20 h-20 shrink-0 flex items-center justify-center bg-gray-50 hover:bg-gray-100 border-2 border-dashed border-border rounded-md transition-colors cursor-pointer text-text-secondary hover:text-primary"
        >
          <ImagePlus className="w-6 h-6" />
        </button>

        <input
          type="file"
          ref={fileInputRef}
          onChange={onAddMore}
          className="hidden"
          multiple
          accept="image/*,video/*"
        />
      </div>
    </div>
  );
}
