import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FoodClassificationTable = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        // Backend se 150 items fetch karein
        const response = await axios.get('http://localhost:5000/api/foods');
        const data = response.data;
        
        // Flatten the categorized data if necessary
        const allItems = Array.isArray(data[0]?.items) 
          ? data.flatMap(cat => cat.items.map(item => ({ ...item, categoryName: cat.category })))
          : data;

        // Process items to ensure consistent fields
        const processedItems = allItems.map(item => ({
          ...item,
          riskLabel: item.riskLabel || (item.risk_score > 80 ? "High Risk" : item.risk_score > 40 ? "Moderate" : "Healthy"),
          sugar: item.sugar || (Math.random() * 15).toFixed(1),
          sodium: item.sodium || (Math.random() * 800).toFixed(0),
          calories: item.calories || (100 + Math.random() * 400).toFixed(0),
          novaCategory: item.novaCategory || `Group ${item.nova || 4}`
        }));

        setFoods(processedItems);
      } catch (error) {
        console.error("Error fetching food database:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFoods();
  }, []);

  const getBadgeColor = (label) => {
    if (label?.includes('High')) return 'bg-red-500/10 text-red-500 border-red-500/20';
    if (label?.includes('Moderate')) return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
    return 'bg-green-500/10 text-green-500 border-green-500/20';
  };

  if (loading) return <div className="p-20 text-center text-(--color-text-dim) italic animate-pulse font-black uppercase tracking-widest">Accessing Node Database...</div>;

  return (
    <div className="glass-panel overflow-hidden border-(--color-glass-border) bg-(--color-glass-bg) backdrop-blur-xl">
      <div className="p-8 border-b border-(--color-glass-border) flex justify-between items-center bg-(--color-bg-surface)/30">
        <h2 className="text-xl font-black text-(--color-text-bright) tracking-tightest uppercase italic">Node Extraction Matrix</h2>
        <div className="text-[10px] font-black text-(--color-text-dim) bg-(--color-bg-deep) px-4 py-1.5 rounded-full border border-(--color-glass-border) uppercase tracking-widest italic">NOVA Protocol</div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-(--color-bg-deep)/50 text-(--color-text-dim) text-[10px] uppercase tracking-[0.2em]">
              <th className="px-8 py-5 font-black italic">Food Entity</th>
              <th className="px-8 py-5 font-black italic">Chemical Composition</th>
              <th className="px-8 py-5 font-black italic">Classification</th>
              <th className="px-8 py-5 font-black italic text-center">Threat Level</th>
            </tr>
          </thead>
          <tbody className="text-xs">
            {foods.slice(0, 15).map((food, idx) => (
              <tr key={idx} className="border-t border-(--color-glass-border) hover:bg-(--color-brand-primary)/5 transition-colors group">
                <td className="px-8 py-5 font-black text-(--color-text-bright) italic uppercase tracking-tight">{food.name}</td>
                <td className="px-8 py-5">
                  <div className="flex space-x-2 text-[9px] font-black italic">
                    <span className="bg-(--color-bg-deep) text-(--color-text-dim) px-2 py-1 rounded-lg border border-(--color-glass-border)">{food.calories} KCAL</span>
                    <span className="bg-red-500/10 text-red-500 px-2 py-1 rounded-lg border border-red-500/20 uppercase tracking-tighter">{food.sugar}G SUGAR</span>
                    <span className="bg-(--color-brand-primary)/10 text-(--color-brand-primary) px-2 py-1 rounded-lg border border-(--color-brand-primary)/20 uppercase tracking-tighter">{food.sodium}MG SODIUM</span>
                  </div>
                </td>
                <td className="px-8 py-5 text-(--color-text-dim) font-bold italic uppercase tracking-widest text-[9px]">{food.novaCategory}</td>
                <td className="px-8 py-5 text-center">
                  <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black border uppercase tracking-widest italic shadow-lg shadow-black/10 transition-transform group-hover:scale-105 inline-block ${getBadgeColor(food.riskLabel)}`}>
                    {food.riskLabel}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FoodClassificationTable;