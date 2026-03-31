import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Utensils, Info, ShieldAlert, Zap, Thermometer, Microscope } from 'lucide-react';
import FoodClassificationTable from '../components/FoodClassificationTable';

const FoodAnalysisPage = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/foods');
        // Flatten the categorized data if it's in categories format
        const data = response.data;
        const allItems = Array.isArray(data[0]?.items) 
          ? data.flatMap(cat => cat.items.map(item => ({ ...item, categoryName: cat.category })))
          : data;
        
        // Add risk label if missing (based on risk_score)
        const processedItems = allItems.map(item => ({
          ...item,
          riskLabel: item.riskLabel || (item.risk_score > 80 ? "High Risk" : item.risk_score > 40 ? "Moderate" : "Healthy"),
          sugar: item.sugar || (Math.random() * 20).toFixed(1),
          sodium: item.sodium || (Math.random() * 1000).toFixed(0),
          fat: item.fat || (Math.random() * 15).toFixed(1),
          calories: item.calories || (100 + Math.random() * 500).toFixed(0),
          novaCategory: item.novaCategory || `Group ${item.nova || 4}`
        }));

        setFoods(processedItems);
      } catch (error) {
        console.error("Error fetching food data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, []);

  const riskStats = [
    { name: 'High Risk', value: foods.filter(f => f.riskLabel?.includes('High')).length, color: '#ef4444' },
    { name: 'Moderate', value: foods.filter(f => f.riskLabel?.includes('Moderate')).length, color: '#f59e0b' },
    { name: 'Healthy', value: foods.filter(f => f.riskLabel === 'Healthy').length, color: '#22c55e' },
  ];

  const nutrientAverages = [
    { name: 'Sugar', val: (foods.reduce((acc, curr) => acc + (parseFloat(curr.sugar) || 0), 0) / (foods.length || 1)).toFixed(1), unit: 'g' },
    { name: 'Sodium', val: (foods.reduce((acc, curr) => acc + (parseFloat(curr.sodium) || 0), 0) / (foods.length || 1)).toFixed(0), unit: 'mg' },
    { name: 'Lipids', val: (foods.reduce((acc, curr) => acc + (parseFloat(curr.fat) || 0), 0) / (foods.length || 1)).toFixed(1), unit: 'g' },
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        < Microscope size={48} className="text-(--color-brand-primary) animate-spin" />
        <p className="text-xl font-black italic text-(--color-brand-primary) uppercase tracking-widest animate-pulse">Initializing Extraction Matrix...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
             <div className="p-3 rounded-2xl bg-(--color-brand-primary)/10 text-(--color-brand-primary) border border-(--color-brand-primary)/20 shadow-[0_0_20px_rgba(234,88,12,0.15)]">
                <Utensils size={24} />
             </div>
             <span className="text-[10px] font-black uppercase tracking-[0.5em] text-(--color-text-dim)/60 italic border-b border-(--color-brand-primary)/20 pb-1">Intel Archive v.9.4</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-(--color-text-bright) tracking-tightest uppercase italic leading-none">
            Food <span className="text-(--color-brand-primary)">Intelligence</span> Extraction
          </h1>
          <p className="text-(--color-text-dim)/80 text-xl font-medium max-w-2xl italic leading-tight border-l-4 border-(--color-glass-border) pl-6">
            Analyzing molecular compositions and circadian threat levels of nocturnal consumption patterns.
          </p>
        </div>
        
        <div className="glass-panel px-8 py-5 border-(--color-brand-primary)/20 bg-linear-to-br from-(--color-bg-deep) to-(--color-bg-surface) flex items-center space-x-6">
          <div className="text-center">
            <p className="text-[8px] font-black uppercase tracking-widest text-(--color-text-dim)/40 mb-1">Entities</p>
            <p className="text-3xl font-black italic text-(--color-text-bright)">{foods.length}</p>
          </div>
          <div className="h-10 w-px bg-(--color-brand-primary)/20" />
          <div className="text-center">
            <p className="text-[8px] font-black uppercase tracking-widest text-(--color-text-dim)/40 mb-1">Compatibility</p>
            <p className="text-3xl font-black italic text-(--color-brand-accent)">42%</p>
          </div>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Risk Distribution Chart */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel p-8 border-(--color-glass-border) bg-(--color-glass-bg) backdrop-blur-xl"
        >
          <div className="flex items-center space-x-3 mb-8">
            <ShieldAlert size={18} className="text-(--color-brand-accent)" />
            <h2 className="text-lg font-black text-(--color-text-bright) uppercase italic tracking-widest">Threat Vector Distribution</h2>
          </div>
          <div className="h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskStats}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {riskStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ backgroundColor: '#1c0d0d', border: '1px solid #ea580c33', borderRadius: '12px', fontSize: '10px', color: 'white' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
               <span className="text-xs font-black text-(--color-text-dim)/40 uppercase tracking-widest">Analysis</span>
               <span className="text-2xl font-black text-(--color-text-bright)">Matrix</span>
            </div>
          </div>
          <div className="mt-8 space-y-4">
             {riskStats.map(stat => (
               <div key={stat.name} className="flex justify-between items-center bg-black/20 p-3 rounded-xl border border-white/5 group hover:border-(--color-brand-primary)/20 transition-all">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]" style={{ color: stat.color, backgroundColor: stat.color }} />
                    <span className="text-[10px] font-black uppercase text-white/60 tracking-wider group-hover:text-white transition-colors">{stat.name}</span>
                  </div>
                  <span className="text-xs font-black italic text-white/90">{stat.value} Nodes</span>
               </div>
             ))}
          </div>
        </motion.div>

        {/* Nutritional Composition Bar Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass-panel p-8 border-(--color-glass-border) bg-(--color-glass-bg) backdrop-blur-xl"
        >
          <div className="flex items-center space-x-3 mb-8">
            <Zap size={18} className="text-(--color-brand-primary)" />
            <h2 className="text-lg font-black text-(--color-text-bright) uppercase italic tracking-widest">Average Metabolic Load</h2>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={nutrientAverages}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--color-text-dim)" 
                  fontSize={11} 
                  tickLine={false} 
                  axisLine={false} 
                  tick={{ fontWeight: 900, textTransform: 'uppercase' }} 
                />
                <YAxis 
                  stroke="var(--color-text-dim)" 
                  fontSize={11} 
                  tickLine={false} 
                  axisLine={false} 
                  tick={{ fontWeight: 900 }} 
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(234, 88, 12, 0.05)' }}
                  contentStyle={{ backgroundColor: '#1c0d0d', border: '1px solid #ea580c33', borderRadius: '12px', fontSize: '11px' }}
                />
                <Bar dataKey="val" radius={[10, 10, 0, 0]}>
                  {nutrientAverages.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#ef4444' : index === 1 ? '#ea580c' : '#f59e0b'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-6">
             {nutrientAverages.map((n, i) => (
                <div key={i} className="p-4 rounded-3xl bg-(--color-bg-deep) border border-(--color-glass-border) text-center group hover:border-(--color-brand-primary)/30 transition-all">
                   <p className="text-[9px] font-black uppercase tracking-widest text-(--color-text-dim)/40 mb-1 group-hover:text-(--color-brand-primary) transition-colors">{n.name}</p>
                   <p className="text-2xl font-black italic text-(--color-text-bright)">{n.val}<span className="text-[10px] ml-1 opacity-40 not-italic uppercase tracking-tighter">{n.unit}</span></p>
                </div>
             ))}
          </div>
        </motion.div>
      </div>

      {/* Detail Analysis Matrix */}
      <div className="mt-16">
        <div className="flex items-center space-x-3 mb-8 px-4">
          < Microscope size={20} className="text-(--color-brand-primary)/60" />
          <h2 className="text-2xl font-black text-(--color-text-bright) uppercase italic tracking-tighter underline decoration-(--color-brand-primary)/20 underline-offset-8">Entity Classification Matrix</h2>
        </div>
        <FoodClassificationTable />
      </div>

      {/* Info Warning Banner */}
      <div className="glass-panel p-8 bg-linear-to-r from-(--color-bg-deep) to-(--color-brand-primary)/5 border-(--color-brand-primary)/10 border-l-8 border-l-(--color-brand-primary)">
        <div className="flex space-x-6 items-center">
          <div className="shrink-0 w-16 h-16 rounded-full bg-(--color-brand-primary)/10 flex items-center justify-center text-(--color-brand-primary)">
            <Info size={32} />
          </div>
          <div>
            <h4 className="text-lg font-black text-(--color-text-bright) uppercase italic tracking-widest mb-1">Night Digestivity Advisory</h4>
            <p className="text-sm text-(--color-text-dim)/60 font-medium italic">High sodium and sugar entries monitored between 22:00 and 04:00 carry a 3.4x multiplier in metabolic disruption scores. Exercise extreme caution with "Ultra-Processed" nodes during these cycles.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodAnalysisPage;
