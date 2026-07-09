import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar";
import { PageContainer } from "./components/layout/PageContainer";
import { Sidebar } from "./components/layout/Sidebar";
import { Feed } from "./components/feed/Feed";
import { UserNavigation } from "./components/sidebar/UserNavigation";
import { ZymioAICard } from "./components/sidebar/ZymioAICard";
import { TrendingSection } from "./components/sidebar/TrendingSection";
import { AppLoader } from "./components/loader/AppLoader";
import { Skeleton } from "./components/ui/Skeleton";
import { Login } from "./pages/auth/Login";
import { Register } from "./pages/auth/Register";
import { Profile } from "./pages/profile/Profile";
import { Recipes } from "./pages/recipes/Recipes";
import { RecipeDetail } from "./pages/recipes/RecipeDetail";
import { AboutUs } from "./pages/about/AboutUs";

function App() {
  const [loading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  // When AppLoader finishes
  const handleLoaderFinish = () => {
    setLoading(false);
    // Show content with a slight delay or directly
    setShowContent(true);
  };

  const MainApp = () => (
    <div className="h-screen flex flex-col overflow-hidden">
      {loading && <AppLoader onFinish={handleLoaderFinish} />}
      
      <div
        className={`flex-1 flex flex-col min-h-0 transition-opacity duration-700 ease-in-out ${
          showContent ? "opacity-100" : "opacity-0"
        }`}
      >
        <Navbar />
        
        <Routes>
          <Route path="/" element={
            <PageContainer className="flex-1 min-h-0 py-8">
              <div className="w-full h-full overflow-y-auto feed-scrollbar pr-4 pb-8">
                <Feed />
              </div>
              
              <Sidebar className="h-full overflow-y-auto no-scrollbar pr-2 pb-8">
                <UserNavigation />
                <ZymioAICard />
                <TrendingSection />
              </Sidebar>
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
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </div>
  );

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/*" element={<MainApp />} />
    </Routes>
  );
}

export default App;

