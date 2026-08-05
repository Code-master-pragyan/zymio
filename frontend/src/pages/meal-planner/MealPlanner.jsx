import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { format, addWeeks, subWeeks, startOfWeek, isSameWeek } from 'date-fns';
import { toast } from 'react-hot-toast';
import { getWeekMealPlan } from '../../api/meal';
import { WeeklyCalendar } from './WeeklyCalendar';
import { Button } from '../../components/ui/Button';

export function MealPlanner() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [mealPlan, setMealPlan] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Zymio week starts on Monday
  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6);

  const isCurrentWeek = isSameWeek(new Date(), currentDate, { weekStartsOn: 1 });

  const fetchMealPlan = useCallback(async (date) => {
    try {
      setIsLoading(true);
      // Format to YYYY-MM-DD
      const dateStr = format(date, 'yyyy-MM-dd');
      const data = await getWeekMealPlan(dateStr);
      setMealPlan(data);
    } catch (error) {
      console.error(error);
      toast.error('Failed to load meal plan');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMealPlan(weekStart);
  }, [weekStart.getTime(), fetchMealPlan]);

  const handlePreviousWeek = () => setCurrentDate(prev => subWeeks(prev, 1));
  const handleNextWeek = () => setCurrentDate(prev => addWeeks(prev, 1));
  const handleToday = () => setCurrentDate(new Date());

  const handleMealUpdate = (updatedPlan) => {
    setMealPlan(updatedPlan);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-500">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Weekly Meal Planner</h1>
          <p className="text-text-secondary">Plan your meals and stay organized throughout the week.</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          {!isCurrentWeek && (
            <Button variant="outline" onClick={handleToday} className="w-full sm:w-auto">
              Today
            </Button>
          )}
          
          <div className="flex items-center gap-2 bg-surface border border-border rounded-xl p-1 shadow-sm w-full sm:w-auto">
            <button
              onClick={handlePreviousWeek}
              className="p-2 text-text-secondary hover:text-primary hover:bg-primary/5 rounded-lg transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-2 px-4 py-1 font-medium text-text-primary min-w-[180px] justify-center">
              <Calendar className="w-4 h-4 text-primary" />
              <span>
                {format(weekStart, 'MMM d')} - {format(weekEnd, 'MMM d, yyyy')}
              </span>
            </div>

            <button
              onClick={handleNextWeek}
              className="p-2 text-text-secondary hover:text-primary hover:bg-primary/5 rounded-lg transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Calendar Content */}
      <div className="bg-surface border border-border rounded-2xl shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-8 space-y-8">
            <div className="h-10 bg-gray-100 rounded-xl shimmer w-1/3"></div>
            <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
              {[...Array(7)].map((_, i) => (
                <div key={i} className="space-y-4">
                  <div className="h-8 bg-gray-100 rounded-lg shimmer"></div>
                  <div className="h-24 bg-gray-100 rounded-xl shimmer"></div>
                  <div className="h-24 bg-gray-100 rounded-xl shimmer"></div>
                  <div className="h-24 bg-gray-100 rounded-xl shimmer"></div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <WeeklyCalendar 
            weekStart={weekStart} 
            mealPlan={mealPlan} 
            onMealUpdate={handleMealUpdate}
          />
        )}
      </div>
    </div>
  );
}
