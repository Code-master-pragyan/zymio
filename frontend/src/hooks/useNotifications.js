import { useState, useCallback } from 'react';
import { notificationApi } from '../api/notification';
import { useAuth } from '../context/AuthContext';

export function useNotifications() {
  const { isAuthenticated } = useAuth();
  
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [nextCursor, setNextCursor] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  const fetchInitialData = useCallback(async (type = 'all') => {
    if (!isAuthenticated) return;
    
    try {
      setIsLoading(true);
      setActiveTab(type);
      
      const [notificationsData, unreadData] = await Promise.all([
        notificationApi.getNotifications(null, type, 20),
        notificationApi.getUnreadCount()
      ]);

      if (notificationsData.success) {
        setNotifications(notificationsData.data.notifications);
        setHasMore(notificationsData.data.hasMore);
        setNextCursor(notificationsData.data.nextCursor);
      }
      
      if (unreadData.success) {
        setUnreadCount(unreadData.data.count);
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  const fetchUnreadCount = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const { data, success } = await notificationApi.getUnreadCount();
      if (success) {
        setUnreadCount(data.count);
      }
    } catch (err) {
      console.error(err);
    }
  }, [isAuthenticated]);

  const fetchMore = useCallback(async () => {
    if (!hasMore || isFetchingMore || !nextCursor || !isAuthenticated) return;

    try {
      setIsFetchingMore(true);
      const data = await notificationApi.getNotifications(nextCursor, activeTab, 20);
      
      if (data.success) {
        setNotifications(prev => [...prev, ...data.data.notifications]);
        setHasMore(data.data.hasMore);
        setNextCursor(data.data.nextCursor);
      }
    } catch (error) {
      console.error('Failed to fetch more notifications:', error);
    } finally {
      setIsFetchingMore(false);
    }
  }, [hasMore, isFetchingMore, nextCursor, activeTab, isAuthenticated]);

  const markAsRead = useCallback(async (id) => {
    try {
      if (id === 'all') {
        setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
        setUnreadCount(0);
        await notificationApi.markAsRead('all');
        return;
      }

      const notification = notifications.find(n => n._id === id);
      if (notification && !notification.isRead) {
        // Optimistic update
        setNotifications(prev => 
          prev.map(n => n._id === id ? { ...n, isRead: true } : n)
        );
        setUnreadCount(prev => Math.max(0, prev - 1));
        
        await notificationApi.markAsRead(id);
      }
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  }, [notifications]);

  return {
    notifications,
    setNotifications,
    unreadCount,
    setUnreadCount,
    isLoading,
    isFetchingMore,
    hasMore,
    activeTab,
    fetchInitialData,
    fetchUnreadCount,
    fetchMore,
    markAsRead
  };
}
