import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs() {
  const location = useLocation();
  const path = location.pathname;

  // Map paths to breadcrumb labels
  const getBreadcrumbs = () => {
    const crumbs = [{ label: 'Home', path: '/', isHome: true }];

    if (path === '/validate') {
      crumbs.push({ label: 'Validate Idea', path: '/validate' });
    } else if (path === '/dashboard') {
      crumbs.push({ label: 'Validate Idea', path: '/validate' });
      crumbs.push({ label: 'Dashboard', path: '/dashboard' });
    } else if (path === '/insights') {
      crumbs.push({ label: 'Validate Idea', path: '/validate' });
      crumbs.push({ label: 'Dashboard', path: '/dashboard' });
      crumbs.push({ label: 'Detailed Insights', path: '/insights' });
    } else if (path === '/about') {
      crumbs.push({ label: 'About Platform', path: '/about' });
    } else if (path !== '/') {
      crumbs.push({ label: 'Not Found', path: path });
    }

    return crumbs;
  };

  const crumbs = getBreadcrumbs();

  if (path === '/') return null; // Hide breadcrumbs on landing page

  return (
    <nav className="flex items-center gap-1.5 text-xs text-gray-500 font-medium py-3 px-4 md:px-8 border-b border-white/5 bg-gray-950/20 backdrop-blur-sm select-none">
      {crumbs.map((crumb, idx) => {
        const isLast = idx === crumbs.length - 1;
        
        return (
          <React.Fragment key={idx}>
            {idx > 0 && <ChevronRight className="w-3 h-3 text-gray-700" />}
            {isLast ? (
              <span className="text-indigo-400 font-bold truncate max-w-[150px] sm:max-w-none">
                {crumb.label}
              </span>
            ) : (
              <Link 
                to={crumb.path} 
                className="hover:text-gray-300 transition-colors flex items-center gap-1 group"
              >
                {crumb.isHome && <Home className="w-3.5 h-3.5 text-gray-500 group-hover:text-gray-300 transition-colors" />}
                <span>{crumb.label}</span>
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
