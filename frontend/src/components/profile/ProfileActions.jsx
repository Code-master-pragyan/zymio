import React, { useState, useEffect, useCallback } from "react";
import { UserPen, Share2, Settings, UserPlus, UserCheck, Plus, Loader2 } from "lucide-react";
import { Button } from "../ui/Button";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { toggleFollowUser, getFollowStatus } from "../../api/user";

export function ProfileActions({ className, isOwner, onEditClick, userId }) {
  const navigate = useNavigate();
  const [isFollowing, setIsFollowing] = useState(false);
  const [followLoading, setFollowLoading] = useState(false);
  const [statusLoading, setStatusLoading] = useState(!isOwner);

  // Check initial follow status when viewing another user's profile
  useEffect(() => {
    if (!isOwner && userId) {
      setStatusLoading(true);
      getFollowStatus(userId)
        .then((data) => {
          setIsFollowing(data.isFollowing);
        })
        .catch(() => {
          // Silently fail — button defaults to "Follow"
        })
        .finally(() => {
          setStatusLoading(false);
        });
    }
  }, [isOwner, userId]);

  const handleFollow = useCallback(async () => {
    if (followLoading || !userId) return;

    const prevFollowing = isFollowing;
    setIsFollowing(!isFollowing);
    setFollowLoading(true);

    try {
      const result = await toggleFollowUser(userId);
      setIsFollowing(result.isFollowing);
    } catch {
      setIsFollowing(prevFollowing);
      toast.error('Failed to update follow status');
    } finally {
      setFollowLoading(false);
    }
  }, [isFollowing, followLoading, userId]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Profile link copied to clipboard!");
    } else {
      toast("Could not copy link");
    }
  };

  return (
    <div className={`flex flex-nowrap overflow-x-auto no-scrollbar items-center justify-start gap-3 sm:gap-4 pb-2 sm:pb-0 ${className || ""}`}>
      {isOwner ? (
        <>
          <Button variant="primary" size="sm" className="flex items-center gap-2 shrink-0" onClick={() => navigate('/post-recipe')}>
            <Plus className="w-4 h-4" />
            Post Recipe
          </Button>
          <Button variant="outline" size="sm" className="flex items-center gap-2 shrink-0" onClick={onEditClick}>
            <UserPen className="w-4 h-4" />
            Edit Profile
          </Button>
          <Button variant="outline" size="sm" className="flex items-center gap-2 shrink-0" onClick={handleShare}>
            <Share2 className="w-4 h-4" />
            Share Profile
          </Button>
          <Button variant="outline" size="sm" className="flex items-center gap-2 shrink-0">
            <Settings className="w-4 h-4" />
            Settings
          </Button>
        </>
      ) : (
        <>
          <Button
            variant={isFollowing ? "outline" : "primary"}
            size="sm"
            className="flex items-center gap-2 min-w-[120px] shrink-0"
            onClick={handleFollow}
            disabled={followLoading || statusLoading}
          >
            {followLoading || statusLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isFollowing ? (
              <>
                <UserCheck className="w-4 h-4" />
                Following
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                Follow
              </>
            )}
          </Button>
          <Button variant="outline" size="sm" className="flex items-center gap-2 shrink-0" onClick={handleShare}>
            <Share2 className="w-4 h-4" />
            Share Profile
          </Button>
        </>
      )}
    </div>
  );
}
