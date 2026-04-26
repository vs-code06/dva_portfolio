import { ExternalLink, Code, FolderGit2, ArrowRight, BarChart3, Database, TrendingUp, Cpu } from "lucide-react";

const projects = [
  {
    id: "ANL_01",
    title: "Global Supply Chain Optimizer",
    metric: "12% OPEX Reduction",
    tools: ["Python", "Pandas", "Tableau"],
    summary: "Re-engineered global inventory distribution using time-series forecasting and linear programming.",
    insight: "Centralizing EU hubs reduced transit latency by 24h.",
    color: "cyan"
  },
  {
    id: "PRD_02",
    title: "Real Estate Valuation Engine",
    metric: "94.8% MAPE",
    tools: ["Scikit-Learn", "PostgreSQL"],
    summary: "Built a Gradient Boosting model to estimate market values for 500k+ urban residential assets.",
    insight: "Public transit proximity is a stronger price driver than age.",
    color: "purple"
  },
  {
    id: "RTN_03",
    title: "Churn Intelligence Platform",
    metric: "-18% Attrition",
    tools: ["SQL", "Excel", "Statistical Analysis"],
    summary: "Identified high-risk customer segments using K-means clustering and survival analysis.",
    insight: "Automated 'Heads-up' alerts saved $1.2M in annual recurring revenue.",
    color: "emerald"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative bg-slate-50 dark:bg-base-950 overflow-hidden">
      
      {/* Background Pipeline Decor */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-white/5 hidden lg:block -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="mb-24 text-center lg:text-left flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-4 text-accent-600 dark:text-accent-500 font-mono text-xs uppercase tracking-widest">
              <FolderGit2 size={14} /> <span>Repository_Stream // active</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 dark:text-white uppercase">
              Selected <span className="text-accent-600 dark:text-accent-500">Output</span>
            </h2>
          </div>
          <p className="text-slate-800 dark:text-base-100 font-mono text-sm max-w-sm lg:text-right">
            [!] Visualizing raw data transformations into actionable business intelligence.
          </p>
        </div>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <div key={project.id} className="relative group">
              
              {/* Project ID Marker (Timeline Node) */}
              <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-0 w-12 h-12 rounded-full bg-slate-50 dark:bg-base-950 border border-slate-200 dark:border-white/10 items-center justify-center z-20 group-hover:border-accent-500 group-hover:scale-110 transition-all duration-500">
                <Cpu size={18} className="text-slate-400 dark:text-base-400 group-hover:text-accent-500" />
              </div>

              <div className={`flex flex-col lg:flex-row gap-12 lg:gap-24 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                
                {/* Visual / Branding Side */}
                <div className="lg:w-1/2 space-y-6">
                  <div className="relative aspect-video rounded-2xl overflow-hidden bento-surface border border-slate-200 dark:border-white/5 group-hover:border-accent-500/30 transition-all duration-500">
                    <div className={`absolute inset-0 bg-gradient-to-br from-${project.color}-500/20 to-transparent opacity-60`} />
                    
                    {/* Simulated "Data Grid" Visual */}
                    <div className="absolute inset-0 p-8 flex flex-col justify-between">
                       <div className="flex justify-between items-start">
                          <BarChart3 size={32} className={`text-${project.color}-500/40`} />
                          <div className="font-mono text-[10px] text-slate-400 dark:text-base-400 uppercase tracking-tighter">
                            Process_ID: {project.id} <br/>
                            Status: SUCCESS
                          </div>
                       </div>
                       <div className="text-4xl md:text-6xl font-black text-slate-900/5 dark:text-white/5 uppercase select-none">
                          {project.metric}
                       </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span key={tool} className="px-4 py-1 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full font-mono text-[10px] text-slate-500 dark:text-base-400 uppercase">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content Side */}
                <div className="lg:w-1/2 flex flex-col justify-center">
                   <div className="mb-2">
                      <span className="font-mono text-xs text-accent-600 dark:text-accent-500 font-bold uppercase tracking-widest">{project.metric}</span>
                   </div>
                   <h3 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 uppercase tracking-tight group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                     {project.title}
                   </h3>
                   <p className="text-slate-800 dark:text-base-100 text-lg mb-8 font-light leading-relaxed">
                     {project.summary}
                   </p>

                   <div className="bento-surface p-6 rounded-xl border-l-4 border-l-accent-500 bg-white dark:bg-white/5 mb-8">
                      <div className="flex items-center gap-2 mb-2 text-slate-400 font-mono text-[10px] uppercase tracking-widest">
                        <TrendingUp size={12} /> Key_Insight
                      </div>
                      <p className="text-slate-900 dark:text-white font-medium italic italic-none italic-none">
                        "{project.insight}"
                      </p>
                   </div>

                   <div className="flex items-center gap-8">
                     <a href="#" className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white border-b-2 border-accent-500 pb-1 hover:text-accent-600 dark:hover:text-accent-500 transition-all group/link">
                       EXEC_REPORT() <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                     </a>
                     <a href="#" className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                       <Database size={14} /> RAW_QUERY
                     </a>
                   </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* System Footer */}
        <div className="mt-32 pt-16 border-t border-slate-200 dark:border-white/5 text-center">
           <div className="inline-block px-8 py-4 bento-surface rounded-full border border-slate-200 dark:border-white/10 hover:border-accent-500/50 transition-all group cursor-pointer">
              <span className="font-mono text-sm text-slate-800 dark:text-base-100 group-hover:text-accent-500">
                INITIATE_FULL_ARCHIVE_TRANSFER
              </span>
           </div>
        </div>

      </div>
    </section>
  );
}
