import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, BrainCircuit, Compass, FileSpreadsheet, Sparkles } from 'lucide-react';
import { useStartup } from '../../contexts/StartupContext';

export default function Sidebar({ isOpen, onClose }) {
  const { isDarkMode, isSubmitted } = useStartup();
  const location = useLocation();

  const sidebarLinks = [
    { name: 'Validation Form', path: '/validate', icon: BrainCircuit, requiresSubmit: false },
    { name: 'Results Dashboard', path: '/dashboard', icon: LayoutDashboard, requiresSubmit: true },
    { name: 'Detailed Insights', path: '/insights', icon: Compass, requiresSubmit: true },
    { name: 'Reports (Export)', path: '#reports', icon: FileSpreadsheet, requiresSubmit: true, isAction: true },
  ];

  const getLinkClass = (isActive, disabled) => {
    const base = "flex items-center gap-3.5 px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-300 select-none cursor-pointer";
    
    if (disabled) {
      return isDarkMode 
        ? `${base} text-gray-600 cursor-not-allowed opacity-40 hover:bg-transparent`
        : `${base} text-gray-300 cursor-not-allowed opacity-40 hover:bg-transparent`;
    }

    if (isDarkMode) {
      return isActive 
        ? `${base} text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 shadow-lg shadow-indigo-500/5`
        : `${base} text-gray-400 hover:text-white hover:bg-white/5 border border-transparent`;
    } else {
      return isActive
        ? `${base} text-indigo-600 bg-indigo-500/5 border border-indigo-500/20 shadow-sm`
        : `${base} text-gray-500 hover:text-gray-900 hover:bg-black/5 border border-transparent`;
    }
  };

  const renderContent = () => (
    <div className="flex flex-col h-full py-6 px-4 space-y-7">
      
      {/* Brand Mini Header */}
      <div className="flex items-center gap-2 px-2 select-none">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white shrink-0">
          <Sparkles className="w-4.5 h-4.5" />
        </div>
        <div>
          <h4 className={`text-xs font-bold leading-none ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Workspace</h4>
          <span className="text-[10px] text-gray-500 font-light">LaunchPad Platform</span>
        </div>
      </div>

      {/* Nav Link List */}
      <nav className="flex-grow flex flex-col gap-1.5">
        {sidebarLinks.map((link) => {
          const disabled = link.requiresSubmit && !isSubmitted;
          
          if (link.isAction) {
            return (
              <button
                key={link.name}
                disabled={disabled}
                onClick={() => {
                  if (disabled) return;
                  if (onClose) onClose();
                  // Smooth scroll to export element if exists
                  const exportEl = document.getElementById('export-actions');
                  if (exportEl) {
                    exportEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  } else {
                    alert('Export actions are accessible on the Dashboard page!');
                  }
                }}
                className={getLinkClass(false, disabled)}
              >
                <link.icon className="w-4.5 h-4.5 shrink-0" />
                <span className="truncate">{link.name}</span>
              </button>
            );
          }

          return (
            <NavLink
              key={link.name}
              to={disabled ? '#' : link.path}
              onClick={(e) => {
                if (disabled) {
                  e.preventDefault();
                  alert('Please submit the validation form first to unlock this section!');
                  return;
                }
                if (onClose) onClose();
              }}
              className={({ isActive }) => getLinkClass(isActive && !disabled, disabled)}
            >
              <link.icon className="w-4.5 h-4.5 shrink-0" />
              <span className="truncate">{link.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Account Info/Footer Section */}
      <div className={`pt-4 border-t ${isDarkMode ? 'border-white/5' : 'border-black/5'} text-[10px] text-gray-500`}>
        <span className="block font-medium">Validation Blueprint v1.2</span>
        <span className="block mt-0.5">&copy; 2026 LaunchPad, Inc.</span>
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar (lg viewport) */}
      <aside className={`hidden lg:block w-64 h-screen border-r sticky top-[73px] select-none shrink-0 ${
        isDarkMode ? 'bg-gray-950 border-white/5' : 'bg-gray-50 border-black/5 shadow-inner'
      }`} style={{ height: 'calc(100vh - 73px)' }}>
        {renderContent()}
      </aside>

      {/* Mobile Drawer (Collapsible) Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Mobile Drawer Container */}
      <div
        className={`lg:hidden fixed top-[73px] bottom-0 left-0 w-64 z-50 transition-transform duration-300 ease-in-out border-r ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } ${
          isDarkMode ? 'bg-gray-950 border-white/5' : 'bg-white border-black/5'
        }`}
        style={{ height: 'calc(100vh - 73px)' }}
      >
        {renderContent()}
      </div>
    </>
  );
}
