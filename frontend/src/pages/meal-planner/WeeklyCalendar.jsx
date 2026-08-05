import React, { useState } from 'react';
import { format, addDays } from 'date-fns';
import { MealSlot } from './MealSlot';
import { RecipePickerModal } from './RecipePickerModal';

export function WeeklyCalendar({ weekStart, mealPlan, onMealUpdate }) {
  const [pickerConfig, setPickerConfig] = useState({
    isOpen: false,
    dateStr: null,
    mealType: null
  });

  const openPicker = (dateStr, mealType) => {
    setPickerConfig({ isOpen: true, dateStr, mealType });
  };

  const closePicker = () => {
    setPickerConfig({ isOpen: false, dateStr: null, mealType: null });
  };

  // Generate 7 days starting from weekStart
  const days = [...Array(7)].map((_, i) => addDays(weekStart, i));

  const getDayPlan = (date) => {
    if (!mealPlan || !mealPlan.meals) return null;
    return mealPlan.meals.find(
      (m) => new Date(m.date).toDateString() === date.toDateString()
    );
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-7 divide-y lg:divide-y-0 lg:divide-x divide-border">
        {days.map((date, index) => {
          const dayPlan = getDayPlan(date);
          const dateStr = format(date, 'yyyy-MM-dd');
          const isToday = new Date().toDateString() === date.toDateString();

          return (
            <div key={dateStr} className="flex flex-col h-full bg-white">
              {/* Day Header */}
              <div className="p-4 text-center border-b border-border bg-gray-50/50">
                <div className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1">
                  {format(date, 'EEEE')}
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className={`text-xl font-bold ${isToday ? 'text-primary' : 'text-text-primary'}`}>
                    {format(date, 'MMM d')}
                  </div>
                  {isToday && (
                    <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase">
                      Today
                    </span>
                  )}
                </div>
              </div>

              {/* Meal Slots */}
              <div className="p-3 sm:p-4 flex-1 space-y-4">
                <MealSlot 
                  label="Breakfast"
                  mealType="breakfast"
                  recipe={dayPlan?.breakfast}
                  dateStr={dateStr}
                  onOpenPicker={() => openPicker(dateStr, 'breakfast')}
                  onMealUpdate={onMealUpdate}
                />
                
                <div className="h-px w-full bg-border/50 hidden lg:block" />
                
                <MealSlot 
                  label="Lunch"
                  mealType="lunch"
                  recipe={dayPlan?.lunch}
                  dateStr={dateStr}
                  onOpenPicker={() => openPicker(dateStr, 'lunch')}
                  onMealUpdate={onMealUpdate}
                />
                
                <div className="h-px w-full bg-border/50 hidden lg:block" />

                <MealSlot 
                  label="Dinner"
                  mealType="dinner"
                  recipe={dayPlan?.dinner}
                  dateStr={dateStr}
                  onOpenPicker={() => openPicker(dateStr, 'dinner')}
                  onMealUpdate={onMealUpdate}
                />
              </div>
            </div>
          );
        })}
      </div>

      <RecipePickerModal 
        isOpen={pickerConfig.isOpen}
        onClose={closePicker}
        dateStr={pickerConfig.dateStr}
        mealType={pickerConfig.mealType}
        onMealUpdate={onMealUpdate}
      />
    </>
  );
}
