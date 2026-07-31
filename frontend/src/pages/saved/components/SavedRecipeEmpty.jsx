import React from "react";
import { Bookmark, Search } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { useNavigate } from "react-router-dom";

export function SavedRecipeEmpty() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="bg-orange-50 w-24 h-24 rounded-full flex items-center justify-center mb-6 shadow-inner">
        <Bookmark className="w-12 h-12 text-primary opacity-80" />
      </div>
      
      <h2 className="text-2xl font-bold text-text-primary mb-3">
        No saved recipes yet
      </h2>
      
      <p className="text-text-secondary max-w-sm mb-8 leading-relaxed">
        Save recipes you love to easily find them later. Your collection is completely private.
      </p>
      
      <Button 
        onClick={() => navigate('/')} 
        size="lg"
        className="font-semibold px-8 shadow-sm hover:shadow-md transition-all"
      >
        <Search className="w-5 h-5 mr-2" />
        Explore Recipes
      </Button>
    </div>
  );
}
