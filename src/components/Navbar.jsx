import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Sparkles, LayoutDashboard, BrainCircuit, Compass, Info, Sun, Moon } from 'lucide-react';
import { useStartup } from '../contexts/StartupContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isDarkMode, toggleDarkMode } = useStartup();

  // Change background opacity on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSectionClick = (sectionId) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { replace: true });
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Features', action: () => handleSectionClick('features') },
    { name: 'How It Works', action: () => handleSectionClick('how-it-works') },
    { name: 'Statistics', action: () => handleSectionClick('statistics') },
    { name: 'Testimonials', action: () => handleSectionClick('testimonials') },
  ];

  const pageLinks = [
    { name: 'Home', path: '/', icon: Sparkles },
    { name: 'Validate', path: '/validate', icon: BrainCircuit },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Insights', path: '/insights', icon: Compass },
    { name: 'About', path: '/about', icon: Info },
  ];

  const getLinkClass = (path) => {
    const isActive = location.pathname === path;
    const baseClass = "flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all duration-300 select-none cursor-pointer";
    
    if (isDarkMode) {
      return isActive 
        ? `${baseClass} text-indigo-400 bg-indigo-500/10 border border-indigo-500/30 shadow-lg shadow-indigo-500/5`
        : `${baseClass} text-gray-400 hover:text-white border border-transparent hover:bg-white/5`;
    } else {
      return isActive
        ? `${baseClass} text-indigo-600 bg-indigo-500/5 border border-indigo-500/20 shadow-md`
        : `${baseClass} text-gray-600 hover:text-gray-900 border border-transparent hover:bg-black/5`;
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? isDarkMode
            ? 'py-3 bg-gray-950/75 backdrop-blur-md border-b border-white/5'
            : 'py-3 bg-white/75 backdrop-blur-md border-b border-black/5 shadow-sm'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className={`text-xl font-bold tracking-wide font-outfit ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              LaunchPad<span className="text-indigo-500 font-extrabold">.AI</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-6">
            {location.pathname === '/' && (
              <div className="flex items-center gap-5 mr-4 border-r border-white/10 pr-6">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={link.action}
                    className={`text-xs font-semibold transition-colors duration-200 cursor-pointer ${
                      isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2.5">
              {pageLinks.map((link) => (
                <Link key={link.name} to={link.path} className={getLinkClass(link.path)}>
                  <link.icon className="w-3.5 h-3.5" />
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="h-6 w-px bg-white/10 mx-2" />

            {/* Dark/Light mode toggle */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-all cursor-pointer ${
                isDarkMode 
                  ? 'bg-white/5 border border-white/10 text-yellow-400 hover:bg-white/10 hover:text-yellow-300' 
                  : 'bg-black/5 border border-black/10 text-indigo-600 hover:bg-black/10 hover:text-indigo-700'
              }`}
              aria-label="Toggle Dark/Light Mode"
              title="Toggle Dark/Light Mode"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex items-center gap-3 lg:hidden">
            {/* Theme switcher */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-all cursor-pointer ${
                isDarkMode 
                  ? 'bg-white/5 border border-white/10 text-yellow-400' 
                  : 'bg-black/5 border border-black/10 text-indigo-600'
              }`}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg focus:outline-none transition-colors ${
                isDarkMode ? 'text-gray-400 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-gray-900 hover:bg-black/5'
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-[73px] z-40 w-full border-t transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } ${
          isDarkMode 
            ? 'bg-gray-950/98 backdrop-blur-lg border-white/5 text-gray-300' 
            : 'bg-white/98 backdrop-blur-lg border-black/5 text-gray-800'
        }`}
      >
        <div className="px-5 pt-6 pb-12 space-y-6 flex flex-col h-full overflow-y-auto">
          {location.pathname === '/' && (
            <div className="flex flex-col gap-3">
              <span className={`text-[10px] font-bold tracking-wider uppercase px-3 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                Section Jump
              </span>
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={link.action}
                  className={`text-left w-full px-4 py-2.5 text-base font-semibold rounded-xl transition-all ${
                    isDarkMode ? 'hover:text-white hover:bg-white/5' : 'hover:text-gray-900 hover:bg-black/5'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          )}

          <div className="h-px bg-white/5" />

          <div className="flex flex-col gap-3">
            <span className={`text-[10px] font-bold tracking-wider uppercase px-3 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              Ecosystem Routes
            </span>
            {pageLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 text-base font-semibold rounded-xl transition-all ${
                  location.pathname === link.path 
                    ? 'text-indigo-400 bg-indigo-500/10' 
                    : isDarkMode ? 'hover:text-white hover:bg-white/5' : 'hover:text-gray-900 hover:bg-black/5'
                }`}
              >
                <link.icon className="w-5 h-5" />
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
