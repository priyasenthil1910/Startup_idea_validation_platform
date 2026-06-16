/**
 * Startup Idea Validation Platform - Scoring Engine
 * Evaluates startup concepts across six major intelligence categories.
 */

/**
 * Calculates Problem Validation Score (0 - 20 points)
 * Evaluates problem statement length, clarity (importance), differentiation, and uniqueness.
 */
export function calculateProblemValidationScore(formData: any): number {
  const problemStatement = formData.problemStatement || '';
  const problemImportance = formData.problemImportance || '';
  const differentiation = formData.differentiation || '';
  const existingSolutions = formData.existingSolutions || 'Yes';

  let score = 0;

  // 1. Problem statement length (0 to 5 points)
  const problemLen = problemStatement.trim().length;
  if (problemLen >= 400) score += 5;
  else if (problemLen >= 200) score += 4;
  else if (problemLen >= 100) score += 3;
  else if (problemLen >= 50) score += 2;
  else if (problemLen > 0) score += 1;

  // 2. Problem clarity / relevance (0 to 5 points)
  const importanceLen = problemImportance.trim().length;
  if (importanceLen >= 200) score += 5;
  else if (importanceLen >= 120) score += 4;
  else if (importanceLen >= 60) score += 3;
  else if (importanceLen >= 30) score += 2;
  else if (importanceLen > 0) score += 1;

  // 3. Differentiation quality (0 to 5 points)
  const diffLen = differentiation.trim().length;
  if (diffLen >= 250) score += 5;
  else if (diffLen >= 150) score += 4;
  else if (diffLen >= 80) score += 3;
  else if (diffLen >= 40) score += 2;
  else if (diffLen > 0) score += 1;

  // 4. Solution uniqueness (0 to 5 points)
  if (existingSolutions === 'No') {
    score += 5; // Uniquely positioned blueprint
  } else {
    // If competitors exist, uniqueness is graded based on differentiation detail strength
    if (diffLen >= 150) score += 4;
    else if (diffLen >= 80) score += 3;
    else if (diffLen >= 40) score += 2;
    else if (diffLen > 0) score += 1;
  }

  return score;
}

/**
 * Calculates Market Opportunity Score (0 - 20 points)
 * Evaluates Market Size, Geographical Reach, and Target Audience Completeness.
 */
export function calculateMarketOpportunityScore(formData: any): number {
  const marketSize = formData.marketSize || 'Medium';
  const geographicalMarket = formData.geographicalMarket || 'National';
  const targetAudience = formData.targetAudience || '';

  // Market Size points
  let marketSizePts = 12;
  if (marketSize === 'Small') marketSizePts = 5;
  else if (marketSize === 'Medium') marketSizePts = 12;
  else if (marketSize === 'Large') marketSizePts = 20;

  // Geographical Reach points
  let geographicalPts = 15;
  if (geographicalMarket === 'Local') geographicalPts = 5;
  else if (geographicalMarket === 'Regional') geographicalPts = 10;
  else if (geographicalMarket === 'National') geographicalPts = 15;
  else if (geographicalMarket === 'Global') geographicalPts = 20;

  // Target Audience Completeness points
  const audienceLen = targetAudience.trim().length;
  let audiencePts = 0;
  if (audienceLen >= 100) audiencePts = 20;
  else if (audienceLen >= 50) audiencePts = 12;
  else if (audienceLen >= 25) audiencePts = 5;

  const score = (marketSizePts * 0.4) + (geographicalPts * 0.3) + (audiencePts * 0.3);
  return Math.round(score * 10) / 10;
}

/**
 * Calculates Competitive Advantage Score (0 - 15 points)
 * Evaluates the competitor count and maps it to the 15-point scale.
 */
export function calculateCompetitiveAdvantageScore(formData: any): number {
  const competitorCount = formData.competitorCount || '1–5';
  
  let basePoints = 15;
  if (competitorCount === 'None') basePoints = 20;
  else if (competitorCount === '1–5') basePoints = 15;
  else if (competitorCount === '6–20') basePoints = 10;
  else if (competitorCount === 'More than 20' || competitorCount === '20+') basePoints = 5;

  return basePoints * 0.75;
}

/**
 * Calculates Revenue Potential Score (0 - 15 points)
 * Evaluates revenue model margins, relative budget payback period, and absolute projections.
 */
export function calculateRevenueModelScore(formData: any): number {
  const revenueModel = formData.revenueModel || 'Subscription';
  const monthlyRevenue = Number(formData.monthlyRevenue) || 0;
  const budget = Number(formData.budget) || 0;

  if (monthlyRevenue <= 0 || budget <= 0) {
    return 0;
  }

  // 1. Revenue Model Tier (1 to 5 points)
  let modelPts = 1;
  if (revenueModel === 'Subscription' || revenueModel === 'Marketplace') {
    modelPts = 5;
  } else if (revenueModel === 'Freemium' || revenueModel === 'Advertising' || revenueModel === 'Licensing') {
    modelPts = 3;
  } else {
    modelPts = 1; // One-Time Purchase or other transaction forms
  }

  // 2. Expected Monthly Revenue vs Budget ratio (1 to 5 points)
  const ratio = monthlyRevenue / budget;
  let ratioPts = 1;
  if (ratio >= 0.5) ratioPts = 5;
  else if (ratio >= 0.2) ratioPts = 4;
  else if (ratio >= 0.1) ratioPts = 3;
  else if (ratio >= 0.05) ratioPts = 2;
  else ratioPts = 1;

  // 3. Absolute Monthly Revenue (1 to 5 points)
  let revenuePts = 1;
  if (monthlyRevenue >= 50000) revenuePts = 5;
  else if (monthlyRevenue >= 20000) revenuePts = 4;
  else if (monthlyRevenue >= 10000) revenuePts = 3;
  else if (monthlyRevenue >= 5000) revenuePts = 2;
  else revenuePts = 1;

  return modelPts + ratioPts + revenuePts;
}

/**
 * Calculates Scalability Potential / Index Score (0 - 15 points)
 * Evaluates digital operational model, automations, global reach, and tech reliance.
 */
export function calculateScalabilityPotentialScore(formData: any): number {
  const operateDigitally = formData.operateDigitally || 'Yes';
  const canAutomate = formData.canAutomate || 'Yes';
  const expandInternationally = formData.expandInternationally || 'Yes';
  const techDependency = formData.techDependency || 'Medium';

  let score = 0;
  score += operateDigitally === 'Yes' ? 4 : 1;
  score += canAutomate === 'Yes' ? 4 : 1;
  score += expandInternationally === 'Yes' ? 4 : 1;

  if (techDependency === 'High') score += 3;
  else if (techDependency === 'Medium') score += 2;
  else score += 1;

  return score;
}

/**
 * Categorizes the Scalability index score.
 */
export function getScalabilityCategory(score: number): 'Low Scalability' | 'Medium Scalability' | 'High Scalability' {
  if (score <= 5) return 'Low Scalability';
  if (score <= 10) return 'Medium Scalability';
  return 'High Scalability';
}

/**
 * Calculates Team Strength Score (0 - 15 points)
 * Combines scaled founder experience (80% weight) and team size multiplier (20% weight).
 */
export function calculateTeamStrengthScore(formData: any): number {
  const founderExperience = formData.founderExperience || 'Beginner';
  const teamSize = Number(formData.teamSize) || 1;

  // Founder experience points
  let founderPts = 5;
  if (founderExperience === 'Beginner') founderPts = 5;
  else if (founderExperience === 'Intermediate') founderPts = 10;
  else if (founderExperience === 'Experienced Founder') founderPts = 13;
  else if (founderExperience === 'Serial Entrepreneur') founderPts = 15;

  const scaledFounderPts = (founderPts / 15) * 12;

  // Team size points
  let teamPts = 1;
  if (teamSize >= 6) teamPts = 3;
  else if (teamSize >= 2) teamPts = 2;
  else teamPts = 1;

  return Math.round((scaledFounderPts + teamPts) * 10) / 10;
}

export interface ScoreBreakdown {
  problemValidation: number;
  marketOpportunity: number;
  competitiveAdvantage: number;
  revenueModel: number;
  scalabilityPotential: number;
  teamStrength: number;
}

export interface ScoreResult {
  score: number;
  category: 'Weak Idea' | 'Average Idea' | 'Strong Idea' | 'Excellent Idea';
  breakdown: ScoreBreakdown;
}

/**
 * Calculates the Overall Startup Score (0 - 100 points) and categorizes it.
 */
export function calculateStartupScore(formData: any): ScoreResult {
  const problemValidation = calculateProblemValidationScore(formData);
  const marketOpportunity = calculateMarketOpportunityScore(formData);
  const competitiveAdvantage = calculateCompetitiveAdvantageScore(formData);
  const revenueModel = calculateRevenueModelScore(formData);
  const scalabilityPotential = calculateScalabilityPotentialScore(formData);
  const teamStrength = calculateTeamStrengthScore(formData);

  const totalScore = Math.round(
    problemValidation +
    marketOpportunity +
    competitiveAdvantage +
    revenueModel +
    scalabilityPotential +
    teamStrength
  );

  const score = Math.max(0, Math.min(100, totalScore));

  let category: 'Weak Idea' | 'Average Idea' | 'Strong Idea' | 'Excellent Idea' = 'Weak Idea';
  if (score >= 80) category = 'Excellent Idea';
  else if (score >= 60) category = 'Strong Idea';
  else if (score >= 40) category = 'Average Idea';

  return {
    score,
    category,
    breakdown: {
      problemValidation,
      marketOpportunity,
      competitiveAdvantage,
      revenueModel,
      scalabilityPotential,
      teamStrength
    }
  };
}
