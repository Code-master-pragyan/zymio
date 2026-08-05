import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster, ToastBar, toast } from "react-hot-toast";
import { Navbar } from "./components/layout/Navbar";
import { PageContainer } from "./components/layout/PageContainer";
import { Sidebar } from "./components/layout/Sidebar";
import { Feed } from "./components/feed/Feed";
import { AppLoader } from "./components/loader/AppLoader";
import { MobileBottomNav } from "./components/layout/MobileBottomNav";
import { Login } from "./pages/auth/Login";
import { Register } from "./pages/auth/Register";
import { Profile } from "./pages/profile/Profile";
import { Settings } from "./pages/profile/Settings";
import { Recipes } from "./pages/recipes/Recipes";
import { RecipeDetail } from "./pages/recipes/RecipeDetail";
import { PostRecipe } from "./pages/recipes/PostRecipe";
import { AboutUs } from "./pages/about/AboutUs";
import { Search } from "./pages/search/Search";
import { AskZymio } from "./pages/ask-zymio/AskZymio";
import { SavedRecipes } from "./pages/saved/SavedRecipes";
import { MealPlanner } from "./pages/meal-planner/MealPlanner";
import { GroceryList } from "./pages/grocery-list/GroceryList";
import { Earnings } from "./pages/earnings/Earnings";
import { Explore } from "./pages/explore/Explore";
import { AuthProvider } from "./context/AuthContext";
import { SocketProvider } from "./context/SocketContext";
import { UploadProvider } from "./context/UploadContext";
import { AuthGuard } from "./components/layout/AuthGuard";

function App() {
  const [loading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  const handleLoaderFinish = () => {
    setLoading(false);
    setShowContent(true);
  };

  const MainApp = () => (
    <div className="h-screen flex flex-col overflow-hidden">
      {loading && <AppLoader onFinish={handleLoaderFinish} />}
      
      <div
        className={`flex-1 flex flex-col min-h-0 transition-opacity duration-700 ease-in-out pb-16 md:pb-0 ${
          showContent ? "opacity-100" : "opacity-0"
        }`}
      >
        <Navbar />
        
        <Routes>
          <Route path="/" element={
            <PageContainer className="flex-1 min-h-0 py-8 px-0 sm:px-6 lg:px-8">
              <div className="w-full h-full overflow-y-auto feed-scrollbar pr-0 lg:pr-4 pb-8">
                <Feed />
              </div>
              <Sidebar className="h-full overflow-y-auto no-scrollbar pr-2 pb-8" />
            </PageContainer>
          } />
          
          <Route path="/recipes" element={
            <div className="flex-1 min-h-0 overflow-y-auto feed-scrollbar">
              <Recipes />
            </div>
          } />
          
          <Route path="/recipes/:id" element={
            <div className="flex-1 min-h-0 overflow-y-auto feed-scrollbar">
              <RecipeDetail />
            </div>
          } />
          
          <Route path="/about" element={
            <div className="flex-1 min-h-0 overflow-y-auto feed-scrollbar">
              <AboutUs />
            </div>
          } />
          
          {/* Protected Routes */}
          <Route path="/profile" element={
            <AuthGuard>
              <Profile />
            </AuthGuard>
          } />

          {/* Public Profile Route */}
          <Route path="/profile/:id" element={
            <Profile />
          } />
          
          <Route path="/saved" element={
            <AuthGuard>
              <SavedRecipes />
            </AuthGuard>
          } />
          
          <Route path="/settings" element={
            <AuthGuard>
              <Settings />
            </AuthGuard>
          } />
          
          <Route path="/explore" element={
            <AuthGuard>
              <Explore />
            </AuthGuard>
          } />
          
          <Route path="/post-recipe" element={
            <AuthGuard>
              <PostRecipe />
            </AuthGuard>
          } />
          
          <Route path="/edit-recipe/:id" element={
            <AuthGuard>
              <PostRecipe />
            </AuthGuard>
          } />

          <Route path="/search" element={
            <AuthGuard>
              <div className="flex-1 min-h-0 overflow-y-auto feed-scrollbar">
                <Search />
              </div>
            </AuthGuard>
          } />

          <Route path="/ask-zymio" element={
            <AuthGuard>
              <AskZymio />
            </AuthGuard>
          } />

          <Route path="/meal-planner" element={
            <AuthGuard>
              <div className="flex-1 min-h-0 overflow-y-auto bg-bg-base">
                <MealPlanner />
              </div>
            </AuthGuard>
          } />

          <Route path="/grocery-list" element={
            <AuthGuard>
              <div className="flex-1 min-h-0 overflow-y-auto bg-bg-base">
                <GroceryList />
              </div>
            </AuthGuard>
          } />

          <Route path="/earnings" element={
            <AuthGuard>
              <div className="flex-1 min-h-0 overflow-y-auto bg-bg-base">
                <Earnings />
              </div>
            </AuthGuard>
          } />
          
        </Routes>
        <MobileBottomNav />
      </div>
    </div>
  );

  return (
    <AuthProvider>
      <UploadProvider>
        <Toaster 
          position="top-center"
          containerStyle={{
            top: 64, // Below navbar (assuming 64px height)
            left: 0,
            right: 0,
            padding: 0,
          }}
          toastOptions={{
            style: {
              width: '100%',
              maxWidth: '100%',
              borderRadius: 0,
              margin: 0,
              opacity: 0.9,
              display: 'flex',
              justifyContent: 'space-between',
            },
          }}
        >
          {(t) => (
            <ToastBar toast={t}>
              {({ icon, message }) => (
                <div className="flex items-center justify-between w-full px-4">
                  <div className="flex items-center gap-2">
                    {icon}
                    {message}
                  </div>
                  {t.type !== 'loading' && (
                    <button 
                      onClick={() => toast.dismiss(t.id)} 
                      className="ml-4 p-1 hover:bg-black/10 rounded cursor-pointer"
                    >
                      ✕
                    </button>
                  )}
                </div>
              )}
            </ToastBar>
          )}
        </Toaster>
        <SocketProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/*" element={<MainApp />} />
          </Routes>
        </SocketProvider>
      </UploadProvider>
    </AuthProvider>
  );
}

export default App;
