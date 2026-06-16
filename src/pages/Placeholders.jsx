import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, BrainCircuit, LayoutDashboard, Compass, ArrowLeft, BarChart3, 
  Lightbulb, ShieldCheck, TrendingUp, Cpu, Rocket, ChevronRight, PlusCircle, 
  Zap, Award, Globe, Users, ArrowUpRight
} from 'lucide-react';
import GlassCard from '../components/GlassCard';

// ----------------------------------------------------
// DASHBOARD PAGE PLACEHOLDER
// ----------------------------------------------------
export function DashboardPage() {
  // Mock data for Dashboard evaluations
  const mockEvaluations = [
    { id: 1, name: 'ScribeFlow', industry: 'SaaS', score: 86, date: '14 Jun 2026', status: 'Strong Potential' },
    { id: 2, name: 'RecruitBloom', industry: 'HR Tech', score: 62, date: '08 Jun 2026', status: 'Moderate Risk' },
    { id: 3, name: 'PayOrbit', industry: 'Fintech', score: 45, date: '28 May 2026', status: 'High Competition' },
  ];

  return (
    <div className="min-h-screen bg-[#030712] bg-mesh-gradient pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold font-outfit text-white">Founder Dashboard</h1>
            <p className="text-gray-400 text-sm">Manage and track your active startup validation reports</p>
          </div>
          <Link
            to="/validation"
            className="flex items-center gap-1.5 px-4.5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-xl shadow-lg transition-all self-start"
          >
            <PlusCircle className="w-4 h-4" />
            New Validation Report
          </Link>
        </div>

        {/* Metrics Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Ideas Evaluated', value: '3', icon: Lightbulb, color: 'text-indigo-400' },
            { label: 'Average Validation Score', value: '64%', icon: BarChart3, color: 'text-purple-400' },
            { label: 'Top Market Match', value: 'AI SaaS', icon: TrendingUp, color: 'text-cyan-400' },
            { label: 'Account Standing', value: 'Pro Tier', icon: ShieldCheck, color: 'text-emerald-400' },
          ].map((card, i) => (
            <GlassCard key={i} className="p-5 flex items-center justify-between border-white/5 hoverEffect={false}">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-gray-400">{card.label}</span>
                <p className="text-2xl font-bold text-white font-outfit">{card.value}</p>
              </div>
              <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${card.color}`}>
                <card.icon className="w-5 h-5" />
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main List Table */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-bold text-white font-outfit">Active Evaluations</h3>
            
            <div className="space-y-4">
              {mockEvaluations.map((item) => (
                <GlassCard key={item.id} className="p-5 border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                      <Rocket className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white font-outfit">{item.name}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-gray-400">{item.industry}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-600" />
                        <span className="text-xs text-gray-500">Evaluated on {item.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0">
                    <div className="text-left sm:text-right">
                      <span className="text-xs text-gray-500 block">AI Score</span>
                      <span className={`text-lg font-extrabold ${
                        item.score >= 80 ? 'text-emerald-400' : item.score >= 60 ? 'text-yellow-400' : 'text-rose-400'
                      }`}>
                        {item.score}/100
                      </span>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="text-xs text-gray-500 block">Status</span>
                      <span className="text-xs font-semibold text-white px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
                        {item.status}
                      </span>
                    </div>
                    <Link
                      to={`/insights?id=${item.id}`}
                      className="p-2 rounded-lg bg-indigo-600/15 hover:bg-indigo-600 text-indigo-400 hover:text-white transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Sidebar Recommendations */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white font-outfit">Ecosystem Tasks</h3>
            
            <GlassCard className="p-5 border-white/5 space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-bold text-indigo-400 uppercase tracking-wider">
                <Zap className="w-4 h-4" />
                Actionable Tasks
              </div>
              <ul className="space-y-3 text-xs leading-relaxed text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-emerald-400 font-bold">&#10003;</span>
                  <span>Analyze competitors in ScribeFlow space (Completed)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-400 font-bold">&bull;</span>
                  <span>Refine pricing strategy based on RecruitBloom report</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 text-indigo-400 font-bold">&bull;</span>
                  <span>Model customer acquisition channels for PayOrbit</span>
                </li>
              </ul>
            </GlassCard>

            <GlassCard className="p-5 border-white/5 space-y-4 text-center">
              <h4 className="text-sm font-semibold text-white">Need deeper feedback?</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Connect with venture mentors and early stage investors using LaunchPad's advisory network.
              </p>
              <button className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white rounded-lg transition-colors cursor-pointer">
                Find Ecosystem Advisor
              </button>
            </GlassCard>

          </div>

        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// INSIGHTS PAGE PLACEHOLDER
// ----------------------------------------------------
export function InsightsPage() {
  return (
    <div className="min-h-screen bg-[#030712] bg-mesh-gradient pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            Market Trends Explorer
          </div>
          <h1 className="text-3xl font-extrabold font-outfit text-white">Ecosystem Insights</h1>
          <p className="text-gray-400 text-sm">Real-time indicators and category statistics across global startup landscapes</p>
        </div>

        {/* Global Market Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Chart Placeholder */}
          <div className="lg:col-span-2">
            <GlassCard className="p-6 border-white/5 h-full flex flex-col justify-between" glow={true}>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white font-outfit">Macro Industry Trajectory</h3>
                  <select className="bg-gray-950 border border-white/10 text-xs text-gray-300 rounded-lg px-2.5 py-1">
                    <option>Last 6 Months</option>
                    <option>Last 12 Months</option>
                    <option>Last 2 Years</option>
                  </select>
                </div>
                <p className="text-xs text-gray-400">
                  Showing average founder validation index across AI, Biotech, and Fintech.
                </p>
              </div>

              {/* Mock Chart Visuals */}
              <div className="my-8 h-48 border border-dashed border-white/10 rounded-xl flex items-center justify-center bg-white/2">
                <div className="text-center space-y-3 px-4">
                  <BarChart3 className="w-10 h-10 text-indigo-500/50 mx-auto animate-bounce" />
                  <p className="text-xs text-gray-500">Interactive charts will load once data-feed pipelines are integrated.</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> AI / ML (Strong)</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-cyan-500" /> Fintech (Neutral)</span>
                </div>
                <span>Data updated 1 hour ago</span>
              </div>
            </GlassCard>
          </div>

          {/* Right Trends Column */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white font-outfit">Hot Sectors</h3>
            
            <div className="space-y-4">
              {[
                { sector: 'AI Agents & Automation', growth: '+142%', status: 'Surging', rank: 1 },
                { sector: 'Sustainable ClimateTech', growth: '+88%', status: 'Rising', rank: 2 },
                { sector: 'Decentralized Identity', growth: '+43%', status: 'Neutral', rank: 3 },
              ].map((trend, idx) => (
                <GlassCard key={idx} className="p-4 border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center font-bold text-xs text-indigo-400">
                      #{trend.rank}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white font-outfit">{trend.sector}</h4>
                      <span className="text-xs font-semibold text-emerald-400">{trend.growth} MoM</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-gray-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-md">
                    {trend.status}
                  </span>
                </GlassCard>
              ))}
            </div>
            
            <GlassCard className="p-5 border-white/5 space-y-3">
              <h4 className="text-sm font-bold text-white font-outfit flex items-center gap-2">
                <Award className="w-4.5 h-4.5 text-indigo-400" />
                LaunchPad Validation Index
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Platform stats show that ideas scoring above 75 points are 4.2x more likely to raise initial pre-seed funding. Use this benchmark to measure your valuation reports.
              </p>
            </GlassCard>
          </div>

        </div>

      </div>
    </div>
  );
}
