import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import RiskScannerPage from './pages/RiskScannerPage';
import RecommendationsPage from './pages/RecommendationsPage';
import FoodAnalysisPage from './pages/FoodAnalysisPage';
import PublicDashboardPage from './pages/PublicDashboardPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';

import { ThemeProvider } from './context/ThemeContext';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AppProvider>
      <ThemeProvider>
        <BrowserRouter>
        <Routes>
          {/* Public Landing Page */}
          <Route path="/" element={<LandingPage />} />
          
          {/* App Routes with Sidebar/Navbar */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/scanner" element={<RiskScannerPage />} />
            <Route path="/food-analysis" element={<FoodAnalysisPage />} />
            <Route path="/recommendations" element={<RecommendationsPage />} />
            <Route path="/public-health" element={<PublicDashboardPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </AppProvider>
  );
}


export default App;
