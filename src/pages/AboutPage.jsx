import React from 'react';
import { Shield, Sparkles, Award, Cpu, BookOpen, Layers, Users, Zap } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { useStartup } from '../contexts/StartupContext';

export default function AboutPage() {
  const { isDarkMode } = useStartup();

  return (
    <div className={`min-h-screen bg-mesh-gradient pt-10 pb-24 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
      isDarkMode ? 'bg-[#030712] text-white' : 'bg-gray-100 text-gray-900'
    }`}>
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold tracking-widest text-indigo-500 uppercase">Methodology & Details</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-outfit leading-tight text-white bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-100 to-gray-400">
            LaunchPad AI Platform
          </h1>
          <p className={`text-sm font-light leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Discover how our quantitative evaluation engine validates early-stage business designs across multiple core operational vectors.
          </p>
        </div>

        {/* Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <GlassCard className={`p-6 border flex flex-col justify-between ${
            isDarkMode ? 'border-white/5 bg-white/2' : 'border-black/5 bg-white/60 shadow-md'
          }`}>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-outfit">Real-Time Evaluation</h3>
              <p className={`text-xs leading-relaxed font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Every keystroke automatically streams into our multi-agent model formulas, recalculating scores instantly without any browser refresh.
              </p>
            </div>
          </GlassCard>

          <GlassCard className={`p-6 border flex flex-col justify-between ${
            isDarkMode ? 'border-white/5 bg-white/2' : 'border-black/5 bg-white/60 shadow-md'
          }`}>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-outfit">Risk Calibration</h3>
              <p className={`text-xs leading-relaxed font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Risk coefficients are dynamically cross-referenced against technical complexity to weigh down success probability ratios in real time.
              </p>
            </div>
          </GlassCard>

          <GlassCard className={`p-6 border flex flex-col justify-between ${
            isDarkMode ? 'border-white/5 bg-white/2' : 'border-black/5 bg-white/60 shadow-md'
          }`}>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-outfit">Pillars Indexing</h3>
              <p className={`text-xs leading-relaxed font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Scores are mapped across six core intelligence dimensions weighted specifically to mock seed-investor validation checkpoints.
              </p>
            </div>
          </GlassCard>

        </div>

        {/* Scoring Weight Methodology Block */}
        <GlassCard className={`p-8 border ${
          isDarkMode ? 'border-white/5 bg-white/1' : 'border-black/5 bg-white/40 shadow-lg'
        }`} glow={true}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/25 uppercase">
                <BookOpen className="w-3 h-3" />
                Weight Allocation
              </div>
              <h2 className="text-2xl font-bold font-outfit text-white">Validation Weight System</h2>
              <p className={`text-xs leading-relaxed font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                We assign a total pool of 100 points among six business architecture dimensions to evaluate general viability:
              </p>
              <div className="space-y-3">
                {[
                  { name: 'Problem Validation', weight: '20%', desc: 'Clear statement structure, urgency importance, and competitive uniqueness.' },
                  { name: 'Market Opportunity', weight: '20%', desc: 'Size classification, target audience completeness, and footprint reach.' },
                  { name: 'Competitive Advantage', weight: '15%', desc: 'Quantity of existing competitors and proprietary differentiation shielding.' },
                  { name: 'Revenue Model Potential', weight: '15%', desc: 'Transaction mechanisms, projection targets, and budget efficiency.' },
                  { name: 'Scalability Potential', weight: '15%', desc: 'Automations, digital footprint, and low operational friction.' },
                  { name: 'Team Strength Index', weight: '15%', desc: 'Founder experience credentials and team size optimization.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="text-sm font-black text-indigo-400 shrink-0 w-10 mt-0.5">{item.weight}</div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{item.name}</h4>
                      <p className={`text-[10px] font-light leading-normal ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-white/2 border-white/5' : 'bg-white/80 border-black/5 shadow-inner'}`}>
                <h3 className="text-sm font-bold font-outfit mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-cyan-400" />
                  Ecosystem Verdicts
                </h3>
                <div className="space-y-3 text-xs leading-normal">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400">80 - 100 Points</span>
                    <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase text-[9px] tracking-wide">Excellent Idea</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400">60 - 79 Points</span>
                    <span className="text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20 uppercase text-[9px] tracking-wide">Strong Idea</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400">40 - 59 Points</span>
                    <span className="text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 uppercase text-[9px] tracking-wide">Average Idea</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">0 - 39 Points</span>
                    <span className="text-rose-400 font-bold bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 uppercase text-[9px] tracking-wide">Weak Idea</span>
                  </div>
                </div>
              </div>

              <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-white/2 border-white/5' : 'bg-white/80 border-black/5 shadow-inner'}`}>
                <h3 className="text-sm font-bold font-outfit mb-3 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-indigo-400" />
                  Success Probability Model
                </h3>
                <p className={`text-xs leading-relaxed font-light ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Success forecasting is calculated using a dynamic matrix balancing core points, operational scalability indexes, margin potential metrics, and overall risk vectors:
                </p>
                <div className="mt-3 text-[10px] font-mono text-indigo-400 bg-black/30 border border-indigo-500/15 p-3 rounded-lg leading-relaxed text-center">
                  Prob = (Score &times; 0.4) + (Scalability &times; 0.2) + (Revenue &times; 0.2) + (Safety &times; 0.2)
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

      </div>
    </div>
  );
}
