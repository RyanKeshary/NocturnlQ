import React from 'react';
import PublicHealthDashboard from '../components/PublicHealthDashboard';
import FoodSafetyNews from '../components/FoodSafetyNews';
// 1. PredictiveHeatmap (Combo) ko yahan import karo
import PredictiveHeatmap from '../components/PredictiveHeatmap'; 
import DemographicRiskChart from '../components/DemographicRiskChart';
import NCDTrendForecasting from '../components/NCDTrendForecasting';
import CollectiveImpactTracker from '../components/CollectiveImpactTracker';
import KPICards from '../components/KPICards';

const PublicDashboardPage = () => {
  return (
    <div className="animate-in fade-in duration-500 max-w-7xl mx-auto pb-12 px-4 transition-colors">
      {/* 0. Real-time Urban Health Summary (Top Priority) */}
      <KPICards />

      {/* Header Section */}
      <div className="mb-12">
        <h1 className="text-4xl lg:text-5xl font-black italic text-(--color-text-bright) tracking-tightest mb-3 uppercase">
          Mumbai <span className="text-(--color-brand-primary)">NCD</span> Intelligence
        </h1>
        <p className="text-(--color-text-dim)/70 text-xl font-bold italic border-l-4 border-(--color-brand-primary)/20 pl-6">
          Real-time city-level analytics identifying high-risk metabolic zones from Swiggy/Zomato delivery signals.
        </p>
      </div>
      
      {/* A. Purane Charts (Distribution & Trends) */}
      <PublicHealthDashboard />

      {/* B. Metabolic Risk Forecasting Map (Combo) */}
      <PredictiveHeatmap />

      {/* C. Demographic Risk Matrix */}
      <DemographicRiskChart />

      {/* D. Future Risk Projections */}
      <NCDTrendForecasting />

      {/* E. Collective Bio-Defense Impact */}
      <CollectiveImpactTracker />

      {/* F. Global Food Safety News */}
      <FoodSafetyNews />
    </div>
  );
};

export default PublicDashboardPage;