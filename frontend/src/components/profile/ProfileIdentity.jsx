import React from "react";
import { BadgeCheck } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import { ProfileStats } from "./ProfileStats";

export function ProfileIdentity({ user, onFollowersClick, onFollowingClick }) {
  return (
    <div className="flex items-center gap-4 sm:gap-8 w-full">
      <Avatar
        src={user.profileImage}
        alt={user.fullName}
        className="w-16 h-16 sm:w-[130px] sm:h-[130px] border border-border/50 shadow-sm flex-shrink-0"
      />
      <div className="flex flex-col justify-center items-start pt-0 sm:pt-3 gap-1 sm:gap-2">
        <h2 className="text-lg sm:text-3xl font-bold text-text-primary flex items-center justify-start gap-2">
          {user.fullName}
          {user.isVerified && (
            <BadgeCheck className="w-5 h-5 sm:w-6 sm:h-6 text-primary fill-primary/10" />
          )}
        </h2>
        
        {/* Render stats on the second row */}
        <ProfileStats 
          user={user} 
          className="gap-4 sm:gap-10 !justify-start" 
          onFollowersClick={onFollowersClick}
          onFollowingClick={onFollowingClick}
        />
      </div>
    </div>
  );
}

