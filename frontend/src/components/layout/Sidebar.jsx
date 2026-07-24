import React from "react";
import { cn } from "../../utils/cn";
import { useAuth } from "../../context/AuthContext";
import { UserNavigation } from "../sidebar/UserNavigation";
import { GuestCard } from "../sidebar/GuestCard";
import { ZymioAICard } from "../sidebar/ZymioAICard";
import { TrendingSection } from "../sidebar/TrendingSection";

export function Sidebar({ className }) {
  const { isAuthenticated } = useAuth();
  
  return (
    <aside className={cn("hidden lg:flex w-80 flex-col gap-6", className)}>
      {isAuthenticated ? <UserNavigation /> : <GuestCard />}
      {isAuthenticated && <ZymioAICard />}
      <TrendingSection />
    </aside>
  );
}
