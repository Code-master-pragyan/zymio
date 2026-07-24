import React from "react";
import { Sparkles, Send } from "lucide-react";
import { Button } from "../ui/Button";

const suggestions = [
  "Quick dinner idea",
  "Use my ingredients",
  "Healthy breakfast",
];

export function ZymioAICard() {
  return (
    <div className="flex flex-col rounded-xl border border-primary/20 bg-gradient-to-b from-orange-50/50 to-surface p-5 shadow-sm relative overflow-hidden shrink-0">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles className="h-24 w-24 text-primary" />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Sparkles className="h-4 w-4" />
          </div>
          <h3 className="font-bold text-text-primary">Ask Zymio AI</h3>
        </div>
        
        <p className="text-sm text-text-secondary mb-4 leading-relaxed">
          Need recipe inspiration or have ingredients to use up? Ask our AI assistant.
        </p>

        <div className="relative flex items-center mb-4">
          <input
            type="text"
            placeholder="What can I cook with what I have?"
            className="flex h-10 w-full rounded-lg border border-border bg-white pl-3 pr-10 text-sm outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
          />
          <button className="absolute right-2 flex h-6 w-6 items-center justify-center rounded-md bg-primary text-white hover:bg-primary-hover transition-colors cursor-pointer">
            <Send className="h-3 w-3" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              className="rounded-full border border-primary/20 bg-white px-2.5 py-1 text-xs text-primary hover:bg-primary hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
