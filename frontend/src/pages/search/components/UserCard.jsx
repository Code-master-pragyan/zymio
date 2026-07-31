import React, { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { Avatar } from "../../../components/ui/Avatar";
import { Button } from "../../../components/ui/Button";

export const UserCard = React.memo(function UserCard({ user, onToggleFollow }) {
  const [isFollowing, setIsFollowing] = useState(user.isFollowing);
  const [followersCount, setFollowersCount] = useState(user.followersCount || 0);
  const [isLoading, setIsLoading] = useState(false);

  const handleFollow = useCallback(async (e) => {
    e.preventDefault(); // prevent Link navigation
    e.stopPropagation();
    
    if (isLoading) return;

    // Optimistic update
    const prevFollowing = isFollowing;
    const prevCount = followersCount;
    
    setIsFollowing(!isFollowing);
    setFollowersCount(prev => isFollowing ? prev - 1 : prev + 1);
    setIsLoading(true);

    try {
      const result = await onToggleFollow(user._id);
      // Sync with server response
      setIsFollowing(result.isFollowing);
      setFollowersCount(result.followersCount);
    } catch {
      // Rollback on error
      setIsFollowing(prevFollowing);
      setFollowersCount(prevCount);
    } finally {
      setIsLoading(false);
    }
  }, [isFollowing, followersCount, isLoading, user._id, onToggleFollow]);

  return (
    <Link
      to={`/profile/${user.username}`}
      className="flex items-center gap-4 p-4 rounded-xl border border-border bg-surface hover:shadow-sm transition-all duration-200 group"
    >
      {/* Avatar */}
      <Avatar
        src={user.profileImage}
        alt={user.fullName}
        fallback={user.fullName?.charAt(0)}
        className="w-14 h-14 border border-border/50 shrink-0"
      />

      {/* User Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <h3 className="text-sm font-semibold text-text-primary truncate group-hover:text-primary transition-colors">
            {user.fullName}
          </h3>
          {user.isVerified && (
            <svg className="w-4 h-4 text-primary fill-primary/10 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
        </div>
        <p className="text-xs text-text-secondary truncate">@{user.username}</p>
        {user.bio && (
          <p className="text-xs text-text-secondary mt-1 line-clamp-1">{user.bio}</p>
        )}
        <p className="text-xs text-text-secondary mt-1">
          <span className="font-medium text-text-primary">{followersCount}</span> followers
        </p>
      </div>

      {/* Follow Button */}
      <Button
        variant={isFollowing ? "outline" : "primary"}
        size="sm"
        className="shrink-0 min-w-[100px]"
        onClick={handleFollow}
        disabled={isLoading}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          isFollowing ? "Following" : "Follow"
        )}
      </Button>
    </Link>
  );
});
