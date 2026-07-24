import React, { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { PostFeedItem } from "./PostFeedItem";
import { RecipeDetailsPanel } from "./RecipeDetailsPanel";

export function PostFeedOverlay({ recipes, initialIndex, isOwner, onClose, onDeleteSuccess }) {
  const [activeRecipe, setActiveRecipe] = useState(null);
  const scrollContainerRef = useRef(null);
  const postRefs = useRef([]);

  // Lock body scroll when overlay is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  // Auto-scroll to the clicked post on mount
  useEffect(() => {
    if (postRefs.current[initialIndex]) {
      // Small delay for layout to settle
      requestAnimationFrame(() => {
        postRefs.current[initialIndex]?.scrollIntoView({ behavior: 'instant', block: 'start' });
      });
    }
  }, [initialIndex]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleShowRecipeDetails = (recipe) => {
    setActiveRecipe(prev => prev?._id === recipe._id ? null : recipe);
  };

  return (
    <div className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-[90] p-2 text-white hover:text-gray-300 transition-colors cursor-pointer"
      >
        <X className="w-7 h-7" />
      </button>

      {/* Center: Scrollable Post Feed */}
      <div className="flex-1 flex justify-center">
        <div
          ref={scrollContainerRef}
          className="w-full max-w-[700px] h-full overflow-y-auto no-scrollbar"
        >
          {recipes.map((recipe, index) => (
            <div
              key={recipe._id}
              ref={(el) => { postRefs.current[index] = el; }}
            >
              <PostFeedItem
                recipe={recipe}
                isOwner={isOwner}
                onDeleteSuccess={onDeleteSuccess}
                onShowRecipeDetails={handleShowRecipeDetails}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Right: Recipe Details Panel (Desktop) */}
      <div
        className={`hidden lg:block transition-all duration-300 ease-in-out shrink-0 relative z-[100] bg-surface ${
          activeRecipe ? 'w-[380px]' : 'w-0'
        } overflow-hidden`}
      >
        {activeRecipe && (
          <RecipeDetailsPanel
            recipe={activeRecipe}
            onClose={() => setActiveRecipe(null)}
          />
        )}
      </div>

      {/* Mobile: Recipe Details Bottom Sheet */}
      {activeRecipe && (
        <div className="lg:hidden fixed inset-0 z-[85]">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setActiveRecipe(null)}
          />
          {/* Sheet */}
          <div className="absolute bottom-0 left-0 right-0 max-h-[80vh] bg-surface rounded-t-2xl overflow-hidden animate-in slide-in-from-bottom-4">
            <RecipeDetailsPanel
              recipe={activeRecipe}
              onClose={() => setActiveRecipe(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
