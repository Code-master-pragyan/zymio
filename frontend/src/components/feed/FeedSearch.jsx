import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { SearchInput } from "../ui/SearchInput";
import { Badge } from "../ui/Badge";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "../ui/Button";
import { PRIMARY_DIET_OPTIONS, DIETARY_TAG_OPTIONS, getDietLabel } from "../../utils/dietary.constants";
import { useAuth } from "../../context/AuthContext";
import { updateProfile } from "../../api/profile";
import toast from "react-hot-toast";

const defaultChips = [
  "All",
  "Vegetarian",
  "Non-Vegetarian",
  "Vegan",
  "Gluten-Free"
];

export function FeedSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  
  const currentDiet = searchParams.get('diet') || '';
  const currentTagsStr = searchParams.get('tags') || '';
  const currentTags = currentTagsStr ? currentTagsStr.split(',') : [];
  const query = searchParams.get('q') || '';

  const handleSearch = (e) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams);
    if (query) newParams.set('q', query);
    else newParams.delete('q');
    setSearchParams(newParams);
  };

  const setFilter = (diet, tags = currentTags) => {
    const newParams = new URLSearchParams(searchParams);
    if (diet === 'all' || !diet) {
      newParams.delete('diet');
    } else {
      newParams.set('diet', diet);
    }
    
    if (tags.length > 0) {
      newParams.set('tags', tags.join(','));
    } else {
      newParams.delete('tags');
    }
    
    setSearchParams(newParams);
  };

  const handleChipClick = (chip) => {
    if (chip === 'All') {
      setFilter('', []);
      return;
    }
    
    const dietMatch = PRIMARY_DIET_OPTIONS.find(o => o.label === chip);
    if (dietMatch) {
      setFilter(dietMatch.value);
      return;
    }
    
    const tagMatch = DIETARY_TAG_OPTIONS.find(o => o.label === chip);
    if (tagMatch) {
      setFilter(currentDiet, [tagMatch.value]);
      return;
    }
  };

  const toggleTag = (tagValue) => {
    let newTags = [...currentTags];
    if (newTags.includes(tagValue)) {
      newTags = newTags.filter(t => t !== tagValue);
    } else {
      newTags.push(tagValue);
    }
    setFilter(currentDiet, newTags);
  };

  const clearAll = () => {
    setFilter('', []);
    setIsFiltersOpen(false);
  };

  const saveAsPreferences = async () => {
    try {
      await updateProfile({
        dietaryPreferences: {
          primaryDiets: currentDiet ? [currentDiet] : [],
          dietaryTags: currentTags
        }
      });
      toast.success("Saved as your default preferences!");
    } catch (error) {
      toast.error("Failed to save preferences.");
    }
  };

  // Determine active default chip for simple UI
  let activeDefaultChip = "All";
  if (currentDiet && currentTags.length === 0) {
    const d = PRIMARY_DIET_OPTIONS.find(o => o.value === currentDiet);
    if (d && defaultChips.includes(d.label)) activeDefaultChip = d.label;
  } else if (!currentDiet && currentTags.length === 1) {
    const t = DIETARY_TAG_OPTIONS.find(o => o.value === currentTags[0]);
    if (t && defaultChips.includes(t.label)) activeDefaultChip = t.label;
  }
  if (currentDiet || currentTags.length > 0) {
     if (activeDefaultChip === "All" && currentDiet === '' && currentTags.length === 0) activeDefaultChip = "All";
     else if (currentDiet !== '' || currentTags.length > 0) {
        // If complex filter is active that's not exactly one of the defaults, we won't highlight a default chip
        const isComplex = (currentDiet && currentTags.length > 0) || currentTags.length > 1;
        if (isComplex) activeDefaultChip = "";
     }
  }


  return (
    <div className="mb-8 flex flex-col gap-4">
      <form onSubmit={handleSearch} className="flex gap-2">
        <SearchInput
          placeholder="Search recipes, ingredients..."
          className="flex-1"
          value={query}
          onChange={(e) => {
            const newParams = new URLSearchParams(searchParams);
            if (e.target.value) newParams.set('q', e.target.value);
            else newParams.delete('q');
            setSearchParams(newParams);
          }}
        />
        <Button 
          type="button" 
          variant={(currentDiet || currentTags.length > 0) ? "primary" : "outline"} 
          size="icon" 
          className="h-12 w-12 rounded-full shrink-0 relative"
          onClick={() => setIsFiltersOpen(!isFiltersOpen)}
        >
          <SlidersHorizontal className="h-5 w-5" />
          {(currentDiet || currentTags.length > 0) && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] font-bold text-primary border border-primary">
              {(currentDiet ? 1 : 0) + currentTags.length}
            </span>
          )}
        </Button>
      </form>

      <div className="flex flex-wrap items-center gap-2">
        {defaultChips.map((chip, index) => (
          <Badge
            key={index}
            variant={activeDefaultChip === chip ? "default" : "outline"}
            onClick={() => handleChipClick(chip)}
            className="cursor-pointer hover:bg-primary hover:text-white hover:border-primary transition-colors text-sm px-3 py-1"
          >
            {chip}
          </Badge>
        ))}
      </div>

      {isFiltersOpen && (
        <div className="bg-surface border border-border rounded-xl p-6 shadow-sm mt-2 relative animate-in fade-in slide-in-from-top-2">
          <button 
            onClick={() => setIsFiltersOpen(false)}
            className="absolute top-4 right-4 text-text-secondary hover:text-text-primary cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          
          <h3 className="font-bold text-lg mb-4 text-text-primary">Dietary Filters</h3>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-text-secondary mb-3">Diet Type</h4>
              <div className="flex flex-wrap gap-2">
                {PRIMARY_DIET_OPTIONS.map(option => (
                  <Badge
                    key={option.value}
                    variant={currentDiet === option.value ? "default" : "outline"}
                    onClick={() => setFilter(currentDiet === option.value ? '' : option.value, currentTags)}
                    className="cursor-pointer"
                  >
                    {option.label}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-text-secondary mb-3">Dietary Preferences</h4>
              <div className="flex flex-wrap gap-2">
                {DIETARY_TAG_OPTIONS.map(option => (
                  <Badge
                    key={option.value}
                    variant={currentTags.includes(option.value) ? "default" : "outline"}
                    onClick={() => toggleTag(option.value)}
                    className="cursor-pointer"
                  >
                    {option.label}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border">
              <Button variant="ghost" onClick={clearAll} className="text-text-secondary">
                Clear Filters
              </Button>
              <div className="flex gap-2">
                {isAuthenticated && (
                  <Button variant="outline" onClick={saveAsPreferences}>
                    Save as preferences
                  </Button>
                )}
                <Button variant="primary" onClick={() => setIsFiltersOpen(false)}>
                  Apply
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
