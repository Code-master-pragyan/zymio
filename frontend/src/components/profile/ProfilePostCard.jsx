import React, { useState } from "react";
import { Heart, MessageCircle, MoreVertical, Trash2, Play, Copy } from "lucide-react";
import toast from "react-hot-toast";

export function ProfilePostCard({ recipe, isOwner, onDeleteSuccess, onClick }) {
  const [showMenu, setShowMenu] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const handleClick = (e) => {
    if (e.target.closest('.menu-container') || showDeleteModal) return;
    if (onClick) onClick();
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    setIsDeleting(true);
    try {
      const { deleteRecipe } = await import('../../api/recipe');
      await deleteRecipe(recipe._id);
      toast.success('Recipe deleted successfully');
      setShowDeleteModal(false);
      if (onDeleteSuccess) onDeleteSuccess(recipe._id);
    } catch (error) {
      toast.error('Failed to delete recipe');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div 
        onClick={handleClick}
        className="group relative aspect-square w-full cursor-pointer overflow-hidden bg-surface rounded-sm"
      >
        {recipe.media && recipe.media.length > 0 ? (
          recipe.media[0].type === 'video' ? (
            <div className="relative w-full h-full">
              <video src={recipe.media[0].url} className="h-full w-full object-cover" preload="metadata" muted />
              <div className="absolute top-2 right-2"><Play className="w-4 h-4 text-white fill-white drop-shadow-md" /></div>
            </div>
          ) : (
            <div className="relative w-full h-full">
              <img src={recipe.media[0].url} alt={recipe.title} className="h-full w-full object-cover" loading="lazy" />
              {recipe.media.length > 1 && <div className="absolute top-2 right-2"><Copy className="w-4 h-4 text-white drop-shadow-md" /></div>}
            </div>
          )
        ) : recipe.recipeImage ? (
          <img
            src={recipe.recipeImage}
            alt={recipe.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center p-4">
            <span className="text-xs text-text-secondary text-center truncate">{recipe.title}</span>
          </div>
        )}
        
        {/* Desktop Hover Overlay */}
        <div className="absolute inset-0 hidden sm:flex items-center justify-center gap-6 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex items-center gap-2 text-white font-semibold">
            <Heart className="h-6 w-6 fill-white" />
            <span>{recipe.likesCount || 0}</span>
          </div>
          <div className="flex items-center gap-2 text-white font-semibold">
            <MessageCircle className="h-6 w-6 fill-white" />
            <span>{recipe.commentsCount || 0}</span>
          </div>
        </div>
        
        {/* Visibility Badge */}
        {recipe.visibility !== 'public' && (
          <div className="absolute top-2 left-2 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded">
            {recipe.visibility}
          </div>
        )}

        {/* 3-Dot Menu for Owner */}
        {isOwner && (
          <div 
            className={`menu-container absolute top-2 right-2 transition-opacity z-10 ${showMenu ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
          >
            <button className="p-1.5 bg-black/60 rounded-full text-white hover:bg-black/80 cursor-pointer">
              <MoreVertical className="w-4 h-4" />
            </button>
            
            {showMenu && (
              <div className="absolute right-0 mt-1 w-32 bg-white rounded-md shadow-lg py-1 border border-border">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowMenu(false);
                    setShowDeleteModal(true);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            e.stopPropagation();
            if (!isDeleting) setShowDeleteModal(false);
          }}
        >
          <div 
            className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-xl animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-text-primary mb-2 text-center">Delete Recipe?</h3>
            <p className="text-sm text-text-secondary text-center mb-6">
              Are you sure you want to delete this recipe? This action cannot be undone.
            </p>
            <div className="flex flex-col gap-2 border-t border-border pt-4">
              <button 
                onClick={handleDelete}
                disabled={isDeleting}
                className="w-full py-3 text-red-500 font-bold hover:bg-red-50 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isDeleting && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-500"></div>}
                Yes, Delete
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDeleteModal(false);
                }}
                disabled={isDeleting}
                className="w-full py-3 text-text-primary hover:bg-gray-50 rounded-lg transition-colors font-medium cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
