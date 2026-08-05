import React from 'react';
import { Flame, Dumbbell } from 'lucide-react';

export function NutritionSummary({ nutrition, className = '' }) {
  if (!nutrition) return null;

  const { calories, protein } = nutrition;
  
  if (calories === undefined && protein === undefined) {
    return null; // Nothing to show
  }

  return (
    <div className={`flex items-center gap-4 text-xs font-medium text-text-secondary mt-1 ${className}`}>
      {calories !== undefined && (
        <div className="flex items-center gap-1.5 bg-orange-50 text-orange-700 px-2 py-1 rounded-md">
          <Flame className="w-3.5 h-3.5" />
          <span>{calories} kcal</span>
        </div>
      )}
      {protein !== undefined && (
        <div className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-2 py-1 rounded-md">
          <Dumbbell className="w-3.5 h-3.5" />
          <span>{protein}g Protein</span>
        </div>
      )}
    </div>
  );
}
