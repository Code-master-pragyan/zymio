import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "../../../utils/cn";

const sortOptions = [
  { id: "newest_saved", label: "Newest Saved" },
  { id: "oldest_saved", label: "Oldest Saved" },
  { id: "newest_recipe", label: "Newest Recipe" },
  { id: "oldest_recipe", label: "Oldest Recipe" }
];

export function SavedFilters({ currentSort, onSortChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedOption = sortOptions.find(opt => opt.id === currentSort) || sortOptions[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex justify-between items-center w-48 rounded-xl border border-border shadow-sm px-4 py-2.5 bg-surface text-sm font-medium text-text-primary hover:bg-gray-50 focus:outline-none transition-colors cursor-pointer"
        >
          {selectedOption.label}
          <ChevronDown className="-mr-1 ml-2 h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {isOpen && (
        <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-xl shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10 py-1 animate-in fade-in zoom-in-95 duration-100">
          <div className="py-1">
            {sortOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => {
                  onSortChange(option.id);
                  setIsOpen(false);
                }}
                className={cn(
                  "flex items-center justify-between w-full text-left px-4 py-2 text-sm cursor-pointer transition-colors",
                  currentSort === option.id 
                    ? "bg-primary/5 text-primary font-medium" 
                    : "text-text-primary hover:bg-gray-50"
                )}
              >
                {option.label}
                {currentSort === option.id && <Check className="w-4 h-4 text-primary" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
