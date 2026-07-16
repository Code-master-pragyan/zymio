import React from "react";
import { User, Search, Bookmark, Settings, PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";

const navItems = [
  { icon: User, label: "Profile", path: "/profile" },
  { icon: Search, label: "Search" },
  { icon: Bookmark, label: "Saved Recipes" },
  { icon: Settings, label: "Settings" },
];

export function UserNavigation() {
  return (
    <div className="flex flex-col rounded-xl border border-border bg-surface p-4 shadow-sm">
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
        
        <button className="flex items-center gap-3 rounded-lg bg-primary/10 px-3 py-2.5 text-sm font-medium text-primary hover:bg-primary hover:text-white transition-colors text-left group cursor-pointer">
          <PlusCircle className="h-5 w-5 text-primary group-hover:text-white transition-colors" />
          Post Recipe
        </button>
      </nav>
    </div>
  );
}
