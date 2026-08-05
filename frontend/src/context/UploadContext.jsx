import React, { createContext, useContext, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { uploadFile } from '../api/upload';
import { createRecipe, updateRecipe } from '../api/recipe';

const UploadContext = createContext(null);

export const useUpload = () => {
  const context = useContext(UploadContext);
  if (!context) {
    throw new Error('useUpload must be used within an UploadProvider');
  }
  return context;
};

export const UploadProvider = ({ children }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState(null);
  
  // Store the active upload task so it can be retried
  const [activeTask, setActiveTask] = useState(null);

  const processUpload = async (recipeData, id = null) => {
    setIsUploading(true);
    setError(null);
    setUploadProgress(0);

    try {
      // Calculate total files that need uploading
      const filesToUpload = recipeData.mediaFiles.filter(m => m.file);
      const totalFiles = filesToUpload.length;
      
      let completedFiles = 0;
      const uploadedMedia = [];
      
      for (const media of recipeData.mediaFiles) {
        if (media.file) {
          // New file to upload
          const uploadResult = await uploadFile(media.file, 'zymio_recipes', (progressEvent) => {
            if (progressEvent.total) {
              const fileProgress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
              // Calculate overall progress across all files
              // Assuming each file is an equal fraction of the total progress (up to 90%, last 10% for API call)
              const baseProgress = totalFiles > 0 ? (completedFiles / totalFiles) * 90 : 0;
              const currentFileContribution = totalFiles > 0 ? (fileProgress / 100) * (90 / totalFiles) : 0;
              setUploadProgress(Math.min(90, Math.round(baseProgress + currentFileContribution)));
            }
          });
          
          uploadedMedia.push({
            type: media.meta?.type === 'video' ? 'video' : 'image',
            url: uploadResult.url,
            publicId: uploadResult.public_id
          });
          completedFiles++;
        } else {
          // Already uploaded (e.g. edit mode)
          uploadedMedia.push({
            type: media.meta?.type === 'video' ? 'video' : 'image',
            url: media.preview,
            publicId: media.publicId
          });
        }
      }

      setUploadProgress(90);

      const finalImageUrl = uploadedMedia.length > 0 && uploadedMedia[0].type === 'image' 
        ? uploadedMedia[0].url 
        : recipeData.recipeImage || '';

      const payload = {
        title: recipeData.title,
        description: recipeData.description || '',
        ingredients: recipeData.ingredients.map(ing => {
          let parsedQty = 0;
          if (ing.quantity) {
            let s = String(ing.quantity).replace(',', '.').trim();
            if (s.includes('/')) {
              const parts = s.split(' ');
              if (parts.length === 2) {
                const whole = parseFloat(parts[0]);
                const frac = parts[1].split('/');
                parsedQty = whole + (parseFloat(frac[0]) / parseFloat(frac[1]));
              } else if (parts.length === 1) {
                const frac = parts[0].split('/');
                parsedQty = parseFloat(frac[0]) / parseFloat(frac[1]);
              }
            } else if (s.includes('-')) {
              const parts = s.split('-');
              parsedQty = parseFloat(parts[0]);
            } else {
              parsedQty = parseFloat(s);
            }
          }
          if (isNaN(parsedQty)) parsedQty = 0;

          return {
            ingredientName: ing.ingredientName,
            quantity: parsedQty,
            unit: ing.unit || 'unit'
          };
        }),
        steps: recipeData.steps.map(s => ({
          stepNumber: s.stepNumber,
          instruction: s.instruction
        })),
        cookTime: parseInt(String(recipeData.cookTime).replace(/\D/g, ''), 10) || 0,
        prepTime: parseInt(String(recipeData.prepTime).replace(/\D/g, ''), 10) || 0,
        servings: Number(recipeData.servings) || 1,
        visibility: recipeData.visibility || 'public',
        recipeImage: finalImageUrl,
        thought: recipeData.thought || '',
        media: uploadedMedia,
        primaryDiet: recipeData.primaryDiet || 'unclassified',
        dietaryTags: recipeData.dietaryTags || [],
        ...(Object.keys(recipeData.nutrition || {}).length > 0 && { nutrition: recipeData.nutrition })
      };

      if (id) {
        await updateRecipe(id, payload);
        toast.success('Recipe updated successfully!');
      } else {
        await createRecipe(payload);
        toast.success('Recipe shared successfully!');
      }

      setUploadProgress(100);
      
      // Give a small delay before clearing the state so the user sees 100%
      setTimeout(() => {
        setIsUploading(false);
        setActiveTask(null);
      }, 1500);

    } catch (err) {
      console.error('Upload failed:', err);
      setError(err.response?.data?.message || err.message || 'Failed to share recipe');
      setIsUploading(false);
      // We don't clear activeTask, so the user can click retry
    }
  };

  const startUpload = useCallback((recipeData, id = null) => {
    setActiveTask({ recipeData, id });
    processUpload(recipeData, id);
  }, []);

  const retryUpload = useCallback(() => {
    if (activeTask) {
      processUpload(activeTask.recipeData, activeTask.id);
    }
  }, [activeTask]);

  const clearUpload = useCallback(() => {
    setIsUploading(false);
    setError(null);
    setUploadProgress(0);
    setActiveTask(null);
  }, []);

  return (
    <UploadContext.Provider value={{
      isUploading,
      uploadProgress,
      error,
      startUpload,
      retryUpload,
      clearUpload,
      hasActiveTask: !!activeTask
    }}>
      {children}
    </UploadContext.Provider>
  );
};
