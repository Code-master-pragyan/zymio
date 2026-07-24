import React from 'react';
import { Plus, Trash2, Image as ImageIcon } from 'lucide-react';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';

export function RecipeDetailsStep({ recipeData, setRecipeData }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setRecipeData(prev => ({ ...prev, [name]: value }));
  };

  const handleIngredientChange = (index, field, value) => {
    const newIngredients = [...recipeData.ingredients];
    newIngredients[index][field] = value;
    setRecipeData(prev => ({ ...prev, ingredients: newIngredients }));
  };

  const addIngredient = () => {
    setRecipeData(prev => ({
      ...prev,
      ingredients: [...prev.ingredients, { ingredientName: '', quantity: '', unit: '' }]
    }));
  };

  const removeIngredient = (index) => {
    const newIngredients = [...recipeData.ingredients];
    newIngredients.splice(index, 1);
    setRecipeData(prev => ({ ...prev, ingredients: newIngredients }));
  };

  const handleStepChange = (index, value) => {
    const newSteps = [...recipeData.steps];
    newSteps[index].instruction = value;
    setRecipeData(prev => ({ ...prev, steps: newSteps }));
  };

  const addStep = () => {
    setRecipeData(prev => ({
      ...prev,
      steps: [...prev.steps, { stepNumber: prev.steps.length + 1, instruction: '' }]
    }));
  };

  const removeStep = (index) => {
    const newSteps = [...recipeData.steps];
    newSteps.splice(index, 1);
    newSteps.forEach((step, i) => { step.stepNumber = i + 1; });
    setRecipeData(prev => ({ ...prev, steps: newSteps }));
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-surface">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 pb-16">

        {/* ── Basic Info ── */}
        <section className="space-y-5">
          <h3 className="text-base font-semibold text-text-primary">Basic Info</h3>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Title <span className="text-red-500">*</span>
            </label>
            <Input
              name="title"
              value={recipeData.title}
              onChange={handleChange}
              placeholder="Enter recipe title"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              value={recipeData.description}
              onChange={handleChange}
              placeholder="Describe your recipe"
              required
              className="flex w-full rounded-xl border border-gray-200 bg-gray-50/50 px-3 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F1C]/20 focus-visible:border-[#FF9F1C] focus-visible:bg-white transition-all duration-200 min-h-[110px] resize-y"
            />
          </div>

          {/* Cook Time / Preparation Time / Servings */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Cook Time (mins) <span className="text-red-500">*</span>
              </label>
              <Input
                name="cookTime"
                value={recipeData.cookTime}
                onChange={handleChange}
                placeholder="e.g. 30"
                type="number"
                min="0"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Preparation Time (mins) <span className="text-red-500">*</span>
              </label>
              <Input
                name="prepTime"
                value={recipeData.prepTime}
                onChange={handleChange}
                placeholder="e.g. 15"
                type="number"
                min="0"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Servings <span className="text-red-500">*</span>
              </label>
              <Input
                name="servings"
                value={recipeData.servings}
                onChange={handleChange}
                placeholder="e.g. 4"
                required
              />
            </div>
          </div>
        </section>

        {/* ── Ingredients ── */}
        <section className="space-y-5">
          <h3 className="text-base font-semibold text-text-primary">
            Ingredients <span className="text-red-500">*</span>
          </h3>

          <div className="space-y-3">
            {recipeData.ingredients.map((ing, index) => (
              <div key={index} className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                <div className="flex-1">
                  <Input
                    placeholder="Name"
                    value={ing.ingredientName}
                    onChange={(e) => handleIngredientChange(index, 'ingredientName', e.target.value)}
                  />
                </div>
                <div className="flex gap-3 items-center">
                  <div className="w-full sm:w-28">
                    <Input
                      placeholder="Quantity"
                      value={ing.quantity}
                      onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value)}
                    />
                  </div>
                  <div className="w-full sm:w-28">
                    <Input
                      placeholder="Unit"
                      value={ing.unit}
                      onChange={(e) => handleIngredientChange(index, 'unit', e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeIngredient(index)}
                    disabled={recipeData.ingredients.length === 1}
                    className="p-2 text-gray-400 hover:text-red-500 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors shrink-0"
                  >
                    <Trash2 className="w-[18px] h-[18px]" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            size="lg"
            onClick={addIngredient}
            className="w-full border-dashed flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Ingredient
          </Button>
        </section>

        {/* ── Instructions ── */}
        <section className="space-y-5">
          <h3 className="text-base font-semibold text-text-primary">
            Instructions <span className="text-red-500">*</span>
          </h3>

          <div className="space-y-4">
            {recipeData.steps.map((step, index) => (
              <div key={index} className="flex gap-3 items-start">
                {/* Step number badge */}
                <div className="w-9 h-9 rounded-full border border-gray-200 bg-gray-50/50 text-text-primary flex items-center justify-center text-sm font-medium shrink-0 mt-0.5">
                  {step.stepNumber}
                </div>
                {/* Step textarea */}
                <div className="flex-1">
                  <textarea
                    value={step.instruction}
                    onChange={(e) => handleStepChange(index, e.target.value)}
                    placeholder={`Step ${step.stepNumber}...`}
                    className="flex w-full rounded-xl border border-gray-200 bg-gray-50/50 px-3 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F1C]/20 focus-visible:border-[#FF9F1C] focus-visible:bg-white transition-all duration-200 min-h-[90px] resize-y"
                  />
                </div>
                {/* Delete */}
                <button
                  type="button"
                  onClick={() => removeStep(index)}
                  disabled={recipeData.steps.length === 1}
                  className="p-2 text-gray-400 hover:text-red-500 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shrink-0 transition-colors mt-0.5"
                >
                  <Trash2 className="w-[18px] h-[18px]" />
                </button>
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            size="lg"
            onClick={addStep}
            className="w-full border-dashed flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add Step
          </Button>
        </section>

        {/* ── Visibility ── */}
        <section className="space-y-5">
          <h3 className="text-base font-semibold text-text-primary">
            Visibility <span className="text-red-500">*</span>
          </h3>
          <select
            name="visibility"
            value={recipeData.visibility}
            onChange={handleChange}
            className="flex h-12 w-full rounded-xl border border-gray-200 bg-gray-50/50 px-3 py-2 text-sm text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9F1C]/20 focus-visible:border-[#FF9F1C] focus-visible:bg-white transition-all duration-200 cursor-pointer"
          >
            <option value="public">Public</option>
            <option value="followersOnly">Followers Only</option>
            <option value="private">Private</option>
          </select>
        </section>

        {/* ── Image ── */}
        <section>
          <div className="w-full min-h-[300px] sm:min-h-[400px] rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50/50 overflow-hidden relative flex items-center justify-center">
            {recipeData.mediaFiles && recipeData.mediaFiles.length > 0 ? (
              <img
                src={recipeData.mediaFiles[0].preview}
                alt="Recipe preview"
                className="w-full h-full object-cover absolute inset-0"
              />
            ) : (
              <div className="flex flex-col items-center text-center p-8">
                <ImageIcon className="w-14 h-14 text-gray-300 mb-3" strokeWidth={1.5} />
                <p className="text-base font-medium text-gray-500">Image</p>
                <p className="text-sm text-gray-400 mt-1">Selected from the first step</p>
              </div>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}
