import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Features } from './components/Features';
import { Comparison } from './components/Comparison';
import { Testimonials } from './components/Testimonials';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import FeaturesPage from './pages/FeaturesPage';
import HowItWorksPage from './pages/HowItWorksPage';
import PricingPage from './pages/PricingPage';
import WorkshopsPage from './pages/WorkshopsPage';

type Page = 'home' | 'features' | 'how-it-works' | 'pricing' | 'workshops';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Simple router context
  const navigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  // Render the appropriate page
  const renderPage = () => {
    switch (currentPage) {
      case 'features':
        return <FeaturesPage />;
      case 'how-it-works':
        return <HowItWorksPage />;
      case 'pricing':
        return <PricingPage />;
      case 'workshops':
        return <WorkshopsPage />;
      default:
        return (
          <div className="min-h-screen bg-white">
            <Hero />
            <HowItWorks />
            <Features />
            <Comparison />
            <Testimonials />
            <FinalCTA />
            <Footer />
          </div>
        );
    }
  };

  // Provide navigation context to children
  return (
    <NavigationContext.Provider value={{ navigate }}>
      {renderPage()}
    </NavigationContext.Provider>
  );
}

// Navigation Context
export const NavigationContext = React.createContext<{
  navigate: (page: Page) => void;
}>({
  navigate: () => {},
});
