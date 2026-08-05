import React, { useState, useEffect, useCallback } from "react";
import {
  Sparkles, Plus, X, Search, ChefHat, Check, ArrowRight,
  Utensils, Clock, BarChart3, Info
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getRecipeSuggestions } from "../../api/ai";
import { RecipeCard } from '../recipes/components/RecipeCard';
import { decimalToFraction } from "../../utils/formatters";
import { PageContainer } from "../../components/layout/PageContainer";
import toast from "react-hot-toast";
import { cn } from "../../utils/cn";

const loadingStages = [
  "Checking your ingredients...",
  "Searching Zymio recipes...",
  "Finding the best matches...",
  "Preparing recommendations..."
];

const commonIngredients = ["Tomato", "Onion", "Rice", "Potato", "Paneer", "Egg", "Garlic", "Chicken", "Pasta"];

/* ---------- helpers ---------- */

// Normalizes a DB match or an AI suggestion into one shape the card/modal can share
function normalize(recipe, source) {
  if (source === "db") {
    return {
      id: recipe._id,
      source: "db",
      title: recipe.title || recipe.name,
      description: recipe.description || "",
      difficulty: recipe.difficulty,
      time: recipe.cookTime || recipe.estimatedTime || recipe.time,
      prepTime: recipe.prepTime,
      servings: recipe.servings,
      matchPercentage: recipe.matchData?.matchPercentage,
      have: recipe.matchData?.matchedIngredients || [],
      need: recipe.matchData?.missingIngredients || [],
      note: recipe.aiReason,
      allIngredients: recipe.ingredients || [],
      steps: (recipe.steps || []).map((s) => s.instruction || s),
      author: recipe.author || null,
      raw: recipe,
    };
  }
  return {
    id: `ai-${recipe.title}`,
    source: "ai",
    title: recipe.title,
    difficulty: recipe.difficulty,
    time: recipe.estimatedTime,
    matchPercentage: null,
    have: recipe.ingredientsUsed || [],
    need: recipe.additionalIngredients || [],
    description: recipe.description,
    instructions: recipe.instructions || [],
    raw: recipe,
  };
}

function matchTone(pct) {
  if (pct >= 70) return "bg-emerald-50 text-emerald-700 border-emerald-200";
  if (pct >= 40) return "bg-amber-50 text-amber-700 border-amber-200";
  return "bg-red-50 text-red-700 border-red-200";
}

/* ---------- compact card ---------- */

function RecipeTile({ recipe, onClick }) {
  const isAi = recipe.source === "ai";
  return (
    <button
      onClick={onClick}
      className="group text-left bg-white rounded-2xl border border-slate-100 shadow-sm shadow-slate-200/40 p-4 hover:shadow-lg hover:shadow-slate-200/60 hover:-translate-y-0.5 hover:border-primary/30 transition-all flex flex-col"
    >
      <div className="flex items-center justify-between mb-3">
        {isAi ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
            <Sparkles className="h-3 w-3" /> AI
          </span>
        ) : (
          <span className={cn("text-[11px] font-bold px-2 py-0.5 rounded-full border", matchTone(recipe.matchPercentage))}>
            {recipe.matchPercentage}% match
          </span>
        )}
        <ArrowRight className="h-3.5 w-3.5 text-slate-300 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
      </div>

      <h3 className="text-sm font-bold text-slate-800 leading-snug line-clamp-2 mb-3 min-h-[2.5rem]">
        {recipe.title}
      </h3>

      <div className="mt-auto flex items-center gap-3 text-[11px] font-semibold text-slate-400">
        {recipe.time && (
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" /> {recipe.time}
          </span>
        )}
        {recipe.difficulty && (
          <span className="flex items-center gap-1">
            <BarChart3 className="h-3 w-3" /> {recipe.difficulty}
          </span>
        )}
      </div>
    </button>
  );
}

/* ---------- detail modal ---------- */

function RecipeModal({ recipe, onClose, onViewFull }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!recipe) return null;
  const isAi = recipe.source === "ai";
  const author = recipe.author;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto no-scrollbar bg-white rounded-3xl shadow-2xl shadow-slate-900/20 animate-in zoom-in-95 slide-in-from-bottom-4 duration-200"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 h-8 w-8 flex items-center justify-center rounded-full bg-white/90 border border-slate-100 text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors shadow-sm"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className={cn(
          "px-6 pt-6 pb-5 border-b border-slate-100",
          isAi ? "bg-gradient-to-br from-indigo-50 to-white" : "bg-gradient-to-br from-orange-50 to-white"
        )}>
          {isAi ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 bg-indigo-100 border border-indigo-200 px-2.5 py-1 rounded-full mb-3">
              <Sparkles className="h-3 w-3" /> AI Generated
            </span>
          ) : (
            <span className={cn("inline-block text-[11px] font-bold px-2.5 py-1 rounded-full border mb-3", matchTone(recipe.matchPercentage))}>
              {recipe.matchPercentage}% Ingredient Match
            </span>
          )}
          <h2 className="text-xl font-black text-slate-800 pr-8 leading-tight">{recipe.title}</h2>
          {recipe.description && (
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">{recipe.description}</p>
          )}
          <div className="flex items-center gap-4 mt-4 text-xs font-semibold text-slate-500">
            {recipe.time && <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {typeof recipe.time === 'number' ? `${recipe.time} min` : recipe.time}</span>}
            {recipe.prepTime && <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> Prep: {recipe.prepTime} min</span>}
            {recipe.difficulty && <span className="flex items-center gap-1"><BarChart3 className="h-3.5 w-3.5" /> {recipe.difficulty}</span>}
            {recipe.servings && <span className="flex items-center gap-1">🍽 {recipe.servings} servings</span>}
          </div>
        </div>

        {/* Creator Shoutout for DB recipes */}
        {!isAi && author && (
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
            {author.profileImage ? (
              <img src={author.profileImage} alt={author.fullName || author.username} className="h-10 w-10 rounded-full object-cover ring-2 ring-primary/20" />
            ) : (
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center ring-2 ring-primary/20">
                <span className="text-primary font-bold text-sm">{(author.fullName || author.username || "?").charAt(0).toUpperCase()}</span>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-800 truncate">{author.fullName || author.username}</p>
              <p className="text-[11px] text-slate-400">Recipe Creator on Zymio</p>
            </div>
            <ChefHat className="h-4 w-4 text-primary shrink-0" />
          </div>
        )}

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Ingredient Match Summary */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-500" /> You have
              </p>
              <ul className="space-y-1.5">
                {recipe.have.length > 0 ? recipe.have.map((ing) => (
                  <li key={ing} className="text-xs font-medium text-emerald-700 flex items-start gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-emerald-400 mt-1.5 shrink-0" /> {ing}
                  </li>
                )) : <li className="text-xs text-slate-400 italic">None</li>}
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Plus className="h-3.5 w-3.5 text-red-400" /> You need
              </p>
              <ul className="space-y-1.5">
                {recipe.need.length > 0 ? recipe.need.map((ing) => (
                  <li key={ing} className="text-xs font-medium text-red-600 flex items-start gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-red-400 mt-1.5 shrink-0" /> {ing}
                  </li>
                )) : <li className="text-xs text-slate-400 italic">Nothing else!</li>}
              </ul>
            </div>
          </div>

          {recipe.note && (
            <div className="bg-orange-50/60 border border-primary/10 rounded-xl p-3.5 flex gap-2">
              <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600 leading-relaxed italic">{recipe.note}</p>
            </div>
          )}

          {/* Full ingredients list for DB recipes */}
          {!isAi && recipe.allIngredients && recipe.allIngredients.length > 0 && (
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">All Ingredients</p>
              <ul className="space-y-2">
                {recipe.allIngredients.map((ing, i) => (
                  <li key={i} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-50 last:border-0">
                    <span className="flex items-center gap-2 font-medium text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/40 shrink-0" />
                      {ing.ingredientName}
                      {ing.optional && <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">optional</span>}
                    </span>
                    <span className="font-bold text-slate-500 bg-slate-50 px-2 py-0.5 rounded-md">
                      {ing.quantity > 0 ? `${decimalToFraction(ing.quantity)} ` : ''}
                      {ing.unit !== 'unit' ? ing.unit : (ing.quantity > 0 ? 'unit' : '')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Steps for DB recipes */}
          {!isAi && recipe.steps && recipe.steps.length > 0 && (
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">Steps</p>
              <ol className="space-y-3">
                {recipe.steps.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary text-[11px] font-black flex items-center justify-center border border-primary/20">
                      {i + 1}
                    </span>
                    <span className="text-xs text-slate-600 leading-relaxed pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Steps for AI recipes */}
          {isAi && recipe.instructions && recipe.instructions.length > 0 && (
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">Steps</p>
              <ol className="space-y-3">
                {recipe.instructions.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-[11px] font-black flex items-center justify-center border border-indigo-200">
                      {i + 1}
                    </span>
                    <span className="text-xs text-slate-600 leading-relaxed pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* View Full Recipe button for DB recipes */}
          {!isAi && (
            <button
              onClick={() => onViewFull(recipe.id)}
              className="w-full h-11 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary-hover hover:shadow-md hover:shadow-primary/20 transition-all flex items-center justify-center gap-2"
            >
              View Full Recipe <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- main page ---------- */

export function AskZymio() {
  const navigate = useNavigate();
  const [ingredients, setIngredients] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState(0);
  const [results, setResults] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  useEffect(() => {
    let interval;
    if (loading) {
      interval = setInterval(() => {
        setLoadingStage((prev) => (prev < loadingStages.length - 1 ? prev + 1 : prev));
      }, 2000);
    } else {
      setLoadingStage(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleAddIngredient = (e) => {
    e?.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    if (trimmed.length > 30) return toast.error("Ingredient name is too long");
    if (ingredients.length >= 30) return toast.error("Maximum 30 ingredients allowed");

    const isDuplicate = ingredients.some((ing) => ing.toLowerCase() === trimmed.toLowerCase());
    if (isDuplicate) {
      setInputValue("");
      return;
    }
    setIngredients([...ingredients, trimmed]);
    setInputValue("");
  };

  const handleRemoveIngredient = (indexToRemove) => {
    setIngredients(ingredients.filter((_, i) => i !== indexToRemove));
  };

  const handleQuickAdd = (ing) => {
    if (!ingredients.some((i) => i.toLowerCase() === ing.toLowerCase()) && ingredients.length < 30) {
      setIngredients([...ingredients, ing]);
    }
  };

  const handleSearch = async () => {
    if (ingredients.length === 0) return;
    setLoading(true);
    setResults(null);
    try {
      const data = await getRecipeSuggestions(ingredients);
      setResults(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to find recipes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleViewFull = useCallback((id) => {
    navigate(`/recipes/${id}`);
  }, [navigate]);

  const dbTiles = (results?.zymioMatches || []).map((r) => normalize(r, "db"));
  const aiTiles = (results?.aiSuggestions || []).map((r) => normalize(r, "ai"));
  const allTiles = [...dbTiles, ...aiTiles];

  return (
    <PageContainer grid={false} className="flex-1 min-h-0 py-8 overflow-y-auto no-scrollbar bg-slate-50/50">
      <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 space-y-8 pb-16">

        {/* Header */}
        <div className="text-center space-y-3 pt-4">
          <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-orange-100 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
            <Sparkles className="h-7 w-7 text-primary" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
            Ask Zymio AI
          </h1>
          <p className="text-slate-500 max-w-md mx-auto text-sm leading-relaxed">
            What can I cook with what I have? Add your ingredients and Zymio will find the best recipes for you.
          </p>
        </div>

        {/* Input card */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-md shadow-slate-200/40 p-5 sm:p-6">
          <form onSubmit={handleAddIngredient} className="relative flex items-center mb-5">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="e.g. Paneer, Rice, Tomato..."
              className="flex-1 h-11 rounded-xl border border-slate-200 bg-slate-50/50 pl-4 pr-12 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-primary/50 focus:bg-white focus:shadow-[0_0_0_3px_rgba(255,159,28,0.1)]"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="absolute right-2 flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white hover:bg-primary-hover disabled:opacity-50 transition-all"
            >
              <Plus className="h-4 w-4" />
            </button>
          </form>

          <div className="mb-5">
            <h3 className="text-[11px] font-bold text-slate-500 mb-2.5 uppercase tracking-wider flex items-center gap-1.5">
              <Utensils className="h-3.5 w-3.5" /> Your Ingredients
              <span className="bg-slate-100 text-slate-400 px-1.5 py-0.5 rounded-full text-[10px]">{ingredients.length}/30</span>
            </h3>
            <div className="flex flex-wrap gap-2 min-h-[2rem]">
              {ingredients.length === 0 ? (
                <p className="text-xs text-slate-400 italic bg-slate-50 rounded-lg px-3 py-2 border border-slate-100 w-full text-center">
                  No ingredients yet — start typing or use a quick add below.
                </p>
              ) : (
                ingredients.map((ing, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1.5 bg-orange-50 border border-primary/20 text-primary px-3 py-1.5 rounded-lg text-xs font-bold"
                  >
                    <span>{ing}</span>
                    <button onClick={() => handleRemoveIngredient(i)} className="hover:bg-primary/20 rounded-full p-0.5 transition-colors">
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mb-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">Popular Ingredients</p>
            <div className="flex flex-wrap gap-1.5">
              {commonIngredients.map((ing) => (
                <button
                  key={ing}
                  onClick={() => handleQuickAdd(ing)}
                  className="text-xs font-medium border border-slate-200 bg-white rounded-lg px-3 py-1.5 text-slate-500 hover:border-primary/40 hover:text-primary transition-all"
                >
                  + {ing}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleSearch}
            disabled={ingredients.length === 0 || loading}
            className="w-full h-12 flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-orange-500 text-white font-bold text-sm rounded-xl hover:shadow-lg hover:shadow-primary/25 disabled:opacity-50 disabled:pointer-events-none transition-all"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white" />
                <span>{loadingStages[loadingStage]}</span>
              </>
            ) : (
              <>
                <Search className="h-4 w-4" />
                <span>Find My Recipes</span>
              </>
            )}
          </button>
        </div>

        {/* Results */}
        {!loading && results && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {results.summary && (
              <div className="bg-white border border-primary/15 rounded-2xl px-5 py-4 text-center shadow-sm">
                <p className="text-sm font-semibold text-slate-700 flex items-center justify-center gap-2 leading-relaxed">
                  <Sparkles className="h-4 w-4 text-primary shrink-0" />
                  {results.summary}
                </p>
              </div>
            )}

            {allTiles.length > 0 ? (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <ChefHat className="h-4 w-4 text-slate-400" />
                  <h2 className="text-sm font-bold text-slate-600 uppercase tracking-wider">
                    {allTiles.length} recipe{allTiles.length !== 1 ? "s" : ""} found
                  </h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                  {allTiles.map((recipe) => (
                    <RecipeTile key={recipe.id} recipe={recipe} onClick={() => setSelectedRecipe(recipe)} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white border-2 border-dashed border-slate-200 p-10 rounded-2xl text-center">
                <ChefHat className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-700 mb-1">No recipes found</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">Try adding a few more ingredients and search again.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
          onViewFull={handleViewFull}
        />
      )}
    </PageContainer>
  );
}