import React from "react";
import { cn } from "../../utils/cn";
import { Search } from "lucide-react";

export const SearchInput = React.forwardRef(
  ({ className, placeholder = "Search...", ...props }, ref) => {
    return (
      <div className={cn("relative flex items-center", className)}>
        <Search className="absolute left-3 h-5 w-5 text-text-secondary" />
        <input
          ref={ref}
          type="text"
          placeholder={placeholder}
          className={cn(
            "flex h-12 w-full rounded-full border border-border bg-white pl-10 pr-4 py-2 text-sm text-text-primary outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);
SearchInput.displayName = "SearchInput";
