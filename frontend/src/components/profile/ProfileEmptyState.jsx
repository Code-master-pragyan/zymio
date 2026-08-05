import React from "react";
import { UtensilsCrossed } from "lucide-react";
import { Button } from "../ui/Button";

export function ProfileEmptyState({ isOwner }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center mt-8">
      <div className="bg-surface rounded-full p-6 mb-6 shadow-sm border border-border/50">
        <UtensilsCrossed className="w-12 h-12 text-text-secondary" />
      </div>
      <h3 className="text-xl font-bold text-text-primary mb-2">
        {isOwner ? "No recipes shared yet" : "No recipes yet"}
      </h3>
      <p className="text-text-secondary max-w-sm mb-8">
        {isOwner 
          ? "Start sharing your cooking creations with the Zymio community."
          : "This user hasn't shared any cooking creations yet."}
      </p>
      {isOwner && (
        <Button variant="primary">
          Post Your First Recipe
        </Button>
      )}
    </div>
  );
}
