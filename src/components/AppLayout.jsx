import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import Footer from './Footer';
import BackgroundAesthetics from './landing/BackgroundAesthetics';
import ToastContainer from './ToastContainer';
import { useTheme } from '../context/ThemeContext';

const AppLayout = () => {
  const { isSidebarCollapsed, toggleSidebar } = useTheme();

  return (
    <div className="flex h-screen overflow-hidden bg-(--color-bg-deep) text-(--color-text-bright) font-sans transition-colors duration-400">
      {/* Global Background Layer */}
      <BackgroundAesthetics />
      
      {/* Toast Popups Layer */}
      <ToastContainer />

      <Sidebar isCollapsed={isSidebarCollapsed} setIsCollapsed={toggleSidebar} />

      
      <div className="flex flex-col flex-1 overflow-hidden relative z-10 transition-all duration-500">
        <Navbar />
        <main className="flex-1 overflow-y-auto relative">
          <div className="p-4 md:p-8 lg:p-12 max-w-[1600px] mx-auto">
            <Outlet />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
