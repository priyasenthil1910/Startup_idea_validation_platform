import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BrainCircuit, Compass, Search, Target, TrendingUp, BarChart3, 
  ShieldAlert, Lightbulb, CheckCircle2, ArrowRight, Star, Cpu,
  Sparkles, Layers, MessageSquare, Play, Zap, ArrowUpRight
} from 'lucide-react';
import GlassCard from '../components/GlassCard';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#030712] text-gray-100 bg-mesh-gradient overflow-x-hidden">
      
      {/* ----------------------------------------------------
          HERO SECTION
          ---------------------------------------------------- */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
        
        {/* Ambient background glow behind hero */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        
        {/* Hero Left Content */}
        <div className="flex-1 space-y-8 text-center lg:text-left z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/25 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Ecosystem Evaluation
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-outfit leading-[1.1] text-white">
            Validate Your <br className="hidden sm:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">
              Startup Idea
            </span> <br />
            Before You Build It
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
            Skip months of guesswork. Put your business hypothesis through LaunchPad's multi-agent AI engine to pressure-test market viability, competitor density, and financial models.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Link
              to="/validate"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer"
            >
              <BrainCircuit className="w-5 h-5" />
              Validate Idea
            </Link>
            <Link
              to="/insights"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-gray-200 hover:text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Compass className="w-5 h-5" />
              Explore Insights
            </Link>
          </div>
        </div>

        {/* Hero Right Visuals (Dashboard Mockup) */}
        <div className="flex-1 w-full max-w-xl lg:max-w-none z-10 animate-float">
          <div className="relative">
            {/* Soft decorative background glows */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 rounded-3xl blur-xl" />
            
            <GlassCard className="border-white/10 p-5 relative overflow-hidden" hoverEffect={false}>
              
              {/* Fake Window bar */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="text-[10px] text-gray-500 font-mono bg-white/5 px-2 py-0.5 rounded">
                  evaluation_report.json
                </div>
              </div>

              {/* Mock Dashboard Grid */}
              <div className="space-y-4">
                
                {/* Metric Header Card */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/3 rounded-xl p-3 border border-white/5">
                    <span className="text-[10px] text-gray-400 block">Viability Index</span>
                    <span className="text-xl font-bold font-outfit text-indigo-400">84/100</span>
                  </div>
                  <div className="bg-white/3 rounded-xl p-3 border border-white/5">
                    <span className="text-[10px] text-gray-400 block">Competition</span>
                    <span className="text-xl font-bold font-outfit text-cyan-400">Moderate</span>
                  </div>
                  <div className="bg-white/3 rounded-xl p-3 border border-white/5">
                    <span className="text-[10px] text-gray-400 block">Confidence</span>
                    <span className="text-xl font-bold font-outfit text-emerald-400">92%</span>
                  </div>
                </div>

                {/* Score Chart Representation */}
                <div className="bg-white/2 rounded-xl p-4 border border-white/5 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-300 font-medium">Market Fit Score</span>
                    <span className="text-gray-400">Target Threshold: 70</span>
                  </div>
                  <div className="w-full h-3 bg-gray-900 rounded-full overflow-hidden p-[2px]">
                    <div className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-full w-[84%] animate-pulse" />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-gray-500">
                    <span>Low Demand</span>
                    <span>High Viability</span>
                  </div>
                </div>

                {/* Agent Activity Console mockup */}
                <div className="bg-gray-950/80 rounded-xl p-3 border border-white/5 font-mono text-[10px] space-y-2">
                  <div className="flex items-center gap-1.5 text-indigo-400">
                    <Cpu className="w-3 h-3 animate-spin" />
                    <span>[agent] executing industry crawls...</span>
                  </div>
                  <div className="text-gray-500 space-y-1 pl-4.5">
                    <p>&gt; Scanning 14 active competitor channels</p>
                    <p>&gt; Mapping customer pain-point distribution</p>
                    <p>&gt; Estimating pre-seed capital run rate</p>
                    <p className="text-emerald-400">&gt; Validation score generated successfully</p>
                  </div>
                </div>

              </div>

            </GlassCard>

            {/* Absolute badge floating outside the main card */}
            <div className="absolute -bottom-5 -right-5 sm:bottom-6 sm:right-6 bg-gray-900/90 backdrop-blur border border-white/10 px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-float-delayed">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Validation Verdict</p>
                <p className="text-xs font-bold text-white">Highly Scalable</p>
              </div>
            </div>

          </div>
        </div>

      </section>

      {/* ----------------------------------------------------
          FEATURES SECTION
          ---------------------------------------------------- */}
      <section id="features" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="text-center max-w-3xl mx-auto space-y-4 relative z-10">
          <h2 className="text-xs font-bold tracking-widest text-indigo-400 uppercase">Core Framework</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-outfit text-white">
            Six Pillars of Idea Validation
          </h3>
          <p className="text-gray-400 text-base sm:text-lg">
            Our multi-agent system runs deep assessments across these critical vectors to give you a composite viability score.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {[
            {
              title: 'Market Potential Analysis',
              desc: 'Evaluate demand curves, search trends, target customer sizing, and regional market availability.',
              icon: Search,
              color: 'text-indigo-400 border-indigo-500/10 bg-indigo-500/5',
            },
            {
              title: 'Competition Assessment',
              desc: 'Scan digital landscapes to map direct and indirect competitor solutions, highlighting market gaps.',
              icon: Target,
              color: 'text-purple-400 border-purple-500/10 bg-purple-500/5',
            },
            {
              title: 'Revenue Model Evaluation',
              desc: 'Analyze pricing hypotheses, unit economics viability, customer lifetime value, and paywall design.',
              icon: TrendingUp,
              color: 'text-cyan-400 border-cyan-500/10 bg-cyan-500/5',
            },
            {
              title: 'Scalability Prediction',
              desc: 'Forecast technical overhead, cloud resource distribution, and organizational growth blockers.',
              icon: BarChart3,
              color: 'text-rose-400 border-rose-500/10 bg-rose-500/5',
            },
            {
              title: 'Risk Assessment',
              desc: 'Identify regulatory guidelines, compliance requirements, platform risks, and privacy issues.',
              icon: ShieldAlert,
              color: 'text-yellow-400 border-yellow-500/10 bg-yellow-500/5',
            },
            {
              title: 'Growth Recommendations',
              desc: 'Receive tailored early-stage strategies for organic user acquisition and viral feedback loops.',
              icon: Lightbulb,
              color: 'text-emerald-400 border-emerald-500/10 bg-emerald-500/5',
            },
          ].map((feature, i) => (
            <GlassCard key={i} className="group border-white/5 hover:border-white/10">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 border ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold font-outfit mb-3 text-white">{feature.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ----------------------------------------------------
          HOW IT WORKS SECTION
          ---------------------------------------------------- */}
      <section id="how-it-works" className="py-24 bg-gray-950/40 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-xs font-bold tracking-widest text-purple-400 uppercase">Process Pipeline</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold font-outfit text-white">
              How Validation Works
            </h3>
            <p className="text-gray-400 text-base sm:text-lg">
              Go from concept draft to a detailed market intelligence dossier in four structured stages.
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Submit Startup Idea',
                desc: 'Describe your vision, solution, and target industry sector in our validation client.',
              },
              {
                step: '02',
                title: 'Analyze Key Factors',
                desc: 'AI agents query current market vectors, search indices, and developer databases.',
              },
              {
                step: '03',
                title: 'Generate Score',
                desc: 'Get an overall scoring matrix between 1 to 100 on viability and scalability.',
              },
              {
                step: '04',
                title: 'Receive Insights',
                desc: 'Unlock detailed reports containing competitor tables and product pivots.',
              },
            ].map((item, idx) => (
              <div key={idx} className="relative group">
                
                {/* Horizontal connector line on desktop */}
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-full h-px bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-transparent z-0" />
                )}

                <div className="relative z-10 flex flex-col items-center text-center space-y-4 p-4">
                  <div className="w-16 h-16 rounded-2xl bg-white/2 border border-white/10 flex items-center justify-center font-outfit font-extrabold text-2xl bg-gradient-to-tr from-indigo-400 to-purple-400 bg-clip-text text-transparent group-hover:border-indigo-500/50 group-hover:scale-105 transition-all duration-300">
                    {item.step}
                  </div>
                  <h4 className="text-lg font-bold text-white font-outfit">{item.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-xs">{item.desc}</p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ----------------------------------------------------
          STATISTICS SECTION
          ---------------------------------------------------- */}
      <section id="statistics" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'Ideas Evaluated', value: '10,000+' },
            { label: 'User Satisfaction', value: '95%' },
            { label: 'Successful Startups', value: '500+' },
            { label: 'Industry Categories', value: '50+' },
          ].map((stat, idx) => (
            <GlassCard key={idx} className="text-center p-8 border-white/5 hoverEffect={false}">
              <div className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent text-3xl sm:text-4xl md:text-5xl font-extrabold font-outfit mb-3">
                {stat.value}
              </div>
              <div className="text-gray-400 text-xs sm:text-sm font-medium tracking-wide">
                {stat.label}
              </div>
            </GlassCard>
          ))}
        </div>

      </section>

      {/* ----------------------------------------------------
          TESTIMONIALS SECTION
          ---------------------------------------------------- */}
      <section id="testimonials" className="py-24 bg-gray-950/40 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-xs font-bold tracking-widest text-cyan-400 uppercase">Testimonials</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold font-outfit text-white">
              Loved by Global Founders
            </h3>
            <p className="text-gray-400 text-base sm:text-lg">
              Hear from startup founders who skipped expensive developer validation phases.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "LaunchPad.AI pinpointed a critical compliance blocker in our healthtech app before we started coding. It saved us at least $40k in pivot costs.",
                author: "Sarah Jenkins",
                role: "Founder, CarePulse",
                rating: 5,
              },
              {
                quote: "We ran our dev-tools hypothesis through the platform. The pricing index scoring led us to switch to a credits-based pricing model that unlocked 3x conversions.",
                author: "Alex Rivera",
                role: "Co-Founder, DeploySync",
                rating: 5,
              },
              {
                quote: "Highly detailed reports. The competitor matrix identified three stealth projects in our vertical, allowing us to reposition our marketing vector early.",
                author: "Marcus Vance",
                role: "CEO, TalentLoop",
                rating: 5,
              },
            ].map((item, idx) => (
              <GlassCard key={idx} className="p-6 flex flex-col justify-between border-white/5 relative h-full">
                
                {/* Quotes symbol */}
                <div className="text-4xl text-indigo-500/20 font-serif absolute top-4 left-4 select-none">“</div>
                
                <div className="space-y-4 z-10">
                  {/* Stars */}
                  <div className="flex gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed italic">
                    "{item.quote}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-6 border-t border-white/5 mt-6">
                  {/* Fake Avatar */}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-sm text-white font-outfit">
                    {item.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-outfit">{item.author}</h4>
                    <p className="text-xs text-gray-500">{item.role}</p>
                  </div>
                </div>

              </GlassCard>
            ))}
          </div>

        </div>
      </section>

      {/* ----------------------------------------------------
          CALL TO ACTION (CTA) SECTION
          ---------------------------------------------------- */}
      <section className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Backdrop blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <GlassCard className="p-10 md:p-14 text-center border-white/10 space-y-8 relative overflow-hidden" glow={true}>
          
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-transparent pointer-events-none" />

          <div className="space-y-4 max-w-2xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-extrabold font-outfit text-white">
              Ready to Stress-Test Your Idea?
            </h3>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              Don't spend thousands building products that nobody wants. Get a quantitative viability report and start coding with confidence today.
            </p>
          </div>

          <div className="flex justify-center">
            <Link
              to="/validate"
              className="px-10 py-5 text-base font-bold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 hover:brightness-110 rounded-xl shadow-xl shadow-indigo-500/25 transition-all flex items-center gap-2 cursor-pointer"
            >
              Start Free Validation
              <ArrowRight className="w-5 h-5 animate-pulse" />
            </Link>
          </div>

          <p className="text-xs text-gray-500">
            No credit card required. Includes 1 free AI evaluation report.
          </p>

        </GlassCard>
      </section>

    </div>
  );
}
