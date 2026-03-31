import React from 'react';
import { useScroll, useTransform } from 'framer-motion';

// Refactored Premium Components
import Navbar from '../components/landing/Navbar';
import Hero from '../components/landing/Hero';
import Stats from '../components/landing/Stats';
import CoreProtocol from '../components/landing/CoreProtocol';
import NeuralAnalytics from '../components/landing/NeuralAnalytics';
import ProcessFlow from '../components/landing/ProcessFlow';
import DefenseNetwork from '../components/landing/DefenseNetwork';
import SecurityTiers from '../components/landing/SecurityTiers';
import CTA from '../components/landing/CTA';
import Footer from '../components/landing/Footer';

import BackgroundAesthetics from '../components/landing/BackgroundAesthetics';
import ScrollToTop from '../components/landing/ScrollToTop';

const LandingPage = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <div className="min-h-screen bg-(--color-bg-deep) text-(--color-text-bright) font-sans overflow-x-hidden selection:bg-(--color-brand-primary)/30 selection:text-white transition-colors duration-700">
      {/* Dynamic Background Layer */}
      <BackgroundAesthetics />

      {/* Navigation Layer */}
      <Navbar />

      <main className="relative z-10 w-full overflow-hidden">
        {/* Sections with strict 56px max spacing */}
        <div className="space-y-14 pb-14">
           <Hero y1={y1} />
           <CoreProtocol />
           <NeuralAnalytics />
           <ProcessFlow />
           <DefenseNetwork />
           <SecurityTiers />
           <CTA />
        </div>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default LandingPage;
