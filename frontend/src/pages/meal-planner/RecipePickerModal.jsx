import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Clock, ChefHat } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';
import { searchRecipes } from '../../api/recipe';
import { assignMeal } from '../../api/meal';
import { toast } from 'react-hot-toast';

export function RecipePickerModal({ isOpen, onClose, dateStr, mealType, onMealUpdate }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isAssigning, setIsAssigning] = useState(false);
  
  const debouncedQuery = useDebounce(query, 500);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setResults([]);
      return;
    }
  }, [isOpen]);

  useEffect(() => {
    const fetchResults = async () => {
      if (!debouncedQuery.trim()) {
        setResults([]);
        return;
      }

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      setLoading(true);
      try {
        const data = await searchRecipes(debouncedQuery);
        setResults(data);
      } catch (error) {
        if (error.name !== 'CanceledError' && error.code !== 'ERR_CANCELED') {
          toast.error('Failed to search recipes');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchResults();

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [debouncedQuery]);

  const handleAssign = async (recipe) => {
    try {
      setIsAssigning(true);
      const updatedPlan = await assignMeal(dateStr, mealType, recipe._id);
      onMealUpdate(updatedPlan);
      toast.success('Meal added');
      onClose();
    } catch (error) {
      console.error(error);
      toast.error('Failed to assign meal');
    } finally {
      setIsAssigning(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-surface rounded-2xl w-full max-w-lg h-[80vh] flex flex-col overflow-hidden relative shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border shrink-0">
          <h2 className="text-lg font-bold text-text-primary">Choose a Recipe</h2>
          <button 
            onClick={onClose}
            className="p-1 text-text-secondary hover:text-text-primary hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input */}
        <div className="p-4 border-b border-border bg-gray-50/50 shrink-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search by title or ingredient..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-border rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
            {query && (
              <button 
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-text-secondary hover:text-text-primary cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-4 bg-white no-scrollbar">
          {loading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex gap-3 p-3 border border-border rounded-xl">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg shimmer shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-100 rounded shimmer w-3/4" />
                    <div className="h-3 bg-gray-100 rounded shimmer w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-3">
              {results.map((recipe) => (
                <div 
                  key={recipe._id}
                  className="flex gap-3 p-3 border border-border rounded-xl hover:border-primary/50 transition-colors bg-white group"
                >
                  {/* Thumbnail */}
                  {recipe.recipeImage ? (
                    <img 
                      src={recipe.recipeImage} 
                      alt={recipe.title}
                      className="w-16 h-16 rounded-lg object-cover shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <ChefHat className="w-6 h-6 text-primary/40" />
                    </div>
                  )}

                  {/* Info */}
                  <div className="flex flex-col justify-center flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-text-primary truncate mb-1" title={recipe.title}>
                      {recipe.title}
                    </h4>
                    <div className="flex items-center gap-2 text-[11px] text-text-secondary">
                      <span className="truncate max-w-[80px] font-medium text-text-primary/70">
                        {recipe.author?.username}
                      </span>
                      {recipe.prepTime > 0 && (
                        <>
                          <span>•</span>
                          <span className="flex items-center gap-0.5">
                            <Clock className="w-3 h-3" /> {recipe.prepTime}m
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Add Button */}
                  <div className="flex items-center pl-2 border-l border-border/50">
                    <button
                      disabled={isAssigning}
                      onClick={() => handleAssign(recipe)}
                      className="px-3 py-1.5 bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-lg text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
                    >
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : query.trim() ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 opacity-60">
              <Search className="w-10 h-10 text-text-secondary mb-3" />
              <p className="text-sm font-medium text-text-primary">No recipes found</p>
              <p className="text-xs text-text-secondary mt-1">Try searching for different ingredients or titles.</p>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 opacity-60">
              <ChefHat className="w-10 h-10 text-text-secondary mb-3" />
              <p className="text-sm font-medium text-text-primary">Search your favorite recipes</p>
              <p className="text-xs text-text-secondary mt-1">Start typing to find recipes to add to your plan.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
