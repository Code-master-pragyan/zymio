import React, { useState } from 'react';
import { Plus, MoreVertical, Trash2, RefreshCw, Eye, Clock, ChefHat } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { removeMeal } from '../../api/meal';
import { toast } from 'react-hot-toast';

export function MealSlot({ label, mealType, recipe, dateStr, onOpenPicker, onMealUpdate }) {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);

  const handleRemove = async (e) => {
    e.stopPropagation();
    setShowMenu(false);
    try {
      setIsRemoving(true);
      const updatedPlan = await removeMeal(dateStr, mealType);
      onMealUpdate(updatedPlan);
      toast.success('Meal removed');
    } catch (error) {
      console.error(error);
      toast.error('Failed to remove meal');
    } finally {
      setIsRemoving(false);
    }
  };

  const handleView = (e) => {
    e.stopPropagation();
    navigate(`/recipes/${recipe._id}`);
  };

  if (!recipe) {
    return (
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-text-secondary uppercase tracking-wider pl-1">{label}</span>
        <button
          onClick={onOpenPicker}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-border/70 text-text-secondary hover:border-primary hover:text-primary hover:bg-primary/5 transition-all cursor-pointer group"
        >
          <Plus className="w-4 h-4 transition-transform group-hover:scale-110" />
          <span className="text-sm font-medium">Add Recipe</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5 relative">
      <span className="text-xs font-semibold text-text-secondary uppercase tracking-wider pl-1">{label}</span>
      
      <div 
        onClick={handleView}
        className={`relative w-full rounded-xl border border-border bg-white shadow-sm hover:shadow-md transition-all group cursor-pointer ${isRemoving ? 'opacity-50' : ''}`}
      >
        {/* Compact Thumbnail */}
        {recipe.recipeImage ? (
          <div className="w-full h-16 bg-gray-100 overflow-hidden relative rounded-t-xl">
            <img 
              src={recipe.recipeImage} 
              alt={recipe.title} 
              className="w-full h-full object-cover transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          </div>
        ) : (
          <div className="w-full h-16 bg-gradient-to-br from-primary/10 to-orange-100 flex items-center justify-center rounded-t-xl">
            <ChefHat className="w-6 h-6 text-primary/40" />
          </div>
        )}

        {/* Content */}
        <div className="p-2.5">
          <h4 className="text-sm font-bold text-text-primary line-clamp-1 mb-1" title={recipe.title}>
            {recipe.title}
          </h4>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <img 
                src={recipe.author?.profileImage || `https://ui-avatars.com/api/?name=${recipe.author?.username || 'U'}&background=FF9F1C&color=fff`} 
                alt="author"
                className="w-4 h-4 rounded-full object-cover"
              />
              <span className="text-[10px] text-text-secondary font-medium truncate max-w-[60px]">
                {recipe.author?.username}
              </span>
            </div>
            
            {recipe.prepTime > 0 && (
              <div className="flex items-center gap-1 text-[10px] text-text-secondary font-medium">
                <Clock className="w-3 h-3 text-primary" />
                <span>{recipe.prepTime}m</span>
              </div>
            )}
          </div>
        </div>

        {/* Action Menu Toggle */}
        <button 
          onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
          className="absolute top-1 right-1 p-1 bg-black/20 hover:bg-black/40 rounded-full text-white backdrop-blur-sm transition-colors cursor-pointer"
        >
          <MoreVertical className="w-4 h-4" />
        </button>

        {/* Action Menu Dropdown */}
        {showMenu && (
          <div className="absolute top-8 right-2 w-36 bg-white rounded-lg shadow-xl border border-border z-50 overflow-hidden py-1 animate-in zoom-in-95 duration-100">
            <button 
              onClick={handleView}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-text-primary hover:bg-gray-50 transition-colors"
            >
              <Eye className="w-3.5 h-3.5" /> View Recipe
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); setShowMenu(false); onOpenPicker(); }}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-text-primary hover:bg-gray-50 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Replace
            </button>
            <button 
              onClick={handleRemove}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-red-500 hover:bg-red-50 transition-colors border-t border-border mt-1 pt-2"
            >
              <Trash2 className="w-3.5 h-3.5" /> Remove
            </button>
          </div>
        )}
      </div>

      {/* Overlay to close menu when clicking outside */}
      {showMenu && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={(e) => { e.stopPropagation(); setShowMenu(false); }}
        />
      )}
    </div>
  );
}
