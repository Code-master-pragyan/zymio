import React, { useEffect, useRef, useCallback } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { NotificationItem } from './NotificationItem';
import { NotificationSkeleton } from './NotificationSkeleton';

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'follow', label: 'Follows' },
  { id: 'like', label: 'Likes' },
  { id: 'comment', label: 'Comments' },
];

export function NotificationSidebar({ 
  isOpen, 
  onClose,
  notifications,
  setNotifications,
  isLoading,
  isFetchingMore,
  hasMore,
  activeTab,
  fetchInitialData,
  fetchMore,
  markAsRead
}) {

  const sidebarRef = useRef(null);
  const observerRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      fetchInitialData(activeTab);
    }
  }, [isOpen, activeTab, fetchInitialData]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Intersection observer for infinite scroll
  const lastElementRef = useCallback((node) => {
    if (isLoading || isFetchingMore) return;
    if (observerRef.current) observerRef.current.disconnect();
    
    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        fetchMore();
      }
    });
    
    if (node) observerRef.current.observe(node);
  }, [isLoading, isFetchingMore, hasMore, fetchMore]);

  // Grouping logic
  const groupNotifications = (notifs) => {
    const now = new Date();
    const groups = {
      latest: [],
      thisMonth: [],
      earlier: []
    };

    notifs.forEach(notif => {
      const diff = now - new Date(notif.createdAt);
      const hours = diff / (1000 * 60 * 60);
      const days = hours / 24;

      if (hours <= 24) {
        groups.latest.push(notif);
      } else if (days <= 30) {
        groups.thisMonth.push(notif);
      } else {
        groups.earlier.push(notif);
      }
    });

    return groups;
  };

  const grouped = groupNotifications(notifications);

  const renderGroup = (title, items) => {
    if (items.length === 0) return null;
    return (
      <div className="mb-6">
        <h3 className="px-4 py-2 text-sm font-semibold text-gray-900 dark:text-gray-100 sticky top-0 bg-white/95 dark:bg-[#09090b]/95 backdrop-blur z-10">
          {title}
        </h3>
        <div className="px-2 space-y-1">
          {items.map((notif, index) => {
            const isLast = index === items.length - 1;
            return (
              <div key={notif._id} ref={isLast ? lastElementRef : null}>
                <NotificationItem 
                  notification={notif} 
                  onRead={markAsRead}
                  onCloseSidebar={onClose}
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={cn(
          "fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity duration-300",
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        )}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={cn(
          "fixed top-0 right-0 h-[100dvh] w-full sm:w-[420px] bg-white dark:bg-[#09090b] shadow-2xl border-l border-gray-200 dark:border-gray-800 z-[70] flex flex-col transition-transform duration-300 ease-in-out will-change-transform",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex-none px-4 py-4 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Notifications
          </h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex-none px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar border-b border-gray-100 dark:border-gray-800">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => fetchInitialData(tab.id)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                activeTab === tab.id
                  ? "bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-6 relative">
          {isLoading ? (
            <div className="pt-4">
              {[...Array(6)].map((_, i) => <NotificationSkeleton key={i} />)}
            </div>
          ) : notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-6">
              <div className="w-24 h-24 mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">You're all caught up</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                There are no new notifications to show right now.
              </p>
            </div>
          ) : (
            <div className="pt-2">
              {renderGroup('Latest', grouped.latest)}
              {renderGroup('This Month', grouped.thisMonth)}
              {renderGroup('Earlier', grouped.earlier)}
              
              {isFetchingMore && (
                <div className="py-2">
                  <NotificationSkeleton />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
