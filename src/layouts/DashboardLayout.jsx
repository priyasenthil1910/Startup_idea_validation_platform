import React, { useState } from 'react';
import Sidebar from '../components/navigation/Sidebar';
import { useStartup } from '../contexts/StartupContext';
import { Menu } from 'lucide-react';

export default function DashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { isDarkMode } = useStartup();

  return (
    <div className="flex-grow flex relative">
      
      {/* Sidebar navigation */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Mobile Sidebar Trigger button */}
      <button
        onClick={() => setIsSidebarOpen(true)}
        className={`lg:hidden fixed bottom-6 left-6 z-30 p-3.5 rounded-full shadow-2xl transition-all border cursor-pointer ${
          isDarkMode
            ? 'bg-indigo-600 text-white hover:bg-indigo-700 border-indigo-500/20'
            : 'bg-white text-indigo-600 hover:bg-gray-50 border-gray-200'
        }`}
        aria-label="Toggle Sidebar Menu"
        title="Toggle Sidebar Menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Main dashboard content area */}
      <div className="flex-grow w-full overflow-x-hidden">
        {children}
      </div>

    </div>
  );
}
