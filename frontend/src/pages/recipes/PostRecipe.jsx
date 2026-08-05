import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { PageContainer } from '../../components/layout/PageContainer';
import { SelectMediaStep } from './components/SelectMediaStep';
import { EditMediaStep } from './components/EditMediaStep';
import { RecipeDetailsStep } from './components/RecipeDetailsStep';
import { DietaryStep } from './components/DietaryStep';
import { NutritionStep } from './components/NutritionStep';
import { ThoughtStep } from './components/ThoughtStep';
import { getRecipe } from '../../api/recipe';
import { useUpload } from '../../context/UploadContext';

export function PostRecipe() {
  const navigate = useNavigate();
  const { id } = useParams(); // If present, we are in edit mode
  
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(!!id);

  const [recipeData, setRecipeData] = useState({
    title: '',
    description: '',
    ingredients: [{ ingredientName: '', quantity: '', unit: '' }],
    steps: [{ stepNumber: 1, instruction: '' }],
    cookTime: '',
    prepTime: '',
    servings: '',
    visibility: 'public',
    recipeImage: '', 
    mediaFiles: [],
    primaryDiet: 'unclassified',
    dietaryTags: [],
    nutrition: {},
    thought: ''
  });

  useEffect(() => {
    if (id) {
      const fetchRecipe = async () => {
        try {
          const data = await getRecipe(id);
          setRecipeData({
            title: data.title || '',
            description: data.description || '',
            ingredients: data.ingredients?.length ? data.ingredients : [{ ingredientName: '', quantity: '', unit: '' }],
            steps: data.steps?.length ? data.steps : [{ stepNumber: 1, instruction: '' }],
            cookTime: data.cookTime || '',
            prepTime: data.prepTime || '',
            servings: data.servings || '',
            visibility: data.visibility || 'public',
            recipeImage: data.recipeImage || '',
            mediaFiles: data.media && data.media.length > 0 
              ? data.media.map(m => ({
                  preview: m.url,
                  meta: { type: m.type },
                  publicId: m.publicId
                }))
              : data.recipeImage 
                ? [{ preview: data.recipeImage, meta: { type: 'image' } }] 
                : [],
            primaryDiet: data.primaryDiet || 'unclassified',
            dietaryTags: data.dietaryTags || [],
            nutrition: data.nutrition || {},
          });
        } catch (error) {
          toast.error('Failed to load recipe for editing');
          navigate('/profile');
        } finally {
          setIsLoading(false);
        }
      };
      fetchRecipe();
    }
  }, [id, navigate]);

  const handleNext = () => setStep((prev) => Math.min(prev + 1, 6));
  const handleBack = () => setStep((prev) => Math.max(prev - 1, 1));

  const { startUpload } = useUpload();

  const handleShare = async () => {
    // Validation
    if (!recipeData.title || !recipeData.ingredients[0].ingredientName || !recipeData.steps[0].instruction) {
      return toast.error('Please fill in all required fields');
    }

    // Start background upload
    startUpload(recipeData, id);
    
    // Navigate immediately to feed
    navigate('/');
  };

  if (isLoading) {
    return (
      <PageContainer grid={false} className="py-8 flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </PageContainer>
    );
  }

  return (
    <main className="flex-1 min-h-0 flex flex-col max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex-1 flex flex-col bg-white border border-border sm:rounded-2xl shadow-sm overflow-hidden min-h-0">
        
        {/* Header */}
        <div className="flex items-center justify-between px-4 h-14 border-b border-border shrink-0 bg-white">
          {step > 1 ? (
            <button onClick={handleBack} className="text-sm font-medium text-text-primary hover:text-primary transition-colors cursor-pointer">
              Back
            </button>
          ) : (
            <button onClick={() => navigate('/profile')} className="text-sm font-medium text-text-primary hover:text-red-500 transition-colors cursor-pointer">
              Cancel
            </button>
          )}

          <h2 className="text-base font-semibold text-text-primary">
            {id ? 'Edit Recipe' : 'Create new recipe'}
          </h2>

          {step < 6 ? (
            <button 
              onClick={handleNext}
              disabled={step === 1 && recipeData.mediaFiles.length === 0}
              className="text-sm font-medium text-primary hover:text-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              Next
            </button>
          ) : (
            <button 
              onClick={handleShare}
              className="text-sm font-medium text-primary hover:text-primary-hover transition-colors cursor-pointer flex items-center gap-2"
            >
              Share
            </button>
          )}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden flex flex-col bg-surface min-h-0">
          {step === 1 && (
            <SelectMediaStep recipeData={recipeData} setRecipeData={setRecipeData} />
          )}
          {step === 2 && (
            <EditMediaStep recipeData={recipeData} setRecipeData={setRecipeData} />
          )}
          {step === 3 && (
            <RecipeDetailsStep recipeData={recipeData} setRecipeData={setRecipeData} />
          )}
          {step === 4 && (
            <DietaryStep recipeData={recipeData} setRecipeData={setRecipeData} />
          )}
          {step === 5 && (
            <NutritionStep recipeData={recipeData} setRecipeData={setRecipeData} />
          )}
          {step === 6 && (
            <ThoughtStep recipeData={recipeData} setRecipeData={setRecipeData} />
          )}
        </div>

      </div>
    </main>
  );
}
