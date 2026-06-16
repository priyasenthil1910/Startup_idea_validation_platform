import React, { useMemo } from 'react';
import { useStartup } from '../contexts/StartupContext';
import { 
  Compass, TrendingUp, HelpCircle, AlertTriangle, ShieldCheck, 
  Coins, Layers, Users, Sparkles, BookOpen, Target
} from 'lucide-react';
import GlassCard from '../components/GlassCard';

export default function InsightsPage() {
  const { formData, analytics, isDarkMode } = useStartup();

  // 1. Dynamic SWOT Matrix Generator
  const swot = useMemo(() => {
    const strengths = [];
    const weaknesses = [];
    const opportunities = [];
    const threats = [];

    // STRENGTHS
    if (analytics.scoreBreakdown.problemValidation >= 15) {
      strengths.push("High Problem-Solution fit with a clearly articulated core pain point.");
    } else {
      strengths.push("Validated initial problem assumptions.");
    }
    if (analytics.marketPotential >= 15) {
      strengths.push("Broad global/national geographical target with strong user density.");
    }
    if (analytics.competitionAdvantage >= 11) {
      strengths.push("Shielded competitive spacing (low direct actor density).");
    }
    if (analytics.revenuePotential >= 11) {
      strengths.push("Lucrative monetization model with structured budget-to-revenue ratio.");
    }
    if (analytics.scalabilityIndex >= 11) {
      strengths.push("Highly automated digital model with global expansion capabilities.");
    }
    if (analytics.teamStrength >= 11) {
      strengths.push("Experienced and optimized founding team size.");
    }

    // WEAKNESSES
    if (analytics.scoreBreakdown.problemValidation < 12) {
      weaknesses.push("Problem statement details are light; requires deeper user problem definition.");
    }
    if (analytics.marketPotential < 12) {
      weaknesses.push("Market segment sizing is restricted or localized.");
    }
    if (analytics.competitionAdvantage < 9) {
      weaknesses.push("Crowded market vertical with significant player density.");
    }
    if (analytics.revenuePotential < 9) {
      weaknesses.push("Monetization projections carry high operational budget burn.");
    }
    if (analytics.scalabilityIndex < 9) {
      weaknesses.push("Physical operations dependency limits automation scaling.");
    }
    if (analytics.teamStrength < 9) {
      weaknesses.push("First-time founder credentials; could benefit from key engineering/sales additions.");
    }

    // OPPORTUNITIES
    if (analytics.scalabilityIndex < 12) {
      opportunities.push("Transition manual fulfillment steps to cloud/SaaS pipelines to lower operational costs.");
    }
    if (analytics.marketPotential < 15) {
      opportunities.push("Scale regional focus to national/global pipelines by introducing localization assets.");
    }
    if (formData.revenueModel !== 'Subscription' && formData.revenueModel !== 'Marketplace') {
      opportunities.push("Integrate subscription or recurring SaaS licensing tiers to improve customer LTV.");
    } else {
      opportunities.push("Introduce marketplace transaction commissions to capitalize on ecosystem volume.");
    }
    if (analytics.competitionAdvantage < 10) {
      opportunities.push("Build proprietary technical architectures or secure IP shields to establish market barriers.");
    }
    opportunities.push("Form strategic vendor partnerships to bypass cold-start distribution challenges.");

    // THREATS
    if (analytics.riskScore >= 7) {
      threats.push("Elevated risk profile across operational variables might deter early investment.");
    }
    if (analytics.riskBreakdown.marketRisk >= 7) {
      threats.push("Fast competitor copycat risks or changing regulatory frameworks.");
    }
    if (analytics.riskBreakdown.financialRisk >= 7) {
      threats.push("Unmanaged customer acquisition cost (CAC) expansion outpacing pre-seed runway.");
    }
    if (analytics.riskBreakdown.technicalRisk >= 7) {
      threats.push("Software engineering bottlenecks delaying MVP rollout plans.");
    }
    if (threats.length === 0) {
      threats.push("Macroeconomic budget adjustments restricting general customer licensing volumes.");
    }

    return { strengths, weaknesses, opportunities, threats };
  }, [analytics, formData]);

  // 2. Dynamic recommendations based on categories
  const dynamicRecommendations = useMemo(() => {
    const list = [];

    // Problem Recommendations
    if (analytics.scoreBreakdown.problemValidation < 14) {
      list.push({
        title: 'Refine Pain-Point Definition',
        category: 'Problem Validation',
        icon: HelpCircle,
        color: 'text-blue-400 border-blue-500/20 bg-blue-500/5',
        advice: 'Your problem validation score is early. Conduct 15 user interviews in the next 14 days. Do not discuss your product; instead, write down the exact vocabulary users choose when describing their workflows.'
      });
    }

    // Competition Recommendations
    if (analytics.competitionAdvantage < 11) {
      list.push({
        title: 'Focus on Niche Differentiation Strategy',
        category: 'Competitive Advantage',
        icon: Target,
        color: 'text-purple-400 border-purple-500/20 bg-purple-500/5',
        advice: 'High competitor density detected. Carve out a narrow micro-niche (e.g. logistics route optimization specifically for frozen food shipping) instead of competing broadly against enterprise leaders.'
      });
    }

    // Revenue Recommendations
    if (analytics.revenuePotential < 11) {
      list.push({
        title: 'Transition Monetization Tiers',
        category: 'Revenue Model',
        icon: Coins,
        color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5',
        advice: 'Current financial plans projection ratios indicate capital stress. Review transactional pricing. Move to high-margin SaaS pricing, licensing, or introduce platform transactions fees.'
      });
    }

    // Scalability Recommendations
    if (analytics.scalabilityIndex < 11) {
      list.push({
        title: 'Automate Operational Channels',
        category: 'Scalability Index',
        icon: Layers,
        color: 'text-amber-400 border-amber-500/20 bg-amber-500/5',
        advice: 'Your model depends heavily on physical fulfillment. Move client interactions to digital portal systems. Partner with third-party logistics (3PL) or SaaS nodes to automate pipeline fulfillment.'
      });
    }

    // Fallback default recommendation
    if (list.length === 0) {
      list.push({
        title: 'Formulate Advisory Board',
        category: 'Growth & Scale',
        icon: Sparkles,
        color: 'text-indigo-400 border-indigo-500/20 bg-indigo-500/5',
        advice: 'Excellent core validation scores. Focus on signing pre-seed letter of intents (LOIs) from early-stage enterprise customers and recruit a technical advisor to speed up prototype development.'
      });
    }

    return list;
  }, [analytics]);

  return (
    <div className={`min-h-screen bg-mesh-gradient pt-10 pb-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
      isDarkMode ? 'bg-[#030712] text-white' : 'bg-gray-100 text-gray-900'
    }`}>
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header Block */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/5 pb-6 gap-4">
          <div className="space-y-1 text-left">
            <h1 className="text-3xl font-extrabold font-outfit text-white tracking-tight">
              Ecosystem Detailed Insights
            </h1>
            <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Detailed SWOT audit and pivot recommendations for <strong className="text-indigo-400 font-bold">{formData.startupName || 'Demo Startup'}</strong>.
            </p>
          </div>
          <span className="text-xs font-semibold px-3.5 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
            Analytics Node Active
          </span>
        </div>

        {/* --- SWOT ANALYSIS SECTION --- */}
        <div className="space-y-6">
          <div className="text-left space-y-1">
            <h2 className="text-xl font-bold font-outfit text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-indigo-500 animate-spin-slow" />
              Dynamic SWOT Matrix
            </h2>
            <p className="text-xs text-gray-400">Contextual evaluation calculated directly from category point breakdowns.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Strengths */}
            <GlassCard className={`p-5 border flex flex-col justify-between ${
              isDarkMode ? 'border-emerald-500/10 bg-white/2' : 'border-emerald-500/25 bg-white/70 shadow-sm'
            }`}>
              <div className="space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold font-outfit text-emerald-400 uppercase tracking-wider">Strengths</h4>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </div>
                <ul className={`space-y-3.5 text-xs font-light leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {swot.strengths.map((s, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold shrink-0 mt-0.5">•</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>

            {/* Weaknesses */}
            <GlassCard className={`p-5 border flex flex-col justify-between ${
              isDarkMode ? 'border-rose-500/10 bg-white/2' : 'border-rose-500/25 bg-white/70 shadow-sm'
            }`}>
              <div className="space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold font-outfit text-rose-400 uppercase tracking-wider">Weaknesses</h4>
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                </div>
                <ul className={`space-y-3.5 text-xs font-light leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {swot.weaknesses.map((w, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-rose-400 font-bold shrink-0 mt-0.5">•</span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>

            {/* Opportunities */}
            <GlassCard className={`p-5 border flex flex-col justify-between ${
              isDarkMode ? 'border-cyan-500/10 bg-white/2' : 'border-cyan-500/25 bg-white/70 shadow-sm'
            }`}>
              <div className="space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold font-outfit text-cyan-400 uppercase tracking-wider">Opportunities</h4>
                  <TrendingUp className="w-4 h-4 text-cyan-400" />
                </div>
                <ul className={`space-y-3.5 text-xs font-light leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {swot.opportunities.map((o, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-cyan-400 font-bold shrink-0 mt-0.5">•</span>
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>

            {/* Threats */}
            <GlassCard className={`p-5 border flex flex-col justify-between ${
              isDarkMode ? 'border-amber-500/10 bg-white/2' : 'border-amber-500/25 bg-white/70 shadow-sm'
            }`}>
              <div className="space-y-4 text-left">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold font-outfit text-amber-400 uppercase tracking-wider">Threats</h4>
                  <BookOpen className="w-4 h-4 text-amber-400" />
                </div>
                <ul className={`space-y-3.5 text-xs font-light leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {swot.threats.map((t, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold shrink-0 mt-0.5">•</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* --- DYNAMIC RECOMMENDATIONS & PIVOTS --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Actionable recommendations */}
          <div className="lg:col-span-2 space-y-6">
            <div className="text-left space-y-1">
              <h2 className="text-xl font-bold font-outfit text-white">Strategic Pivots</h2>
              <p className="text-xs text-gray-400">Specific directions to improve viability and unlock seed-stage funding checkpoints.</p>
            </div>

            <div className="space-y-5">
              {dynamicRecommendations.map((rec, i) => (
                <GlassCard key={i} className={`p-6 border text-left flex gap-5 items-start ${
                  isDarkMode ? 'border-white/5 hover:border-white/10' : 'border-black/5 bg-white/60 shadow-md'
                }`}>
                  <div className={`p-3 rounded-xl border ${rec.color} shrink-0`}>
                    <rec.icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full border border-indigo-500/10 bg-indigo-500/5 text-indigo-400 uppercase tracking-wider">
                        {rec.category}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white font-outfit">{rec.title}</h3>
                    <p className={`text-xs leading-relaxed font-light ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {rec.advice}
                    </p>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Sizing and Advice columns */}
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-white font-outfit">Expansion Advisory</h3>
            
            {/* Market scaling Advice */}
            <GlassCard className={`p-5 border space-y-3.5 ${isDarkMode ? 'border-white/5' : 'border-black/5 shadow-md'}`}>
              <div className="flex items-center gap-2 font-bold text-xs text-cyan-400 uppercase tracking-wider">
                <Compass className="w-4 h-4" />
                Market Expansion Advice
              </div>
              <p className={`text-xs leading-relaxed font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {formData.geographicalMarket === 'Local' || formData.geographicalMarket === 'Regional' ? (
                  "Your target footprint is highly localized. We suggest executing a regional pilot test, then quickly packaging your services into standard software API endpoints to target national clients next year."
                ) : (
                  "You are targeting global/national networks. Ensure your technology stack handles multi-currency payments, localized data regulation laws (like GDPR/CCPA), and low-latency client CDNs from day one."
                )}
              </p>
            </GlassCard>

            {/* Growth Suggestions */}
            <GlassCard className={`p-5 border space-y-3.5 ${isDarkMode ? 'border-white/5' : 'border-black/5 shadow-md'}`}>
              <div className="flex items-center gap-2 font-bold text-xs text-indigo-400 uppercase tracking-wider">
                <Users className="w-4 h-4" />
                Growth Suggestions
              </div>
              <p className={`text-xs leading-relaxed font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                With an estimated team size of <strong className="text-white">{formData.teamSize}</strong> member(s), structure clear responsibilities early:
              </p>
              <ul className={`space-y-2.5 text-[11px] font-light leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <li>• Deploy a simple email validation landing page before writing final database schemas.</li>
                <li>• Launch a technical blog explaining the problem to attract organic customer signups.</li>
                <li>• Leverage developer platforms (GitHub, ProductHunt) to build initial developer community loops.</li>
              </ul>
            </GlassCard>
          </div>

        </div>

      </div>
    </div>
  );
}
