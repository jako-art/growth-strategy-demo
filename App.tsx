import React from 'react';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import InteractiveFlow from './components/InteractiveFlow';
import RevenueProjection from './components/RevenueProjection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <main className="bg-brand-black min-h-screen text-white selection:bg-brand-lime selection:text-brand-black">
      <Hero />
      <BentoGrid />
      <InteractiveFlow />
      <RevenueProjection />
      <Footer />
    </main>
  );
};

export default App;