import React, { useRef } from 'react';
import { ImagePlus } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { analyzeMedia } from '../../../utils/analyzeMedia';
import { MediaPreviewer } from './MediaPreviewer';
import { MediaStrip } from './MediaStrip';

export function SelectMediaStep({ recipeData, setRecipeData }) {
  const fileInputRef = useRef(null);

  const [activeIndex, setActiveIndex] = React.useState(0);

  const handleFileSelect = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    // Create object URLs and analyze for metadata
    const newMediaPromises = files.map(async (file) => {
      const preview = URL.createObjectURL(file);
      try {
        const meta = await analyzeMedia(file, preview);
        return { file, preview, originalFile: file, originalPreview: preview, meta };
      } catch (err) {
        console.error("Failed to analyze media", err);
        return { file, preview, originalFile: file, originalPreview: preview, meta: { type: (file.type.startsWith('video/') || file.name.match(/\.(mp4|mov|webm|avi|mkv)$/i)) ? 'video' : 'image' } };
      }
    });

    const newMedia = await Promise.all(newMediaPromises);

    setRecipeData(prev => {
      const updatedMedia = [...prev.mediaFiles, ...newMedia];
      if (prev.mediaFiles.length === 0 && updatedMedia.length > 0) {
        setActiveIndex(0);
      }
      return { ...prev, mediaFiles: updatedMedia };
    });
    
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeMedia = (index) => {
    setRecipeData(prev => {
      const newMedia = [...prev.mediaFiles];
      URL.revokeObjectURL(newMedia[index].preview);
      newMedia.splice(index, 1);
      return { ...prev, mediaFiles: newMedia };
    });
    if (activeIndex >= index && activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    }
  };

  const handleReorder = (fromIndex, toIndex) => {
    setRecipeData(prev => {
      const newMedia = [...prev.mediaFiles];
      const [movedItem] = newMedia.splice(fromIndex, 1);
      newMedia.splice(toIndex, 0, movedItem);
      return { ...prev, mediaFiles: newMedia };
    });
    
    // Update active index to follow the moved item if it was active
    if (activeIndex === fromIndex) {
      setActiveIndex(toIndex);
    } else if (activeIndex > fromIndex && activeIndex <= toIndex) {
      setActiveIndex(activeIndex - 1);
    } else if (activeIndex < fromIndex && activeIndex >= toIndex) {
      setActiveIndex(activeIndex + 1);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 min-h-0">
      {recipeData.mediaFiles.length === 0 ? (
        <div className="flex flex-col items-center max-w-sm text-center">
          <div className="mb-4 text-text-primary">
            <ImagePlus className="w-20 h-20 mx-auto opacity-80" strokeWidth={1} />
          </div>
          <h3 className="text-xl font-medium text-text-primary mb-2">Upload photos and videos</h3>
          <p className="text-sm text-text-secondary mb-6">
            Drag and drop or select files from your computer to get started with your recipe.
          </p>
          <Button variant="primary" onClick={() => fileInputRef.current?.click()}>
            Select from computer
          </Button>
        </div>
      ) : (
        <div className="w-full h-full flex flex-col bg-white">
          {/* Top: Main Adaptive Preview */}
          <div className="flex-1 min-h-0 bg-gray-100 flex items-center justify-center overflow-hidden border-b border-border">
            <MediaPreviewer media={recipeData.mediaFiles[activeIndex]} />
          </div>

          {/* Bottom: Media Strip for Reordering and Management */}
          <MediaStrip
            mediaFiles={recipeData.mediaFiles}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
            onRemove={removeMedia}
            onReorder={handleReorder}
            onAddMore={handleFileSelect}
          />
        </div>
      )}

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        className="hidden"
        multiple
        accept="image/*,video/*"
      />
    </div>
  );
}
