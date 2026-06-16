import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, BrainCircuit, Sparkles, AlertTriangle, CheckCircle, 
  TrendingUp, Users, DollarSign, Layers, ShieldCheck, Download, 
  Share2, Printer, RotateCcw, Lightbulb, Target
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { useStartup } from '../contexts/StartupContext';

// Reusable Metric Card Component
function MetricCard({ title, score, max, icon: Icon, color, explanation }) {
  const percent = (score / max) * 100;
  
  return (
    <GlassCard className="p-4.5 border border-white/5 flex flex-col justify-between hover:scale-[1.02] hover:shadow-lg transition-all duration-300 text-left">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg bg-indigo-500/10 ${color}`}>
              <Icon className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold text-gray-200">{title}</span>
          </div>
          <span className="text-xs font-extrabold text-indigo-400">{score}/{max}</span>
        </div>
        
        {/* Progress bar */}
        <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden">
          <div 
            className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-500`}
            style={{ width: `${percent}%` }}
          />
        </div>
        
        <p className="text-[10px] text-gray-500 leading-relaxed font-light">{explanation}</p>
      </div>
    </GlassCard>
  );
}

export default function ResultsPage() {
  const { formData, analytics, isDarkMode, resetFormState } = useStartup();
  const navigate = useNavigate();
  const [animatedScore, setAnimatedScore] = useState(0);
  const [animatedProb, setAnimatedProb] = useState(0);

  // Animate score and probability gauges on mount
  useEffect(() => {
    const scoreVal = analytics.startupScore;
    const probVal = analytics.successProbability;
    
    const scoreTimeout = setTimeout(() => {
      setAnimatedScore(scoreVal);
    }, 200);

    const probTimeout = setTimeout(() => {
      setAnimatedProb(probVal);
    }, 400);

    return () => {
      clearTimeout(scoreTimeout);
      clearTimeout(probTimeout);
    };
  }, [analytics]);

  const handleRecalculate = () => {
    resetFormState();
    navigate('/validate');
  };

  const handleSimulateExport = (type) => {
    alert(`[Simulation] Generating ${type} file format. Export pipeline initiated successfully!`);
  };

  // Helper to get grade color
  const getScoreColorClass = (category) => {
    if (category === 'Excellent Idea') return 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5';
    if (category === 'Strong Idea') return 'text-indigo-400 border-indigo-500/20 bg-indigo-500/5';
    if (category === 'Average Idea') return 'text-amber-400 border-amber-500/20 bg-amber-500/5';
    return 'text-rose-400 border-rose-500/20 bg-rose-500/5';
  };

  // Dynamic Insight Descriptions based on scores
  const insights = {
    market: analytics.marketPotential >= 15 
      ? 'Strong Market Opportunity: Broad scope geographical reach and large target segment unlock extensive revenue density.'
      : 'Moderate Market Scope: Sizing is constrained. Focus on capturing a high market share in localized segments.',
    competition: analytics.competitionAdvantage >= 12
      ? 'Low Competitive Barriers: Blue ocean positioning allows rapid user acquisition before competitor replication.'
      : 'High Competitor Density: Standard pricing will face pressure. Differentiate using proprietary service pipelines.',
    viability: analytics.revenuePotential >= 11
      ? 'Strong Cashflow Potential: Subscription/recurring layers yield high customer LTV and low relative capital burn.'
      : 'Early Monetization Structure: Transaction model yields variable cashflow. Add recurring support/updates packages.',
    scalability: analytics.scalabilityIndex >= 11
      ? 'High Operating Leverage: Complete digital fulfillment matches rapid scaling targets with minimal resource strain.'
      : 'Manual Scaling Overhead: Operations carry physical bottlenecks. Integrate automated customer self-serve modules.'
  };

  // Dynamic SWOT short summaries
  const swotSummary = {
    strengths: analytics.startupScore >= 75 ? 'Proprietary product positioning and highly lucrative cashflow designs.' : 'Validated core business model and defined buyer persona.',
    weaknesses: analytics.scalabilityIndex < 10 ? 'High operational/physical dependency on service fulfillment.' : 'Early pre-seed capitalization bounds.',
    opportunities: 'Leverage recurring subscription models or secure vendor integrations to lock in distribution.',
    threats: analytics.riskScore >= 6 ? 'Rapid competitor replication and early budget runway burnout.' : 'General technology dependency changes.'
  };

  // Dynamic success forecast metrics
  const forecasts = {
    growth: Math.round((analytics.scalabilityIndex / 15 * 60) + (analytics.marketPotential / 20 * 40)),
    investment: Math.max(0, Math.min(100, Math.round((analytics.teamStrength / 15 * 40) + (analytics.revenuePotential / 15 * 40) + ((10 - analytics.riskScore) / 9 * 20)))),
    market: Math.round((analytics.scoreBreakdown.problemValidation / 20 * 50) + (analytics.marketPotential / 20 * 50))
  };

  return (
    <div className={`min-h-screen bg-mesh-gradient pt-10 pb-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
      isDarkMode ? 'bg-[#030712] text-white' : 'bg-gray-100 text-gray-900'
    }`}>
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Navigation & Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div className="text-left space-y-1">
            <h1 className="text-3xl font-extrabold font-outfit text-white tracking-tight">
              Ecosystem Assessment Report
            </h1>
            <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Startup: <strong className="text-indigo-400 font-bold">{formData.startupName || 'Demo Startup'}</strong> &bull; Category: <span className="text-cyan-400 font-semibold">{formData.startupCategory}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={handleRecalculate}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-300 hover:text-white border border-white/10 hover:border-white/20 rounded-lg bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Recalculate Score
            </button>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-3 py-1.5 rounded-full border border-indigo-500/20">
              <ShieldCheck className="w-4 h-4" />
              Evaluation Saved
            </div>
          </div>
        </div>

        {/* TOP SUMMARY SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Circular Progress Dials Card */}
          <GlassCard className={`lg:col-span-4 p-8 border text-center flex flex-col justify-between space-y-6 ${
            isDarkMode ? 'border-white/10' : 'border-black/10 bg-white shadow-lg'
          }`} glow={true}>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">Ecosystem Summary</span>
              <h2 className="text-2xl font-black font-outfit text-white truncate">{formData.startupName || 'Demo Startup'}</h2>
              <p className={`text-[11px] italic leading-tight ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                "{formData.startupTagline || 'AI-driven logistics and route optimization'}"
              </p>
            </div>

            {/* Circular Progress Gauge */}
            <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 bg-indigo-500/5 rounded-full blur-xl animate-pulse-glow" />
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" className="stroke-gray-900 fill-none" strokeWidth="8" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  className="stroke-indigo-500 fill-none transition-all"
                  strokeWidth="8"
                  strokeDasharray="264"
                  strokeDashoffset={264 - (264 * animatedScore) / 100}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.16, 1, 0.3, 1)' }}
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-white font-outfit leading-none">{animatedScore}</span>
                <span className="text-[9px] text-gray-500 uppercase tracking-wider font-semibold mt-1">Viability Score</span>
              </div>
            </div>

            <div className={`border rounded-xl p-3 text-xs font-bold uppercase tracking-wider ${getScoreColorClass(analytics.startupCategory)}`}>
              Verdict: {analytics.startupCategory}
            </div>
          </GlassCard>

          {/* Large Hero Card Success Probability */}
          <GlassCard className={`lg:col-span-8 p-8 border flex flex-col justify-between text-left ${
            isDarkMode ? 'border-white/5' : 'border-black/5 bg-white shadow-lg'
          }`}>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold font-outfit text-white">Success Forecast Model</h3>
                  <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Predictive multi-agent analysis matching market sizing indexes and founder metrics.
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-gray-500 block font-bold uppercase tracking-wider">Success Ratio</span>
                  <span className="text-3xl font-black text-cyan-400 font-outfit">{animatedProb}%</span>
                </div>
              </div>

              {/* Dynamic explanations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="space-y-3.5">
                  <div className="flex gap-2.5 items-start">
                    <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 mt-0.5 shrink-0">
                      <TrendingUp className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Growth Potential</h4>
                      <p className={`text-[11px] leading-relaxed font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Pillar projections rate scalability scaling at <strong className="text-white">{forecasts.growth}%</strong> based on automated operational models.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 mt-0.5 shrink-0">
                      <DollarSign className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Investment Readiness</h4>
                      <p className={`text-[11px] leading-relaxed font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Calculated at <strong className="text-white">{forecasts.investment}%</strong>. Backed by team credentials and recurring model pricing frameworks.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3.5">
                  <div className="flex gap-2.5 items-start">
                    <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 mt-0.5 shrink-0">
                      <Layers className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Market Readiness</h4>
                      <p className={`text-[11px] leading-relaxed font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Assessed at <strong className="text-white">{forecasts.market}%</strong>. Driven by the depth of targeted buyer persona validation checks.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 mt-0.5 shrink-0">
                      <CheckCircle className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Platform Rating Verdict</h4>
                      <p className={`text-[11px] leading-relaxed font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Your project qualifies under the <strong className="text-indigo-400 font-bold">{analytics.startupCategory}</strong> rating vector tier of LaunchPad.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full h-2 bg-gray-900 rounded-full overflow-hidden p-[1px] mt-6">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-full transition-all"
                style={{ width: `${animatedProb}%`, transition: 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1)' }}
              />
            </div>
          </GlassCard>

        </div>

        {/* KEY METRICS SECTION */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white font-outfit text-left pl-1">Key Performance Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <MetricCard 
              title="Problem Validation" 
              score={analytics.scoreBreakdown.problemValidation} 
              max={20} 
              icon={Lightbulb}
              color="from-blue-500 to-indigo-500" 
              explanation="Calculated from input statement length, user importance definition, and uniqueness."
            />
            <MetricCard 
              title="Market Potential" 
              score={analytics.marketPotential} 
              max={20} 
              icon={TrendingUp}
              color="from-cyan-500 to-teal-500" 
              explanation="Measures target market scale categories, audience definition depth, and reach layers."
            />
            <MetricCard 
              title="Competition Advantage" 
              score={analytics.competitionAdvantage} 
              max={15} 
              icon={Target}
              color="from-purple-500 to-pink-500" 
              explanation="Grades existing competitor densities and structural shielding/differentiation detail."
            />
            <MetricCard 
              title="Revenue Potential" 
              score={analytics.revenuePotential} 
              max={15} 
              icon={DollarSign}
              color="from-emerald-500 to-green-500" 
              explanation="Rates transaction pricing tiers, expected payback rate, and absolute cash projections."
            />
            <MetricCard 
              title="Scalability Index" 
              score={analytics.scalabilityIndex} 
              max={15} 
              icon={Layers}
              color="from-amber-500 to-orange-500" 
              explanation={`Operational leverage rated as: ${analytics.scalabilityCategory}. Evaluates automations and global reach.`}
            />
            <MetricCard 
              title="Team Strength" 
              score={analytics.teamStrength} 
              max={15} 
              icon={Users}
              color="from-indigo-500 to-violet-500" 
              explanation="Averages experienced founder credentials (80% weight) and core member counts (20% weight)."
            />
          </div>
        </div>

        {/* RISK & INSIGHTS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Risk Analysis Card */}
          <GlassCard className={`lg:col-span-5 p-6 border text-left space-y-5 ${
            isDarkMode ? 'border-white/5' : 'border-black/5 bg-white shadow-lg'
          }`}>
            <h3 className="text-sm font-bold font-outfit text-indigo-400 uppercase tracking-wider flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-indigo-400 animate-pulse" />
              Assessed Risk Vectors
            </h3>

            <div className="space-y-4.5">
              {[
                { name: 'Market Risk', score: analytics.riskBreakdown.marketRisk, color: 'bg-indigo-500' },
                { name: 'Financial Risk', score: analytics.riskBreakdown.financialRisk, color: 'bg-purple-500' },
                { name: 'Technical Risk', score: analytics.riskBreakdown.technicalRisk, color: 'bg-cyan-500' },
                { name: 'Operational Risk', score: analytics.riskBreakdown.operationalRisk, color: 'bg-emerald-500' }
              ].map((risk, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-gray-400">{risk.name}</span>
                    <span className="text-white">{risk.score}/10</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden p-[1px]">
                    <div 
                      className={`h-full rounded-full ${
                        risk.score >= 8 ? 'bg-rose-500' : risk.score >= 5 ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${risk.score * 10}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className={`mt-2 border rounded-xl p-3 text-center text-xs font-semibold flex items-center justify-between ${
              analytics.riskLevel === 'Low Risk' ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' :
              analytics.riskLevel === 'Medium Risk' ? 'text-amber-400 border-amber-500/20 bg-amber-500/5' :
              'text-rose-400 border-rose-500/20 bg-rose-500/5'
            }`}>
              <span>Composite Profile:</span>
              <span className="font-extrabold uppercase">{analytics.riskLevel} (Avg {analytics.riskScore}/10)</span>
            </div>
          </GlassCard>

          {/* SWOT & BI Insights Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* SWOT Mini Grid */}
            <GlassCard className={`p-6 border text-left space-y-4 ${
              isDarkMode ? 'border-white/5' : 'border-black/5 bg-white shadow-lg'
            }`}>
              <h3 className="text-sm font-bold font-outfit text-white">Dynamic SWOT Summary</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-white/2 border border-white/5 rounded-xl">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wide block mb-1">Strengths</span>
                  <p className="text-gray-400 font-light leading-relaxed">{swotSummary.strengths}</p>
                </div>
                <div className="p-3 bg-white/2 border border-white/5 rounded-xl">
                  <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wide block mb-1">Weaknesses</span>
                  <p className="text-gray-400 font-light leading-relaxed">{swotSummary.weaknesses}</p>
                </div>
                <div className="p-3 bg-white/2 border border-white/5 rounded-xl">
                  <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wide block mb-1">Opportunities</span>
                  <p className="text-gray-400 font-light leading-relaxed">{swotSummary.opportunities}</p>
                </div>
                <div className="p-3 bg-white/2 border border-white/5 rounded-xl">
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wide block mb-1">Threats</span>
                  <p className="text-gray-400 font-light leading-relaxed">{swotSummary.threats}</p>
                </div>
              </div>
            </GlassCard>

            {/* Business Intelligence Insights */}
            <GlassCard className={`p-6 border text-left space-y-4.5 ${
              isDarkMode ? 'border-white/5' : 'border-black/5 bg-white shadow-lg'
            }`}>
              <h3 className="text-sm font-bold font-outfit text-white flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-indigo-400" />
                Business Intelligence Insights
              </h3>
              <div className="space-y-3.5 text-xs font-light leading-relaxed">
                <div className="flex gap-2">
                  <span className="text-indigo-400 font-bold shrink-0 mt-0.5">•</span>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{insights.market}</p>
                </div>
                <div className="flex gap-2">
                  <span className="text-indigo-400 font-bold shrink-0 mt-0.5">•</span>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{insights.competition}</p>
                </div>
                <div className="flex gap-2">
                  <span className="text-indigo-400 font-bold shrink-0 mt-0.5">•</span>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{insights.viability}</p>
                </div>
                <div className="flex gap-2">
                  <span className="text-indigo-400 font-bold shrink-0 mt-0.5">•</span>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{insights.scalability}</p>
                </div>
              </div>
            </GlassCard>

          </div>

        </div>

        {/* Dynamic Action Recommendations Section */}
        <GlassCard className={`p-8 border text-left ${
          isDarkMode ? 'border-white/5 bg-white/1' : 'border-black/5 bg-white/60 shadow-lg'
        }`}>
          <div className="space-y-4">
            <h3 className="text-lg font-bold font-outfit text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-indigo-500" />
              Strategic Recommendations
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Monetization Pivot</span>
                <p className={`font-light leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {analytics.revenuePotential < 11 
                    ? 'Review transaction pricing logic. Pivot to SaaS subscriptions or commission commissions to establish stable runway.'
                    : 'monetization structure is optimized. Seek early commitments (LOIs) from prospective business clients.'}
                </p>
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">Differentiation Shield</span>
                <p className={`font-light leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {analytics.competitionAdvantage < 11
                    ? 'Narrow focus to highly specialized workflows. Avoid direct feature competition against established players.'
                    : 'Market competition density is low. Focus on aggressive pre-launch branding to capture first-mover benefits.'}
                </p>
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Scaling Strategy</span>
                <p className={`font-light leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {analytics.scalabilityIndex < 11
                    ? 'Automate client fulfillment gates. Delegate physical manual tasks to third-party integration pipelines.'
                    : 'Scalability potential is excellent. Maintain lightweight overhead and run initial online beta groups.'}
                </p>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* EXPORT SECTION */}
        <div id="export-actions" className="flex flex-col sm:flex-row justify-center gap-4 pt-4 select-none">
          <button
            onClick={() => handleSimulateExport('PDF')}
            className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-indigo-500/20 bg-indigo-500/5 text-xs font-bold text-indigo-400 hover:bg-indigo-500 hover:text-white transition-all cursor-pointer shadow shadow-indigo-500/5"
          >
            <Download className="w-4 h-4" />
            Download PDF Report
          </button>
          <button
            onClick={() => handleSimulateExport('Analytics JSON/CSV')}
            className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
              isDarkMode 
                ? 'border-white/10 text-gray-300 hover:text-white hover:bg-white/5' 
                : 'border-black/10 text-gray-600 hover:text-gray-900 hover:bg-black/5'
            }`}
          >
            <Share2 className="w-4 h-4" />
            Share Results
          </button>
          <button
            onClick={() => window.print()}
            className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
              isDarkMode 
                ? 'border-white/10 text-gray-300 hover:text-white hover:bg-white/5' 
                : 'border-black/10 text-gray-600 hover:text-gray-900 hover:bg-black/5'
            }`}
          >
            <Printer className="w-4 h-4" />
            Print Evaluation
          </button>
          <Link
            to="/insights"
            className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-md shadow-indigo-500/10 cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            Explore Detailed Insights
          </Link>
        </div>

      </div>
    </div>
  );
}
