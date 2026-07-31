import React from "react";
import { Search } from "lucide-react";

export function SearchEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center animate-in fade-in">
      <div className="bg-surface rounded-full p-6 mb-6 shadow-sm border border-border/50">
        <Search className="w-12 h-12 text-text-secondary" />
      </div>
      <h3 className="text-xl font-bold text-text-primary mb-2">
        Search for people to follow
      </h3>
      <p className="text-text-secondary max-w-sm">
        Discover chefs, home cooks, and food enthusiasts on Zymio.
      </p>
    </div>
  );
}
