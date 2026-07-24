import React, { useState } from 'react';
import { Crop, RotateCw, LayoutGrid } from 'lucide-react';
import { MediaPreviewer } from './MediaPreviewer';
import { getCroppedImage } from '../../../utils/cropImage';
import toast from 'react-hot-toast';

export function EditMediaStep({ recipeData, setRecipeData }) {
  const [activeTab, setActiveTab] = useState('crop');
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);

  const mainMedia = recipeData.mediaFiles[selectedMediaIndex];

  const handleCrop = async (ratioStr, ratioValue) => {
    if (!mainMedia || mainMedia.meta?.type === 'video') {
      toast.error("Cannot crop video files.");
      return;
    }
    
    try {
      if (ratioStr === 'Original') {
        const newMedia = [...recipeData.mediaFiles];
        if (newMedia[selectedMediaIndex].preview !== newMedia[selectedMediaIndex].originalPreview) {
          URL.revokeObjectURL(newMedia[selectedMediaIndex].preview);
        }
        newMedia[selectedMediaIndex] = {
          ...mainMedia,
          file: mainMedia.originalFile,
          preview: mainMedia.originalPreview
        };
        setRecipeData(prev => ({ ...prev, mediaFiles: newMedia }));
        return;
      }
      
      const loadingToast = toast.loading("Applying crop...");
      const cropped = await getCroppedImage(mainMedia.originalPreview, ratioValue);
      
      const newMedia = [...recipeData.mediaFiles];
      if (newMedia[selectedMediaIndex].preview !== newMedia[selectedMediaIndex].originalPreview) {
        URL.revokeObjectURL(newMedia[selectedMediaIndex].preview);
      }
      newMedia[selectedMediaIndex] = {
        ...mainMedia,
        file: cropped.file,
        preview: cropped.preview
      };
      setRecipeData(prev => ({ ...prev, mediaFiles: newMedia }));
      
      toast.success("Crop applied", { id: loadingToast });
    } catch (err) {
      console.error(err);
      toast.dismiss();
      toast.error("Failed to crop image");
    }
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row h-full min-h-0">
      {/* Left side: Main Preview */}
      <div className="flex-1 bg-gray-50 flex flex-col border-b md:border-b-0 md:border-r border-border min-h-[300px]">
        {mainMedia ? (
          <MediaPreviewer media={mainMedia} />
        ) : (
          <div className="flex-1 flex items-center justify-center text-text-secondary">No media selected</div>
        )}
      </div>

      {/* Right side: Tools */}
      <div className="w-full md:w-80 flex flex-col bg-white shrink-0">
        
        {/* Tabs */}
        <div className="flex border-b border-border">
          <button 
            onClick={() => setActiveTab('crop')}
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer flex items-center justify-center gap-2
              ${activeTab === 'crop' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-text-primary'}`}
          >
            <Crop className="w-4 h-4" />
            Crop
          </button>
          <button 
            onClick={() => setActiveTab('rotate')}
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer flex items-center justify-center gap-2
              ${activeTab === 'rotate' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-text-primary'}`}
          >
            <RotateCw className="w-4 h-4" />
            Rotate
          </button>
        </div>

        {/* Tools Content */}
        <div className="flex-1 p-4 overflow-y-auto">
          {activeTab === 'crop' && (
            <div className="space-y-4">
              <p className="text-sm text-text-secondary">Choose an aspect ratio to crop your image.</p>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => handleCrop('Original')} className="py-2 border border-border rounded-md text-sm hover:bg-gray-50 cursor-pointer">Original</button>
                <button onClick={() => handleCrop('1:1', 1)} className="py-2 border border-border rounded-md text-sm hover:bg-gray-50 cursor-pointer">1:1</button>
                <button onClick={() => handleCrop('4:5', 4/5)} className="py-2 border border-border rounded-md text-sm hover:bg-gray-50 cursor-pointer">4:5</button>
                <button onClick={() => handleCrop('16:9', 16/9)} className="py-2 border border-border rounded-md text-sm hover:bg-gray-50 cursor-pointer">16:9</button>
              </div>
            </div>
          )}
          
          {activeTab === 'rotate' && (
            <div className="space-y-4">
               <p className="text-sm text-text-secondary">Rotation tools will appear here.</p>
               <button className="w-full py-2 border border-border rounded-md text-sm hover:bg-gray-50 flex items-center justify-center gap-2 cursor-pointer">
                 <RotateCw className="w-4 h-4" /> Rotate 90°
               </button>
            </div>
          )}
        </div>

        {/* Media Selection Strip */}
        <div className="p-4 border-t border-border bg-gray-50">
          <p className="text-xs font-semibold text-text-secondary mb-2 uppercase tracking-wider flex items-center gap-1">
            <LayoutGrid className="w-3 h-3" /> Media Sequence
          </p>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {recipeData.mediaFiles.map((media, index) => (
              <button
                key={index}
                onClick={() => setSelectedMediaIndex(index)}
                className={`w-16 h-16 shrink-0 rounded-md overflow-hidden border-2 transition-colors cursor-pointer
                  ${selectedMediaIndex === index ? 'border-primary' : 'border-transparent'}`}
              >
                {media.meta?.type === 'video' ? (
                  <video src={media.preview} className="w-full h-full object-cover" />
                ) : (
                  <img src={media.preview} alt={`thumb ${index}`} className="w-full h-full object-cover" />
                )}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
