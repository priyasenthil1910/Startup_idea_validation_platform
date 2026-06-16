import React from 'react';
import { Navigate } from 'react-router-dom';
import { useStartup } from '../contexts/StartupContext';

export default function ProtectedRoute({ children }) {
  const { isSubmitted } = useStartup();

  if (!isSubmitted) {
    // Redirect to validation form and pass state to show warning alert
    return <Navigate to="/validate" replace state={{ redirectedFromProtected: true }} />;
  }

  return children;
}
