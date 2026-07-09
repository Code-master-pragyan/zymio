import React from "react";
import { useNavigate } from "react-router-dom";
import { cn } from "../../utils/cn";
import { Clock, Flame, Star, Users, ChefHat } from "lucide-react";

const categoryColorMap = {
  veg: "bg-emerald-500",
  nonveg: "bg-red-500",
  vegan: "bg-green-600",
  others: "bg-violet-500",
};

const categoryLabelMap = {
  veg: "Veg",
  nonveg: "Non-Veg",
  vegan: "Vegan",
  others: "Other",
};

export function RecipeCard({ recipe, className }) {
  const navigate = useNavigate();

  return (
    <article
      id={`recipe-card-${recipe.id}`}
      onClick={() => navigate(`/recipes/${recipe.id}`)}
      className={cn(
        "group relative cursor-pointer rounded-2xl bg-white border border-border overflow-hidden",
        "transition-all duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]",
        "hover:scale-[1.03] hover:shadow-[0_20px_60px_-12px_rgba(255,159,28,0.25)] hover:border-primary/30",
        "active:scale-[0.98]",
        className
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-400" />

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm",
              categoryColorMap[recipe.category],
              "bg-opacity-90"
            )}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
            {categoryLabelMap[recipe.category]}
          </span>
        </div>

        {/* Rating Badge */}
        <div className="absolute top-3 right-3">
          <div className="flex items-center gap-1 rounded-full bg-black/40 backdrop-blur-sm px-2.5 py-1">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="text-[11px] font-semibold text-white">
              {recipe.rating}
            </span>
          </div>
        </div>

        {/* Bottom Info - on image */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-white/90">
            <Clock className="h-3.5 w-3.5" />
            <span className="text-xs font-medium">{recipe.cookTime}</span>
          </div>
          <div className="flex items-center gap-1.5 text-white/90">
            <Flame className="h-3.5 w-3.5" />
            <span className="text-xs font-medium">{recipe.calories}</span>
          </div>
          <div className="flex items-center gap-1.5 text-white/90">
            <Users className="h-3.5 w-3.5" />
            <span className="text-xs font-medium">{recipe.servings}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="text-[15px] font-bold text-text-primary leading-snug mb-1 line-clamp-1 group-hover:text-primary transition-colors duration-300">
          {recipe.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-text-secondary leading-relaxed line-clamp-2 mb-3">
          {recipe.description}
        </p>

        {/* Footer: Creator + Meta */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src={recipe.creator.avatar}
              alt={recipe.creator.name}
              className="h-6 w-6 rounded-full object-cover ring-2 ring-white"
            />
            <span className="text-[11px] font-medium text-text-secondary">
              {recipe.creator.name}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <span
              className={cn(
                "inline-block rounded-md px-2 py-0.5 text-[10px] font-semibold",
                {
                  "bg-emerald-50 text-emerald-600":
                    recipe.difficulty === "Easy",
                  "bg-amber-50 text-amber-600":
                    recipe.difficulty === "Medium",
                  "bg-red-50 text-red-600":
                    recipe.difficulty === "Advanced",
                }
              )}
            >
              {recipe.difficulty}
            </span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-border/60">
          {recipe.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-bg-base px-2 py-0.5 text-[10px] font-medium text-text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 ring-1 ring-inset ring-primary/10" />
    </article>
  );
}
