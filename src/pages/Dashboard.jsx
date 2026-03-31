import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import CONFIG from '../config';
import KPICards from '../components/KPICards';
import WeeklyAnalytics from '../components/WeeklyAnalytics';
import CircadianRiskTimeline from '../components/CircadianRiskTimeline';

/**
 * Dashboard Component
 * The central hub for NocturnIQ Intelligence.
 */
const Dashboard = () => {
  const navigate = useNavigate();
  const [serverStatus, setServerStatus] = useState('Checking...');

  /**
   * Periodically check backend connectivity to update system status UI.
   */
  useEffect(() => {
    const checkConnection = async () => {
      try {
        const res = await axios.get(CONFIG.API_BASE_URL);
        setServerStatus('Connected 🚀');
        console.log("Backend Response:", res.data);
      } catch (error) {
        setServerStatus('Offline ❌');
        console.error("Backend not reachable", error);
      }
    };
    checkConnection();
  }, []);

  /**
   * Generates a JSON intelligence report and triggers a browser download.
   */
  const handleExportIntel = () => {
    const reportData = {
      platform: "NocturnIQ Command Center",
      exportDate: new Date().toISOString(),
      nodeStatus: serverStatus,
      intelSummary: {
        riskLevel: "CRITICAL",
        topRisk: "Hypertension",
        swapsCompleted: 12482,
        syncTime: new Date().toLocaleTimeString()
      }
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nocturniq-intel-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between items-start gap-6">
        <div>
          <div className="flex items-center space-x-2 mb-2">
             <span className={`w-2 h-2 rounded-full ${serverStatus.includes('Connected') ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></span>
             <span className="text-[10px] font-black uppercase tracking-widest text-(--color-text-dim)/60 italic">Core: {serverStatus}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-(--color-text-bright) tracking-tightest mb-3 uppercase italic">
            AI for Late-Night <span className="bg-clip-text text-transparent bg-linear-to-r from-(--color-brand-primary) via-(--color-brand-secondary) to-(--color-brand-accent) glow-text">Food Risk Detection</span>
          </h1>
          <p className="text-(--color-text-dim)/80 text-lg font-medium max-w-2xl italic leading-tight">We don't just track what you eat — we predict when it becomes dangerous.</p>
        </div>
        <div className="flex space-x-4">
          <button 
            onClick={handleExportIntel}
            className="px-8 py-3 rounded-2xl bg-(--color-text-bright) text-(--color-bg-deep) font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-xl shadow-black/10 tracking-widest uppercase cursor-pointer"
          >
            Export Intel
          </button>
          <button 
            onClick={() => navigate('/scanner')}
            className="px-8 py-3 rounded-2xl bg-linear-to-r from-(--color-brand-primary) to-(--color-brand-accent) text-white font-black text-sm hover:shadow-2xl hover:shadow-(--color-brand-primary)/40 hover:scale-105 active:scale-95 transition-all tracking-widest uppercase italic cursor-pointer"
          >
            New Node Scan
          </button>
        </div>
      </div>
      
      <KPICards />
      <CircadianRiskTimeline />
      <WeeklyAnalytics />
      
    </div>
  );
};

export default Dashboard;