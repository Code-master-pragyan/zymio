import React from "react";
import { Heart, MessageCircle } from "lucide-react";

export function ProfilePostCard({ recipe }) {
  return (
    <div className="group relative aspect-square w-full cursor-pointer overflow-hidden bg-surface">
      <img
        src={recipe.image}
        alt={recipe.title}
        className="h-full w-full object-cover"
        loading="lazy"
      />
      
      {/* Desktop Hover Overlay */}
      <div className="absolute inset-0 hidden sm:flex items-center justify-center gap-6 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="flex items-center gap-2 text-white font-semibold">
          <Heart className="h-6 w-6 fill-white" />
          <span>{recipe.likes}</span>
        </div>
        <div className="flex items-center gap-2 text-white font-semibold">
          <MessageCircle className="h-6 w-6 fill-white" />
          <span>{recipe.comments}</span>
        </div>
      </div>
    </div>
  );
}

