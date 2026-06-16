import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Breadcrumbs from '../components/navigation/Breadcrumbs';
import { useStartup } from '../contexts/StartupContext';

export default function MainLayout({ children }) {
  const { isDarkMode } = useStartup();

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
      isDarkMode ? 'bg-[#030712] text-gray-100' : 'bg-gray-100 text-gray-900'
    }`}>
      {/* Top Navbar */}
      <Navbar />

      {/* Main Container with top offset to clear fixed navbar */}
      <div className="flex-grow pt-[73px] flex flex-col">
        {/* Dynamic Breadcrumbs */}
        <Breadcrumbs />
        
        {/* Primary Page Canvas */}
        <main className="flex-grow">
          {children}
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
