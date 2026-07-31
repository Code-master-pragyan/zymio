import React, { useState, useEffect } from "react";
import { X, MoreHorizontal } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import { Button } from "../ui/Button";
import { getFollowers, getFollowing, toggleFollowUser } from "../../api/user";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export function FollowersFollowingModal({ isOpen, onClose, initialTab = "followers", userId }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen || !userId) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        if (activeTab === "followers") {
          const data = await getFollowers(userId);
          setUsers(data);
        } else {
          const data = await getFollowing(userId);
          setUsers(data);
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isOpen, activeTab, userId]);

  if (!isOpen) return null;

  const handleToggleFollow = async (targetUser) => {
    try {
      const data = await toggleFollowUser(targetUser._id);
      setUsers((prevUsers) =>
        prevUsers.map((u) =>
          u._id === targetUser._id ? { ...u, isFollowing: data.isFollowing } : u
        )
      );
    } catch (error) {
      console.error("Failed to toggle follow", error);
    }
  };

  const handleUserClick = (username) => {
    onClose();
    navigate(`/profile/${username}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl flex flex-col max-h-[85vh] overflow-hidden">
        {/* Header with Tabs */}
        <div className="flex items-center justify-between border-b border-border p-5 relative">
          <div className="flex gap-8 text-lg font-semibold">
            <button
              onClick={() => setActiveTab("followers")}
              className={`pb-2 relative ${
                activeTab === "followers"
                  ? "text-text-primary border-b-2 border-primary"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              Followers
            </button>
            <button
              onClick={() => setActiveTab("following")}
              className={`pb-2 relative ${
                activeTab === "following"
                  ? "text-text-primary border-b-2 border-primary"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              Following
            </button>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500 absolute right-4 top-3"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List Content */}
        <div className="flex-1 overflow-y-auto p-4 min-h-[400px]">
          {loading ? (
            <div className="flex justify-center items-center h-40">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : users.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-text-secondary">
              <p>No {activeTab} yet.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-1 mt-2">
              {users.map((user) => (
                <div
                  key={user._id}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div
                    className="flex items-center gap-4 cursor-pointer flex-1 min-w-0"
                    onClick={() => handleUserClick(user.username)}
                  >
                    <Avatar src={user.profileImage} alt={user.fullName} className="w-14 h-14 flex-shrink-0" />
                    <div className="flex flex-col truncate">
                      <span className="text-lg font-semibold text-text-primary truncate">{user.fullName}</span>
                      <span className="text-base text-text-secondary truncate">@{user.username}</span>
                    </div>
                  </div>
                  
                  {/* Actions */}
                  {currentUser?._id !== user._id && (
                    <div className="ml-2 flex-shrink-0">
                      {activeTab === "followers" && !user.isFollowing && (
                        <Button
                          size="sm"
                          onClick={() => handleToggleFollow(user)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white rounded-full px-4"
                        >
                          Follow Back
                        </Button>
                      )}
                      {activeTab === "followers" && user.isFollowing && (
                         <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleToggleFollow(user)}
                          className="rounded-full px-4"
                        >
                          Following
                        </Button>
                      )}
                      
                      {activeTab === "following" && (
                         <div className="relative group cursor-pointer">
                            <MoreHorizontal className="w-5 h-5 text-text-secondary hover:text-text-primary" />
                            <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                               <button 
                                  className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-50 font-medium"
                                  onClick={(e) => {
                                     e.stopPropagation();
                                     handleToggleFollow(user);
                                  }}
                               >
                                  Unfollow
                               </button>
                            </div>
                         </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
