import React, { Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

// Layout wrappers
import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';

// Direct Page Imports
import Home from '../pages/Home';
import ValidationPage from '../pages/ValidationPage';
import ProtectedRoute from './ProtectedRoute';

// Lazy-loaded routes for performance & split bundles
const ResultsPage = React.lazy(() => import('../pages/ResultsPage'));
const InsightsPage = React.lazy(() => import('../pages/InsightsPage'));
const AboutPage = React.lazy(() => import('../pages/AboutPage'));
const NotFoundPage = React.lazy(() => import('../pages/NotFoundPage'));

// Premium animated wrapper for page switches
export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="w-full h-full flex flex-col flex-grow"
    >
      {children}
    </motion.div>
  );
}

// Visual pulsing skeleton loader
function PageSkeleton() {
  return (
    <div className="w-full max-w-7xl mx-auto p-6 md:p-8 space-y-8 animate-pulse">
      {/* Header Skeleton */}
      <div className="space-y-3">
        <div className="h-8 bg-white/5 rounded-xl w-1/3" />
        <div className="h-4 bg-white/5 rounded-xl w-1/2" />
      </div>
      
      {/* Layout Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="h-80 bg-white/5 rounded-3xl lg:col-span-1 border border-white/5" />
        <div className="h-80 bg-white/5 rounded-3xl lg:col-span-2 border border-white/5" />
      </div>

      {/* Row Widgets Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="h-36 bg-white/5 rounded-2xl border border-white/5" />
        <div className="h-36 bg-white/5 rounded-2xl border border-white/5" />
        <div className="h-36 bg-white/5 rounded-2xl border border-white/5" />
      </div>
    </div>
  );
}

export default function AppRouter() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        
        {/* PUBLIC ROUTES (in MainLayout) */}
        <Route 
          path="/" 
          element={
            <MainLayout>
              <PageTransition>
                <Home />
              </PageTransition>
            </MainLayout>
          } 
        />
        
        <Route 
          path="/about" 
          element={
            <MainLayout>
              <Suspense fallback={<PageSkeleton />}>
                <PageTransition>
                  <AboutPage />
                </PageTransition>
              </Suspense>
            </MainLayout>
          } 
        />

        {/* WORKSPACE ROUTES (with Sidebar - DashboardLayout) */}
        <Route 
          path="/validate" 
          element={
            <MainLayout>
              <DashboardLayout>
                <PageTransition>
                  <ValidationPage />
                </PageTransition>
              </DashboardLayout>
            </MainLayout>
          } 
        />

        {/* PROTECTED APP ROUTES (Requires validation submission to be completed) */}
        <Route 
          path="/dashboard" 
          element={
            <MainLayout>
              <DashboardLayout>
                <ProtectedRoute>
                  <Suspense fallback={<PageSkeleton />}>
                    <PageTransition>
                      <ResultsPage />
                    </PageTransition>
                  </Suspense>
                </ProtectedRoute>
              </DashboardLayout>
            </MainLayout>
          } 
        />

        <Route 
          path="/insights" 
          element={
            <MainLayout>
              <DashboardLayout>
                <ProtectedRoute>
                  <Suspense fallback={<PageSkeleton />}>
                    <PageTransition>
                      <InsightsPage />
                    </PageTransition>
                  </Suspense>
                </ProtectedRoute>
              </DashboardLayout>
            </MainLayout>
          } 
        />

        {/* CUSTOM 404 ROUTE */}
        <Route 
          path="*" 
          element={
            <MainLayout>
              <Suspense fallback={<PageSkeleton />}>
                <PageTransition>
                  <NotFoundPage />
                </PageTransition>
              </Suspense>
            </MainLayout>
          } 
        />

      </Routes>
    </AnimatePresence>
  );
}
