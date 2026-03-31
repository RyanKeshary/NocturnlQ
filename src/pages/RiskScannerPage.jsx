import React from 'react';
import RiskScanner from '../components/RiskScanner';
import FoodClassificationTable from '../components/FoodClassificationTable';

const RiskScannerPage = () => {
  
  // Ye function backend se risk score lane ke liye use hoga
  const handleScanSubmit = async (formData) => {
    try {
      // formData mein foodItem aur orderTime aayega RiskScanner component se
      const response = await fetch('http://localhost:5000/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      return data; // Result RiskScanner component mein display hoga
    } catch (error) {
      console.error("Scanning Error:", error);
    }
  };

  return (
    <div className="animate-in fade-in duration-500 space-y-10">
      <div className="mb-6">
        <h1 className="text-4xl md:text-5xl font-black text-(--color-text-bright) tracking-tightest mb-3 uppercase italic">
          Late-Night <span className="bg-clip-text text-transparent bg-linear-to-r from-(--color-brand-primary) to-(--color-brand-accent) glow-text">Risk Scanner</span>
        </h1>
        <p className="text-(--color-text-dim)/80 text-lg font-medium max-w-2xl italic leading-tight">Input your meal details to calculate your complete circadian risk score.</p>
      </div>
      
      {/* OnScan hook add kiya hai backend integration ke liye */}
      <RiskScanner onScan={handleScanSubmit} />
      
      <div className="pt-8">
        <h2 className="text-2xl font-black text-(--color-text-bright) mb-6 tracking-tightest uppercase italic">Node Reference Matrix</h2>
        <FoodClassificationTable />
      </div>
    </div>
  );
};

export default RiskScannerPage;