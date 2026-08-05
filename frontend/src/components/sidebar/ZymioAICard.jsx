import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function ZymioAICard() {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate('/ask-zymio')}
      className="flex flex-col rounded-xl border border-primary/20 bg-gradient-to-b from-orange-50/50 to-surface p-5 shadow-sm relative overflow-hidden shrink-0 cursor-pointer hover:shadow-md transition-shadow group"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
        <Sparkles className="h-24 w-24 text-primary" />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Sparkles className="h-4 w-4" />
            </div>
            <h3 className="font-bold text-text-primary">Ask Zymio AI</h3>
          </div>
          <ArrowRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 group-hover:-translate-x-1 transition-all" />
        </div>
        
        <p className="text-sm text-text-secondary leading-relaxed">
          Need recipe inspiration or have ingredients to use up? Discover what you can cook with what you have.
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-hover w-fit">
          <Sparkles className="h-3 w-3" />
          Find Recipes
        </div>
      </div>
    </div>
  );
}
