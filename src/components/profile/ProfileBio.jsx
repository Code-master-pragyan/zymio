import React from "react";
import { cn } from "../../utils/cn";

export function ProfileBio({ bio, className }) {
  if (!bio) return null;

  return (
    <div className={cn("flex flex-col gap-2 max-w-2xl text-center sm:text-left", className)}>
      <h3 className="text-base font-semibold text-text-primary">Bio</h3>
      <p className="text-text-secondary leading-relaxed whitespace-pre-wrap">
        {bio}
      </p>
    </div>
  );
}
