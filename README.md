# Zymio

Zymio is a modern, social recipe and food discovery platform. It provides users with an interactive feed, recipe exploration, profile management, and AI-powered recommendations.

This repository is structured as a mono-repo containing both the frontend application and the backend API.

## 🚀 Features

- **Social Feed & Personalization:** Discover new recipes through a personalized feed tailored to who you follow.
- **Social Interactions:** Like, comment on, and save your favorite recipes.
- **Connections:** Follow and unfollow other chefs and users.
- **Real-time Notifications:** Get notified instantly when someone likes, comments, or follows you.
- **Advanced Search:** Search for recipes, chefs, and ingredients instantly.
- **Zymio AI:** Get smart recipe suggestions and culinary inspiration.
- **Trending Section:** Stay up to date with the most popular food trends.
- **User Authentication:** Secure login and registration.
- **User Profiles:** Manage your culinary journey and saved recipes.
- **Responsive Design:** Beautiful and modern UI built with Tailwind CSS.

## 📁 Project Structure

```text
zymio/
├── frontend/       # React 19 + Vite frontend application
└── backend/        # Express + MongoDB backend API
```

## 🛠️ Tech Stack

**Frontend:**
- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [React Router v7](https://reactrouter.com/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)

**Backend:**
- Node.js & Express
- MongoDB & Mongoose
- JSON Web Tokens (JWT) for authentication

## 📦 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- MongoDB instance (local or Atlas)

### Environment Variables

**Backend (`backend/.env`):**
Create a `.env` file in the `backend` directory based on `backend/.env.example`.
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/zymio
JWT_SECRET=your_jwt_secret_here
CLIENT_URL=http://localhost:5173
```

**Frontend (`frontend/.env`):**
Create a `.env` file in the `frontend` directory.
```env
VITE_API_URL=http://localhost:5000/api
```

### Installation & Running

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd zymio
   ```

2. **Start the Backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   The backend will run on `http://localhost:5000`.

3. **Start the Frontend:**
   Open a new terminal window:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`.
