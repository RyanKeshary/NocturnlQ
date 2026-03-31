import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    return localStorage.getItem('sidebar-collapsed') === 'true';
  });

  // Force dark mode globally since we are removing the light mode option.
  useEffect(() => {
    document.documentElement.removeAttribute('data-theme');
  }, []);

  // Sync Sidebar to localStorage
  useEffect(() => {
    localStorage.setItem('sidebar-collapsed', isSidebarCollapsed);
  }, [isSidebarCollapsed]);

  // Sync across tabs
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'sidebar-collapsed') {
        setIsSidebarCollapsed(e.newValue === 'true');
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const toggleSidebar = (value) => {
    setIsSidebarCollapsed(prev => typeof value === 'boolean' ? value : !prev);
  };

  return (
    <ThemeContext.Provider value={{ 
      isSidebarCollapsed, 
      setIsSidebarCollapsed,
      toggleSidebar 
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
