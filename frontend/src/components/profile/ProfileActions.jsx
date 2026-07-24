import React from "react";
import { UserPen, Share2, Settings, UserPlus, Plus } from "lucide-react";
import { Button } from "../ui/Button";
import { useNavigate } from "react-router-dom";

export function ProfileActions({ className, isOwner, onEditClick }) {
  const navigate = useNavigate();

  const handleShare = () => {
    alert("Profile link copied to clipboard!");
  };

  return (
    <div className={`flex flex-wrap items-center justify-center sm:justify-start gap-4 ${className || ""}`}>
      {isOwner ? (
        <>
          <Button variant="primary" className="flex items-center gap-2" onClick={() => navigate('/post-recipe')}>
            <Plus className="w-4 h-4" />
            Post Recipe
          </Button>
          <Button variant="outline" className="flex items-center gap-2" onClick={onEditClick}>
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
        </>
      ) : (
        <>
          <Button variant="primary" className="flex items-center gap-2">
            <UserPlus className="w-4 h-4" />
            Follow
          </Button>
          <Button variant="outline" className="flex items-center gap-2" onClick={handleShare}>
            <Share2 className="w-4 h-4" />
            Share Profile
          </Button>
        </>
      )}
    </div>
  );
}
