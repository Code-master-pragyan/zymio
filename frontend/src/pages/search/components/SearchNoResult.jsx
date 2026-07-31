import React from "react";
import { UserX } from "lucide-react";

export function SearchNoResult({ query }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center animate-in fade-in">
      <div className="bg-surface rounded-full p-6 mb-6 shadow-sm border border-border/50">
        <UserX className="w-12 h-12 text-text-secondary" />
      </div>
      <h3 className="text-xl font-bold text-text-primary mb-2">
        No users found
      </h3>
      <p className="text-text-secondary max-w-sm">
        No results for "<span className="font-medium text-text-primary">{query}</span>". Try a different name or username.
      </p>
    </div>
  );
}
