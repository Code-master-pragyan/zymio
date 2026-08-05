import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';

export function PostMediaCarousel({ mediaList = [], onDoubleClick }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  
  const containerRef = useRef(null);
  const videoRefs = useRef([]);

  // Default to single image fallback if empty
  const media = mediaList.length > 0 ? mediaList : [];

  useEffect(() => {
    // Autoplay logic using IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            // Only play if it's the currently active slide
            const index = Number(video.dataset.index);
            if (index === activeIndex) {
              video.play().catch(e => console.error("Autoplay failed:", e));
            }
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.1 } // Play when 10% visible
    );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => {
      observer.disconnect();
    };
  }, [activeIndex, media]);

  // Handle playing only the active video when sliding
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === activeIndex) {
        // Play active video if it's in viewport
        const rect = video.getBoundingClientRect();
        const isInViewport = rect.top < (window.innerHeight || document.documentElement.clientHeight) && rect.bottom > 0;
        if (isInViewport) {
          video.play().catch(e => console.error("Autoplay failed:", e));
        }
      } else {
        // Pause inactive videos
        video.pause();
      }
    });
  }, [activeIndex]);

  const handleNext = (e) => {
    e.stopPropagation();
    if (activeIndex < media.length - 1) setActiveIndex(prev => prev + 1);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    if (activeIndex > 0) setActiveIndex(prev => prev - 1);
  };

  const onTouchStartHandler = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMoveHandler = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEndHandler = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const minSwipeDistance = 50;
    
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && activeIndex < media.length - 1) {
      setActiveIndex(prev => prev + 1);
    }
    
    if (isRightSwipe && activeIndex > 0) {
      setActiveIndex(prev => prev - 1);
    }
  };

  if (!media.length) {
    return (
      <div className="relative aspect-[4/5] sm:aspect-[16/9] w-full bg-gray-100 flex items-center justify-center">
        <span className="text-gray-400 text-sm font-medium">No media</span>
      </div>
    );
  }

  return (
    <div 
      className="relative aspect-[4/5] sm:aspect-[16/9] w-full bg-gray-900 overflow-hidden group cursor-pointer select-none"
      onDoubleClick={onDoubleClick}
      onTouchStart={onTouchStartHandler}
      onTouchMove={onTouchMoveHandler}
      onTouchEnd={onTouchEndHandler}
    >
      {/* Slides Container */}
      <div 
        ref={containerRef}
        className="flex w-full h-full transition-transform duration-300 ease-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {media.map((item, idx) => (
          <div key={idx} className="w-full h-full flex-shrink-0 flex items-center justify-center">
            {item.type === 'video' ? (
              <video
                ref={el => videoRefs.current[idx] = el}
                data-index={idx}
                src={item.url}
                className="w-full h-full object-contain bg-black"
                loop
                muted
                playsInline
                autoPlay
                controls
                preload="metadata"
              />
            ) : (
              <img
                src={item.url}
                alt={`Media ${idx + 1}`}
                loading={idx === 0 ? "eager" : "lazy"}
                className="w-full h-full object-contain bg-black"
                draggable={false}
              />
            )}
          </div>
        ))}
      </div>

      {/* Navigation Arrows (Desktop) */}
      {media.length > 1 && activeIndex > 0 && (
        <button 
          onClick={handlePrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70 backdrop-blur-sm z-10"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}
      
      {media.length > 1 && activeIndex < media.length - 1 && (
        <button 
          onClick={handleNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70 backdrop-blur-sm z-10"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}

      {/* Dots Indicator */}
      {media.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
          {media.map((_, idx) => (
            <div 
              key={idx} 
              className={cn(
                "h-1.5 rounded-full transition-all duration-300 shadow-sm",
                idx === activeIndex ? "w-4 bg-white" : "w-1.5 bg-white/50"
              )}
            />
          ))}
        </div>
      )}

      {/* Media Type Indicator (Top Right) */}
      {media.length > 1 && (
        <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold z-10 shadow-sm">
          {activeIndex + 1} / {media.length}
        </div>
      )}
    </div>
  );
}
