import React from "react";
import { X, Clock, Timer, Users, ChefHat } from "lucide-react";
import { NutritionDetails } from "../nutrition/NutritionDetails";
import { Badge } from "../ui/Badge";
import { getDietLabel } from "../../utils/dietary.constants";
import { decimalToFraction } from "../../utils/formatters";

export function RecipeDetailsPanel({ recipe, onClose }) {
  if (!recipe) return null;

  return (
    <div className="h-full flex flex-col bg-surface border-l border-border overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <ChefHat className="w-5 h-5 text-primary" />
          <h3 className="text-base font-semibold text-text-primary">Recipe Details</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 text-text-secondary" />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar">


        <div className="px-5 py-5 space-y-6">
          {/* Title & Description */}
          <div>
            <h4 className="text-lg font-bold text-text-primary mb-1">{recipe.title}</h4>
            {recipe.description && (
              <p className="text-sm text-text-secondary leading-relaxed">{recipe.description}</p>
            )}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center p-3 bg-gray-50/80 rounded-xl border border-border/50">
              <Clock className="w-4 h-4 text-primary mb-1.5" />
              <span className="text-xs text-text-secondary">Cook</span>
              <span className="text-sm font-semibold text-text-primary">{recipe.cookTime || 0}m</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-gray-50/80 rounded-xl border border-border/50">
              <Timer className="w-4 h-4 text-primary mb-1.5" />
              <span className="text-xs text-text-secondary">Prep</span>
              <span className="text-sm font-semibold text-text-primary">{recipe.prepTime || 0}m</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-gray-50/80 rounded-xl border border-border/50">
              <Users className="w-4 h-4 text-primary mb-1.5" />
              <span className="text-xs text-text-secondary">Serves</span>
              <span className="text-sm font-semibold text-text-primary">{recipe.servings || 1}</span>
            </div>
          </div>

          {/* Dietary Types */}
          {((recipe.primaryDiet && recipe.primaryDiet !== 'unclassified') || (recipe.dietaryTags && recipe.dietaryTags.length > 0)) && (
            <div>
              <h5 className="text-sm font-semibold text-text-primary mb-3 uppercase tracking-wide">Dietary Types</h5>
              <div className="flex flex-wrap gap-2">
                {recipe.primaryDiet && recipe.primaryDiet !== 'unclassified' && (
                  <Badge variant="default" className="bg-primary/10 text-primary border-primary/20">
                    {getDietLabel(recipe.primaryDiet)}
                  </Badge>
                )}
                {recipe.dietaryTags && recipe.dietaryTags.map(tag => (
                  <Badge key={tag} variant="outline" className="text-text-secondary">
                    {getDietLabel(tag)}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Ingredients */}
          {recipe.ingredients && recipe.ingredients.length > 0 && (
            <div>
              <h5 className="text-sm font-semibold text-text-primary mb-3 uppercase tracking-wide">Ingredients</h5>
              <ul className="space-y-2">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>
                    <span className="text-text-primary">{ing.ingredientName}</span>
                    {(ing.quantity || ing.unit) && (
                      <span className="text-text-secondary ml-auto whitespace-nowrap">
                        {ing.quantity > 0 ? `${decimalToFraction(ing.quantity)} ` : ''}
                        {ing.unit !== 'unit' ? ing.unit : (ing.quantity > 0 ? 'unit' : '')}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Instructions */}
          {recipe.steps && recipe.steps.length > 0 && (
            <div>
              <h5 className="text-sm font-semibold text-text-primary mb-3 uppercase tracking-wide">Instructions</h5>
              <div className="space-y-4">
                {recipe.steps.map((step, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {step.stepNumber || i + 1}
                    </div>
                    <p className="text-sm text-text-primary leading-relaxed flex-1">{step.instruction}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Nutrition */}
          {recipe.nutrition && Object.keys(recipe.nutrition).length > 0 && (
            <div className="pt-4 border-t border-border/50">
              <NutritionDetails nutrition={recipe.nutrition} />
            </div>
          )}

          {/* Visibility */}
          <div className="flex items-center gap-2 text-xs text-text-secondary pt-4 border-t border-border/50">
            <span className="capitalize">{recipe.visibility || 'public'}</span>
            <span>•</span>
            <span>{new Date(recipe.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
