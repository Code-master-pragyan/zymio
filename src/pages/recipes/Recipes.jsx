import React, { useState, useMemo } from "react";
import {
  Search,
  SlidersHorizontal,
  ChefHat,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "../../utils/cn";
import { RecipeCard } from "../../components/recipe/RecipeCard";
import { mockRecipes, recipeCategories } from "../../data/mockRecipes";

export function Recipes() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [showFilters, setShowFilters] = useState(false);

  const filteredRecipes = useMemo(() => {
    let result = [...mockRecipes];

    // Category filter
    if (activeCategory !== "all") {
      result = result.filter((r) => r.category === activeCategory);
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.cuisine.toLowerCase().includes(q) ||
          r.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    // Sort
    switch (sortBy) {
      case "popular":
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "quick":
        result.sort(
          (a, b) => parseInt(a.cookTime) - parseInt(b.cookTime)
        );
        break;
      default:
        break;
    }

    return result;
  }, [searchQuery, activeCategory, sortBy]);

  const clearFilters = () => {
    setSearchQuery("");
    setActiveCategory("all");
    setSortBy("popular");
  };

  const hasActiveFilters =
    searchQuery.trim() || activeCategory !== "all" || sortBy !== "popular";

  return (
    <div className="min-h-screen bg-bg-base">
      {/* Hero / Header Section */}
      <div className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-orange-100/30" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-6">
          {/* Page Title */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight">
              Explore{" "}
              <span className="bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">
                Recipes
              </span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-text-secondary max-w-xl mx-auto">
              Browse thousands of recipes from passionate home chefs around the
              world. Filter by diet, cuisine, or search for your next meal.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-6">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-orange-400/20 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition-opacity duration-300" />
              <div className="relative flex items-center bg-white rounded-2xl border border-border shadow-sm group-focus-within:border-primary/40 group-focus-within:shadow-[0_0_0_4px_rgba(255,159,28,0.08)] transition-all duration-300">
                <Search className="absolute left-4 h-5 w-5 text-text-secondary group-focus-within:text-primary transition-colors" />
                <input
                  id="recipe-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search recipes, cuisines, ingredients..."
                  className="w-full h-13 pl-12 pr-12 bg-transparent text-sm text-text-primary placeholder:text-text-secondary/60 outline-none rounded-2xl"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-14 p-1 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4 text-text-secondary" />
                  </button>
                )}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={cn(
                    "absolute right-3 p-2 rounded-xl transition-all duration-200 cursor-pointer",
                    showFilters
                      ? "bg-primary text-white shadow-md shadow-primary/30"
                      : "bg-gray-100 text-text-secondary hover:bg-gray-200"
                  )}
                >
                  <SlidersHorizontal className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex justify-center gap-2 flex-wrap mb-4">
            {recipeCategories.map((cat) => (
              <button
                key={cat.id}
                id={`filter-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 cursor-pointer",
                  "border",
                  activeCategory === cat.id
                    ? "bg-primary text-white border-primary shadow-md shadow-primary/25 scale-105"
                    : "bg-white text-text-secondary border-border hover:border-primary/30 hover:text-primary hover:bg-primary/5"
                )}
              >
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Sort + Active Filter Row */}
          {showFilters && (
            <div className="max-w-2xl mx-auto mt-4 flex items-center justify-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <span className="text-xs font-medium text-text-secondary">
                Sort by:
              </span>
              {[
                { value: "popular", label: "Most Popular" },
                { value: "rating", label: "Top Rated" },
                { value: "quick", label: "Quickest" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setSortBy(opt.value)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer",
                    sortBy === opt.value
                      ? "bg-text-primary text-white"
                      : "bg-white text-text-secondary border border-border hover:border-text-primary/30"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Results Bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-text-secondary">
            <span className="font-semibold text-text-primary">
              {filteredRecipes.length}
            </span>{" "}
            {filteredRecipes.length === 1 ? "recipe" : "recipes"} found
            {activeCategory !== "all" && (
              <span>
                {" "}
                in{" "}
                <span className="font-medium text-primary">
                  {
                    recipeCategories.find((c) => c.id === activeCategory)
                      ?.label
                  }
                </span>
              </span>
            )}
          </p>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-xs font-medium text-primary hover:text-primary-hover transition-colors cursor-pointer flex items-center gap-1"
            >
              <X className="h-3 w-3" />
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Recipe Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredRecipes.map((recipe, i) => (
              <div
                key={recipe.id}
                className="animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${i * 60}ms`, animationFillMode: "both" }}
              >
                <RecipeCard recipe={recipe} />
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mb-6">
              <ChefHat className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-text-primary mb-2">
              No recipes found
            </h3>
            <p className="text-sm text-text-secondary max-w-sm mb-6">
              We couldn't find any recipes matching your search. Try adjusting
              your filters or search terms.
            </p>
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-6 py-2.5 text-sm font-medium hover:bg-primary-hover transition-colors cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              Show all recipes
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
