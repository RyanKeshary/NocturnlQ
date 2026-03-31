import React, { createContext, useContext, useEffect, useState } from 'react';

const AppContext = createContext();

/**
 * AppProvider handles global state for:
 * 1. Points System (Gamification)
 * 2. Notification Persistence and Popups
 */
export const AppProvider = ({ children }) => {
  // Load points from localStorage
  const [points, setPoints] = useState(() => {
    const saved = localStorage.getItem('nocturniq-points');
    return saved ? parseInt(saved, 10) : 100; // Base points
  });

  // Load notification history from localStorage
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('nocturniq-notifications');
    return saved ? JSON.parse(saved) : [
      { id: 1, type: 'info', title: 'System Initialization', message: 'NocturnIQ Command Center is online.', time: new Date().toISOString(), read: true },
    ];
  });

  // Active popups (Toasts)
  const [popups, setPopups] = useState([]);

  // Sync Points to localStorage
  useEffect(() => {
    localStorage.setItem('nocturniq-points', points.toString());
  }, [points]);

  // Sync Notifications to localStorage
  useEffect(() => {
    localStorage.setItem('nocturniq-notifications', JSON.stringify(notifications));
  }, [notifications]);

  /**
   * Adds a new intelligence intercept (notification)
   */
  const addNotification = (type, title, message) => {
    const newId = Date.now();
    const newNotification = {
      id: newId,
      type, // 'alert', 'success', 'info'
      title,
      message,
      time: new Date().toISOString(),
      read: false,
    };

    // Add to persistent history
    setNotifications(prev => [newNotification, ...prev].slice(0, 50)); // Keep last 50

    // Trigger Popup
    setPopups(prev => [...prev, newNotification]);

    // Auto-dismiss popup after 5 seconds
    setTimeout(() => {
      setPopups(prev => prev.filter(p => p.id !== newId));
    }, 5000);
  };

  /**
   * Adds points and triggers a success notification
   */
  const addPoints = (amount, reason) => {
    setPoints(prev => prev + amount);
    addNotification('success', 'Metabolic Points Earned', `+${amount} nodes: ${reason}`);
  };

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const removePopup = (id) => {
    setPopups(prev => prev.filter(p => p.id !== id));
  };

  return (
    <AppContext.Provider value={{ 
      points, 
      addPoints, 
      notifications, 
      addNotification, 
      markAsRead, 
      clearAllNotifications, 
      removeNotification,
      popups,
      removePopup
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
