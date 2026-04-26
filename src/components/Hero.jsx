import { ArrowRight, Database, Code2, LineChart, Network } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";

const sparklineData = [
  { value: 10 }, { value: 25 }, { value: 15 }, { value: 40 }, 
  { value: 35 }, { value: 60 }, { value: 50 }, { value: 85 }
];

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      
      {/* Deep Tech Grid Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/5 backdrop-blur-md text-sm font-mono text-accent-600 dark:text-accent-500 mb-8 mx-auto shadow-[0_0_15px_rgba(6,182,212,0.15)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500"></span>
          </span>
          SYSTEM.STATUS: ONLINE
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-slate-900 dark:text-white">
          Architecting <br/>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-400 via-primary-400 to-accent-500 glow-text">
            Data Ecosystems.
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-700 dark:text-base-200 max-w-2xl mx-auto mb-10 font-light">
          Engineering scalable pipelines and designing high-fidelity visual analytics to drive strategic enterprise decisions.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <a href="#projects" className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white dark:bg-base-100 dark:text-slate-900 rounded-lg font-medium transition-transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg dark:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            Initialize Sequence <ArrowRight size={18} />
          </a>
          <a href="#skills" className="w-full sm:w-auto px-8 py-4 border border-slate-300 dark:border-white/10 text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
            <Network size={18} className="text-accent-500" /> System Architecture
          </a>
        </div>

        {/* Floating Mini Dashboards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto text-left opacity-90">
          
          <div className="bento-surface rounded-xl p-5 border border-slate-200 dark:border-white/5">
            <div className="flex items-center justify-between mb-4">
              <Database size={18} className="text-accent-500" />
              <span className="font-mono text-xs text-slate-700 dark:text-base-200 uppercase tracking-widest">RECORDS.INGESTED</span>
            </div>
            <div className="text-2xl font-mono mb-1 text-slate-900 dark:text-white">600K+</div>
            <div className="h-10 w-full opacity-50">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sparklineData}>
                  <Area type="monotone" dataKey="value" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bento-surface rounded-xl p-5 border border-slate-200 dark:border-white/5 md:-translate-y-4 shadow-xl dark:shadow-2xl dark:shadow-accent-500/10">
            <div className="flex items-center justify-between mb-4">
              <LineChart size={18} className="text-primary-500" />
              <span className="font-mono text-xs text-slate-700 dark:text-base-200 uppercase tracking-widest">CLEANING.INTEGRITY</span>
            </div>
            <div className="text-3xl font-mono mb-1 text-slate-900 dark:text-white">100%</div>
            <div className="text-xs font-mono text-green-600 dark:text-green-400">Zero Nulls / Infs / Zeros</div>
          </div>

          <div className="bento-surface rounded-xl p-5 border border-slate-200 dark:border-white/5">
            <div className="flex items-center justify-between mb-4">
              <Code2 size={18} className="text-purple-500 dark:text-purple-400" />
              <span className="font-mono text-xs text-slate-700 dark:text-base-200 uppercase tracking-widest">ANALYTICAL.SAMPLES</span>
            </div>
            <div className="text-2xl font-mono mb-1 text-slate-900 dark:text-white">59,581</div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 mt-3">
              <div className="bg-gradient-to-r from-accent-500 to-purple-500 h-1.5 rounded-full" style={{ width: '98.7%' }}></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
