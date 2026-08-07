<div align="center">

<img src="https://img.shields.io/badge/ZYMIO-Social%20Recipe%20Platform-FF9F1C?style=for-the-badge&logoColor=white&labelColor=1a1a2e" alt="Zymio Badge" />

# 🍳 Zymio

**A Modern, AI-Powered Social Recipe Discovery Platform**

*Discover recipes • Follow chefs • Get AI suggestions • Tip creators • Plan meals*

<br/>

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-9-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-4-010101?style=flat-square&logo=socket.io&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini%20AI-3.5-4285F4?style=flat-square&logo=google&logoColor=white)
![Razorpay](https://img.shields.io/badge/Razorpay-Test%20Mode-3395FF?style=flat-square&logo=razorpay&logoColor=white)

</div>

---

## Table of Contents

1. [Overview](#1-overview)
2. [Features](#2-features)
3. [Tech Stack](#3-tech-stack)
4. [Project Structure](#4-project-structure)
5. [Architecture & Working Flow](#5-architecture--working-flow)
6. [Database Schema](#6-database-schema)
7. [API Reference](#7-api-reference)
8. [Real-Time System](#8-real-time-system)
9. [AI Pipeline — Ask Zymio](#9-ai-pipeline--ask-zymio)
10. [Payment System — Razorpay Tips](#10-payment-system--razorpay-tips)
11. [Getting Started](#11-getting-started)
12. [Mock Payment Testing Guide](#12-mock-payment-testing-guide)
13. [Deployment](#13-deployment)

---

## 1. Overview

**Zymio** is a full-stack social recipe discovery platform where users share recipes, follow chefs, get AI-powered ingredient-based suggestions, plan weekly meals, generate grocery lists, and tip favorite creators — all in one responsive interface.

The app is a **monorepo** with a React frontend and a Node.js/Express backend, connected through REST APIs and WebSockets for real-time features.

| | |
|---|---|
| 🗂️ **Structure** | Monorepo (`frontend/` + `backend/`) |
| 🔌 **Communication** | REST API + Socket.IO |
| 🧠 **AI** | Google Gemini 3.5 Flash |
| 💳 **Payments** | Razorpay (test mode only) |
| 🗄️ **Database** | MongoDB Atlas |

---

## 2. Features

### 🍽️ Social & Content

| Feature | Description |
|---|---|
| **Social Feed** | Personalized feed from followed users, with dietary filtering |
| **Explore** | Global discovery feed of all public recipes, newest first |
| **Recipe Posts** | Multi-media recipes with ingredients, steps, nutrition, and dietary tags |
| **Like & Save** | Like recipes and save them to a personal collection |
| **Comments** | Nested comments with real-time updates via WebSocket |
| **Follow System** | Follow/unfollow chefs to curate your feed |
| **Share** | Generate shareable recipe links |
| **Profiles** | Full profile pages with recipes, followers, following, and bio |

### 🤖 AI-Powered

| Feature | Description |
|---|---|
| **Ask Zymio** | Enter available ingredients → get recommendations from the Zymio database *and* AI-generated ideas |
| **Ingredient Matching** | Normalizes and ranks recipes by ingredient-overlap percentage |
| **AI Fallback** | If database matches score below 40%, Gemini generates original recipes instead |

### 📅 Meal Planning & Grocery

| Feature | Description |
|---|---|
| **Weekly Meal Planner** | Plan breakfast, lunch, and dinner per day from saved/explored recipes |
| **Grocery List Generator** | Aggregates and deduplicates ingredients from the meal plan into a checkable list |
| **Smart Aggregation** | Merges compatible units (500 g + 200 g → 700 g) and categorizes items (Dairy, Vegetables, Spices…) |

### 💰 Creator Monetization

| Feature | Description |
|---|---|
| **Tip Creators** | Send ₹20–₹10,000 tips via Razorpay |
| **Earnings Dashboard** | Total earnings, weekly/monthly breakdowns, per-recipe earnings, tip history |
| **Payment Profile** | Creators set UPI or bank details for payouts |
| **Test-Mode Safety** | Server refuses to start if a *live* Razorpay key is detected |

### 🔔 Real-Time Notifications

| Feature | Description |
|---|---|
| **Instant Push** | Socket.IO delivers likes, comments, follows, and tips instantly |
| **Smart Aggregation** | Groups repeat events, e.g. *"Alice, Bob, and 3 others liked your recipe"* |
| **Auto-Expiry** | Notifications auto-delete after 60 days via a MongoDB TTL index |

### 🔐 Authentication & Security

| Feature | Description |
|---|---|
| **JWT Auth** | Token-based auth via HTTP-only cookies, with Bearer-token fallback |
| **Token Versioning** | Each login bumps `tokenVersion`, invalidating older sessions |
| **Password Hashing** | bcrypt, 10 salt rounds |
| **Helmet & CORS** | Security headers and cross-origin protection |
| **Ownership Middleware** | Users can only edit or delete their own recipes |

---

## 3. Tech Stack

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| [React](https://react.dev/) | 19 | UI framework |
| [Vite](https://vitejs.dev/) | 8 | Build tool & dev server |
| [React Router](https://reactrouter.com/) | 7 | Client-side routing |
| [Tailwind CSS](https://tailwindcss.com/) | 4 | Utility-first styling |
| [Axios](https://axios-http.com/) | 1.18 | HTTP client + interceptors |
| [Socket.IO Client](https://socket.io/) | 4.8 | Real-time communication |
| [Lucide React](https://lucide.dev/) | 1.23 | Icon library |
| [React Hot Toast](https://react-hot-toast.com/) | 2.6 | Toast notifications |
| [date-fns](https://date-fns.org/) | 4.4 | Date utilities |
| clsx + tailwind-merge | – | Conditional class merging |

### Backend

| Technology | Version | Purpose |
|---|---|---|
| [Node.js](https://nodejs.org/) | 18+ | JavaScript runtime |
| [Express](https://expressjs.com/) | 5 | Web framework |
| [MongoDB](https://www.mongodb.com/) + [Mongoose](https://mongoosejs.com/) | 9.7 | Database + ODM |
| [Socket.IO](https://socket.io/) | 4.8 | Real-time server |
| [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken) | 9 | Stateless auth |
| [bcrypt](https://github.com/kelektiv/node.bcrypt.js) | 6 | Password hashing |
| [Cloudinary](https://cloudinary.com/) | 2.10 | Media storage & optimization |
| [Razorpay](https://razorpay.com/) | 2.9 | Payments (test mode) |
| [@google/genai](https://ai.google.dev/) | 2.15 | Gemini integration |
| [Multer](https://github.com/expressjs/multer) | 2.2 | Multipart uploads |
| [Helmet](https://helmetjs.github.io/) | 8 | Security headers |
| [Morgan](https://github.com/expressjs/morgan) | 1.11 | Request logging |

---

## 4. Project Structure

```text
zymio/
├── frontend/                    React 19 + Vite SPA
│   └── src/
│       ├── api/                 Axios service layer (16 modules)
│       ├── components/          Reusable UI (13 groups)
│       ├── context/              AuthContext · SocketContext · UploadContext
│       ├── hooks/                8 custom hooks (feed, comments, notifications…)
│       ├── pages/                11 route groups
│       ├── utils/                Formatters, share URLs, media helpers
│       └── data/                 Mock data (development)
│
├── backend/                     Express 5 + MongoDB API
│   ├── config/                   db.js · cloudinary.js
│   ├── controllers/              18 route handlers
│   ├── middlewares/               auth · errorHandler · ownership · upload
│   ├── models/                   12 Mongoose schemas
│   ├── routes/                   19 route files
│   ├── services/                 8 business-logic services
│   ├── socket/                   Socket.IO init & auth
│   ├── utils/                    Errors, responses, dietary constants
│   ├── validators/               Input validation
│   ├── seed/                     DB seed scripts
│   ├── app.js                    Express app + middleware
│   └── server.js                 Entry point + safety checks
│
└── README.md
```

<details>
<summary><strong>Expand full directory tree</strong></summary>

```text
zymio/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── axios.js               Base Axios instance + interceptors
│   │   │   ├── ai.js                  Ask Zymio AI endpoints
│   │   │   ├── comment.js             Comment CRUD
│   │   │   ├── earnings.js            Creator earnings API
│   │   │   ├── explore.js             Explore feed
│   │   │   ├── feed.js                Personalized feed
│   │   │   ├── grocery.js             Grocery list operations
│   │   │   ├── like.js                Like/unlike actions
│   │   │   ├── meal.js                Meal planner
│   │   │   ├── notification.js        Notification management
│   │   │   ├── profile.js             User profile
│   │   │   ├── recipe.js              Recipe CRUD
│   │   │   ├── saved.js               Saved recipes
│   │   │   ├── tips.js                Razorpay tip operations
│   │   │   ├── upload.js              Cloudinary uploads
│   │   │   └── user.js                User management
│   │   ├── components/
│   │   │   ├── comment/  feed/  layout/  loader/  media/
│   │   │   ├── notification/  nutrition/  profile/  recipe/
│   │   │   ├── share/  sidebar/  tips/  ui/
│   │   ├── context/
│   │   │   ├── AuthContext.jsx         Authentication state & methods
│   │   │   ├── SocketContext.jsx       Socket.IO connection manager
│   │   │   └── UploadContext.jsx       Recipe upload state & progress
│   │   ├── hooks/
│   │   │   ├── useComments.js  useDebounce.js  useExplore.js
│   │   │   ├── useFeed.js  useNotificationSocket.js
│   │   │   ├── useNotifications.js  useProfile.js  useSavedRecipes.js
│   │   ├── pages/
│   │   │   ├── about/  ask-zymio/  auth/  earnings/  explore/
│   │   │   ├── grocery-list/  meal-planner/  profile/  recipes/
│   │   │   ├── saved/  search/
│   │   ├── utils/
│   │   │   ├── razorpay.js  formatters.js  timeAgo.js  shareUrl.js
│   │   │   ├── cn.js  analyzeMedia.js  cropImage.js  dietary.constants.js
│   │   ├── App.jsx                     Root component with routing
│   │   ├── main.jsx                    Application entry point
│   │   └── index.css                   Global styles & design tokens
│   ├── index.html
│   ├── vite.config.js
│   ├── vercel.json
│   └── package.json
│
├── backend/
│   ├── config/
│   │   ├── db.js                       MongoDB connection setup
│   │   └── cloudinary.js               Cloudinary SDK config + upload stream
│   ├── controllers/
│   │   ├── ai.controller.js            Ask Zymio AI pipeline orchestrator
│   │   ├── auth.controller.js          Register, Login, Logout, GetMe
│   │   ├── comment.controller.js       Comment CRUD with notifications
│   │   ├── earnings.controller.js      Creator earnings dashboard
│   │   ├── explore.controller.js       Global explore feed
│   │   ├── feed.controller.js          Personalized social feed
│   │   ├── grocery.controller.js       Grocery list generate/toggle/add
│   │   ├── like.controller.js          Like/unlike with notifications
│   │   ├── meal.controller.js          Meal plan CRUD
│   │   ├── notification.controller.js  Notification fetch & mark-read
│   │   ├── profile.controller.js       Profile data retrieval
│   │   ├── recipe.controller.js        Full recipe CRUD
│   │   ├── saved.controller.js         Save/unsave recipes + collections
│   │   ├── search.controller.js        Full-text search
│   │   ├── tip.controller.js           Razorpay order creation & verification
│   │   ├── upload.controller.js        Cloudinary media upload
│   │   ├── user.controller.js          User management & follow system
│   │   └── webhook.controller.js       Razorpay webhook handler
│   ├── middlewares/
│   │   ├── auth.js                     JWT authentication guard
│   │   ├── errorHandler.js             Global error handler
│   │   ├── logger.js                   Request logging
│   │   ├── notFound.js                 404 handler
│   │   ├── ownership.js                Resource ownership verification
│   │   └── upload.middleware.js        Multer file upload config
│   ├── models/
│   │   ├── User.model.js  Recipe.model.js  Comment.model.js  Like.model.js
│   │   ├── Follow.model.js  SavedRecipe.model.js  Collection.model.js
│   │   ├── Notification.model.js  MealPlan.model.js  GroceryList.model.js
│   │   ├── Tip.model.js  CreatorPaymentProfile.model.js  index.js
│   ├── routes/                         19 Express route definitions
│   ├── services/
│   │   ├── gemini.service.js               Google Gemini AI integration
│   │   ├── notification.service.js         Notification creation + Socket emit
│   │   ├── recipeRanking.service.js        Ingredient match scoring algorithm
│   │   ├── recipeRetrieval.service.js      Candidate recipe fetching
│   │   ├── ingredientNormalizer.service.js Ingredient text normalization
│   │   ├── groceryList.service.js          Grocery aggregation engine
│   │   ├── dietaryValidation.service.js    Dietary tag validation
│   │   └── cloudinary.service.js           Cloudinary upload helper
│   ├── socket/
│   │   └── socket.js                   Socket.IO initialization & auth
│   ├── utils/
│   │   ├── apiError.js  apiResponse.js  response.js
│   │   ├── dietary.constants.js  logger.js  grocery/
│   ├── validators/                     Input validation
│   ├── seed/                           Database seed scripts
│   ├── scripts/                        Maintenance scripts
│   ├── app.js                          Express app setup & middleware
│   └── server.js                       Server entry point + safety checks
│
└── README.md
```

</details>

---

## 5. Architecture & Working Flow

### 5.1 High-Level Architecture

```mermaid
flowchart TB
    subgraph Client["🖥️ Client — React 19 + Vite SPA"]
        Pages["Pages<br/>11 route groups"]
        Components["Components<br/>13 groups"]
        Context["Context Providers<br/>Auth · Socket · Upload"]
        Hooks["Custom Hooks (8) + API Layer (16)"]
        Pages --> Hooks
        Components --> Hooks
        Context --> Hooks
    end

    Hooks -->|REST| API["Express 5 API<br/>19 route groups"]
    Hooks -->|WebSocket| Socket["Socket.IO Server<br/>user & post rooms"]
    Hooks -->|CDN| Cloudinary["Cloudinary<br/>Media CDN"]

    API --> Controllers["Controllers (18)"] --> Services["Services (8)"] --> Middlewares["Middlewares (6)"]

    Middlewares --> Mongo[("MongoDB Atlas<br/>12 models")]
    Services --> Gemini["Gemini AI API<br/>Recipe recommendations"]
    Services --> Razorpay["Razorpay Gateway<br/>Payments (test)"]
```

### 5.2 Authentication Flow

```mermaid
sequenceDiagram
    participant U as User Browser
    participant S as Server

    U->>S: POST /api/auth/register or /login
    S->>S: 1. Validate input
    S->>S: 2. Hash password (bcrypt, 10 salt)
    S->>S: 3. Create/find user
    S->>S: 4. Generate JWT (7-day expiry)
    S->>S: 5. Set HTTP-only cookie
    S->>S: 6. Increment tokenVersion
    S-->>U: { user, token, cookie }

    Note over U,S: Subsequent requests
    U->>S: Authorization: Bearer token — OR — Cookie: jwt
    S->>S: Auth Middleware:<br/>verify JWT → match tokenVersion →<br/>check status active → attach req.user
```

**Key security features**
- **Token versioning** — each login bumps `tokenVersion`; tokens with a stale version are rejected, enabling instant logout across all devices.
- **Dual token support** — JWT is set as an HTTP-only cookie *and* returned in the response body for cross-origin/localStorage fallback.
- **Auto-logout** — the Axios interceptor fires an `auth-unauthorized` event on any 401, triggering cleanup in `AuthContext`.

### 5.3 Personalized Feed Flow

```mermaid
flowchart LR
    A["GET /api/feed?limit=10&cursor=..."] --> B["1. Fetch user's follow list"]
    B --> C["2. Query recipes:<br/>author ∈ follows + self<br/>visibility: public · status: published"]
    C --> D["3. Apply dietary filters<br/>(saved prefs or query params)"]
    D --> E["4. Cursor-based pagination<br/>(createdAt < cursor)"]
    E --> F["5. Batch-resolve isLiked / isSaved"]
    F --> G["{ posts[], nextCursor, hasMore }"]
```

The **Explore feed** works the same way but shows *all* public recipes globally (not just follows), using a base64-encoded cursor of `createdAt` + `_id` for precise keyset pagination.

### 5.4 Recipe Post & Upload Flow

```mermaid
flowchart TB
    A["User fills recipe form<br/>title · ingredients · steps · media"] --> B["UploadContext.startUpload()"]
    B -->|"per file"| C["POST /api/upload"]
    C --> D["Multer parses multipart data"]
    D --> E["Cloudinary uploadStream<br/>(auto quality/type detection)"]
    E -->|"{ url, public_id }"| B
    B -->|"all files uploaded"| F["POST /api/recipes (or PUT for edit)"]
    F --> G["Validate fields → normalize ingredients →<br/>auto-classify dietary tags → save to MongoDB →<br/>increment user's recipesCount"]
```

### 5.5 Real-Time Notification Flow

```mermaid
sequenceDiagram
    participant A as User A
    participant API as like.controller.js
    participant NS as notification.service.js
    participant IO as Socket.IO
    participant B as User B

    A->>API: POST /api/posts/:id/like
    API->>API: Create Like · increment likesCount
    API->>NS: handleLike(recipientB, actorA, postId)
    NS->>NS: Recent (<24h) like notification for this post?
    alt exists
        NS->>NS: Add actor to previewActors,<br/>increment aggregationCount, mark unread
        NS->>IO: emit "notification:update"
    else new
        NS->>NS: Create Notification document
        NS->>IO: emit "notification:new"
    end
    IO->>B: io.to(userB_id).emit(...)
    Note over B: Delivered instantly via useNotificationSocket
```

**Socket rooms**
- **User room** (`socket.join(userId)`) — every authenticated user joins their own room for personal notifications.
- **Post room** (`socket.join('post:<postId>')`) — viewers of a recipe detail page join that post's room for live comment updates.

---

## 6. Database Schema

```mermaid
erDiagram
    USER ||--o{ RECIPE : creates
    USER ||--o{ LIKE : gives
    USER ||--o{ COMMENT : writes
    USER ||--o{ FOLLOW : follows
    USER ||--o{ SAVED_RECIPE : saves
    USER ||--o{ NOTIFICATION : receives
    USER ||--o{ MEAL_PLAN : plans
    USER ||--o{ GROCERY_LIST : generates
    USER ||--o| CREATOR_PAYMENT_PROFILE : has
    USER ||--o{ TIP : sends
    USER ||--o{ TIP : receives

    RECIPE ||--o{ LIKE : receives
    RECIPE ||--o{ COMMENT : has
    RECIPE ||--o{ SAVED_RECIPE : saved_in

    TIP }o--|| RECIPE : tips_on
    NOTIFICATION }o--o| RECIPE : about
    NOTIFICATION }o--o| COMMENT : about
    MEAL_PLAN ||--o{ RECIPE : includes
    GROCERY_LIST ||--o{ RECIPE : sourced_from
```

### Key Models

| Model | Key Fields | Notes |
|---|---|---|
| **User** | username, fullName, email, password, profileImage, bio, followersCount, followingCount, recipesCount, role, status, dietaryPreferences, tokenVersion | Roles: `user`, `admin`, `creator` |
| **Recipe** | author, title, description, ingredients[], steps[], cookTime, prepTime, servings, difficulty, cuisine, mealType, primaryDiet, dietaryTags[], media[], nutrition, likesCount, commentsCount, savedCount, visibility, status | Multi-media carousel support |
| **Tip** | sender, recipient, post, amount, currency, razorpayOrderId, razorpayPaymentId, paymentStatus, paymentMode (`test` only), settlementMode, simulatedSettlementStatus | Amount range: ₹20–₹10,000 |
| **CreatorPaymentProfile** | user, earningsEnabled, preferredPayoutMethod (upi/bank), accountHolderName, demoAccountNumber, ifscCode, upiId, paymentMode (`test` only) | Hardcoded to test mode |
| **MealPlan** | user, weekStart, meals[] (date, breakfast, lunch, dinner) | Unique per user + week |
| **GroceryList** | user, weekStart, weekEnd, items[] (name, quantity, unit, category, checked, source), lastGeneratedAt | Auto-generated from meal plans |
| **Notification** | recipient, actor, type, post, comment, tipAmount, aggregationKey, aggregationCount, previewActors[], isRead, expiresAt | TTL: 60-day auto-delete |

---

## 7. API Reference

### Authentication

| Method | Endpoint | Auth | Description |
|---|---|:---:|---|
| POST | `/api/auth/register` | – | Register a new user |
| POST | `/api/auth/login` | – | Login with email & password |
| POST | `/api/auth/logout` | ✓ | Clear session |
| GET | `/api/auth/me` | ✓ | Get current authenticated user |

### Feed & Explore

| Method | Endpoint | Auth | Description |
|---|---|:---:|---|
| GET | `/api/feed` | ✓ | Personalized feed (followed users + self) |
| GET | `/api/explore` | ✓ | Global chronological explore feed |

### Recipes

| Method | Endpoint | Auth | Description |
|---|---|:---:|---|
| POST | `/api/recipes` | ✓ | Create a new recipe |
| GET | `/api/recipes/:id` | – | Get recipe details |
| PUT | `/api/recipes/:id` | ✓ | Update recipe (owner only) |
| DELETE | `/api/recipes/:id` | ✓ | Delete recipe (owner only) |

### Social Interactions

| Method | Endpoint | Auth | Description |
|---|---|:---:|---|
| POST | `/api/posts/:id/like` | ✓ | Toggle like on a recipe |
| POST | `/api/posts/:id/save` | ✓ | Toggle save on a recipe |
| POST | `/api/posts/:id/comments` | ✓ | Add a comment |
| GET | `/api/posts/:id/comments` | ✓ | Get comments for a recipe |
| GET | `/api/share/:id` | – | Get recipe data for sharing |

### Users & Profiles

| Method | Endpoint | Auth | Description |
|---|---|:---:|---|
| GET | `/api/profile/:id` | – | Get user profile |
| GET | `/api/users/:id/recipes` | – | Get user's recipes |
| POST | `/api/users/:id/follow` | ✓ | Follow/unfollow a user |
| PUT | `/api/users/settings` | ✓ | Update user settings |
| GET | `/api/search` | ✓ | Search recipes and users |

### AI Recommendations

| Method | Endpoint | Auth | Description |
|---|---|:---:|---|
| POST | `/api/ai/suggestions` | ✓ | Get AI recipe recommendations |

### Meal Planning & Grocery

| Method | Endpoint | Auth | Description |
|---|---|:---:|---|
| GET | `/api/meals` | ✓ | Get weekly meal plan |
| PUT | `/api/meals` | ✓ | Update meal plan slot |
| POST | `/api/grocery/generate` | ✓ | Generate grocery list from meal plan |
| GET | `/api/grocery` | ✓ | Get current grocery list |
| PATCH | `/api/grocery/toggle/:itemId` | ✓ | Toggle grocery item checked state |

### Payments & Earnings

| Method | Endpoint | Auth | Description |
|---|---|:---:|---|
| POST | `/api/tips/create-order` | ✓ | Create Razorpay order for tipping |
| POST | `/api/tips/verify` | ✓ | Verify Razorpay payment signature |
| GET | `/api/earnings/profile` | ✓ | Get creator payment profile |
| POST | `/api/earnings/profile` | ✓ | Update creator payment profile |
| GET | `/api/earnings/summary` | ✓ | Get earnings summary (total/monthly/weekly) |
| GET | `/api/earnings/recipes` | ✓ | Get earnings grouped by recipe |
| GET | `/api/earnings/history` | ✓ | Get tip history with pagination |
| POST | `/api/webhooks/razorpay` | – | Razorpay webhook (signature-verified) |

### Media & Notifications

| Method | Endpoint | Auth | Description |
|---|---|:---:|---|
| POST | `/api/upload` | ✓ | Upload image/video to Cloudinary |
| GET | `/api/notifications` | ✓ | Get paginated notifications |
| PATCH | `/api/notifications/read` | ✓ | Mark notifications as read |

---

## 8. Real-Time System

### Socket.IO Events

| Event | Direction | Payload | Description |
|---|---|---|---|
| `notification:new` | Server → Client | Full notification object | New notification (like, comment, follow, tip) |
| `notification:update` | Server → Client | Updated notification object | Aggregated notification updated |
| `join-post` | Client → Server | `{ postId }` | Join a post room for live comments |
| `leave-post` | Client → Server | `{ postId }` | Leave a post room |
| `new-comment` | Server → Client | Comment object | New comment on a post being viewed |

### Socket Authentication

Socket connections reuse the JWT auth system:
1. Parse JWT from `socket.handshake.auth.token` or cookies
2. Verify the token and `tokenVersion`
3. Attach `socket.userId` for room management

---

## 9. AI Pipeline — Ask Zymio

```mermaid
flowchart TB
    Input["User inputs ingredients<br/>e.g. chicken, garlic, rice, soy sauce"] --> N

    subgraph N["1 · Normalize — ingredientNormalizer.service.js"]
        N1["Lowercase · remove plurals · trim whitespace<br/>filter empties · cap at 30 ingredients"]
    end

    N --> R
    subgraph R["2 · Retrieve — recipeRetrieval.service.js"]
        R1["Query MongoDB for recipes whose normalized<br/>ingredients overlap the input (up to 50 candidates)"]
    end

    R --> K
    subgraph K["3 · Rank — recipeRanking.service.js"]
        K1["Score match % per candidate · sort by match %<br/>then fewest missing ingredients · take top 10"]
    end

    K --> AI
    subgraph AI["4 · AI Enhance — gemini.service.js"]
        AI1["Send top 10 to Gemini 3.5 Flash with a structured<br/>JSON schema → summary, zymioRecommendations[],<br/>aiSuggestions[] (if fewer than 3 strong DB matches)"]
    end

    AI --> H
    subgraph H["5 · Hydrate — ai.controller.js"]
        H1["Map Gemini's recipeIds to full recipe objects ·<br/>filter hallucinated IDs · fall back to DB matches<br/>if Gemini fails"]
    end

    H --> Out["{ normalizedIngredients, zymioMatches[],<br/>aiSuggestions[], summary }"]
```

**Safety measures**
- Gemini is instructed to **never invent recipe IDs** — it may only reference IDs from the supplied candidate list.
- Any hallucinated IDs are filtered out during hydration.
- If the Gemini API fails entirely, the system falls back gracefully to pure database-ranked results.

---

## 10. Payment System — Razorpay Tips

### 10.1 Payment Architecture

```mermaid
sequenceDiagram
    participant F as Frontend (TipModal)
    participant B as Backend API
    participant R as Razorpay Gateway
    participant DB as MongoDB

    F->>F: 1. Select amount (₹20–₹10,000)
    F->>B: POST /tips/create-order
    B->>B: Validate: amount range, not self-tip, tips enabled
    B->>R: orders.create
    R-->>B: order object
    B->>DB: Create Tip (status: created)
    B-->>F: { keyId, orderId, amount }

    F->>F: 2. Load Razorpay.js checkout
    F->>R: 3. User pays in Razorpay popup
    R-->>F: callback with signature

    F->>B: POST /tips/verify
    B->>B: HMAC-SHA256 verify signature
    B->>DB: Update Tip (status: paid)
    B->>F: emit Socket notification to creator
    B-->>F: success
```

### 10.2 Dual Verification System

1. **Client-side verification** (`POST /api/tips/verify`) — after the Razorpay popup returns, the frontend sends `razorpay_order_id`, `razorpay_payment_id`, and `razorpay_signature`; the backend verifies the HMAC-SHA256 signature with `RAZORPAY_KEY_SECRET`.
2. **Webhook verification** (`POST /api/webhooks/razorpay`) — Razorpay also sends server-to-server `payment.captured` / `payment.failed` events, so payments are recorded even if the browser closes early. Verified with `RAZORPAY_WEBHOOK_SECRET`.

### 10.3 Safety Guards

| Guard | Implementation |
|---|---|
| **Live key detection** | `server.js` refuses to start if `RAZORPAY_KEY_ID` starts with `rzp_live_` while `PAYMENTS_MODE=test` |
| **Hardcoded test mode** | `Tip.paymentMode` and `CreatorPaymentProfile.paymentMode` enums only allow `'test'` |
| **Simulated settlement** | Settlements are marked `'simulated'` — no real money moves |
| **Amount limits** | Enforced on both frontend and backend: ₹20 min, ₹10,000 max |
| **Self-tip prevention** | Backend rejects tips where sender === recipe author |

---

## 11. Getting Started

### Prerequisites

| Requirement | Version | Notes |
|---|---|---|
| **Node.js** | ≥ 18 | Required for frontend and backend |
| **npm** | ≥ 9 | Ships with Node.js |
| **MongoDB** | ≥ 6 | Local instance or [MongoDB Atlas](https://cloud.mongodb.com/) free tier |

### External Service Accounts (free)

| Service | Purpose | Sign Up |
|---|---|---|
| **MongoDB Atlas** | Database hosting | [cloud.mongodb.com](https://cloud.mongodb.com/) |
| **Cloudinary** | Image/video CDN | [cloudinary.com](https://cloudinary.com/) |
| **Google AI Studio** | Gemini API key | [aistudio.google.com](https://aistudio.google.com/) |
| **Razorpay** | Payment gateway (test) | [dashboard.razorpay.com](https://dashboard.razorpay.com/) |

### Environment Variables

**Backend** — `backend/.env` (copy from `backend/.env.example`)

```env
# Server
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Database
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/zymio?retryWrites=true&w=majority

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLOUDINARY_UPLOAD_PRESET=your_upload_preset

# Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key

# Razorpay (test mode only!)
PAYMENTS_MODE=test
RAZORPAY_KEY_ID=rzp_test_XXXXXXXXXXXX
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
RAZORPAY_WEBHOOK_SECRET=your_razorpay_webhook_secret
```

**Frontend** — `frontend/.env` (copy from `frontend/.env.example`)

```env
VITE_API_URL=http://localhost:5000/api
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

### Run the Project

```bash
# 1. Clone
git clone https://github.com/your-username/zymio.git
cd zymio

# 2. Backend  → http://localhost:5000
cd backend
npm install
npm run dev

# 3. Frontend (new terminal) → http://localhost:5173
cd frontend
npm install
npm run dev

# 4. Seed sample data (optional)
cd backend
npm run seed:users
```

> Health check: `GET http://localhost:5000/api/health`

---

## 12. Mock Payment Testing Guide

> ⚠️ **Zymio uses Razorpay in TEST MODE only — no real money is ever charged.**

<table>
<tr><td width="28"><strong>1</strong></td><td>

**Set up a Razorpay test account**
Sign up at [dashboard.razorpay.com](https://dashboard.razorpay.com/) → switch to **Test Mode** → **Settings → API Keys → Generate Test Key** → copy `Key ID` (starts `rzp_test_`) and `Key Secret`. For webhooks: **Settings → Webhooks → Add New Webhook**, URL `https://your-backend-url/api/webhooks/razorpay`, events `payment.captured` / `payment.failed`, copy the webhook secret.

</td></tr>
<tr><td><strong>2</strong></td><td>

**Configure environment**
Add `PAYMENTS_MODE=test`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET` to `backend/.env`.

</td></tr>
<tr><td><strong>3</strong></td><td>

**Enable tips as a creator**
Log in → **Earnings** (`/earnings`) → enable **Accept Tips** → add payment details (UPI: any demo ID like `success@razorpay`; Bank: any demo account number + IFSC `RAZR0000001`).

</td></tr>
<tr><td><strong>4</strong></td><td>

**Send a test tip**
Log in with a *different* account (self-tips are blocked) → open a recipe by the creator → **Tip** → choose an amount → **Send Tip**.

</td></tr>
<tr><td><strong>5</strong></td><td>

**Pay with a test card** — see table below.

</td></tr>
<tr><td><strong>6</strong></td><td>

**Verify** — the sender sees a success confirmation, the creator gets a real-time notification, and the tip appears on the creator's **Earnings** page.

</td></tr>
</table>

### Test Cards

| Card Number | Network | Result |
|---|---|---|
| `4100 2800 0000 1007` | VISA | ✅ Success *(recommended)* |
| `4111 1111 1111 1111` | VISA | ✅ Success |
| `5104 0600 0000 0008` | Mastercard | ✅ Success |
| `5267 3181 8797 5449` | Mastercard | ❌ Failure |

Use any future expiry (e.g. `12/35`), any 3-digit CVV, any cardholder name, and OTP `1234` if prompted.

### Payment Flow Summary

```mermaid
flowchart LR
    A["Tip → Amount → Send"] --> B["Backend creates Razorpay order<br/>(₹ × 100 = paise)"]
    B --> C["Razorpay checkout popup"]
    C --> D["Card 4100 2800 0000 1007<br/>12/35 · 123 · OTP 1234"]
    D --> E["Frontend sends signature to backend"]
    E --> F["Backend verifies HMAC-SHA256<br/>→ Tip marked paid"]
    F --> G["Socket.IO notifies creator"]
    G --> H["✅ Tip recorded in Earnings"]
```

### Troubleshooting

| Issue | Solution |
|---|---|
| "Payment gateway not configured" | Ensure `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` are set in `backend/.env` |
| "Creator has not enabled tips" | The recipe author must enable **Accept Tips** on `/earnings` |
| "You cannot tip your own recipe" | Log in with a different account than the recipe author |
| Razorpay popup doesn't open | Check the browser's popup blocker; confirm you're on `http://localhost:5173` |
| "FATAL ERROR: Live Razorpay key detected" | You're using `rzp_live_...` with `PAYMENTS_MODE=test` — switch to test keys |
| Payment stuck on "Processing" | The popup may have been dismissed — refresh and retry |

---

## 13. Deployment

### Frontend (Vercel)

`frontend/vercel.json` handles SPA routing:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

1. Connect the GitHub repo to [Vercel](https://vercel.com/)
2. Set the root directory to `frontend`
3. Add env vars (`VITE_API_URL`, `VITE_CLOUDINARY_*`)
4. Deploy

### Backend (Render / Railway / VPS)

1. Root directory: `backend`
2. Build command: `npm install`
3. Start command: `npm start`
4. Add all env vars from `.env.example`
5. Allow the deployment IP in MongoDB Atlas network access

---

<div align="center">

**Built with ❤️ by Pragyan**

![Made with](https://img.shields.io/badge/Made%20with-React%20%2B%20Express%20%2B%20MongoDB-FF9F1C?style=for-the-badge)

*This project is for educational and demonstration purposes.*

</div>
