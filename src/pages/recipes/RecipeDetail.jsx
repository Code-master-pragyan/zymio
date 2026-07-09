import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Flame,
  Users,
  Star,
  ChefHat,
  Heart,
  Bookmark,
  Share2,
  Printer,
  Check,
  Play,
  CircleDot,
} from "lucide-react";
import { cn } from "../../utils/cn";
import { mockRecipes } from "../../data/mockRecipes";

const categoryColorMap = {
  veg: { bg: "bg-emerald-500", text: "text-emerald-600", light: "bg-emerald-50" },
  nonveg: { bg: "bg-red-500", text: "text-red-600", light: "bg-red-50" },
  vegan: { bg: "bg-green-600", text: "text-green-600", light: "bg-green-50" },
  others: { bg: "bg-violet-500", text: "text-violet-600", light: "bg-violet-50" },
};

const categoryLabelMap = {
  veg: "Vegetarian",
  nonveg: "Non-Veg",
  vegan: "Vegan",
  others: "Other",
};

export function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [activeTab, setActiveTab] = useState("ingredients");
  const [imageLoaded, setImageLoaded] = useState(false);

  const recipe = mockRecipes.find((r) => r.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (!recipe) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mb-6 mx-auto">
            <ChefHat className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-xl font-bold text-text-primary mb-2">
            Recipe not found
          </h2>
          <p className="text-sm text-text-secondary mb-6">
            The recipe you're looking for doesn't exist or has been removed.
          </p>
          <button
            onClick={() => navigate("/recipes")}
            className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-6 py-2.5 text-sm font-medium hover:bg-primary-hover transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Recipes
          </button>
        </div>
      </div>
    );
  }

  const toggleStep = (stepNum) => {
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(stepNum)) next.delete(stepNum);
      else next.add(stepNum);
      return next;
    });
  };

  const catColors = categoryColorMap[recipe.category];
  const progress = recipe.steps
    ? Math.round((completedSteps.size / recipe.steps.length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-bg-base pb-20">
      {/* Floating Back Button */}
      <button
        onClick={() => navigate("/recipes")}
        className="fixed top-20 left-4 sm:left-8 z-40 flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md border border-border shadow-lg px-4 py-2 text-sm font-medium text-text-primary hover:bg-white hover:shadow-xl transition-all cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        <span className="hidden sm:inline">Back</span>
      </button>

      {/* Hero Image */}
      <div className="relative w-full h-[40vh] sm:h-[50vh] lg:h-[55vh] overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.title}
          onLoad={() => setImageLoaded(true)}
          className={cn(
            "w-full h-full object-cover transition-all duration-700",
            imageLoaded ? "scale-100 opacity-100" : "scale-105 opacity-0"
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Floating Action Buttons */}
        <div className="absolute top-4 right-4 sm:right-8 flex items-center gap-2">
          <button
            onClick={() => setLiked(!liked)}
            className={cn(
              "p-2.5 rounded-full backdrop-blur-md border transition-all cursor-pointer",
              liked
                ? "bg-red-500 border-red-500 text-white"
                : "bg-white/20 border-white/30 text-white hover:bg-white/30"
            )}
          >
            <Heart className={cn("h-5 w-5", liked && "fill-current")} />
          </button>
          <button
            onClick={() => setSaved(!saved)}
            className={cn(
              "p-2.5 rounded-full backdrop-blur-md border transition-all cursor-pointer",
              saved
                ? "bg-primary border-primary text-white"
                : "bg-white/20 border-white/30 text-white hover:bg-white/30"
            )}
          >
            <Bookmark className={cn("h-5 w-5", saved && "fill-current")} />
          </button>
          <button className="p-2.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30 transition-all cursor-pointer">
            <Share2 className="h-5 w-5" />
          </button>
        </div>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div className="max-w-4xl mx-auto">
            {/* Category Badge */}
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white mb-3",
                catColors.bg
              )}
            >
              {categoryLabelMap[recipe.category]}
            </span>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-3">
              {recipe.title}
            </h1>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
              {recipe.description}
            </p>

            {/* Meta Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-4">
              <div className="flex items-center gap-1.5 text-white/90">
                <Clock className="h-4 w-4" />
                <span className="text-sm font-medium">{recipe.cookTime}</span>
              </div>
              <div className="flex items-center gap-1.5 text-white/90">
                <Flame className="h-4 w-4" />
                <span className="text-sm font-medium">{recipe.calories}</span>
              </div>
              <div className="flex items-center gap-1.5 text-white/90">
                <Users className="h-4 w-4" />
                <span className="text-sm font-medium">
                  {recipe.servings} servings
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-400">
                <Star className="h-4 w-4 fill-amber-400" />
                <span className="text-sm font-semibold text-white">
                  {recipe.rating}
                </span>
                <span className="text-xs text-white/60">
                  ({recipe.reviewCount} reviews)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 -mt-6">
        {/* Quick Info Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            {
              icon: Clock,
              label: "Prep Time",
              value: recipe.prepTime,
              color: "text-blue-500",
              bg: "bg-blue-50",
            },
            {
              icon: Clock,
              label: "Cook Time",
              value: recipe.cookTime,
              color: "text-orange-500",
              bg: "bg-orange-50",
            },
            {
              icon: ChefHat,
              label: "Difficulty",
              value: recipe.difficulty,
              color: "text-purple-500",
              bg: "bg-purple-50",
            },
            {
              icon: Flame,
              label: "Cuisine",
              value: recipe.cuisine,
              color: "text-red-500",
              bg: "bg-red-50",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-border p-4 text-center hover:shadow-md transition-shadow"
            >
              <div
                className={cn(
                  "w-10 h-10 rounded-xl mx-auto mb-2 flex items-center justify-center",
                  item.bg
                )}
              >
                <item.icon className={cn("h-5 w-5", item.color)} />
              </div>
              <p className="text-[11px] text-text-secondary font-medium uppercase tracking-wider">
                {item.label}
              </p>
              <p className="text-sm font-bold text-text-primary mt-0.5">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Creator Bar */}
        <div className="bg-white rounded-2xl border border-border p-4 sm:p-5 mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={recipe.creator.avatar}
              alt={recipe.creator.name}
              className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/20"
            />
            <div>
              <p className="text-sm font-bold text-text-primary">
                {recipe.creator.name}
              </p>
              <p className="text-xs text-text-secondary">Recipe Creator</p>
            </div>
          </div>
          <button className="rounded-full bg-primary/10 text-primary px-4 py-2 text-sm font-medium hover:bg-primary/20 transition-colors cursor-pointer">
            Follow
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-1 mb-6 bg-white rounded-xl border border-border p-1">
          {["ingredients", "steps"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer capitalize",
                activeTab === tab
                  ? "bg-primary text-white shadow-md shadow-primary/25"
                  : "text-text-secondary hover:text-text-primary hover:bg-gray-50"
              )}
            >
              {tab === "ingredients"
                ? `Ingredients (${recipe.ingredients?.length || 0})`
                : `Steps (${recipe.steps?.length || 0})`}
            </button>
          ))}
        </div>

        {/* Ingredients Panel */}
        {activeTab === "ingredients" && (
          <div className="bg-white rounded-2xl border border-border p-5 sm:p-7 mb-8 animate-in fade-in duration-300">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-text-primary flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <ChefHat className="h-4 w-4 text-primary" />
                </div>
                Ingredients
              </h2>
              <span className="text-xs font-medium text-text-secondary bg-bg-base rounded-full px-3 py-1">
                {recipe.servings} servings
              </span>
            </div>

            <ul className="space-y-0">
              {recipe.ingredients?.map((ing, i) => (
                <li
                  key={i}
                  className={cn(
                    "flex items-center justify-between py-3 group",
                    i < recipe.ingredients.length - 1 &&
                      "border-b border-border/50"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <CircleDot className="h-3.5 w-3.5 text-primary/60 shrink-0" />
                    <span className="text-sm text-text-primary">
                      {ing.item}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-text-primary bg-bg-base rounded-lg px-2.5 py-1">
                    {ing.quantity}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Steps Panel */}
        {activeTab === "steps" && (
          <div className="space-y-4 mb-8 animate-in fade-in duration-300">
            {/* Progress Bar */}
            {recipe.steps && recipe.steps.length > 0 && (
              <div className="bg-white rounded-2xl border border-border p-5 mb-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-text-primary">
                    Cooking Progress
                  </span>
                  <span className="text-sm font-bold text-primary">
                    {progress}%
                  </span>
                </div>
                <div className="h-2 bg-bg-base rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-orange-400 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-text-secondary mt-2">
                  {completedSteps.size} of {recipe.steps.length} steps completed
                </p>
              </div>
            )}

            {recipe.steps?.map((step, i) => {
              const isCompleted = completedSteps.has(step.step);
              return (
                <div
                  key={step.step}
                  onClick={() => toggleStep(step.step)}
                  className={cn(
                    "bg-white rounded-2xl border p-5 sm:p-6 cursor-pointer transition-all duration-300 group",
                    isCompleted
                      ? "border-emerald-200 bg-emerald-50/30"
                      : "border-border hover:border-primary/30 hover:shadow-md"
                  )}
                >
                  <div className="flex gap-4">
                    {/* Step Number */}
                    <div
                      className={cn(
                        "shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-300",
                        isCompleted
                          ? "bg-emerald-500 text-white"
                          : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"
                      )}
                    >
                      {isCompleted ? (
                        <Check className="h-5 w-5" />
                      ) : (
                        step.step
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3
                        className={cn(
                          "text-[15px] font-bold mb-1.5 transition-colors",
                          isCompleted
                            ? "text-emerald-700 line-through"
                            : "text-text-primary"
                        )}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={cn(
                          "text-sm leading-relaxed transition-colors",
                          isCompleted
                            ? "text-emerald-600/70"
                            : "text-text-secondary"
                        )}
                      >
                        {step.instruction}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Tags */}
        <div className="bg-white rounded-2xl border border-border p-5 mb-8">
          <h3 className="text-sm font-bold text-text-primary mb-3">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {recipe.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-bg-base border border-border px-3 py-1.5 text-xs font-medium text-text-secondary hover:text-primary hover:border-primary/30 transition-colors cursor-pointer"
              >
                #{tag}
              </span>
            ))}
            <span className="rounded-full bg-bg-base border border-border px-3 py-1.5 text-xs font-medium text-text-secondary">
              #{recipe.cuisine}
            </span>
            <span className="rounded-full bg-bg-base border border-border px-3 py-1.5 text-xs font-medium text-text-secondary">
              #{recipe.difficulty}
            </span>
          </div>
        </div>

        {/* Print Button */}
        <div className="text-center">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-white border border-border px-6 py-2.5 text-sm font-medium text-text-primary hover:bg-gray-50 hover:shadow-md transition-all cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Print Recipe
          </button>
        </div>
      </div>
    </div>
  );
}
