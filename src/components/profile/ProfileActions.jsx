import React from "react";
import { UserPen, Share2, Settings } from "lucide-react";
import { Button } from "../ui/Button";

export function ProfileActions({ className }) {
  const handleShare = () => {
    alert("Profile link copied to clipboard!");
  };

  return (
    <div className={`flex flex-wrap items-center justify-center sm:justify-start gap-4 ${className || ""}`}>
      <Button variant="primary" className="flex items-center gap-2">
        <UserPen className="w-4 h-4" />
        Edit Profile
      </Button>
      <Button variant="outline" className="flex items-center gap-2" onClick={handleShare}>
        <Share2 className="w-4 h-4" />
        Share Profile
      </Button>
      <Button variant="outline" className="flex items-center gap-2">
        <Settings className="w-4 h-4" />
        Settings
      </Button>
    </div>
  );
}
