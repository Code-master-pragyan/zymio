import React from 'react';
import { Info } from 'lucide-react';

const MACROS = [
  { key: 'calories', label: 'Calories', unit: 'kcal' },
  { key: 'protein', label: 'Protein', unit: 'g' },
  { key: 'carbohydrates', label: 'Carbohydrates', unit: 'g' },
  { key: 'fat', label: 'Fat', unit: 'g' },
  { key: 'fiber', label: 'Fiber', unit: 'g' },
  { key: 'sugar', label: 'Sugar', unit: 'g' },
  { key: 'sodium', label: 'Sodium', unit: 'mg' },
];

export function NutritionStep({ recipeData, setRecipeData }) {
  const { nutrition = {} } = recipeData;

  const handleNutritionChange = (key, value) => {
    setRecipeData(prev => ({
      ...prev,
      nutrition: {
        ...(prev.nutrition || {}),
        [key]: value
      }
    }));
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 custom-scrollbar">
      <div className="max-w-2xl mx-auto space-y-8">
        <div>
          <h3 className="text-lg font-bold text-text-primary mb-2">Nutritional Information</h3>
          <p className="text-sm text-text-secondary mb-6">
            Optionally add nutrition details per serving. This helps users understand the nutritional value of your recipe.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {MACROS.map((macro) => (
              <div key={macro.key} className="space-y-1.5">
                <label htmlFor={macro.key} className="block text-sm font-medium text-text-primary">
                  {macro.label}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    id={macro.key}
                    min="0"
                    step="any"
                    value={nutrition[macro.key] !== undefined ? nutrition[macro.key] : ''}
                    onChange={(e) => handleNutritionChange(macro.key, e.target.value)}
                    className="w-full bg-surface border border-surface-hover rounded-xl px-4 py-2.5 text-text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all pr-12"
                    placeholder="0"
                  />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <span className="text-text-secondary text-sm">{macro.unit}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface-hover/50 rounded-lg p-4 flex gap-3 text-sm text-text-secondary">
          <Info className="w-5 h-5 shrink-0 text-text-tertiary" />
          <p>Nutritional values are provided by the recipe creator and may be approximate. Only enter values you are confident about.</p>
        </div>
      </div>
    </div>
  );
}
