# Database Documentation

This document provides an overview of the MongoDB models and relationships used in the Zymio platform.

## Models

### 1. User (`User.model.js`)
Handles all user profile and authentication data.
- **Fields:** username, fullName, email, password, profileImage, bio, location, website, counters (followers, following, recipes, saved), isVerified, role, status, preferences.
- **Enums:** 
  - `role`: user, admin, creator
  - `status`: active, blocked, deleted
- **Indexes:** `username` (unique), `email` (unique).
- **Relationships:** Referenced by Recipe, Comment, SavedRecipe, Follow, Collection, MealPlan, Notification.

### 2. Recipe (`Recipe.model.js`)
Core model for recipes created by users.
- **Fields:** author, title, description, ingredients (nested), steps (nested), cookTime, prepTime, servings, difficulty, cuisine, mealType, dietaryTags, images/videos, nutrition, counters, averageRating, totalRatings, visibility, status.
- **Enums:**
  - `visibility`: public, private, followersOnly
  - `status`: draft, published, archived
- **Indexes:** `author`, `title`, `cuisine`, `dietaryTags`, `createdAt`.
- **Relationships:** Belongs to a User (`author`). Referenced by Comment, SavedRecipe, Collection, MealPlan.

### 3. Comment (`Comment.model.js`)
User comments on recipes.
- **Fields:** recipe, author, content, likes.
- **Indexes:** `recipe`.
- **Relationships:** Belongs to a User and a Recipe.

### 4. SavedRecipe (`SavedRecipe.model.js`)
Tracks recipes saved by users.
- **Fields:** user, recipe, savedAt.
- **Indexes:** Compound unique index on `{ user: 1, recipe: 1 }`.
- **Relationships:** Links a User to a Recipe.

### 5. Follow (`Follow.model.js`)
Manages user follow graphs.
- **Fields:** follower, following.
- **Indexes:** Compound unique index on `{ follower: 1, following: 1 }`.
- **Relationships:** Links a User (follower) to a User (following).

### 6. Collection (`Collection.model.js`)
Custom recipe collections/playlists created by users.
- **Fields:** owner, name, description, coverImage, recipes (array), visibility.
- **Enums:**
  - `visibility`: public, private
- **Indexes:** `owner`.
- **Relationships:** Belongs to a User. Contains multiple Recipes.

### 7. MealPlan (`MealPlan.model.js`)
Weekly meal plans organized by days and meals.
- **Fields:** owner, weekStart, days (array of objects containing breakfast, lunch, dinner, snacks).
- **Indexes:** `owner`.
- **Relationships:** Belongs to a User. Days reference multiple Recipes.

### 8. Notification (`Notification.model.js`)
System and user activity notifications.
- **Fields:** recipient, sender, type, message, referenceId, isRead.
- **Enums:**
  - `type`: follow, like, comment, save, recipe, system
- **Indexes:** `recipient`, `createdAt`.
- **Relationships:** Belongs to a User (`recipient` and `sender`). Polymorphic reference (`referenceId`).

## Global Validations & Conventions
- All models (except explicit mapping tables like `SavedRecipe` where it might not make sense for `updatedAt`) have Mongoose `timestamps: true` enabled.
- Strings are validated using `trim: true` and emails use `lowercase: true`.
- Compound indexes are utilized for mapping tables to prevent duplicates at the database level.
