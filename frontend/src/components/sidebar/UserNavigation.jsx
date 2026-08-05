import React from "react";
import { User, Search, Bookmark, Settings, PlusCircle, LogOut, DollarSign, Compass, ShoppingCart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Avatar } from "../ui/Avatar";

const navItems = [
  { icon: User, label: "Profile", path: "/profile" },
  { icon: Compass, label: "Explore", path: "/explore" },
  { icon: Search, label: "Search", path: "/search" },
  { icon: Bookmark, label: "Saved Recipes", path: "/saved" },
  { icon: DollarSign, label: "Earnings", path: "/earnings" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export function UserNavigation() {
  const { logout, currentUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex flex-col rounded-xl border border-border bg-surface p-4 shadow-sm shrink-0">
      {currentUser && (
        <div className="flex items-center gap-3 mb-4 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
          <Avatar 
            src={currentUser.profileImage} 
            alt={currentUser.fullName} 
            fallback={currentUser.fullName?.charAt(0) || "U"}
            className="w-10 h-10 border border-border/50"
          />
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold text-text-primary truncate">{currentUser.fullName}</span>
            <span className="text-xs text-text-secondary truncate">@{currentUser.username}</span>
          </div>
        </div>
      )}
      
      <nav className="flex flex-col gap-1">
        {navItems.map((item, index) => {
          const className = "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary hover:bg-gray-50 hover:text-text-primary transition-colors text-left cursor-pointer w-full";
          
          if (item.path) {
            return (
              <Link key={index} to={item.path} className={className}>
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          }
          
          return (
            <button key={index} className={className}>
              <item.icon className="h-5 w-5" />
              {item.label}
            </button>
          );
        })}
        
        <div className="my-2 h-px w-full bg-border" />
        
        <button onClick={() => navigate('/post-recipe')} className="flex items-center gap-3 rounded-lg bg-primary/10 px-3 py-2.5 text-sm font-medium text-primary hover:bg-primary hover:text-white transition-colors text-left group cursor-pointer">
          <PlusCircle className="h-5 w-5 text-primary group-hover:text-white transition-colors" />
          Post Recipe
        </button>

        <div className="my-2 h-px w-full bg-border" />
        
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors text-left cursor-pointer w-full"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </nav>
    </div>
  );
}
