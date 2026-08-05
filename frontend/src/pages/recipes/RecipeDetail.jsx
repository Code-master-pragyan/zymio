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
  CircleDot,
} from "lucide-react";
import { cn } from "../../utils/cn";
import { getDietLabel } from "../../utils/dietary.constants";
import { decimalToFraction } from "../../utils/formatters";
import { getRecipe } from "../../api/recipe";
import { toggleLike } from "../../api/like";
import { toggleSaveRecipe } from "../../api/saved";
import { ShareModal } from "../../components/share/ShareModal";
import { NutritionDetails } from "../../components/nutrition/NutritionDetails";

export function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [activeTab, setActiveTab] = useState("ingredients");
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getRecipe(id);
        setRecipe(data);
        setLiked(data.isLiked || false);
        setSaved(data.isSaved || false);
        setLikesCount(data.likesCount || 0);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load recipe");
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const handleLike = async () => {
    try {
      const res = await toggleLike(id);
      setLiked(res.liked);
      setLikesCount((prev) => (res.liked ? prev + 1 : prev - 1));
    } catch (e) {
      console.error("Like error:", e);
    }
  };

  const handleSave = async () => {
    try {
      const res = await toggleSaveRecipe(id);
      setSaved(res.saved);
    } catch (e) {
      console.error("Save error:", e);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary/30 border-t-primary" />
          <p className="text-sm text-text-secondary font-medium">Loading recipe...</p>
        </div>
      </div>
    );
  }

  // Error / Not found
  if (error || !recipe) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mb-6 mx-auto">
            <ChefHat className="h-10 w-10 text-primary" />
          </div>
          <h2 className="text-xl font-bold text-text-primary mb-2">
            {error || "Recipe not found"}
          </h2>
          <p className="text-sm text-text-secondary mb-6">
            The recipe you're looking for doesn't exist or has been removed.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-6 py-2.5 text-sm font-medium hover:bg-primary-hover transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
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

  const progress = recipe.steps
    ? Math.round((completedSteps.size / recipe.steps.length) * 100)
    : 0;

  const totalTime = (recipe.prepTime || 0) + (recipe.cookTime || 0);
  const author = recipe.author || {};

  return (
    <div className="min-h-screen bg-bg-base pb-20">
      {/* Floating Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-20 left-4 sm:left-8 z-40 flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md border border-border shadow-lg px-4 py-2 text-sm font-medium text-text-primary hover:bg-white hover:shadow-xl transition-all cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        <span className="hidden sm:inline">Back</span>
      </button>

      {/* Hero Header (No Media) */}
      <div className="relative w-full pb-10 pt-24 bg-gradient-to-br from-orange-500 to-primary overflow-hidden">
        {/* Subtle pattern or shapes could go here if wanted, but keep it clean */}
        <div className="absolute inset-0 bg-black/10" />

        {/* Floating Action Buttons */}
        <div className="absolute top-4 right-4 sm:right-8 flex items-center gap-2">
          <button
            onClick={handleLike}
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
            onClick={handleSave}
            className={cn(
              "p-2.5 rounded-full backdrop-blur-md border transition-all cursor-pointer",
              saved
                ? "bg-primary border-primary text-white"
                : "bg-white/20 border-white/30 text-white hover:bg-white/30"
            )}
          >
            <Bookmark className={cn("h-5 w-5", saved && "fill-current")} />
          </button>
          <button 
            onClick={() => setIsShareModalOpen(true)}
            className="p-2.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30 transition-all cursor-pointer"
          >
            <Share2 className="h-5 w-5" />
          </button>
        </div>

        {/* Hero Content */}
        <div className="relative p-6 sm:p-10 z-10 mt-8">
          <div className="max-w-4xl mx-auto">
            {/* Dietary Tags */}
            {recipe.dietaryTags && recipe.dietaryTags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {recipe.dietaryTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white bg-emerald-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-3">
              {recipe.title}
            </h1>
            {recipe.description && (
              <p className="text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
                {recipe.description}
              </p>
            )}

            {/* Meta Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-4">
              {totalTime > 0 && (
                <div className="flex items-center gap-1.5 text-white/90">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm font-medium">{totalTime} min</span>
                </div>
              )}
              {recipe.nutrition?.calories !== undefined && (
                <div className="flex items-center gap-1.5 text-white/90">
                  <Flame className="h-4 w-4" />
                  <span className="text-sm font-medium">{recipe.nutrition.calories} kcal</span>
                </div>
              )}
              {recipe.servings > 0 && (
                <div className="flex items-center gap-1.5 text-white/90">
                  <Users className="h-4 w-4" />
                  <span className="text-sm font-medium">
                    {recipe.servings} servings
                  </span>
                </div>
              )}
              {recipe.averageRating > 0 && (
                <div className="flex items-center gap-1.5 text-amber-400">
                  <Star className="h-4 w-4 fill-amber-400" />
                  <span className="text-sm font-semibold text-white">
                    {recipe.averageRating.toFixed(1)}
                  </span>
                  <span className="text-xs text-white/60">
                    ({recipe.totalRatings} ratings)
                  </span>
                </div>
              )}
              <div className="flex items-center gap-1.5 text-white/90">
                <Heart className="h-4 w-4" />
                <span className="text-sm font-medium">{likesCount} likes</span>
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
              value: recipe.prepTime ? `${recipe.prepTime} min` : "—",
              color: "text-blue-500",
              bg: "bg-blue-50",
            },
            {
              icon: Clock,
              label: "Cook Time",
              value: recipe.cookTime ? `${recipe.cookTime} min` : "—",
              color: "text-orange-500",
              bg: "bg-orange-50",
            },
            {
              icon: ChefHat,
              label: "Difficulty",
              value: recipe.difficulty || "—",
              color: "text-purple-500",
              bg: "bg-purple-50",
            },
            {
              icon: Flame,
              label: "Cuisine",
              value: recipe.cuisine || "—",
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
              <p className="text-sm font-bold text-text-primary mt-0.5 capitalize">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Creator Bar */}
        <div className="bg-white rounded-2xl border border-border p-4 sm:p-5 mb-8 flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => author.username && navigate(`/profile/${author._id || author.username}`)}
          >
            {author.profileImage ? (
              <img
                src={author.profileImage}
                alt={author.fullName || author.username}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/20"
              />
            ) : (
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center ring-2 ring-primary/20">
                <span className="text-primary font-bold text-lg">
                  {(author.fullName || author.username || "?").charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            <div>
              <p className="text-sm font-bold text-text-primary">
                {author.fullName || author.username || "Unknown"}
              </p>
              <p className="text-xs text-text-secondary">Recipe Creator</p>
            </div>
          </div>
        </div>

        {/* Thought / Personal Note */}
        {recipe.thought && (
          <div className="bg-orange-50/50 border border-primary/10 rounded-2xl p-5 mb-8">
            <p className="text-sm text-slate-600 italic leading-relaxed">
              "{recipe.thought}"
            </p>
            <p className="text-xs text-primary font-bold mt-2">— {author.fullName || author.username}</p>
          </div>
        )}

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
                      {ing.ingredientName}
                    </span>
                    {ing.optional && (
                      <span className="text-[10px] text-text-secondary bg-bg-base px-1.5 py-0.5 rounded">optional</span>
                    )}
                  </div>
                  <span className="text-sm font-semibold text-text-primary bg-bg-base rounded-lg px-2.5 py-1">
                    {ing.quantity > 0 ? `${decimalToFraction(ing.quantity)} ` : ''}
                    {ing.unit !== 'unit' ? ing.unit : (ing.quantity > 0 ? 'unit' : '')}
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
              const isCompleted = completedSteps.has(step.stepNumber);
              return (
                <div
                  key={step.stepNumber}
                  onClick={() => toggleStep(step.stepNumber)}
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
                        step.stepNumber
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p
                        className={cn(
                          "text-[15px] leading-relaxed transition-colors",
                          isCompleted
                            ? "text-emerald-700 line-through"
                            : "text-text-primary"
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

        {/* Nutrition Details */}
        {recipe.nutrition && Object.keys(recipe.nutrition).length > 0 && (
          <div className="bg-white rounded-2xl border border-border p-5 mb-8">
            <NutritionDetails nutrition={recipe.nutrition} />
          </div>
        )}

        {/* Tags */}
        {((recipe.dietaryTags && recipe.dietaryTags.length > 0) || recipe.cuisine || recipe.difficulty) && (
          <div className="bg-white rounded-2xl border border-border p-5 mb-8">
            <h3 className="text-sm font-bold text-text-primary mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {recipe.dietaryTags?.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-bg-base border border-border px-3 py-1.5 text-xs font-medium text-text-secondary hover:text-primary hover:border-primary/30 transition-colors cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
              {recipe.cuisine && (
                <span className="rounded-full bg-bg-base border border-border px-3 py-1.5 text-xs font-medium text-text-secondary">
                  #{recipe.cuisine}
                </span>
              )}
              {recipe.difficulty && (
                <span className="rounded-full bg-bg-base border border-border px-3 py-1.5 text-xs font-medium text-text-secondary">
                  #{recipe.difficulty}
                </span>
              )}
              {recipe.mealType && (
                <span className="rounded-full bg-bg-base border border-border px-3 py-1.5 text-xs font-medium text-text-secondary">
                  #{recipe.mealType}
                </span>
              )}
            </div>
          </div>
        )}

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
      
      <ShareModal 
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        recipe={recipe}
      />
    </div>
  );
}
