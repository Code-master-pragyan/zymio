import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TrendingUp, Users } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import { getSuggestedUsers, toggleFollowUser } from "../../api/user";
import { Skeleton } from "../ui/Skeleton";
import toast from "react-hot-toast";

export function TrendingSection() {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [followProcessing, setFollowProcessing] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCreators = async () => {
      try {
        const data = await getSuggestedUsers();
        setCreators(data || []);
      } catch (err) {
        console.error("Failed to load suggested creators:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCreators();
  }, []);

  const handleFollowToggle = async (creatorId, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (followProcessing[creatorId]) return;

    setFollowProcessing(prev => ({ ...prev, [creatorId]: true }));
    try {
      const res = await toggleFollowUser(creatorId);
      setCreators(prev => 
        prev.map(c => c._id === creatorId ? { ...c, isFollowing: res.isFollowing } : c)
      );
      toast.success(res.isFollowing ? "Followed user" : "Unfollowed user");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update follow status");
    } finally {
      setFollowProcessing(prev => ({ ...prev, [creatorId]: false }));
    }
  };

  return (
    <div className="flex flex-col rounded-xl border border-border bg-surface p-5 shadow-sm shrink-0">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h3 className="font-bold text-text-primary">Suggested Creators</h3>
        </div>
        <Link 
          to="/search" 
          className="text-xs font-semibold text-primary hover:text-primary-hover cursor-pointer transition-colors"
        >
          See all
        </Link>
      </div>
      
      {loading ? (
        <div className="flex flex-col gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex flex-col gap-1.5">
                  <Skeleton className="h-3.5 w-24 rounded" />
                  <Skeleton className="h-2.5 w-16 rounded" />
                </div>
              </div>
              <Skeleton className="h-7 w-14 rounded-lg" />
            </div>
          ))}
        </div>
      ) : creators.length > 0 ? (
        <div className="flex flex-col gap-4">
          {creators.map((creator) => (
            <div key={creator._id} className="flex items-center justify-between group">
              <Link 
                to={`/profile/${creator.username}`} 
                className="flex items-center gap-3 cursor-pointer group/item"
              >
                <Avatar 
                  src={creator.profileImage} 
                  alt={creator.fullName} 
                  fallback={creator.fullName?.[0]} 
                  className="h-10 w-10 border border-border/30 group-hover/item:opacity-85 transition-opacity" 
                />
                <div className="flex flex-col min-w-0 max-w-[120px] sm:max-w-[150px]">
                  <span className="text-sm font-semibold text-text-primary group-hover/item:text-primary transition-colors truncate">
                    {creator.fullName}
                  </span>
                  <span className="text-xs text-text-secondary truncate">
                    @{creator.username}
                  </span>
                </div>
              </Link>
              
              <button 
                onClick={(e) => handleFollowToggle(creator._id, e)}
                disabled={followProcessing[creator._id]}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg border-2 cursor-pointer transition-all duration-200 flex items-center justify-center shrink-0 min-w-[76px] ${
                  creator.isFollowing 
                    ? "bg-gray-50 border-gray-200 text-text-secondary hover:bg-gray-100 hover:text-text-primary" 
                    : "bg-primary border-primary text-white hover:bg-primary-hover hover:border-primary-hover shadow-sm"
                } disabled:opacity-60 disabled:cursor-not-allowed`}
              >
                {followProcessing[creator._id] ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  creator.isFollowing ? "Following" : "Follow"
                )}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-6 text-center text-text-secondary">
          <Users className="w-8 h-8 text-gray-300 mb-2" />
          <p className="text-xs">No creator suggestions available.</p>
        </div>
      )}
    </div>
  );
}
