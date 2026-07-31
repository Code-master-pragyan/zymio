import { useEffect } from 'react';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';

export function useNotificationSocket({ 
  setNotifications, 
  setUnreadCount,
  activeTab 
}) {
  const { socket, isConnected } = useSocket();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!socket || !isConnected || !isAuthenticated) return;

    const handleNewNotification = (notification) => {
      // Only add to list if it matches the active tab (or 'all')
      if (activeTab === 'all' || activeTab === notification.type) {
        setNotifications(prev => {
          // Prevent duplicates
          if (prev.some(n => n._id === notification._id)) return prev;
          return [notification, ...prev];
        });
      }
      setUnreadCount(prev => prev + 1);
    };

    const handleUpdateNotification = (notification) => {
      setNotifications(prev => {
        const index = prev.findIndex(n => n._id === notification._id);
        if (index > -1) {
          const newArray = [...prev];
          const wasRead = newArray[index].isRead;
          newArray[index] = notification;
          
          // Re-sort so updated is on top? Wait, the prompt says "Newest notifications always remain at the top."
          // Usually we just replace it, or if it's aggregated recently, it comes to top.
          // Since it's updated recently, move to top!
          newArray.splice(index, 1);
          newArray.unshift(notification);
          
          if (wasRead && !notification.isRead) {
            setUnreadCount(count => count + 1);
          }
          return newArray;
        } else {
          // If not found in current list, might as well add it if matches tab
          if (activeTab === 'all' || activeTab === notification.type) {
             setUnreadCount(count => count + 1);
             return [notification, ...prev];
          }
          return prev;
        }
      });
    };

    const handleNotificationRead = ({ id }) => {
      setNotifications(prev => 
        prev.map(n => n._id === id ? { ...n, isRead: true } : n)
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    };

    const handleNotificationReadAll = () => {
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
    };

    socket.on('notification:new', handleNewNotification);
    socket.on('notification:update', handleUpdateNotification);
    socket.on('notification:read', handleNotificationRead);
    socket.on('notification:read-all', handleNotificationReadAll);

    return () => {
      socket.off('notification:new', handleNewNotification);
      socket.off('notification:update', handleUpdateNotification);
      socket.off('notification:read', handleNotificationRead);
      socket.off('notification:read-all', handleNotificationReadAll);
    };
  }, [socket, isConnected, isAuthenticated, setNotifications, setUnreadCount, activeTab]);
}
