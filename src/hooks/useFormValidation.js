import { useCallback, useState } from 'react';
import { validateForm } from '../utils/validationRules';
import { useStartup } from '../contexts/StartupContext';

const REQUIRED_FIELDS = [
  'founderName', 'founderEmail', 'founderPhone',
  'startupName', 'startupTagline', 'startupCategory', 'startupStage',
  'problemStatement', 'problemImportance', 'differentiation',
  'targetAudience', 'marketSize', 'competitorCount', 'geographicalMarket',
  'revenueModel', 'fundingRequired', 'budget', 'monthlyRevenue', 'teamSize',
  'operateDigitally', 'canAutomate', 'expandInternationally', 'techDependency',
  'marketRisk', 'financialRisk', 'technicalRisk', 'operationalRisk',
  'confirmAccurate', 'agreeTerms'
];

export function useFormValidation(initialState, stepsMapping = {}) {
  const startup = useStartup();
  const [triggerShake, setTriggerShake] = useState(false);

  const values = startup.formData;
  const errors = startup.errors;
  const touched = startup.touched;

  // Handle input changes, syncing with context
  const handleChange = useCallback((field, value) => {
    startup.updateField(field, value);
  }, [startup]);

  // Handle input blur events
  const handleBlur = useCallback((field) => {
    startup.touchField(field);
  }, [startup]);

  // Reset form to defaults
  const resetForm = useCallback(() => {
    startup.resetFormState();
  }, [startup]);

  // Set values from context setter
  const setFormValues = useCallback((newValues) => {
    startup.setFormData(newValues);
  }, [startup]);

  // Check if form is currently valid
  const isValid = Object.keys(errors).length === 0;

  // Calculate completion percentage based on valid, non-empty required fields
  const calculateCompletionPercent = useCallback(() => {
    let completedCount = 0;
    REQUIRED_FIELDS.forEach((field) => {
      const val = values[field];
      const hasVal = val !== undefined && val !== null && val !== '' && val !== false;
      const isFieldValid = !errors[field];
      if (hasVal && isFieldValid) {
        completedCount++;
      }
    });
    return Math.round((completedCount / REQUIRED_FIELDS.length) * 100);
  }, [values, errors]);

  const completionPercent = calculateCompletionPercent();

  // Handle submission validation checks and auto-focus scroll
  const handleSubmit = useCallback((e, currentStep, setCurrentStep, onSubmit) => {
    e.preventDefault();

    // Mark all fields as touched to show any existing validation errors
    const allTouched = {};
    Object.keys(values).forEach((field) => {
      allTouched[field] = true;
      startup.touchField(field);
    });

    const formErrors = validateForm(values);

    if (Object.keys(formErrors).length > 0) {
      setTriggerShake(true);
      setTimeout(() => setTriggerShake(false), 500);

      // Auto-scroll UX: switch to step of first error and focus field
      const firstErrorField = Object.keys(formErrors)[0];
      const targetStep = stepsMapping[firstErrorField] || 1;

      if (targetStep !== currentStep) {
        setCurrentStep(targetStep);
      }

      setTimeout(() => {
        const errorElement = document.getElementById(`field-${firstErrorField}`) || 
                             document.getElementsByName(firstErrorField)[0] ||
                             document.querySelector(`[data-fieldname="${firstErrorField}"]`);
        if (errorElement) {
          errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          const input = errorElement.querySelector('input, textarea, select') || errorElement;
          if (input && typeof input.focus === 'function') {
            input.focus();
          }
        }
      }, 100);

      return false;
    }

    // Form is valid! Execute submit callback
    onSubmit(values);
    return true;
  }, [values, stepsMapping, startup]);

  return {
    values,
    errors,
    touched,
    isValid,
    completionPercent,
    triggerShake,
    handleChange,
    handleBlur,
    resetForm,
    setFormValues,
    handleSubmit,
  };
}
