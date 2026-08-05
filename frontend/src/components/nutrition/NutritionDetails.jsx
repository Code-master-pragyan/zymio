import React from 'react';

const MACRO_LABELS = {
  calories: { label: 'Calories', unit: 'kcal' },
  protein: { label: 'Protein', unit: 'g' },
  carbohydrates: { label: 'Carbs', unit: 'g' },
  fat: { label: 'Fat', unit: 'g' },
  fiber: { label: 'Fiber', unit: 'g' },
  sugar: { label: 'Sugar', unit: 'g' },
  sodium: { label: 'Sodium', unit: 'mg' },
};

export function NutritionDetails({ nutrition, className = '' }) {
  if (!nutrition || Object.keys(nutrition).length === 0) {
    return null;
  }

  // Filter out undefined/null values
  const validEntries = Object.entries(nutrition).filter(([key, val]) => val !== undefined && val !== null && MACRO_LABELS[key]);

  if (validEntries.length === 0) return null;

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-text-primary">Nutrition</h4>
        <span className="text-xs text-text-tertiary">Per serving</span>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {validEntries.map(([key, value]) => (
          <div key={key} className="bg-surface rounded-xl p-3 border border-border flex flex-col items-center justify-center text-center">
            <span className="text-lg font-bold text-text-primary">
              {value}
              <span className="text-xs font-medium text-text-secondary ml-0.5">{MACRO_LABELS[key].unit}</span>
            </span>
            <span className="text-xs font-medium text-text-tertiary mt-1">{MACRO_LABELS[key].label}</span>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-text-tertiary italic text-center mt-3">
        *Nutritional values are provided by the recipe creator and may be approximate.
      </p>
    </div>
  );
}
