export const PRIMARY_DIET_OPTIONS = [
  { value: "vegetarian", label: "Vegetarian" },
  { value: "non_vegetarian", label: "Non-Vegetarian" },
  { value: "vegan", label: "Vegan" },
  { value: "eggetarian", label: "Eggetarian" },
  { value: "pescatarian", label: "Pescatarian" },
];

export const DIETARY_TAG_OPTIONS = [
  { value: "gluten_free", label: "Gluten-Free" },
  { value: "keto", label: "Keto" },
  { value: "low_carb", label: "Low-Carb" },
  { value: "high_protein", label: "High-Protein" },
  { value: "dairy_free", label: "Dairy-Free" },
  { value: "nut_free", label: "Nut-Free" },
  { value: "sugar_free", label: "Sugar-Free" },
  { value: "low_calorie", label: "Low-Calorie" },
  { value: "high_fiber", label: "High-Fiber" },
];

// Helper to get a human-readable label from a canonical value
export const getDietLabel = (value) => {
  const option = PRIMARY_DIET_OPTIONS.find(o => o.value === value) || DIETARY_TAG_OPTIONS.find(o => o.value === value);
  return option ? option.label : value;
};
