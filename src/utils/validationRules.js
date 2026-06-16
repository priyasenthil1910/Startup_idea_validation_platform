/**
 * Reusable validation utility functions for the Startup Idea Validation Platform.
 */

// Regex patterns
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LINKEDIN_REGEX = /^(https?:\/\/)?(www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+\/?$/;
const LETTERS_SPACES_ONLY = /^[a-zA-Z\s]+$/;
const NO_SPECIAL_SYMBOLS_EXCEPT_SPACES = /^[a-zA-Z0-9\s]+$/;

// List of invalid domains to reject
const INVALID_DOMAINS = [
  'example.com',
  'test.com',
  'invalid.com',
  'tempmail.com',
  'temp-mail.org',
  'mailinator.com',
  'yopmail.com',
  'discardmail.com',
  'sharklasers.com',
  'guerrillamail.com'
];

/**
 * Validates a single form field by name and value.
 * Supports conditional validation based on the full formData.
 * Returns an error string if invalid, or null if valid.
 */
export function validateField(name, value) {
  // Trim string values
  const stringVal = typeof value === 'string' ? value.trim() : '';

  switch (name) {
    // SECTION 1: FOUNDER INFORMATION
    case 'founderName':
      if (!stringVal) return 'Founder name is required';
      if (stringVal.length < 3) return 'Founder name must be at least 3 characters';
      if (stringVal.length > 50) return 'Founder name cannot exceed 50 characters';
      if (!LETTERS_SPACES_ONLY.test(stringVal)) return 'Founder name can only contain letters and spaces';
      return null;

    case 'founderEmail': {
      if (!stringVal) return 'Email address is required';
      if (!EMAIL_REGEX.test(stringVal)) return 'Please enter a valid email address';
      
      const domain = stringVal.split('@')[1]?.toLowerCase();
      if (INVALID_DOMAINS.includes(domain)) {
        return `Emails from domain "${domain}" are not allowed`;
      }
      return null;
    }

    case 'founderPhone': {
      if (!stringVal) return 'Phone number is required';
      if (!/^\d+$/.test(stringVal)) {
        return 'Phone number must contain numbers only';
      }
      if (stringVal.length < 10 || stringVal.length > 15) {
        return 'Phone number must be between 10 and 15 digits';
      }
      return null;
    }

    case 'founderLinkedIn':
      if (!stringVal) return null; // LinkedIn is optional
      if (!LINKEDIN_REGEX.test(stringVal)) {
        return 'Must be a valid LinkedIn URL (e.g., https://linkedin.com/in/username)';
      }
      return null;

    // SECTION 2: STARTUP INFORMATION
    case 'startupName':
      if (!stringVal) return 'Startup name is required';
      if (stringVal.length < 3) return 'Startup name must be at least 3 characters';
      if (stringVal.length > 40) return 'Startup name cannot exceed 40 characters';
      if (!NO_SPECIAL_SYMBOLS_EXCEPT_SPACES.test(stringVal)) {
        return 'Startup name cannot contain special symbols except spaces';
      }
      return null;

    case 'startupTagline':
      if (!stringVal) return 'Startup tagline is required';
      if (stringVal.length < 10) return 'Startup tagline must be at least 10 characters';
      if (stringVal.length > 100) return 'Startup tagline cannot exceed 100 characters';
      return null;

    case 'startupCategory':
      if (!value) return 'Startup category is required';
      return null;

    case 'startupStage':
      if (!value) return 'Startup stage is required';
      return null;

    // SECTION 3: PROBLEM VALIDATION
    case 'problemStatement':
      if (!stringVal) return 'Problem statement is required';
      if (stringVal.length < 50) return 'Problem statement must be at least 50 characters';
      if (stringVal.length > 1000) return 'Problem statement cannot exceed 1000 characters';
      return null;

    case 'problemImportance':
      if (!stringVal) return 'Why this problem matters is required';
      if (stringVal.length < 30) return 'Please explain in more detail (minimum 30 characters)';
      return null;

    case 'differentiation':
      if (!stringVal) return 'Differentiation statement is required';
      if (stringVal.length < 40) return 'Please provide more details on differentiation (minimum 40 characters)';
      return null;

    // SECTION 4: MARKET ANALYSIS
    case 'targetAudience':
      if (!stringVal) return 'Target audience is required';
      if (stringVal.length < 25) return 'Please provide more details on target audience (minimum 25 characters)';
      return null;

    case 'marketSize':
      if (!value) return 'Market size is required';
      return null;

    case 'competitorCount':
      if (!value) return 'Competitor count is required';
      return null;

    case 'geographicalMarket':
      if (!value) return 'Geographical market is required';
      return null;

    // SECTION 5: BUSINESS MODEL
    case 'revenueModel':
      if (!value) return 'Revenue model is required';
      return null;

    case 'fundingRequired': {
      if (value === undefined || value === null || value === '') return 'Funding requirement is required';
      const fundNum = Number(value);
      if (isNaN(fundNum) || fundNum <= 0) return 'Funding requirement must be a positive number';
      return null;
    }

    case 'budget': {
      if (value === undefined || value === null || value === '') return 'Budget is required';
      const budgetNum = Number(value);
      if (isNaN(budgetNum) || budgetNum <= 0) return 'Budget must be greater than 0';
      return null;
    }

    case 'monthlyRevenue': {
      if (value === undefined || value === null || value === '') return 'Expected monthly revenue is required';
      const revNum = Number(value);
      if (isNaN(revNum) || revNum <= 0) return 'Expected monthly revenue must be greater than 0';
      return null;
    }

    case 'teamSize': {
      if (value === undefined || value === null || value === '') return 'Team size is required';
      const teamNum = Number(value);
      if (isNaN(teamNum) || !Number.isInteger(teamNum) || teamNum < 1 || teamNum > 100) {
        return 'Team size must be an integer between 1 and 100';
      }
      return null;
    }

    // SECTION 6: SCALABILITY
    case 'operateDigitally':
      if (!value) return 'Mandatory selection is required';
      return null;

    case 'canAutomate':
      if (!value) return 'Mandatory selection is required';
      return null;

    case 'expandInternationally':
      if (!value) return 'Mandatory selection is required';
      return null;

    case 'techDependency':
      if (!value) return 'Technology dependency level is required';
      return null;

    // SECTION 7: RISK ASSESSMENT
    case 'marketRisk':
    case 'financialRisk':
    case 'technicalRisk':
    case 'operationalRisk': {
      if (value === undefined || value === null || value === '') return 'Risk score is required';
      const riskNum = Number(value);
      if (isNaN(riskNum) || riskNum < 1 || riskNum > 10) {
        return 'Risk score must be between 1 and 10';
      }
      return null;
    }

    // SECTION 8: TERMS
    case 'confirmAccurate':
      if (!value) return 'You must confirm statement accuracy before submitting';
      return null;

    case 'agreeTerms':
      if (!value) return 'You must agree to platform terms before submitting';
      return null;

    default:
      return null;
  }
}

/**
 * Validates all fields in the form data.
 * Returns an object mapping field names to error messages.
 */
export function validateForm(formData) {
  const errors = {};
  Object.keys(formData).forEach((field) => {
    const error = validateField(field, formData[field]);
    if (error) {
      errors[field] = error;
    }
  });
  return errors;
}

/**
 * Evaluates the startup quality score based on current form inputs.
 * Returns an object with score details and a quality category.
 */
export function evaluateStartupQuality(formData) {
  // 1. Problem Statement Quality (0-25 pts)
  let problemScore = 0;
  const problemText = formData.problemStatement || '';
  if (problemText.length >= 50) {
    problemScore = 10; // base points for passing validation
    if (problemText.length > 150) problemScore = 15;
    if (problemText.length > 300) problemScore = 20;
    if (problemText.length > 600) problemScore = 25;
  }

  // 2. Audience Definition Quality (0-25 pts)
  let audienceScore = 0;
  const audienceText = formData.targetAudience || '';
  if (audienceText.length >= 25) {
    audienceScore = 10; // base points
    if (audienceText.length > 60) audienceScore = 15;
    if (audienceText.length > 120) audienceScore = 20;
    if (audienceText.length > 200) audienceScore = 25;
  }

  // 3. Business Model Completeness (0-25 pts)
  // Evaluates budget, monthlyRevenue, teamSize, revenueModel, fundingRequired
  let bizScore = 0;
  if (formData.revenueModel) bizScore += 5;
  if (formData.fundingRequired && Number(formData.fundingRequired) > 0) bizScore += 5;
  if (formData.budget && Number(formData.budget) > 0) bizScore += 5;
  if (formData.monthlyRevenue && Number(formData.monthlyRevenue) > 0) bizScore += 5;
  
  const team = Number(formData.teamSize);
  if (team >= 1 && team <= 100) bizScore += 5;

  // 4. Market Information Completeness (0-25 pts)
  // Evaluates targetAudience, marketSize, competitorCount, geographicalMarket
  let marketScore = 0;
  if (audienceText.length >= 25) marketScore += 10;
  if (formData.marketSize) marketScore += 5;
  if (formData.competitorCount) marketScore += 5;
  if (formData.geographicalMarket) marketScore += 5;

  const totalScore = problemScore + audienceScore + bizScore + marketScore;

  let label = 'Weak Idea';
  let color = 'text-rose-400 bg-rose-500/10 border-rose-500/20';
  let percentage = totalScore;

  if (totalScore >= 90) {
    label = 'Excellent Idea';
    color = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
  } else if (totalScore >= 70) {
    label = 'Strong Idea';
    color = 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
  } else if (totalScore >= 40) {
    label = 'Average Idea';
    color = 'text-amber-400 bg-amber-500/10 border-amber-500/20';
  }

  return {
    score: totalScore,
    label,
    color,
    percentage,
    breakdown: {
      problem: problemScore,
      audience: audienceScore,
      business: bizScore,
      market: marketScore
    }
  };
}
