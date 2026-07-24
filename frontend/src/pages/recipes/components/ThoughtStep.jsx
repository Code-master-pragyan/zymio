import React from 'react';

export function ThoughtStep({ recipeData, setRecipeData }) {
  const handleChange = (e) => {
    setRecipeData(prev => ({ ...prev, thought: e.target.value }));
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-surface">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">

        <div className="text-center mb-8">
          <h3 className="text-lg font-semibold text-text-primary mb-1">Share your thoughts</h3>
          <p className="text-sm text-gray-400">Add a caption or thought before sharing your recipe.</p>
        </div>

        <textarea
          value={recipeData.thought || ''}
          onChange={handleChange}
          placeholder="What's on your mind about this recipe?"
          className="flex w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-4 text-sm text-gray-900 placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F1C]/20 focus-visible:border-[#FF9F1C] focus-visible:bg-white transition-all duration-200 min-h-[180px] resize-y"
        />

      </div>
    </div>
  );
}
