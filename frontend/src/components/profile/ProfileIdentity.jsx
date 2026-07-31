import React from "react";
import { BadgeCheck } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import { ProfileStats } from "./ProfileStats";

export function ProfileIdentity({ user, onFollowersClick, onFollowingClick }) {
  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 w-full ">
      <Avatar
        src={user.profileImage}
        alt={user.fullName}
        className="w-24 h-24 sm:w-[130px] sm:h-[130px] border border-border/50 shadow-sm flex-shrink-0"
      />
      <div className="flex flex-col justify-start items-center sm:items-start pt-1 sm:pt-3 gap-3 ml-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-text-primary flex items-center justify-center sm:justify-start gap-2">
          {user.fullName}
          {user.isVerified && (
            <BadgeCheck className="w-6 h-6 text-primary fill-primary/10" />
          )}
        </h2>
        
        {/* Render stats on the second row */}
        <ProfileStats 
          user={user} 
          className="gap-6 sm:gap-10 !justify-start" 
          onFollowersClick={onFollowersClick}
          onFollowingClick={onFollowingClick}
        />
      </div>
    </div>
  );
}

