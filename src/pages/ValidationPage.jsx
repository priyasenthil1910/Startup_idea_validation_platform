import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStartup } from '../contexts/StartupContext';
import { 
  User, Rocket, HelpCircle, Globe, Coins, Zap, 
  AlertTriangle, CheckSquare, Save, RotateCcw, 
  BrainCircuit, ChevronLeft, ChevronRight, Sparkles,
  CheckCircle, XCircle
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { 
  FormInput, FormSelect, FormTextArea, FormRadioGroup, 
  FormSlider, FormCheckbox 
} from '../components/FormComponents';
import { useFormValidation } from '../hooks/useFormValidation';
import { evaluateStartupQuality } from '../utils/validationRules';
import { useStartupAnalytics } from '../hooks/useStartupAnalytics';

// Initial state object structure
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

// Map each field to the step it belongs to for auto-scroll and step redirect UX
const FIELD_STEPS_MAPPING = {
  founderName: 1,
  founderEmail: 1,
  founderPhone: 1,
  founderLinkedIn: 1,
  founderExperience: 1,

  startupName: 2,
  startupTagline: 2,
  startupCategory: 2,
  startupStage: 2,

  problemStatement: 3,
  problemImportance: 3,
  existingSolutions: 3,
  differentiation: 3,

  targetAudience: 4,
  marketSize: 4,
  competitorCount: 4,
  geographicalMarket: 4,

  revenueModel: 5,
  fundingRequired: 5,
  budget: 5,
  monthlyRevenue: 5,
  teamSize: 5,

  operateDigitally: 6,
  canAutomate: 6,
  expandInternationally: 6,
  techDependency: 6,

  marketRisk: 7,
  financialRisk: 7,
  technicalRisk: 7,
  operationalRisk: 7,

  confirmAccurate: 8,
  agreeTerms: 8
};

// Form Step definitions
const FORM_STEPS = [
  { id: 1, name: 'Founder Info', icon: User, desc: 'Personal details and credentials' },
  { id: 2, name: 'Startup Info', icon: Rocket, desc: 'Your company category and stage' },
  { id: 3, name: 'Problem Validation', icon: HelpCircle, desc: 'Define target pain points' },
  { id: 4, name: 'Market Analysis', icon: Globe, desc: 'Size, footprint, and competitors' },
  { id: 5, name: 'Business Model', icon: Coins, desc: 'Revenue, budget, and funding targets' },
  { id: 6, name: 'Scalability', icon: Zap, desc: 'Automation and digital reach' },
  { id: 7, name: 'Risk Assessment', icon: AlertTriangle, desc: 'Score operational and financial risks' },
  { id: 8, name: 'Submission', icon: CheckSquare, desc: 'Confirm validation request' }
];

export default function ValidationPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitProgressText, setSubmitProgressText] = useState('');
  const [toastMessage, setToastMessage] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { setSubmitted } = useStartup();

  // Route guard redirect notification
  useEffect(() => {
    if (location.state?.redirectedFromProtected) {
      showToast('⚠️ Please validate your startup idea to unlock the dashboard results!');
      // Clear navigation state to prevent duplicate toasts
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  // Instantiate form validation hook
  const {
    values: formData,
    errors,
    touched,
    isValid,
    completionPercent,
    triggerShake,
    handleChange,
    handleBlur,
    resetForm,
    setFormValues,
    handleSubmit
  } = useFormValidation(DEFAULT_FORM_STATE, FIELD_STEPS_MAPPING);

  // Show status feedback toast helper
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Load draft from local storage if exists
  useEffect(() => {
    const savedDraft = localStorage.getItem('launchpad_validation_draft');
    if (savedDraft) {
      try {
        const parsed = JSON.parse(savedDraft);
        setFormValues(parsed);
        setTimeout(() => showToast('Draft loaded successfully'), 0);
      } catch (err) {
        console.error('Failed to parse draft state', err);
      }
    }
  }, [setFormValues]);

  // Action: Save Draft
  const handleSaveDraft = () => {
    localStorage.setItem('launchpad_validation_draft', JSON.stringify(formData));
    showToast('Form progress saved to local draft!');
  };

  // Action: Reset Form
  const handleResetForm = () => {
    if (window.confirm('Are you sure you want to reset all fields? Any unsaved progress will be lost.')) {
      resetForm(DEFAULT_FORM_STATE);
      setCurrentStep(1);
      localStorage.removeItem('launchpad_validation_draft');
      showToast('Form has been reset');
    }
  };

  // Action: Next step
  const handleNextStep = () => {
    if (currentStep < 8) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  // Action: Prev step
  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  // Action: Submit Form & Trigger Simulated Evaluation Engine
  const handleFormSubmit = (e) => {
    handleSubmit(e, currentStep, setCurrentStep, (validatedValues) => {
      setIsSubmitting(true);
      
      // Simulated evaluation transitions
      const sequence = [
        'Accessing global database registries...',
        'Mapping competitor clusters and density metrics...',
        'Simulating financial sustainability index...',
        'Compiling operational risks matrix...',
        'Generating LaunchPad Validation Score...'
      ];

      sequence.forEach((text, index) => {
        setTimeout(() => {
          setSubmitProgressText(text);
          if (index === sequence.length - 1) {
            setTimeout(() => {
              setIsSubmitting(false);
              setSubmitted(true); // Saves to context and sessionStorage, triggers guard unlock
              navigate('/dashboard');
            }, 800);
          }
        }, index * 1000);
      });
    });
  };

  const currentStepData = FORM_STEPS.find((s) => s.id === currentStep);
  const StepIcon = currentStepData.icon;

  // Calculate fields count for summary card
  const totalFieldsCount = Object.keys(FIELD_STEPS_MAPPING).length;
  const invalidFieldsCount = Object.keys(errors).length;
  const validFieldsCount = totalFieldsCount - invalidFieldsCount;

  // Memoized Startup Analytics computation
  const analytics = useStartupAnalytics(formData);

  // Group errors by step for quick-jump links
  const stepErrors = {};
  FORM_STEPS.forEach((step) => {
    stepErrors[step.id] = [];
  });
  Object.keys(errors).forEach((field) => {
    const stepId = FIELD_STEPS_MAPPING[field];
    if (stepId) {
      stepErrors[stepId].push(field);
    }
  });

  // Calculate specific step completion status
  const getStepStatus = (stepId) => {
    const fieldsInStep = Object.keys(FIELD_STEPS_MAPPING).filter(
      (field) => FIELD_STEPS_MAPPING[field] === stepId
    );
    const hasErrors = fieldsInStep.some((field) => !!errors[field]);
    if (hasErrors) return 'invalid';

    // Required fields in this step
    const requiredInStep = [
      'founderName', 'founderEmail', 'founderPhone',
      'startupName', 'startupTagline', 'startupCategory', 'startupStage',
      'problemStatement', 'problemImportance', 'differentiation',
      'targetAudience', 'marketSize', 'competitorCount', 'geographicalMarket',
      'revenueModel', 'fundingRequired', 'budget', 'monthlyRevenue', 'teamSize',
      'operateDigitally', 'canAutomate', 'expandInternationally', 'techDependency',
      'marketRisk', 'financialRisk', 'technicalRisk', 'operationalRisk',
      'confirmAccurate', 'agreeTerms'
    ].filter((field) => FIELD_STEPS_MAPPING[field] === stepId);

    const allFilled = requiredInStep.every((field) => {
      const val = formData[field];
      return val !== undefined && val !== null && val !== '' && val !== false;
    });

    if (allFilled) return 'valid';
    return 'incomplete';
  };

  // Field humanization mapper
  const humanizeFieldName = (name) => {
    const mapping = {
      founderName: 'Founder Name',
      founderEmail: 'Email',
      founderPhone: 'Phone Number',
      founderLinkedIn: 'LinkedIn Profile',
      startupName: 'Startup Name',
      startupTagline: 'Tagline',
      startupCategory: 'Category',
      startupStage: 'Stage',
      problemStatement: 'Problem Statement',
      problemImportance: 'Why Problem Matters',
      differentiation: 'Differentiation',
      targetAudience: 'Target Audience',
      marketSize: 'Market Size',
      competitorCount: 'Competitor Count',
      geographicalMarket: 'Geographical Market',
      revenueModel: 'Revenue Model',
      fundingRequired: 'Funding Requirement',
      budget: 'Budget',
      monthlyRevenue: 'Expected Revenue',
      teamSize: 'Team Size',
      operateDigitally: 'Operates Digitally',
      canAutomate: 'Automate Operations',
      expandInternationally: 'Expand Internationally',
      techDependency: 'Tech Dependency',
      marketRisk: 'Market Risk',
      financialRisk: 'Financial Risk',
      technicalRisk: 'Technical Risk',
      operationalRisk: 'Operational Risk',
      confirmAccurate: 'Accurate Info Confirmation',
      agreeTerms: 'Terms Agreement'
    };
    return mapping[name] || name;
  };

  return (
    <div className="min-h-screen bg-[#030712] bg-mesh-gradient pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0b0f19] border border-indigo-500/30 text-indigo-200 px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 animate-slide-up text-sm font-medium">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          {toastMessage}
        </div>
      )}

      {/* Simulated AI Loading Modal Overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 z-50 bg-gray-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <GlassCard className="max-w-md w-full p-8 border-white/10 text-center space-y-6" glow={true}>
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto text-indigo-400">
              <BrainCircuit className="w-8 h-8 animate-pulse text-indigo-400" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-bold font-outfit text-white">AI Engine Running</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Analyzing startup hypotheses across market indices and competitor clusters.
              </p>
            </div>

            {/* Micro-Progress Bar */}
            <div className="space-y-3">
              <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden p-[1px]">
                <div className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-full animate-progress" />
              </div>
              <p className="text-[10px] text-indigo-400 font-mono tracking-wider font-semibold animate-pulse uppercase">
                {submitProgressText}
              </p>
            </div>
          </GlassCard>
        </div>
      )}

      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold font-outfit text-white tracking-tight">
              Validate Startup Concept
            </h1>
            <p className="text-gray-400 text-sm">
              Complete the structured wizard to trigger a detailed ecosystem scoring report.
            </p>
          </div>
          
          {/* Progress Indicator */}
          <div className="flex items-center gap-4 bg-white/3 border border-white/5 px-5 py-3 rounded-2xl md:w-80">
            <div className="flex-grow space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-gray-400">Completion Tracker</span>
                <span className="text-indigo-400">{completionPercent}%</span>
              </div>
              <div className="w-full h-2 bg-gray-900 rounded-full overflow-hidden p-[1px]">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-300"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center font-bold text-sm text-indigo-400 font-outfit">
              {completionPercent}%
            </div>
          </div>
        </div>

        {/* Wizard Main Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar Step Navigator (Desktop) */}
          <div className="hidden lg:flex lg:col-span-3 flex-col gap-3">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-2">Assessment Sections</h3>
            {FORM_STEPS.map((step) => {
              const isActive = step.id === currentStep;
              const status = getStepStatus(step.id);

              return (
                <button
                  key={step.id}
                  onClick={() => setCurrentStep(step.id)}
                  className={`
                    flex 
                    items-center 
                    gap-4 
                    p-3.5 
                    rounded-xl 
                    text-left 
                    transition-all
                    cursor-pointer
                    w-full
                    ${
                      isActive
                        ? 'bg-indigo-600/10 border border-indigo-500/30 text-white shadow-lg'
                        : 'bg-transparent border border-transparent text-gray-400 hover:text-white hover:bg-white/3'
                    }
                  `}
                >
                  <div 
                    className={`
                      w-8 h-8 
                      rounded-lg 
                      flex 
                      items-center 
                      justify-center 
                      text-xs
                      font-bold
                      ${
                        isActive 
                          ? 'bg-indigo-500 text-white' 
                          : status === 'valid' 
                          ? 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-400' 
                          : status === 'invalid'
                          ? 'bg-rose-500/10 border border-rose-500/25 text-rose-400'
                          : 'bg-white/5 border border-white/10 text-gray-500'
                      }
                    `}
                  >
                    {status === 'valid' ? '✓' : status === 'invalid' ? '✗' : step.id}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-outfit leading-tight">{step.name}</h4>
                    <p className="text-[10px] text-gray-500 font-light mt-0.5 leading-none">{step.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Form Content Card */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Step Banner (Mobile) */}
            <div className="lg:hidden flex items-center justify-between bg-white/3 border border-white/5 p-4 rounded-xl text-xs">
              <span className="text-gray-400">Step {currentStep} of 8: <strong className="text-white">{currentStepData.name}</strong></span>
              <span className="text-indigo-400 font-bold">{completionPercent}% Filled</span>
            </div>

            <GlassCard 
              className={`p-8 border-white/10 relative transition-all duration-300 ${
                triggerShake ? 'animate-shake border-rose-500/40 shadow-lg shadow-rose-500/5' : ''
              }`} 
              glow={true}
            >
              
              {/* Header inside current card */}
              <div className="flex items-center gap-3.5 border-b border-white/5 pb-5 mb-6">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center text-indigo-400">
                  <StepIcon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold font-outfit text-white">{currentStepData.name}</h2>
                  <p className="text-xs text-gray-400 leading-relaxed font-light">{currentStepData.desc}</p>
                </div>
              </div>

              {/* Step Forms Switch */}
              <form onSubmit={handleFormSubmit} className="space-y-6" noValidate>
                
                {/* 1. FOUNDER INFORMATION */}
                {currentStep === 1 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormInput
                      label="Founder Full Name"
                      required
                      placeholder="e.g. Jane Doe"
                      value={formData.founderName}
                      onChange={(e) => handleChange('founderName', e.target.value)}
                      onBlur={() => handleBlur('founderName')}
                      error={errors.founderName}
                      touched={touched.founderName}
                      name="founderName"
                    />
                    <FormInput
                      label="Email Address"
                      type="email"
                      required
                      placeholder="e.g. jane@mycompany.com"
                      value={formData.founderEmail}
                      onChange={(e) => handleChange('founderEmail', e.target.value)}
                      onBlur={() => handleBlur('founderEmail')}
                      error={errors.founderEmail}
                      touched={touched.founderEmail}
                      name="founderEmail"
                    />
                    <FormInput
                      label="Phone Number (Digits only)"
                      type="tel"
                      required
                      placeholder="e.g. 5550192834"
                      value={formData.founderPhone}
                      onChange={(e) => handleChange('founderPhone', e.target.value)}
                      onBlur={() => handleBlur('founderPhone')}
                      error={errors.founderPhone}
                      touched={touched.founderPhone}
                      name="founderPhone"
                    />
                    <FormInput
                      label="LinkedIn Profile URL"
                      type="url"
                      placeholder="e.g. https://linkedin.com/in/janedoe"
                      value={formData.founderLinkedIn}
                      onChange={(e) => handleChange('founderLinkedIn', e.target.value)}
                      onBlur={() => handleBlur('founderLinkedIn')}
                      error={errors.founderLinkedIn}
                      touched={touched.founderLinkedIn}
                      name="founderLinkedIn"
                    />
                    <FormRadioGroup
                      label="Founder Experience Level"
                      name="founderExperience"
                      columns={2}
                      className="md:col-span-2"
                      value={formData.founderExperience}
                      onChange={(val) => handleChange('founderExperience', val)}
                      error={errors.founderExperience}
                      touched={touched.founderExperience}
                      options={[
                        { label: 'Beginner (First Startup)', value: 'Beginner' },
                        { label: 'Intermediate (Some Exp)', value: 'Intermediate' },
                        { label: 'Experienced Founder', value: 'Experienced Founder' },
                        { label: 'Serial Entrepreneur', value: 'Serial Entrepreneur' }
                      ]}
                    />
                  </div>
                )}

                {/* 2. STARTUP INFORMATION */}
                {currentStep === 2 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormInput
                      label="Startup Name"
                      required
                      placeholder="e.g. LaunchPad"
                      value={formData.startupName}
                      onChange={(e) => handleChange('startupName', e.target.value)}
                      onBlur={() => handleBlur('startupName')}
                      error={errors.startupName}
                      touched={touched.startupName}
                      name="startupName"
                    />
                    <FormInput
                      label="Startup Tagline"
                      required
                      placeholder="e.g. AI-Powered Ideation validation platform"
                      value={formData.startupTagline}
                      onChange={(e) => handleChange('startupTagline', e.target.value)}
                      onBlur={() => handleBlur('startupTagline')}
                      error={errors.startupTagline}
                      touched={touched.startupTagline}
                      name="startupTagline"
                    />
                    <FormSelect
                      label="Startup Category"
                      value={formData.startupCategory}
                      onChange={(e) => handleChange('startupCategory', e.target.value)}
                      onBlur={() => handleBlur('startupCategory')}
                      error={errors.startupCategory}
                      touched={touched.startupCategory}
                      name="startupCategory"
                      options={[
                        'Artificial Intelligence', 'SaaS', 'FinTech', 'EdTech', 
                        'HealthTech', 'E-Commerce', 'Travel', 'FoodTech', 
                        'Logistics', 'Cybersecurity', 'Other'
                      ]}
                    />
                    <FormRadioGroup
                      label="Startup Stage"
                      name="startupStage"
                      columns={2}
                      value={formData.startupStage}
                      onChange={(val) => handleChange('startupStage', val)}
                      error={errors.startupStage}
                      touched={touched.startupStage}
                      options={['Idea Stage', 'MVP Stage', 'Early Revenue', 'Growth Stage']}
                    />
                  </div>
                )}

                {/* 3. PROBLEM VALIDATION */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <FormTextArea
                      label="Problem Statement"
                      required
                      rows={4}
                      placeholder="What specific problem is your customer facing? Describe the core pain point in detail. (Min 50 characters)"
                      value={formData.problemStatement}
                      onChange={(e) => handleChange('problemStatement', e.target.value)}
                      onBlur={() => handleBlur('problemStatement')}
                      error={errors.problemStatement}
                      touched={touched.problemStatement}
                      name="problemStatement"
                    />
                    <FormTextArea
                      label="Why does this problem matter?"
                      required
                      rows={3}
                      placeholder="Explain the impact of the problem. What happens if it remains unresolved? (Min 30 characters)"
                      value={formData.problemImportance}
                      onChange={(e) => handleChange('problemImportance', e.target.value)}
                      onBlur={() => handleBlur('problemImportance')}
                      error={errors.problemImportance}
                      touched={touched.problemImportance}
                      name="problemImportance"
                    />
                    <FormRadioGroup
                      label="Existing Solutions Available?"
                      name="existingSolutions"
                      columns={2}
                      value={formData.existingSolutions}
                      onChange={(val) => handleChange('existingSolutions', val)}
                      error={errors.existingSolutions}
                      touched={touched.existingSolutions}
                      options={['Yes', 'No']}
                    />
                    <FormTextArea
                      label="What makes your solution different?"
                      required
                      rows={3}
                      placeholder="What is your unique unfair advantage? Why will users pay for your solution over others? (Min 40 characters)"
                      value={formData.differentiation}
                      onChange={(e) => handleChange('differentiation', e.target.value)}
                      onBlur={() => handleBlur('differentiation')}
                      error={errors.differentiation}
                      touched={touched.differentiation}
                      name="differentiation"
                    />
                  </div>
                )}

                {/* 4. MARKET ANALYSIS */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <FormTextArea
                      label="Target Audience"
                      required
                      rows={3}
                      placeholder="Describe your ideal customer persona. (e.g. Tech managers aged 28-40, D2C merchants - Min 25 characters)"
                      value={formData.targetAudience}
                      onChange={(e) => handleChange('targetAudience', e.target.value)}
                      onBlur={() => handleBlur('targetAudience')}
                      error={errors.targetAudience}
                      touched={touched.targetAudience}
                      name="targetAudience"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <FormSelect
                        label="Market Size"
                        value={formData.marketSize}
                        onChange={(e) => handleChange('marketSize', e.target.value)}
                        onBlur={() => handleBlur('marketSize')}
                        error={errors.marketSize}
                        touched={touched.marketSize}
                        name="marketSize"
                        options={['Small', 'Medium', 'Large']}
                      />
                      <FormSelect
                        label="Competitor Count"
                        value={formData.competitorCount}
                        onChange={(e) => handleChange('competitorCount', e.target.value)}
                        onBlur={() => handleBlur('competitorCount')}
                        error={errors.competitorCount}
                        touched={touched.competitorCount}
                        name="competitorCount"
                        options={['None', '1–5', '6–20', 'More than 20']}
                      />
                      <FormSelect
                        label="Geographical Market"
                        value={formData.geographicalMarket}
                        onChange={(e) => handleChange('geographicalMarket', e.target.value)}
                        onBlur={() => handleBlur('geographicalMarket')}
                        error={errors.geographicalMarket}
                        touched={touched.geographicalMarket}
                        name="geographicalMarket"
                        options={['Local', 'Regional', 'National', 'Global']}
                      />
                    </div>
                  </div>
                )}

                {/* 5. BUSINESS MODEL */}
                {currentStep === 5 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormSelect
                      label="Revenue Model"
                      className="md:col-span-2"
                      value={formData.revenueModel}
                      onChange={(e) => handleChange('revenueModel', e.target.value)}
                      onBlur={() => handleBlur('revenueModel')}
                      error={errors.revenueModel}
                      touched={touched.revenueModel}
                      name="revenueModel"
                      options={['Subscription', 'One-Time Purchase', 'Freemium', 'Marketplace', 'Advertising', 'Licensing']}
                    />
                    <FormInput
                      label="Funding Requirement ($)"
                      required
                      placeholder="e.g. 150000"
                      type="number"
                      value={formData.fundingRequired}
                      onChange={(e) => handleChange('fundingRequired', e.target.value)}
                      onBlur={() => handleBlur('fundingRequired')}
                      error={errors.fundingRequired}
                      touched={touched.fundingRequired}
                      name="fundingRequired"
                    />
                    <FormInput
                      label="Team Size"
                      type="number"
                      min="1"
                      required
                      value={formData.teamSize}
                      onChange={(e) => handleChange('teamSize', e.target.value)}
                      onBlur={() => handleBlur('teamSize')}
                      error={errors.teamSize}
                      touched={touched.teamSize}
                      name="teamSize"
                    />
                    <FormInput
                      label="Estimated Budget Target ($)"
                      required
                      placeholder="e.g. 50000"
                      type="number"
                      value={formData.budget}
                      onChange={(e) => handleChange('budget', e.target.value)}
                      onBlur={() => handleBlur('budget')}
                      error={errors.budget}
                      touched={touched.budget}
                      name="budget"
                    />
                    <FormInput
                      label="Expected Monthly Revenue ($)"
                      required
                      placeholder="e.g. 15000"
                      type="number"
                      value={formData.monthlyRevenue}
                      onChange={(e) => handleChange('monthlyRevenue', e.target.value)}
                      onBlur={() => handleBlur('monthlyRevenue')}
                      error={errors.monthlyRevenue}
                      touched={touched.monthlyRevenue}
                      name="monthlyRevenue"
                    />
                  </div>
                )}

                {/* 6. SCALABILITY ASSESSMENT */}
                {currentStep === 6 && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <FormRadioGroup
                        label="Operates Digitally?"
                        name="operateDigitally"
                        columns={2}
                        value={formData.operateDigitally}
                        onChange={(val) => handleChange('operateDigitally', val)}
                        error={errors.operateDigitally}
                        touched={touched.operateDigitally}
                        options={['Yes', 'No']}
                      />
                      <FormRadioGroup
                        label="Automate Operations?"
                        name="canAutomate"
                        columns={2}
                        value={formData.canAutomate}
                        onChange={(val) => handleChange('canAutomate', val)}
                        error={errors.canAutomate}
                        touched={touched.canAutomate}
                        options={['Yes', 'No']}
                      />
                      <FormRadioGroup
                        label="Expand Internationally?"
                        name="expandInternationally"
                        columns={2}
                        value={formData.expandInternationally}
                        onChange={(val) => handleChange('expandInternationally', val)}
                        error={errors.expandInternationally}
                        touched={touched.expandInternationally}
                        options={['Yes', 'No']}
                      />
                    </div>
                    <FormRadioGroup
                      label="Technology Dependency Level"
                      name="techDependency"
                      columns={3}
                      value={formData.techDependency}
                      onChange={(val) => handleChange('techDependency', val)}
                      error={errors.techDependency}
                      touched={touched.techDependency}
                      options={['Low', 'Medium', 'High']}
                    />
                  </div>
                )}

                {/* 7. RISK ASSESSMENT */}
                {currentStep === 7 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormSlider
                      label="Market Risk Level"
                      description="Demand fluctuation, competitor density, and pricing pressure."
                      value={formData.marketRisk}
                      onChange={(val) => handleChange('marketRisk', val)}
                      error={errors.marketRisk}
                      touched={touched.marketRisk}
                      name="marketRisk"
                    />
                    <FormSlider
                      label="Financial Risk Level"
                      description="Burn rate runaways, investment dependencies, and customer acquisition costs."
                      value={formData.financialRisk}
                      onChange={(val) => handleChange('financialRisk', val)}
                      error={errors.financialRisk}
                      touched={touched.financialRisk}
                      name="financialRisk"
                    />
                    <FormSlider
                      label="Technical Risk Level"
                      description="Implementation complexity, infrastructure vulnerabilities, and pipeline blocker density."
                      value={formData.technicalRisk}
                      onChange={(val) => handleChange('technicalRisk', val)}
                      error={errors.technicalRisk}
                      touched={touched.technicalRisk}
                      name="technicalRisk"
                    />
                    <FormSlider
                      label="Operational Risk Level"
                      description="Compliance oversight, team management blockers, and operational dependencies."
                      value={formData.operationalRisk}
                      onChange={(val) => handleChange('operationalRisk', val)}
                      error={errors.operationalRisk}
                      touched={touched.operationalRisk}
                      name="operationalRisk"
                    />
                  </div>
                )}

                {/* 8. FINAL SUBMISSION */}
                {currentStep === 8 && (
                  <div className="space-y-8 max-w-xl mx-auto">
                    <div className="text-center space-y-2">
                      <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckSquare className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-white font-outfit">Ready for Validation</h3>
                      <p className="text-xs text-gray-400 leading-relaxed font-light">
                        Please review all steps of the validation wizard. To adjust fields, click the steps in the navigator sidebar.
                      </p>
                    </div>

                    <div className="space-y-4 bg-white/3 border border-white/5 p-6 rounded-2xl">
                      <FormCheckbox
                        label="I confirm that the startup idea details, target models, and risk parameters provided in this form are accurate to the best of my knowledge."
                        checked={formData.confirmAccurate}
                        onChange={(val) => handleChange('confirmAccurate', val)}
                        onBlur={() => handleBlur('confirmAccurate')}
                        error={errors.confirmAccurate}
                        touched={touched.confirmAccurate}
                        name="confirmAccurate"
                      />
                      <FormCheckbox
                        label="I agree to LaunchPad AI's Terms of Use, Privacy Policy, and consent to my inputs being analyzed by the platform's multi-agent evaluation models."
                        checked={formData.agreeTerms}
                        onChange={(val) => handleChange('agreeTerms', val)}
                        onBlur={() => handleBlur('agreeTerms')}
                        error={errors.agreeTerms}
                        touched={touched.agreeTerms}
                        name="agreeTerms"
                      />
                    </div>
                  </div>
                )}

                {/* Wizard Controls */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5 mt-8">
                  {/* Left Side: Reset & Draft Options */}
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-gray-400 hover:text-white border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-xl transition-all"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset Form
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveDraft}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-gray-400 hover:text-white border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-xl transition-all"
                    >
                      <Save className="w-3.5 h-3.5" />
                      Save Draft
                    </button>
                  </div>

                  {/* Right Side: Step Navigation */}
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    {currentStep > 1 && (
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold text-gray-300 hover:text-white border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-xl transition-all"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Previous
                      </button>
                    )}

                    {currentStep < 8 ? (
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-lg transition-all"
                      >
                        Next Section
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-3 text-xs font-bold text-white rounded-xl shadow-lg transition-all cursor-pointer ${
                          isValid 
                            ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 hover:brightness-110 shadow-indigo-500/25'
                            : 'bg-gray-800 text-gray-500 cursor-not-allowed border border-white/5 hover:bg-gray-850'
                        }`}
                      >
                        <BrainCircuit className="w-4.5 h-4.5 animate-pulse" />
                        Validate Startup Idea
                      </button>
                    )}
                  </div>
                </div>

              </form>

            </GlassCard>
          </div>

          {/* Floating Validation Summary Dashboard Card (Desktop) */}
          <div className="lg:col-span-3">
            <div className="sticky top-32 space-y-6">
              
              {/* Main Summary Panel */}
              <GlassCard className="p-6 border-white/10 space-y-5" glow={true}>
                <div className="flex items-center justify-between border-b border-white/5 pb-3.5">
                  <h3 className="text-sm font-bold font-outfit text-white flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-indigo-400" />
                    Validation Dashboard
                  </h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    isValid && completionPercent === 100
                      ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                      : 'text-rose-400 bg-rose-500/10 border-rose-500/20'
                  }`}>
                    Ready: {isValid && completionPercent === 100 ? 'YES' : 'NO'}
                  </span>
                </div>

                {/* Progress Wheel details */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-gray-400">Valid/Invalid Fields</span>
                    <span className="text-gray-200">{validFieldsCount} / {totalFieldsCount}</span>
                  </div>
                  <div className="flex items-center gap-3.5">
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="text-emerald-400 font-bold">✔</span>
                      <span className="text-gray-400">{validFieldsCount} Valid</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="text-rose-500 font-bold">❌</span>
                      <span className="text-gray-400">{invalidFieldsCount} Invalid</span>
                    </div>
                  </div>
                  <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden p-[1px] mt-1">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500 rounded-full transition-all duration-300"
                      style={{ width: `${(validFieldsCount / totalFieldsCount) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Live Analytics Dashboard */}
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    {/* Success Probability Card */}
                    <div className="flex flex-col items-center p-3 rounded-2xl bg-white/2 border border-white/5 relative group overflow-hidden text-center">
                      <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-wider mb-2">Success Prob.</span>
                      <div className="relative w-20 h-20 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="40" className="stroke-gray-900 fill-none" strokeWidth="10" />
                          <circle 
                            cx="50" 
                            cy="50" 
                            r="40" 
                            className="stroke-cyan-400 fill-none transition-all duration-500" 
                            strokeWidth="10"
                            strokeDasharray="251.2"
                            strokeDashoffset={251.2 - (251.2 * analytics.successProbability) / 100}
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                          <span className="text-base font-black text-white font-outfit">{analytics.successProbability}%</span>
                        </div>
                      </div>
                    </div>

                    {/* Startup Score Card */}
                    <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/2 border border-white/5 relative group overflow-hidden text-center">
                      <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-wider mb-2.5">Startup Score</span>
                      <div className="space-y-1">
                         <div className="text-2xl font-black text-white font-outfit tracking-tight">
                           {analytics.startupScore}
                           <span className="text-xs text-gray-500 font-normal">/100</span>
                         </div>
                         <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full border uppercase tracking-wide inline-block ${
                           analytics.startupCategory === 'Excellent Idea' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' :
                           analytics.startupCategory === 'Strong Idea' ? 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' :
                           analytics.startupCategory === 'Average Idea' ? 'text-amber-400 bg-amber-500/10 border-amber-500/20' :
                           'text-rose-400 bg-rose-500/10 border-rose-500/20'
                         }`}>
                           {analytics.startupCategory.split(' ')[0]}
                         </span>
                      </div>
                    </div>
                  </div>

                  {/* Risk Level Assessment */}
                  <div className="bg-white/3 border border-white/5 rounded-2xl p-3.5 space-y-2 text-left">
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span className="text-gray-400">Assessed Risk Level</span>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${
                        analytics.riskLevel === 'Low Risk' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' :
                        analytics.riskLevel === 'Medium Risk' ? 'text-amber-400 bg-amber-500/10 border-amber-500/20' :
                        'text-rose-400 bg-rose-500/10 border-rose-500/20'
                      }`}>
                        {analytics.riskLevel}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden p-[1px]">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          analytics.riskLevel === 'Low Risk' ? 'bg-emerald-500' :
                          analytics.riskLevel === 'Medium Risk' ? 'bg-amber-500' :
                          'bg-rose-500'
                        }`}
                        style={{ width: `${analytics.riskScore * 10}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[8px] text-gray-500 font-semibold uppercase tracking-wider leading-none">
                      <span>Score: {analytics.riskScore} / 10</span>
                      <span>{analytics.riskLevel === 'Low Risk' ? 'Minimal Risk' : analytics.riskLevel === 'Medium Risk' ? 'Moderate' : 'High Threat'}</span>
                    </div>
                  </div>

                  {/* Business Pillars */}
                  <div className="space-y-2 text-left">
                    <h4 className="text-[9px] font-bold text-gray-500 uppercase tracking-wider pl-1">Business Pillars</h4>
                    <div className="space-y-1.5">
                      {[
                        { label: 'Problem Validation', score: analytics.scoreBreakdown.problemValidation, max: 20, color: 'from-blue-500 to-indigo-500' },
                        { label: 'Market Opportunity', score: analytics.marketPotential, max: 20, color: 'from-cyan-500 to-teal-500' },
                        { label: 'Competitive Advantage', score: analytics.competitionAdvantage, max: 15, color: 'from-purple-500 to-pink-500' },
                        { label: 'Revenue Potential', score: analytics.revenuePotential, max: 15, color: 'from-emerald-500 to-green-500' },
                        { label: 'Scalability Index', score: analytics.scalabilityIndex, max: 15, color: 'from-amber-500 to-orange-500', subtitle: analytics.scalabilityCategory },
                        { label: 'Team Strength', score: analytics.teamStrength, max: 15, color: 'from-indigo-500 to-violet-500' }
                      ].map((pillar, i) => (
                        <div key={i} className="bg-white/2 border border-white/5 rounded-xl p-2.5 space-y-1 hover:bg-white/4 transition-colors">
                          <div className="flex items-center justify-between text-[11px] font-semibold">
                            <span className="text-gray-300 truncate max-w-[140px]">{pillar.label}</span>
                            <span className="text-indigo-400 font-bold shrink-0">{pillar.score}/{pillar.max}</span>
                          </div>
                          <div className="w-full h-1 bg-gray-900 rounded-full overflow-hidden">
                            <div 
                              className={`h-full bg-gradient-to-r ${pillar.color} rounded-full transition-all duration-500`}
                              style={{ width: `${(pillar.score / pillar.max) * 100}%` }}
                            />
                          </div>
                          {pillar.subtitle && (
                            <div className="text-[7px] text-gray-500 font-semibold uppercase tracking-wider leading-none mt-0.5">{pillar.subtitle}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Steps Validation Checklist */}
                <div className="space-y-2.5">
                  <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider pl-1">Sections Checklist</h4>
                  <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1 no-scrollbar">
                    {FORM_STEPS.map((step) => {
                      const status = getStepStatus(step.id);
                      const isCurrent = step.id === currentStep;

                      return (
                        <div 
                          key={step.id}
                          onClick={() => setCurrentStep(step.id)}
                          className={`
                            flex flex-col p-2.5 rounded-lg text-left text-xs transition-all cursor-pointer border space-y-1
                            ${isCurrent 
                              ? 'bg-indigo-600/5 border-indigo-500/20 text-white' 
                              : 'bg-transparent border-transparent text-gray-400 hover:bg-white/2 hover:text-white'
                            }
                          `}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {status === 'valid' ? (
                                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              ) : status === 'invalid' ? (
                                <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                              ) : (
                                <div className="w-3.5 h-3.5 border border-gray-600 rounded-full flex items-center justify-center text-[8px] font-bold text-gray-500 shrink-0">
                                  {step.id}
                                </div>
                              )}
                              <span className="truncate leading-tight font-medium">{step.name}</span>
                            </div>
                            {stepErrors[step.id].length > 0 && (
                              <span className="text-[9px] bg-rose-500/10 text-rose-400 border border-rose-500/15 px-1.5 py-0.5 rounded font-bold shrink-0">
                                {stepErrors[step.id].length} err
                              </span>
                            )}
                          </div>
                          {status === 'invalid' && (
                            <div className="pl-5.5 space-y-0.5">
                              {stepErrors[step.id].map((field) => (
                                <p key={field} className="text-[9px] text-rose-400 font-light truncate">
                                  • {humanizeFieldName(field)}
                                </p>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

              </GlassCard>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
