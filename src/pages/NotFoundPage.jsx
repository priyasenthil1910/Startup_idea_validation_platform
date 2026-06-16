import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Compass, CornerUpLeft } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { useStartup } from '../contexts/StartupContext';

export default function NotFoundPage() {
  const { isDarkMode } = useStartup();

  return (
    <div className={`min-h-[75vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-mesh-gradient transition-colors duration-300 ${
      isDarkMode ? 'bg-[#030712] text-white' : 'bg-gray-100 text-gray-900'
    }`}>
      
      <GlassCard className={`max-w-md w-full p-10 text-center space-y-7 border relative overflow-hidden ${
        isDarkMode ? 'border-white/10 shadow-indigo-500/5' : 'border-black/10 shadow-xl'
      }`} glow={true}>
        
        {/* Visual floating icon area */}
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center animate-float">
          <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-lg" />
          <Compass className="w-16 h-16 text-indigo-500 relative" />
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-rose-500" />
          </span>
        </div>

        {/* Text Area */}
        <div className="space-y-2">
          <h2 className="text-5xl font-black font-outfit tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400">
            404
          </h2>
          <h3 className="text-xl font-bold font-outfit">Lost in Orbit</h3>
          <p className={`text-xs leading-relaxed font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            The coordinates you requested do not map to any active platform nodes. The page might have shifted locations.
          </p>
        </div>

        <div className="h-px bg-white/5" />

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-center">
          <Link
            to="/"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-lg transition-all"
          >
            <Home className="w-3.5 h-3.5" />
            Return Home
          </Link>
          <Link
            to="/validate"
            className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold rounded-xl border transition-all ${
              isDarkMode
                ? 'border-white/10 text-gray-300 hover:text-white hover:bg-white/5'
                : 'border-black/10 text-gray-600 hover:text-gray-900 hover:bg-black/5'
            }`}
          >
            <CornerUpLeft className="w-3.5 h-3.5" />
            Validate Idea
          </Link>
        </div>

      </GlassCard>

    </div>
  );
}
