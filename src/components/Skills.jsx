import { Terminal, Database, LineChart, Cpu, Zap, Activity, Code2 } from "lucide-react";

const skillStacks = [
  {
    category: "01. Core Ecosystem",
    icon: <Terminal size={20} />,
    skills: [
      { name: "Python / Pandas / NumPy", level: 95, status: "OPTIMIZED", desc: "Advanced data manipulation & algorithmic modeling." },
      { name: "SQL (PostgreSQL / MySQL)", level: 90, status: "STABLE", desc: "Complex query optimization and relational schema design." }
    ]
  },
  {
    category: "02. Visual Intelligence",
    icon: <LineChart size={20} />,
    skills: [
      { name: "Tableau / PowerBI", level: 88, status: "ACTIVE", desc: "High-fidelity interactive dashboard architecture." },
      { name: "Matplotlib / Seaborn", level: 85, status: "RENDERED", desc: "Static statistical data storytelling." }
    ]
  },
  {
    category: "03. Machine Learning",
    icon: <Cpu size={20} />,
    skills: [
      { name: "Scikit-Learn / SciPy", level: 82, status: "TRAINING", desc: "Supervised and unsupervised learning models." },
      { name: "Statistical Modeling", level: 85, status: "VALIDATED", desc: "A/B Testing, Hypothesis verification & regression." }
    ]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-base-950 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
             <div className="flex items-center gap-2 mb-4 text-accent-500 font-mono text-sm uppercase tracking-widest">
               <Activity size={16} /> <span>CAPABILITY_AUDIT.v4</span>
             </div>
             <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
               Technical <br/>
               <span className="text-accent-500">Arsenal.</span>
             </h2>
          </div>
          <div className="text-base-400 font-mono text-xs uppercase tracking-widest text-right">
             [!] ALL_SYSTEMS_OPERATIONAL <br/>
             LAST_UPDATE: {new Date().toLocaleDateString()}
          </div>
        </div>

        {/* Technical Ledger Layout */}
        <div className="space-y-12">
          {skillStacks.map((stack, sIdx) => (
            <div key={stack.category} className="group">
              
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6 border-b border-white/5 pb-4">
                 <div className="text-accent-500 p-2 bg-accent-500/10 rounded-lg">
                    {stack.icon}
                 </div>
                 <h3 className="text-xl font-bold text-white uppercase tracking-tight">{stack.category}</h3>
                 <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
              </div>

              {/* Skills Ledger */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {stack.skills.map((skill) => (
                  <div key={skill.name} className="relative bento-surface rounded-2xl p-6 border border-white/5 bg-base-900/30 hover:border-accent-500/30 transition-all group/skill overflow-hidden">
                    
                    <div className="flex justify-between items-start mb-4">
                       <div>
                          <h4 className="text-lg font-bold text-white mb-1">{skill.name}</h4>
                          <span className="font-mono text-[10px] text-accent-500 uppercase tracking-widest px-2 py-0.5 bg-accent-500/10 rounded">
                            {skill.status}
                          </span>
                       </div>
                       <div className="text-right">
                          <span className="font-mono text-xl font-bold text-white/20 group-hover/skill:text-accent-500/50 transition-colors">
                            {skill.level}%
                          </span>
                       </div>
                    </div>

                    <p className="text-sm text-base-300 font-light mb-6 line-clamp-2">
                       {skill.desc}
                    </p>

                    {/* Technical Progress Bar */}
                    <div className="relative h-1 w-full bg-white/5 rounded-full overflow-hidden">
                       <div 
                         className="absolute top-0 left-0 h-full bg-accent-500 transition-all duration-1000 group-hover/skill:shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                         style={{ width: `${skill.level}%` }}
                       />
                       {/* Animated Glow Dot */}
                       <div 
                         className="absolute top-0 h-full w-4 bg-white/40 blur-md animate-progress-glow"
                         style={{ left: `${skill.level - 5}%` }}
                       />
                    </div>

                    {/* Bottom Data Grid Decor */}
                    <div className="mt-4 grid grid-cols-4 gap-1 h-1 opacity-20">
                       {[1,2,3,4].map(i => (
                         <div key={i} className={`h-full rounded-full ${i <= 2 ? 'bg-accent-500' : 'bg-white/20'}`} />
                       ))}
                    </div>

                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Ticker/Status */}
        <div className="mt-20 py-6 border-t border-white/5 flex flex-wrap justify-between gap-6 opacity-50">
           <div className="flex items-center gap-2 font-mono text-[10px] text-base-400 uppercase tracking-widest">
              <Zap size={12} className="text-yellow-500" /> ENERGY_STATE: STABLE
           </div>
           <div className="flex items-center gap-2 font-mono text-[10px] text-base-400 uppercase tracking-widest">
              <Code2 size={12} className="text-accent-500" /> DEPLOYMENT_READY: TRUE
           </div>
           <div className="flex items-center gap-2 font-mono text-[10px] text-base-400 uppercase tracking-widest">
              <Database size={12} className="text-purple-500" /> DATA_INTEGRITY: 100%
           </div>
        </div>

      </div>
    </section>
  );
}
