import React from "react";
import { cn } from "../../utils/cn";

export function ProfileStats({ user, className, onFollowersClick, onFollowingClick }) {
  const stats = [
    { label: "Posts", value: user.recipesCount || 0, interactive: false, onClick: null },
    { label: "Followers", value: user.followersCount || 0, interactive: true, onClick: onFollowersClick },
    { label: "Following", value: user.followingCount || 0, interactive: true, onClick: onFollowingClick },
  ];

  return (
    <div className={cn("flex items-center justify-center sm:justify-start gap-8 sm:gap-12", className)}>
      {stats.map((stat, index) => (
        <div
          key={index}
          onClick={stat.onClick}
          className={cn(
            "flex flex-col items-center sm:items-start transition-opacity",
            stat.interactive && "cursor-pointer hover:opacity-70"
          )}
        >
          <span className="text-xl sm:text-2xl font-bold text-text-primary">
            {stat.value}
          </span>
          <span className="text-sm sm:text-base text-text-secondary">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
