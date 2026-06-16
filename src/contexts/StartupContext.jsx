import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { generateAnalytics } from '../utils/analyticsEngine';
import { validateForm } from '../utils/validationRules';

const StartupContext = createContext(null);

const DEFAULT_FORM_STATE = {
  // Section 1: Founder Information
  founderName: '',
  founderEmail: '',
  founderPhone: '',
  founderLinkedIn: '',
  founderExperience: 'Beginner',

  // Section 2: Startup Information
  startupName: '',
  startupTagline: '',
  startupCategory: 'Artificial Intelligence',
  startupStage: 'Idea Stage',

  // Section 3: Problem Validation
  problemStatement: '',
  problemImportance: '',
  existingSolutions: 'Yes',
  differentiation: '',

  // Section 4: Market Analysis
  targetAudience: '',
  marketSize: 'Medium',
  competitorCount: '1–5',
  geographicalMarket: 'National',

  // Section 5: Business Model
  revenueModel: 'Subscription',
  fundingRequired: '', 
  budget: '',
  monthlyRevenue: '',
  teamSize: '1',

  // Section 6: Scalability Assessment
  operateDigitally: 'Yes',
  canAutomate: 'Yes',
  expandInternationally: 'Yes',
  techDependency: 'Medium',

  // Section 7: Risk Assessment
  marketRisk: 5,
  financialRisk: 5,
  technicalRisk: 5,
  operationalRisk: 5,

  // Section 8: Final Submission
  confirmAccurate: false,
  agreeTerms: false
};

// Map fields to their corresponding step in the validation wizard
const FIELD_STEPS_MAPPING = {
  founderName: 1, founderEmail: 1, founderPhone: 1, founderLinkedIn: 1, founderExperience: 1,
  startupName: 2, startupTagline: 2, startupCategory: 2, startupStage: 2,
  problemStatement: 3, problemImportance: 3, existingSolutions: 3, differentiation: 3,
  targetAudience: 4, marketSize: 4, competitorCount: 4, geographicalMarket: 4,
  revenueModel: 5, fundingRequired: 5, budget: 5, monthlyRevenue: 5, teamSize: 5,
  operateDigitally: 6, canAutomate: 6, expandInternationally: 6, techDependency: 6,
  marketRisk: 7, financialRisk: 7, technicalRisk: 7, operationalRisk: 7,
  confirmAccurate: 8, agreeTerms: 8
};

export function StartupProvider({ children }) {
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('launchpad_validation_draft');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return DEFAULT_FORM_STATE;
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(() => {
    return sessionStorage.getItem('launchpad_validation_submitted') === 'true';
  });
  
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('launchpad_theme');
    return saved !== 'light'; // Default to dark mode
  });

  // Calculate errors on form data change
  useEffect(() => {
    const formErrors = validateForm(formData);
    setErrors(formErrors);
  }, [formData]);

  // Sync theme to localStorage
  useEffect(() => {
    localStorage.setItem('launchpad_theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // Real-time memoized analytics evaluation
  const analytics = useMemo(() => {
    return generateAnalytics(formData);
  }, [formData]);

  const updateField = useCallback((field, value) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      // Save draft automatically on any input changes
      localStorage.setItem('launchpad_validation_draft', JSON.stringify(next));
      return next;
    });
    setTouched((prev) => ({ ...prev, [field]: true }));
  }, []);

  const touchField = useCallback((field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }, []);

  const resetFormState = useCallback(() => {
    setFormData(DEFAULT_FORM_STATE);
    setErrors({});
    setTouched({});
    setIsSubmitted(false);
    localStorage.removeItem('launchpad_validation_draft');
    sessionStorage.removeItem('launchpad_validation_submitted');
    sessionStorage.removeItem('last_validated_startup');
  }, []);

  const setSubmitted = useCallback((status) => {
    setIsSubmitted(status);
    sessionStorage.setItem('launchpad_validation_submitted', status ? 'true' : 'false');
    if (status) {
      sessionStorage.setItem('last_validated_startup', JSON.stringify({
        ...formData,
        analytics
      }));
    }
  }, [formData, analytics]);

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, []);

  const contextValue = useMemo(() => ({
    formData,
    errors,
    touched,
    analytics,
    isSubmitted,
    isDarkMode,
    stepsMapping: FIELD_STEPS_MAPPING,
    updateField,
    touchField,
    resetFormState,
    setSubmitted,
    toggleDarkMode,
    setFormData
  }), [formData, errors, touched, analytics, isSubmitted, isDarkMode, updateField, touchField, resetFormState, setSubmitted, toggleDarkMode]);

  return (
    <StartupContext.Provider value={contextValue}>
      {children}
    </StartupContext.Provider>
  );
}

export function useStartup() {
  const context = useContext(StartupContext);
  if (!context) {
    throw new Error('useStartup must be used within a StartupProvider');
  }
  return context;
}
