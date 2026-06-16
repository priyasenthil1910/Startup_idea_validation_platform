import { useMemo } from 'react';
import { generateAnalytics } from '../utils/analyticsEngine';

/**
 * Custom hook to calculate and memoize real-time startup scoring analytics on form input changes.
 * Ensures recalculation only happens when formData changes.
 */
export function useStartupAnalytics(formData) {
  return useMemo(() => {
    return generateAnalytics(formData);
  }, [formData]);
}
