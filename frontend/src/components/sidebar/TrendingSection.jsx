import React from "react";
import { TrendingUp } from "lucide-react";
import { Avatar } from "../ui/Avatar";

const trendingCreators = [
  { name: "Gordon Ramsay", handle: "@gordonramsay", avatar: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=100&h=100&fit=crop" },
  { name: "Nadiya Hussain", handle: "@nadiyahussain", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop" },
  { name: "Joshua Weissman", handle: "@joshuaweissman", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop" },
];

export function TrendingSection() {
  return (
    <div className="flex flex-col rounded-xl border border-border bg-surface p-5 shadow-sm shrink-0">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="h-5 w-5 text-text-primary" />
        <h3 className="font-bold text-text-primary">Popular Creators</h3>
      </div>
      
      <div className="flex flex-col gap-4">
        {trendingCreators.map((creator, index) => (
          <div key={index} className="flex items-center justify-between group cursor-pointer">
            <div className="flex items-center gap-3">
              <Avatar src={creator.avatar} alt={creator.name} className="h-10 w-10" />
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-text-primary group-hover:text-primary transition-colors">
                  {creator.name}
                </span>
                <span className="text-xs text-text-secondary">{creator.handle}</span>
              </div>
            </div>
            <button className="text-xs font-medium text-primary hover:text-primary-hover cursor-pointer">
              Follow
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
