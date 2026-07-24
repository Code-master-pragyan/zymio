import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { PageContainer } from '../../components/layout/PageContainer';
import { SelectMediaStep } from './components/SelectMediaStep';
import { EditMediaStep } from './components/EditMediaStep';
import { RecipeDetailsStep } from './components/RecipeDetailsStep';
import { ThoughtStep } from './components/ThoughtStep';
import { createRecipe, updateRecipe, getRecipe } from '../../api/recipe';
import { uploadFile } from '../../api/upload';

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
            mediaFiles: data.recipeImage ? [{ preview: data.recipeImage }] : []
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

  const handleNext = () => setStep((prev) => Math.min(prev + 1, 4));
  const handleBack = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleShare = async () => {
    // Validation
    if (!recipeData.title || !recipeData.ingredients[0].ingredientName || !recipeData.steps[0].instruction) {
      return toast.error('Please fill in all required fields');
    }

    setIsSubmitting(true);
    const shareToastId = toast.loading(id ? 'Updating recipe...' : 'Sharing recipe...');

    try {
      // Upload image if a new file was selected
      let finalImageUrl = recipeData.recipeImage || '';
      const selectedMedia = recipeData.mediaFiles[0];

      if (selectedMedia && selectedMedia.file) {
        const uploadResult = await uploadFile(selectedMedia.file, 'zymio_recipes');
        finalImageUrl = uploadResult.url;
      }

      const payload = {
        title: recipeData.title,
        description: recipeData.description || '',
        ingredients: recipeData.ingredients.map(ing => ({
          ingredientName: ing.ingredientName,
          quantity: Number(ing.quantity) || 0,
          unit: ing.unit || 'unit'
        })),
        steps: recipeData.steps.map(s => ({
          stepNumber: s.stepNumber,
          instruction: s.instruction
        })),
        cookTime: parseInt(String(recipeData.cookTime).replace(/\D/g, ''), 10) || 0,
        prepTime: parseInt(String(recipeData.prepTime).replace(/\D/g, ''), 10) || 0,
        servings: Number(recipeData.servings) || 1,
        visibility: recipeData.visibility || 'public',
        recipeImage: finalImageUrl,
        thought: recipeData.thought || ''
      };

      if (id) {
        await updateRecipe(id, payload);
        toast.success('Recipe updated successfully!', { id: shareToastId });
      } else {
        await createRecipe(payload);
        toast.success('Recipe shared successfully!', { id: shareToastId });
      }
      navigate('/profile');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to share recipe', { id: shareToastId });
    } finally {
      setIsSubmitting(false);
    }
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

          {step < 4 ? (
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
              disabled={isSubmitting}
              className="text-sm font-medium text-primary hover:text-primary-hover disabled:opacity-50 transition-colors cursor-pointer flex items-center gap-2"
            >
              {isSubmitting && <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-primary"></div>}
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
            <ThoughtStep recipeData={recipeData} setRecipeData={setRecipeData} />
          )}
        </div>

      </div>
    </main>
  );
}
