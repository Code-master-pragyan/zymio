export const recipeCategories = [
  { id: "all", label: "All Recipes"},
  { id: "veg", label: "Vegetarian",},
  { id: "nonveg", label: "Non-Veg",},
  { id: "vegan", label: "Vegan"},
  { id: "others", label: "Others"},
];

export const mockRecipes = [
  // ── Vegetarian ──────────────────────────────────────────
  {
    id: "r1",
    title: "Truffle Mushroom Risotto",
    description:
      "Creamy Arborio rice slowly cooked with wild mushrooms, finished with truffle oil and aged Parmesan.",
    image:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&h=600&q=80",
    category: "veg",
    cookTime: "40 mins",
    prepTime: "15 mins",
    difficulty: "Medium",
    cuisine: "Italian",
    servings: 4,
    calories: "420 kcal",
    rating: 4.8,
    reviewCount: 342,
    tags: ["Vegetarian", "Comfort Food", "Italian"],
    creator: {
      name: "Chef Isabella",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    },
    ingredients: [
      { item: "Arborio rice", quantity: "1½ cups" },
      { item: "Mixed wild mushrooms", quantity: "300g" },
      { item: "Vegetable stock (warm)", quantity: "4 cups" },
      { item: "Dry white wine", quantity: "½ cup" },
      { item: "Shallots, finely diced", quantity: "2" },
      { item: "Garlic cloves, minced", quantity: "3" },
      { item: "Aged Parmesan, grated", quantity: "¾ cup" },
      { item: "Unsalted butter", quantity: "3 tbsp" },
      { item: "Truffle oil", quantity: "1 tbsp" },
      { item: "Fresh thyme leaves", quantity: "1 tbsp" },
      { item: "Salt and pepper", quantity: "to taste" },
    ],
    steps: [
      {
        step: 1,
        title: "Prep the Mushrooms",
        instruction:
          "Clean and slice the wild mushrooms. Sauté them in 1 tbsp butter over high heat until golden brown, about 5 minutes. Season lightly and set aside.",
      },
      {
        step: 2,
        title: "Build the Base",
        instruction:
          "In the same pan, melt remaining butter over medium heat. Sauté shallots until translucent (3 min), then add garlic and thyme for 1 minute until fragrant.",
      },
      {
        step: 3,
        title: "Toast the Rice",
        instruction:
          "Add Arborio rice and stir for 2 minutes until the edges become translucent. Pour in white wine and stir until fully absorbed.",
      },
      {
        step: 4,
        title: "Slow Ladle Technique",
        instruction:
          "Add warm stock one ladle at a time, stirring frequently. Wait until each addition is absorbed before adding the next. This takes about 18–20 minutes.",
      },
      {
        step: 5,
        title: "Finish & Serve",
        instruction:
          "Remove from heat. Fold in Parmesan, sautéed mushrooms, and truffle oil. Season to taste. Let rest 2 minutes, then serve in warm bowls with extra Parmesan.",
      },
    ],
  },
  {
    id: "r2",
    title: "Paneer Tikka Masala",
    description:
      "Smoky grilled paneer cubes bathed in a velvety tomato-cream sauce with aromatic Indian spices.",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&h=600&q=80",
    category: "veg",
    cookTime: "35 mins",
    prepTime: "20 mins",
    difficulty: "Medium",
    cuisine: "Indian",
    servings: 4,
    calories: "380 kcal",
    rating: 4.9,
    reviewCount: 567,
    tags: ["Vegetarian", "Indian", "Spicy"],
    creator: {
      name: "Priya Sharma",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    },
    ingredients: [
      { item: "Paneer, cubed", quantity: "400g" },
      { item: "Yogurt", quantity: "½ cup" },
      { item: "Tomato purée", quantity: "2 cups" },
      { item: "Heavy cream", quantity: "½ cup" },
      { item: "Onion, finely chopped", quantity: "2" },
      { item: "Ginger-garlic paste", quantity: "2 tbsp" },
      { item: "Garam masala", quantity: "1½ tsp" },
      { item: "Kashmiri red chili powder", quantity: "1 tsp" },
      { item: "Turmeric", quantity: "½ tsp" },
      { item: "Cumin seeds", quantity: "1 tsp" },
      { item: "Fresh cilantro", quantity: "for garnish" },
      { item: "Butter + Oil", quantity: "2 tbsp each" },
    ],
    steps: [
      {
        step: 1,
        title: "Marinate the Paneer",
        instruction:
          "Mix yogurt, half the spices, and a pinch of salt. Coat paneer cubes and marinate for at least 30 minutes (ideally 2 hours).",
      },
      {
        step: 2,
        title: "Grill / Pan-Sear",
        instruction:
          "Thread paneer on skewers or pan-sear in a hot skillet with a drizzle of oil until charred on all sides. Set aside.",
      },
      {
        step: 3,
        title: "Make the Gravy",
        instruction:
          "Heat butter and oil. Fry cumin seeds until they crackle. Add onions and cook until deep golden. Add ginger-garlic paste, remaining spices, and cook 2 minutes.",
      },
      {
        step: 4,
        title: "Simmer the Sauce",
        instruction:
          "Add tomato purée, salt, and simmer 15 minutes until oil separates. Stir in cream and simmer 5 more minutes.",
      },
      {
        step: 5,
        title: "Combine & Serve",
        instruction:
          "Gently fold grilled paneer into the sauce. Cook 3–4 minutes. Garnish with cilantro. Serve hot with naan or steamed rice.",
      },
    ],
  },
  {
    id: "r3",
    title: "Caprese Stuffed Portobello",
    description:
      "Juicy portobello mushrooms filled with fresh mozzarella, heirloom tomatoes, and basil pesto.",
    image:
      "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&w=800&h=600&q=80",
    category: "veg",
    cookTime: "25 mins",
    prepTime: "10 mins",
    difficulty: "Easy",
    cuisine: "Italian",
    servings: 2,
    calories: "280 kcal",
    rating: 4.6,
    reviewCount: 198,
    tags: ["Vegetarian", "Low Carb", "Quick"],
    creator: {
      name: "Marco Rossi",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    },
    ingredients: [
      { item: "Large portobello mushrooms", quantity: "4" },
      { item: "Fresh mozzarella", quantity: "200g" },
      { item: "Heirloom tomatoes, sliced", quantity: "2" },
      { item: "Basil pesto", quantity: "3 tbsp" },
      { item: "Balsamic glaze", quantity: "2 tbsp" },
      { item: "Olive oil", quantity: "2 tbsp" },
      { item: "Garlic, minced", quantity: "2 cloves" },
      { item: "Salt & pepper", quantity: "to taste" },
      { item: "Fresh basil leaves", quantity: "handful" },
    ],
    steps: [
      {
        step: 1,
        title: "Prep Mushrooms",
        instruction:
          "Remove stems and gills from portobello caps. Brush with olive oil and minced garlic, season with salt and pepper.",
      },
      {
        step: 2,
        title: "Layer the Filling",
        instruction:
          "Spread pesto inside each cap. Layer tomato slices and mozzarella alternately.",
      },
      {
        step: 3,
        title: "Bake",
        instruction:
          "Bake at 200°C (400°F) for 15–18 minutes until cheese is melted and bubbly.",
      },
      {
        step: 4,
        title: "Garnish & Serve",
        instruction:
          "Drizzle with balsamic glaze, top with fresh basil. Serve immediately as an appetizer or light main.",
      },
    ],
  },

  // ── Non-Veg ──────────────────────────────────────────
  {
    id: "r4",
    title: "Korean Fried Chicken",
    description:
      "Ultra-crispy double-fried chicken glazed in a spicy-sweet gochujang sauce. Street food heaven.",
    image:
      "https://images.unsplash.com/photo-1575932444877-5106bee2a599?auto=format&fit=crop&w=800&h=600&q=80",
    category: "nonveg",
    cookTime: "45 mins",
    prepTime: "30 mins",
    difficulty: "Medium",
    cuisine: "Korean",
    servings: 4,
    calories: "520 kcal",
    rating: 4.9,
    reviewCount: 891,
    tags: ["Non-Veg", "Fried", "Korean"],
    creator: {
      name: "Ji-Yeon Park",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
    },
    ingredients: [
      { item: "Chicken wings / drumettes", quantity: "1 kg" },
      { item: "Cornstarch", quantity: "1 cup" },
      { item: "All-purpose flour", quantity: "½ cup" },
      { item: "Gochujang paste", quantity: "3 tbsp" },
      { item: "Soy sauce", quantity: "2 tbsp" },
      { item: "Rice vinegar", quantity: "1 tbsp" },
      { item: "Honey", quantity: "3 tbsp" },
      { item: "Garlic, minced", quantity: "4 cloves" },
      { item: "Ginger, grated", quantity: "1 tbsp" },
      { item: "Sesame oil", quantity: "1 tsp" },
      { item: "Sesame seeds + scallions", quantity: "for garnish" },
      { item: "Vegetable oil for frying", quantity: "as needed" },
    ],
    steps: [
      {
        step: 1,
        title: "Brine & Dry",
        instruction:
          "Pat chicken completely dry with paper towels. Season with salt and let sit uncovered in the fridge for 1 hour for extra crispiness.",
      },
      {
        step: 2,
        title: "Dredge",
        instruction:
          "Mix cornstarch and flour. Toss chicken pieces until evenly coated. Shake off excess.",
      },
      {
        step: 3,
        title: "First Fry",
        instruction:
          "Fry chicken in 170°C (340°F) oil for 8–10 minutes until cooked through. Remove and rest 10 minutes.",
      },
      {
        step: 4,
        title: "Second Fry (the Secret)",
        instruction:
          "Increase oil to 190°C (375°F) and fry again for 3–4 minutes until deeply golden and shatteringly crispy.",
      },
      {
        step: 5,
        title: "Make the Glaze",
        instruction:
          "In a saucepan, combine gochujang, soy sauce, vinegar, honey, garlic, ginger, and sesame oil. Simmer 5 minutes until glossy.",
      },
      {
        step: 6,
        title: "Toss & Serve",
        instruction:
          "Toss hot chicken in the glaze. Garnish with sesame seeds and sliced scallions. Serve with pickled radish.",
      },
    ],
  },
  {
    id: "r5",
    title: "Butter Chicken (Murgh Makhani)",
    description:
      "Tender tandoori chicken simmered in a silky, buttery tomato-cream sauce. The ultimate Indian comfort food.",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&h=600&q=80",
    category: "nonveg",
    cookTime: "40 mins",
    prepTime: "25 mins",
    difficulty: "Medium",
    cuisine: "Indian",
    servings: 4,
    calories: "480 kcal",
    rating: 4.9,
    reviewCount: 1204,
    tags: ["Non-Veg", "Indian", "Creamy"],
    creator: {
      name: "Arjun Mehta",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    },
    ingredients: [
      { item: "Boneless chicken thighs", quantity: "600g" },
      { item: "Yogurt", quantity: "½ cup" },
      { item: "Tomato purée", quantity: "2 cups" },
      { item: "Heavy cream", quantity: "¾ cup" },
      { item: "Butter", quantity: "4 tbsp" },
      { item: "Kashmiri chili powder", quantity: "2 tsp" },
      { item: "Garam masala", quantity: "1½ tsp" },
      { item: "Ginger-garlic paste", quantity: "2 tbsp" },
      { item: "Dried fenugreek leaves", quantity: "1 tbsp" },
      { item: "Sugar", quantity: "1 tsp" },
      { item: "Salt", quantity: "to taste" },
    ],
    steps: [
      {
        step: 1,
        title: "Marinate Chicken",
        instruction:
          "Cut chicken into chunks. Mix with yogurt, chili powder, half the garam masala, and salt. Marinate 2 hours or overnight.",
      },
      {
        step: 2,
        title: "Char the Chicken",
        instruction:
          "Grill or broil marinated chicken until charred on edges but not fully cooked through, about 8 minutes.",
      },
      {
        step: 3,
        title: "Butter Sauce Base",
        instruction:
          "Melt butter in a heavy pan. Add ginger-garlic paste, cook 2 min. Add tomato purée, remaining spices, sugar, and simmer 15 minutes.",
      },
      {
        step: 4,
        title: "Blend & Cream",
        instruction:
          "Blend the sauce until smooth (optional). Return to pan, stir in cream and crushed fenugreek leaves.",
      },
      {
        step: 5,
        title: "Simmer & Serve",
        instruction:
          "Add charred chicken pieces. Simmer 10 minutes until chicken is cooked through and sauce is rich. Serve with butter naan and saffron rice.",
      },
    ],
  },
  {
    id: "r6",
    title: "Herb-Crusted Salmon Fillet",
    description:
      "Pan-seared Atlantic salmon with a golden herb crust, served on a bed of lemon-butter asparagus.",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&h=600&q=80",
    category: "nonveg",
    cookTime: "20 mins",
    prepTime: "10 mins",
    difficulty: "Easy",
    cuisine: "French",
    servings: 2,
    calories: "390 kcal",
    rating: 4.7,
    reviewCount: 456,
    tags: ["Non-Veg", "Seafood", "Healthy"],
    creator: {
      name: "Chef Laurent",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80",
    },
    ingredients: [
      { item: "Salmon fillets (skin-on)", quantity: "2 (200g each)" },
      { item: "Panko breadcrumbs", quantity: "½ cup" },
      { item: "Fresh dill, chopped", quantity: "2 tbsp" },
      { item: "Fresh parsley, chopped", quantity: "2 tbsp" },
      { item: "Dijon mustard", quantity: "2 tbsp" },
      { item: "Lemon zest + juice", quantity: "1 lemon" },
      { item: "Asparagus spears", quantity: "1 bunch" },
      { item: "Butter", quantity: "2 tbsp" },
      { item: "Olive oil", quantity: "2 tbsp" },
      { item: "Salt & pepper", quantity: "to taste" },
    ],
    steps: [
      {
        step: 1,
        title: "Make Herb Crust",
        instruction:
          "Combine panko, dill, parsley, lemon zest, and a drizzle of olive oil. Mix until crumbly.",
      },
      {
        step: 2,
        title: "Prep Salmon",
        instruction:
          "Pat salmon dry, season with salt & pepper. Brush top with Dijon mustard, then press herb crust onto the mustard side.",
      },
      {
        step: 3,
        title: "Pan-Sear",
        instruction:
          "Heat oil in an oven-safe skillet. Sear salmon skin-side down for 3 minutes. Flip and sear crust side 2 minutes.",
      },
      {
        step: 4,
        title: "Finish in Oven",
        instruction:
          "Transfer skillet to 200°C (400°F) oven for 6–8 minutes until salmon is just cooked through.",
      },
      {
        step: 5,
        title: "Prep the Asparagus",
        instruction:
          "Sauté asparagus in butter and lemon juice for 4 minutes. Season and plate with salmon on top.",
      },
    ],
  },

  // ── Vegan ──────────────────────────────────────────
  {
    id: "r7",
    title: "Rainbow Buddha Bowl",
    description:
      "A vibrant nourish bowl packed with roasted sweet potato, quinoa, avocado, and tahini dressing.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&h=600&q=80",
    category: "vegan",
    cookTime: "30 mins",
    prepTime: "15 mins",
    difficulty: "Easy",
    cuisine: "Fusion",
    servings: 2,
    calories: "420 kcal",
    rating: 4.8,
    reviewCount: 723,
    tags: ["Vegan", "Healthy", "Bowl"],
    creator: {
      name: "Luna Green",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80",
    },
    ingredients: [
      { item: "Quinoa", quantity: "1 cup" },
      { item: "Sweet potato, cubed", quantity: "1 large" },
      { item: "Avocado", quantity: "1" },
      { item: "Chickpeas (canned, drained)", quantity: "1 can" },
      { item: "Red cabbage, shredded", quantity: "1 cup" },
      { item: "Edamame", quantity: "½ cup" },
      { item: "Carrot, julienned", quantity: "1" },
      { item: "Tahini", quantity: "3 tbsp" },
      { item: "Lemon juice", quantity: "2 tbsp" },
      { item: "Maple syrup", quantity: "1 tsp" },
      { item: "Sriracha (optional)", quantity: "1 tsp" },
      { item: "Sesame seeds", quantity: "for garnish" },
    ],
    steps: [
      {
        step: 1,
        title: "Roast Sweet Potato",
        instruction:
          "Toss sweet potato cubes with olive oil, salt, and smoked paprika. Roast at 200°C (400°F) for 25 minutes until caramelized.",
      },
      {
        step: 2,
        title: "Cook Quinoa",
        instruction:
          "Rinse quinoa, combine with 2 cups water, bring to a boil, reduce heat, cover, and simmer 15 minutes. Fluff with a fork.",
      },
      {
        step: 3,
        title: "Crispy Chickpeas",
        instruction:
          "Toss drained chickpeas with olive oil, cumin, and garlic powder. Roast alongside sweet potato for 20 minutes.",
      },
      {
        step: 4,
        title: "Make Tahini Dressing",
        instruction:
          "Whisk tahini, lemon juice, maple syrup, sriracha, and 2–3 tbsp warm water until smooth and pourable.",
      },
      {
        step: 5,
        title: "Assemble Bowls",
        instruction:
          "Divide quinoa between bowls. Arrange sweet potato, chickpeas, avocado slices, cabbage, carrot, and edamame in sections. Drizzle generously with tahini dressing and sprinkle sesame seeds.",
      },
    ],
  },
  {
    id: "r8",
    title: "Spicy Thai Coconut Soup",
    description:
      "A fragrant lemongrass and coconut milk soup loaded with mushrooms, tofu, and fresh Thai herbs.",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&h=600&q=80",
    category: "vegan",
    cookTime: "25 mins",
    prepTime: "15 mins",
    difficulty: "Easy",
    cuisine: "Thai",
    servings: 4,
    calories: "290 kcal",
    rating: 4.7,
    reviewCount: 389,
    tags: ["Vegan", "Thai", "Soup"],
    creator: {
      name: "Narin Suthipong",
      avatar:
        "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?auto=format&fit=crop&w=150&h=150&q=80",
    },
    ingredients: [
      { item: "Coconut milk (full-fat)", quantity: "2 cans (400ml each)" },
      { item: "Firm tofu, cubed", quantity: "200g" },
      { item: "Shiitake mushrooms, sliced", quantity: "150g" },
      { item: "Lemongrass stalks, bruised", quantity: "2" },
      { item: "Galangal slices", quantity: "4–5" },
      { item: "Kaffir lime leaves", quantity: "4" },
      { item: "Thai red chilies", quantity: "3–4" },
      { item: "Lime juice", quantity: "3 tbsp" },
      { item: "Soy sauce", quantity: "2 tbsp" },
      { item: "Vegetable stock", quantity: "1 cup" },
      { item: "Fresh cilantro + Thai basil", quantity: "for garnish" },
    ],
    steps: [
      {
        step: 1,
        title: "Infuse the Broth",
        instruction:
          "In a large pot, bring coconut milk and vegetable stock to a gentle simmer. Add lemongrass, galangal, and kaffir lime leaves. Simmer 10 minutes to infuse.",
      },
      {
        step: 2,
        title: "Add Protein & Veggies",
        instruction:
          "Add tofu cubes and sliced mushrooms. Simmer 8 minutes until mushrooms are tender.",
      },
      {
        step: 3,
        title: "Season & Spice",
        instruction:
          "Remove from heat. Stir in lime juice, soy sauce, and sliced Thai chilies. Adjust seasoning.",
      },
      {
        step: 4,
        title: "Serve",
        instruction:
          "Ladle into bowls, removing lemongrass and galangal if preferred. Garnish with fresh cilantro, Thai basil, and a drizzle of chili oil.",
      },
    ],
  },
  {
    id: "r9",
    title: "Vegan Chocolate Avocado Mousse",
    description:
      "Silky-smooth dark chocolate mousse made with ripe avocados — no dairy, all decadence.",
    image:
      "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&w=800&h=600&q=80",
    category: "vegan",
    cookTime: "10 mins",
    prepTime: "10 mins",
    difficulty: "Easy",
    cuisine: "Dessert",
    servings: 4,
    calories: "220 kcal",
    rating: 4.5,
    reviewCount: 201,
    tags: ["Vegan", "Dessert", "No-Bake"],
    creator: {
      name: "Ella Bloom",
      avatar:
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=150&h=150&q=80",
    },
    ingredients: [
      { item: "Ripe avocados", quantity: "2 large" },
      { item: "Dark cocoa powder", quantity: "⅓ cup" },
      { item: "Maple syrup", quantity: "¼ cup" },
      { item: "Vanilla extract", quantity: "1 tsp" },
      { item: "Almond milk", quantity: "3 tbsp" },
      { item: "Pinch of sea salt", quantity: "¼ tsp" },
      { item: "Dark chocolate shavings", quantity: "for garnish" },
      { item: "Fresh berries", quantity: "for serving" },
    ],
    steps: [
      {
        step: 1,
        title: "Blend Base",
        instruction:
          "Scoop avocado flesh into a food processor. Add cocoa powder, maple syrup, vanilla, almond milk, and salt.",
      },
      {
        step: 2,
        title: "Process Until Silky",
        instruction:
          "Blend for 2–3 minutes, scraping down sides, until completely smooth with no lumps. It should be thick and creamy like mousse.",
      },
      {
        step: 3,
        title: "Chill",
        instruction:
          "Transfer to serving glasses and refrigerate for at least 30 minutes to firm up.",
      },
      {
        step: 4,
        title: "Garnish & Serve",
        instruction:
          "Top with dark chocolate shavings and fresh berries before serving.",
      },
    ],
  },

  // ── Others (Desserts, Drinks, Snacks, Fusion) ──────
  {
    id: "r10",
    title: "Japanese Matcha Tiramisu",
    description:
      "A Japanese twist on the Italian classic — layers of matcha-soaked ladyfingers and mascarpone cream.",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&h=600&q=80",
    category: "others",
    cookTime: "30 mins",
    prepTime: "20 mins",
    difficulty: "Medium",
    cuisine: "Fusion",
    servings: 6,
    calories: "340 kcal",
    rating: 4.8,
    reviewCount: 445,
    tags: ["Dessert", "Fusion", "No-Bake"],
    creator: {
      name: "Yuki Tanaka",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
    },
    ingredients: [
      { item: "Ladyfinger biscuits", quantity: "24" },
      { item: "Mascarpone cheese", quantity: "500g" },
      { item: "Ceremonial grade matcha", quantity: "3 tbsp" },
      { item: "Eggs", quantity: "3" },
      { item: "Sugar", quantity: "½ cup" },
      { item: "Heavy cream", quantity: "1 cup" },
      { item: "Hot water", quantity: "1 cup" },
      { item: "Matcha powder (for dusting)", quantity: "1 tbsp" },
      { item: "White chocolate shavings", quantity: "for garnish" },
    ],
    steps: [
      {
        step: 1,
        title: "Prepare Matcha Soak",
        instruction:
          "Whisk 2 tbsp matcha into hot water until smooth. Let cool completely. This replaces the espresso in traditional tiramisu.",
      },
      {
        step: 2,
        title: "Make Cream Layer",
        instruction:
          "Separate eggs. Whisk yolks with sugar until pale. Fold in mascarpone. Whip cream to soft peaks and fold in gently.",
      },
      {
        step: 3,
        title: "Whip Egg Whites",
        instruction:
          "Beat egg whites to stiff peaks. Fold into mascarpone mixture in thirds for an airy texture.",
      },
      {
        step: 4,
        title: "Assemble Layers",
        instruction:
          "Quickly dip ladyfingers in matcha liquid (don't soak!). Layer in a dish, top with cream, repeat. Finish with cream on top.",
      },
      {
        step: 5,
        title: "Chill & Serve",
        instruction:
          "Refrigerate at least 6 hours (overnight is best). Dust with matcha powder and white chocolate shavings before serving.",
      },
    ],
  },
  {
    id: "r11",
    title: "Mango Passion Fruit Smoothie Bowl",
    description:
      "A thick, tropical smoothie bowl topped with granola, coconut flakes, and edible flowers.",
    image:
      "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&h=600&q=80",
    category: "others",
    cookTime: "5 mins",
    prepTime: "10 mins",
    difficulty: "Easy",
    cuisine: "Tropical",
    servings: 1,
    calories: "310 kcal",
    rating: 4.6,
    reviewCount: 289,
    tags: ["Breakfast", "Healthy", "Tropical"],
    creator: {
      name: "Kai Surf",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    },
    ingredients: [
      { item: "Frozen mango chunks", quantity: "1½ cups" },
      { item: "Passion fruit pulp", quantity: "2 fruits" },
      { item: "Banana (frozen)", quantity: "1" },
      { item: "Coconut milk", quantity: "½ cup" },
      { item: "Granola", quantity: "¼ cup" },
      { item: "Coconut flakes", quantity: "2 tbsp" },
      { item: "Chia seeds", quantity: "1 tbsp" },
      { item: "Fresh fruit (kiwi, berries)", quantity: "for topping" },
      { item: "Honey or agave", quantity: "1 tbsp (optional)" },
    ],
    steps: [
      {
        step: 1,
        title: "Blend the Base",
        instruction:
          "Blend frozen mango, banana, passion fruit pulp, and coconut milk until very thick and smooth. It should be thicker than a regular smoothie.",
      },
      {
        step: 2,
        title: "Pour & Arrange",
        instruction:
          "Pour into a wide bowl. Use the back of a spoon to smooth the surface.",
      },
      {
        step: 3,
        title: "Top It Off",
        instruction:
          "Arrange granola, coconut flakes, chia seeds, sliced kiwi, and berries in aesthetic rows across the top. Drizzle with honey if desired.",
      },
    ],
  },
  {
    id: "r12",
    title: "Churros with Chocolate Dipping Sauce",
    description:
      "Golden, crispy churros coated in cinnamon sugar, served with a rich Mexican hot chocolate dip.",
    image:
      "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&h=600&q=80",
    category: "others",
    cookTime: "30 mins",
    prepTime: "15 mins",
    difficulty: "Medium",
    cuisine: "Mexican",
    servings: 6,
    calories: "380 kcal",
    rating: 4.7,
    reviewCount: 612,
    tags: ["Dessert", "Fried", "Mexican"],
    creator: {
      name: "Rosa Hernandez",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    },
    ingredients: [
      { item: "Water", quantity: "1 cup" },
      { item: "Butter", quantity: "4 tbsp" },
      { item: "All-purpose flour", quantity: "1 cup" },
      { item: "Eggs", quantity: "2" },
      { item: "Vanilla extract", quantity: "1 tsp" },
      { item: "Sugar", quantity: "½ cup" },
      { item: "Cinnamon", quantity: "2 tsp" },
      { item: "Dark chocolate", quantity: "200g" },
      { item: "Heavy cream", quantity: "¾ cup" },
      { item: "Pinch of cayenne", quantity: "¼ tsp" },
      { item: "Vegetable oil", quantity: "for frying" },
    ],
    steps: [
      {
        step: 1,
        title: "Make Dough",
        instruction:
          "Bring water, butter, 1 tbsp sugar, and salt to a boil. Remove from heat, add flour all at once, stirring vigorously until a smooth ball forms.",
      },
      {
        step: 2,
        title: "Add Eggs",
        instruction:
          "Let dough cool slightly. Beat in eggs one at a time and vanilla until smooth and pipeable. Transfer to a piping bag with a star tip.",
      },
      {
        step: 3,
        title: "Fry Churros",
        instruction:
          "Heat oil to 190°C (375°F). Pipe 6-inch strips directly into oil, cutting with scissors. Fry 3–4 minutes, turning, until golden. Drain on paper towels.",
      },
      {
        step: 4,
        title: "Coat in Cinnamon Sugar",
        instruction:
          "Mix remaining sugar with cinnamon. Roll warm churros in the mixture until fully coated.",
      },
      {
        step: 5,
        title: "Chocolate Dip",
        instruction:
          "Heat cream until simmering. Pour over chopped chocolate and cayenne. Stir until smooth and glossy. Serve warm alongside churros.",
      },
    ],
  },
];
