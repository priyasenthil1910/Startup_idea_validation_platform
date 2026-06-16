/**
 * Startup Idea Validation Platform - Analytics Engine
 * Combines scoring and risk evaluations to output success projections and dashboards.
 */

import { calculateStartupScore, getScalabilityCategory, ScoreBreakdown } from './scoreEngine';
import { calculateRiskScores, RiskBreakdown } from './riskEngine';

export interface StartupAnalytics {
  startupScore: number;
  startupCategory: 'Weak Idea' | 'Average Idea' | 'Strong Idea' | 'Excellent Idea';
  scoreBreakdown: ScoreBreakdown;
  
  marketPotential: number; // 0 - 20
  competitionAdvantage: number; // 0 - 15
  revenuePotential: number; // 0 - 15
  scalabilityIndex: number; // 0 - 15
  scalabilityCategory: 'Low Scalability' | 'Medium Scalability' | 'High Scalability';
  teamStrength: number; // 0 - 15
  
  riskScore: number; // 1.0 - 10.0
  riskLevel: 'Low Risk' | 'Medium Risk' | 'High Risk';
  riskBreakdown: RiskBreakdown;
  
  successProbability: number; // 0 - 100 (%)
}

/**
 * Calculates Success Probability (%) based on startup score, scalability index, revenue potential, and risk score.
 * Formula balances core validation metrics with scalability multipliers and risk safety buffers.
 */
export function calculateSuccessProbability(
  startupScore: number,
  scalabilityIndex: number,
  revenuePotential: number,
  riskScore: number
): number {
  // Normalize scalability index (0-15) to 0-100 scale
  const scalabilityNormalized = (scalabilityIndex / 15) * 100;
  
  // Normalize revenue potential (0-15) to 0-100 scale
  const revenueNormalized = (revenuePotential / 15) * 100;
  
  // Normalize risk safety. A risk score of 1 is 100% safe, 10 is 0% safe.
  // Safety = (10 - RiskScore) / 9 * 100
  const safetyNormalized = ((10 - riskScore) / 9) * 100;

  // Apply weights
  // Startup Score (40%), Scalability (20%), Revenue (20%), Risk Safety (20%)
  const probability = (
    (startupScore * 0.4) +
    (scalabilityNormalized * 0.2) +
    (revenueNormalized * 0.2) +
    (safetyNormalized * 0.2)
  );

  return Math.max(0, Math.min(100, Math.round(probability)));
}

/**
 * Generates the complete real-time analytics report payload.
 */
export function generateAnalytics(formData: any): StartupAnalytics {
  const scoreResult = calculateStartupScore(formData);
  const riskResult = calculateRiskScores(formData);
  
  const successProbability = calculateSuccessProbability(
    scoreResult.score,
    scoreResult.breakdown.scalabilityPotential,
    scoreResult.breakdown.revenueModel,
    riskResult.score
  );

  return {
    startupScore: scoreResult.score,
    startupCategory: scoreResult.category,
    scoreBreakdown: scoreResult.breakdown,
    
    marketPotential: scoreResult.breakdown.marketOpportunity,
    competitionAdvantage: scoreResult.breakdown.competitiveAdvantage,
    revenuePotential: scoreResult.breakdown.revenueModel,
    scalabilityIndex: scoreResult.breakdown.scalabilityPotential,
    scalabilityCategory: getScalabilityCategory(scoreResult.breakdown.scalabilityPotential),
    teamStrength: scoreResult.breakdown.teamStrength,
    
    riskScore: riskResult.score,
    riskLevel: riskResult.level,
    riskBreakdown: riskResult.breakdown,
    
    successProbability
  };
}
