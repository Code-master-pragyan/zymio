import React, { useMemo } from 'react';
import { Badge } from '../../../components/ui/Badge';
import { AlertCircle } from 'lucide-react';
import { PRIMARY_DIET_OPTIONS, DIETARY_TAG_OPTIONS } from '../../../utils/dietary.constants';

const NON_VEGAN_INGREDIENTS = [
  'chicken', 'meat', 'beef', 'pork', 'fish', 'egg', 'eggs', 'milk', 'butter', 'cheese', 'paneer', 'honey', 'ghee'
];

export function DietaryStep({ recipeData, setRecipeData }) {
  const { primaryDiet = 'unclassified', dietaryTags = [], ingredients = [] } = recipeData;

  const handlePrimaryDietClick = (value) => {
    setRecipeData(prev => ({
      ...prev,
      primaryDiet: prev.primaryDiet === value ? 'unclassified' : value
    }));
  };

  const handleDietaryTagClick = (value) => {
    setRecipeData(prev => {
      const isSelected = prev.dietaryTags.includes(value);
      return {
        ...prev,
        dietaryTags: isSelected
          ? prev.dietaryTags.filter(t => t !== value)
          : [...prev.dietaryTags, value]
      };
    });
  };

  const ingredientWarning = useMemo(() => {
    if (primaryDiet !== 'vegan') return null;

    const normalizedIngredients = ingredients.map(i => i.ingredientName.toLowerCase());
    const conflicting = normalizedIngredients.filter(ing => 
      NON_VEGAN_INGREDIENTS.some(nonVegan => ing.includes(nonVegan))
    );

    if (conflicting.length > 0) {
      return `This recipe contains ingredients that may not be vegan: ${conflicting.join(', ')}. Please review your dietary selection.`;
    }
    return null;
  }, [primaryDiet, ingredients]);

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 custom-scrollbar">
      <div className="max-w-2xl mx-auto space-y-8">
        <div>
          <h3 className="text-lg font-bold text-text-primary mb-2">Diet Type</h3>
          <p className="text-sm text-text-secondary mb-4">Choose the primary dietary category that accurately describes your recipe.</p>
          <div className="flex flex-wrap gap-3">
            {PRIMARY_DIET_OPTIONS.map((option) => {
              const isSelected = primaryDiet === option.value;
              return (
                <Badge
                  key={option.value}
                  variant={isSelected ? 'default' : 'outline'}
                  onClick={() => handlePrimaryDietClick(option.value)}
                  className={`cursor-pointer px-4 py-2 text-sm transition-colors ${
                    isSelected ? 'bg-primary text-white border-primary' : 'hover:bg-surface-hover'
                  }`}
                >
                  {option.label}
                </Badge>
              );
            })}
          </div>
        </div>

        {ingredientWarning && (
          <div className="bg-orange-50 border border-orange-200 text-orange-800 rounded-lg p-4 flex gap-3 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0 text-orange-500" />
            <p>{ingredientWarning}</p>
          </div>
        )}

        <div>
          <h3 className="text-lg font-bold text-text-primary mb-2">Dietary Preferences</h3>
          <p className="text-sm text-text-secondary mb-4">Select all additional tags that apply.</p>
          <div className="flex flex-wrap gap-3">
            {DIETARY_TAG_OPTIONS.map((option) => {
              const isSelected = dietaryTags.includes(option.value);
              return (
                <Badge
                  key={option.value}
                  variant={isSelected ? 'default' : 'outline'}
                  onClick={() => handleDietaryTagClick(option.value)}
                  className={`cursor-pointer px-4 py-2 text-sm transition-colors ${
                    isSelected ? 'bg-primary text-white border-primary' : 'hover:bg-surface-hover'
                  }`}
                >
                  {option.label}
                </Badge>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
