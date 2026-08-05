import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';
import api from '../../api/axios';

const formatInstagramTime = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);

  if (diffInSeconds < 60) return `${diffInSeconds}s`;
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}m`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays}d`;
  
  // Older than a week, show "Jul 06" format
  return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
};

export function NotificationItem({ notification, onRead, onCloseSidebar }) {
  const navigate = useNavigate();
  const [isFollowing, setIsFollowing] = useState(false); // Initial would depend on fetch or context, assuming false for now, will handle optimistically
  const [followLoading, setFollowLoading] = useState(false);

  const {
    _id,
    type,
    actor,
    previewActors,
    aggregationCount,
    post,
    comment,
    tipAmount,
    createdAt,
    isRead
  } = notification;

  const handleFollowBack = async (e) => {
    e.stopPropagation();
    try {
      setFollowLoading(true);
      // Optimistic update
      setIsFollowing(true);
      await api.post(`/users/${actor._id}/follow`);
    } catch (err) {
      console.error(err);
      setIsFollowing(false);
    } finally {
      setFollowLoading(false);
    }
  };

  const handleClick = () => {
    if (!isRead && onRead) {
      onRead(_id);
    }
    
    // Navigate based on type
    if (type === 'like' || type === 'comment' || type === 'tip') {
      if (post && post._id) {
        navigate(`/recipes/${post._id}`); // Assuming recipes is the route
      }
    } else if (type === 'follow') {
      navigate(`/profile/${actor._id}`);
    }
    
    if (onCloseSidebar) {
      onCloseSidebar();
    }
  };

  // Generate the text for the notification
  const generateText = () => {
    if (type === 'follow') return 'started following you.';
    if (type === 'comment') return `commented: ${comment?.content || 'on your recipe.'}`;
    if (type === 'tip') return (
      <span>
        tipped <span className="font-bold text-[#FF9F1C]">₹{tipAmount}</span> on your recipe.
      </span>
    );
    if (type === 'like') {
      if (aggregationCount > 1 && previewActors && previewActors.length > 0) {
        const othersCount = aggregationCount - 1;
        // If there's another actor in preview, we could say "X, Y and Z others"
        if (previewActors.length >= 2) {
          return `, ${previewActors[1].username} and ${othersCount} others liked your post.`;
        }
        return `and ${othersCount} others liked your post.`;
      }
      return 'liked your post.';
    }
    return 'interacted with your post.';
  };

  return (
    <div 
      onClick={handleClick}
      className={cn(
        "flex items-center justify-between p-3 cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg",
        !isRead && "bg-blue-50/50 dark:bg-blue-900/10"
      )}
    >
      <div className="flex items-center gap-3 flex-1">
        <div className="relative shrink-0">
          <Avatar 
            src={actor?.profileImage} 
            alt={actor?.username}
            fallback={actor?.username?.[0]}
            size="md"
          />
          {!isRead && (
            <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-primary rounded-full border-2 border-white dark:border-gray-900" />
          )}
        </div>
        
        <div className="text-sm">
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            {actor?.username}
          </span>
          {' '}
          <span className="text-gray-600 dark:text-gray-400">
            {generateText()}
          </span>
          {' '}
          <span className="text-gray-400 dark:text-gray-500 text-xs">
            {formatInstagramTime(createdAt)}
          </span>
        </div>
      </div>

      <div className="shrink-0 ml-3">
        {type === 'follow' ? (
          <Button 
            variant={isFollowing ? "outline" : "primary"} 
            size="sm"
            className="h-8 px-4 text-xs font-medium"
            onClick={handleFollowBack}
            disabled={followLoading}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </Button>
        ) : post?.mediaUrls?.[0] ? (
          <div className="w-11 h-11 rounded overflow-hidden">
            <img 
              src={post.mediaUrls[0]} 
              alt="Post preview" 
              className="w-full h-full object-cover"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
