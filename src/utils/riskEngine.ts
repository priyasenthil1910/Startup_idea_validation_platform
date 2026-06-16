/**
 * Startup Idea Validation Platform - Risk Analysis Engine
 * Evaluates market, financial, technical, and operational risk factors.
 */

export interface RiskBreakdown {
  marketRisk: number;
  financialRisk: number;
  technicalRisk: number;
  operationalRisk: number;
}

export interface RiskResult {
  score: number; // Average risk score (1.0 to 10.0)
  level: 'Low Risk' | 'Medium Risk' | 'High Risk';
  breakdown: RiskBreakdown;
}

/**
 * Calculates risk levels and overall risk score/category from the 1-10 slider inputs.
 */
export function calculateRiskScores(formData: any): RiskResult {
  const marketRisk = Number(formData.marketRisk) || 5;
  const financialRisk = Number(formData.financialRisk) || 5;
  const technicalRisk = Number(formData.technicalRisk) || 5;
  const operationalRisk = Number(formData.operationalRisk) || 5;

  const total = marketRisk + financialRisk + technicalRisk + operationalRisk;
  const averageScore = Math.round((total / 4) * 10) / 10;

  let level: 'Low Risk' | 'Medium Risk' | 'High Risk' = 'Medium Risk';
  if (averageScore <= 3.9) {
    level = 'Low Risk';
  } else if (averageScore >= 7.0) {
    level = 'High Risk';
  }

  return {
    score: averageScore,
    level,
    breakdown: {
      marketRisk,
      financialRisk,
      technicalRisk,
      operationalRisk
    }
  };
}
