import { ExternalLink, Code, Database, ArrowRight, BarChart3, CheckCircle2, AlertCircle, LineChart, PieChart } from "lucide-react";

const caseStudies = [
  {
    id: "CASE_01",
    title: "US Real Estate Pipeline & Market Intelligence",
    client: "Zillow-Scale Property Analysis",
    problem: "Transforming 600,000+ rows of raw, fragmented Zillow listings into a high-integrity, analytical-ready dataset for strategic market forecasting.",
    scope: "600k Raw Rows | Source: PolarTech (Kaggle) | 59,581 Final Verified Residential Records",
    datasetLink: "https://www.kaggle.com/datasets/polartech/500000-us-homes-data-for-sale-properties",
    pipeline: [
      { step: "Extraction", detail: "Randomized 80k sample profiling with 0.1% sampling error margin." },
      { step: "Transformation", detail: "Hierarchical imputation (Tier 1-3) using median-ratio fallback logic." },
      { step: "Validation", detail: "Post-audit for 0 nulls, 0 infinities, and 0 invalid zeros across 19 columns." }
    ],
    insights: [
      "Recovered 15% of unusable data through tiered imputation of Living Space and Bedrooms.",
      "Identified 99th percentile price capping as critical to prevent $1.2B market valuation skew.",
      "Restored 12,000+ geographic data points via Regex-based address string recovery.",
      "Derived Price_Per_SqFt as the primary high-integrity density metric for regional comparison."
    ],
    kpis: ["Sale_Price_Capped", "Price_Per_SqFt", "Verified_Living_Space", "Agency_Efficiency"],
    tableauLink: "https://public.tableau.com/app/profile/anant.jain2510/viz/DVA_capstone_tableau/Dashboard1",
    repoLink: "https://github.com/anantjain-afk/SectionD_G8_US_Real_Estate_Analysis",
    images: ["/src/assets/Dashboard_1.jpeg", "/src/assets/Dashboard_2.jpeg"]
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-32 relative bg-base-950 overflow-hidden">
      
      {/* Cinematic Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-accent-500/5 rounded-full blur-[160px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="mb-32 relative">
          <div className="flex items-center gap-2 mb-6 text-accent-500 font-mono text-xs uppercase tracking-[0.4em] animate-pulse">
            <Database size={14} /> <span>CORE_WORK_MANIFEST // HIGH_IMPACT_ANALYSIS</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none mb-8">
            Case <br/>
            <span className="text-accent-500 glow-text">Studies.</span>
          </h2>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
             <p className="text-base-200 max-w-xl text-xl font-light leading-relaxed">
               Engineering end-to-end data narratives: From raw ingestion and complex transformation to executive-level intelligence.
             </p>
             <div className="h-px flex-1 bg-gradient-to-r from-accent-500/50 to-transparent hidden md:block" />
          </div>
        </div>

        <div className="space-y-32">
          {caseStudies.map((caseStudy) => (
            <div key={caseStudy.id} className="group relative">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                {/* Left: Case Study Visuals */}
                <div className="lg:col-span-4 space-y-8 overflow-hidden">
                  <div className="flex gap-4 overflow-x-auto pb-4 snap-x scrollbar-hide">
                    {caseStudy.images.map((img, i) => (
                      <div key={i} className="min-w-[100%] snap-center bento-surface rounded-3xl overflow-hidden border border-white/5 bg-base-900/40 p-1 group/img">
                        <img src={img} alt={`${caseStudy.title} ${i+1}`} className="w-full aspect-[4/3] object-cover rounded-2xl opacity-80 group-hover/img:opacity-100 transition-opacity duration-700" />
                        <div className="absolute bottom-4 left-4 bg-base-950/80 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 text-[10px] font-mono text-accent-500 uppercase">
                           SLIDE_0{i+1}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-center gap-2">
                     {caseStudy.images.map((_, i) => (
                       <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/20" />
                     ))}
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-accent-500 font-mono text-[10px] uppercase tracking-widest">
                       <BarChart3 size={14} /> <span>KPI_FRAMEWORK</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                       {caseStudy.kpis.map(kpi => (
                         <span key={kpi} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-mono text-white uppercase tracking-wider">
                           {kpi}
                         </span>
                       ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                     <a href={caseStudy.tableauLink} className="flex items-center justify-between p-4 rounded-2xl bg-accent-500 text-black font-bold hover:bg-accent-400 transition-colors shadow-lg shadow-accent-500/20">
                        VIEW_BI_DASHBOARD <ExternalLink size={18} />
                     </a>
                     <a href={caseStudy.repoLink} className="flex items-center justify-between p-4 bento-surface rounded-2xl border border-white/10 text-white hover:bg-white/5 transition-colors">
                        SOURCE_REPOSITORY <Code size={18} />
                     </a>
                  </div>
                </div>

                {/* Right: Technical Deep Dive */}
                <div className="lg:col-span-8 space-y-10">
                  
                  {/* Header */}
                  <div>
                    <h3 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4 leading-tight">
                      {caseStudy.title}
                    </h3>
                    <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-md font-mono text-[10px] text-base-400 uppercase">
                       CLIENT: {caseStudy.client}
                    </div>
                  </div>

                  {/* Problem & Scope */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-y border-white/5">
                    <div>
                       <span className="font-mono text-[10px] text-accent-500 uppercase tracking-widest block mb-3">01. Problem Statement</span>
                       <p className="text-base-200 leading-relaxed font-light">{caseStudy.problem}</p>
                    </div>
                    <div>
                       <span className="font-mono text-[10px] text-accent-500 uppercase tracking-widest block mb-3">02. Dataset Scope</span>
                       <p className="text-base-200 leading-relaxed font-light">
                          {caseStudy.scope} 
                          <a href={caseStudy.datasetLink} className="text-accent-500 hover:underline ml-1 inline-flex items-center gap-1">
                             [SOURCE_LINK <ExternalLink size={10} />]
                          </a>
                       </p>
                    </div>
                  </div>

                  {/* Pipeline */}
                  <div className="space-y-6">
                    <span className="font-mono text-[10px] text-accent-500 uppercase tracking-widest block">03. Transformation Pipeline</span>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                       {caseStudy.pipeline.map((p, i) => (
                         <div key={i} className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                            <div className="flex items-center gap-2 mb-2 text-white font-bold text-xs uppercase">
                               <CheckCircle2 size={14} className="text-accent-500" /> {p.step}
                            </div>
                            <p className="text-[11px] text-base-400 leading-normal">{p.detail}</p>
                         </div>
                       ))}
                    </div>
                  </div>

                  {/* Key Insights */}
                  <div className="space-y-6">
                    <span className="font-mono text-[10px] text-accent-500 uppercase tracking-widest block">04. Strategic Insights</span>
                    <div className="grid grid-cols-1 gap-3">
                       {caseStudy.insights.map((insight, i) => (
                         <div key={i} className="flex gap-4 items-start p-4 bento-surface rounded-2xl bg-base-900/20 border border-white/5 group-hover:border-accent-500/20 transition-all">
                            <div className="mt-1 text-accent-500">
                               <AlertCircle size={16} />
                            </div>
                            <p className="text-sm text-base-200">{insight}</p>
                         </div>
                       ))}
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="p-8 bento-surface rounded-3xl bg-accent-500/5 border border-accent-500/20">
                     <div className="flex items-center gap-3 mb-4 text-accent-500">
                        <TrendingUp size={20} /> <span className="font-bold uppercase tracking-tight">Impact & Recommendations</span>
                     </div>
                     <p className="text-base-200 font-light italic leading-relaxed">
                        Expected Impact: Implementing these cleaned metrics in Zillow's internal BI tool would allow regional managers to identify mispriced inventory in real-time, potentially saving millions in over-valued acquisition costs while improving listing accuracy for 500k+ users.
                     </p>
                  </div>

                </div>

              </div>
              
              {/* Background ID Watermark */}
              <div className="absolute -right-12 -top-12 text-[180px] font-black text-white/[0.02] select-none pointer-events-none uppercase">
                 {caseStudy.id}
              </div>

            </div>
          ))}
        </div>

        {/* Global CTA */}
        <div className="mt-32 p-12 rounded-[40px] bg-accent-500 text-base-950 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
           {/* Decorative Inner Glow */}
           <div className="absolute inset-0 bg-white/10 opacity-50 pointer-events-none" />
           
           <div className="relative z-10 max-w-xl text-center md:text-left">
              <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-2 text-base-950">Ready to ingest your data?</h3>
              <p className="font-bold text-base-950/80">Let's build a custom pipeline and dashboard system for your unique business needs.</p>
           </div>
           <a href="#contact" className="relative z-10 px-10 py-5 bg-base-950 text-white rounded-full font-bold flex items-center gap-3 hover:scale-105 transition-transform shadow-2xl">
              INIT_CONSULTATION <ArrowRight size={20} />
           </a>
        </div>

      </div>
    </section>
  );
}

// Missing icon import helper
function TrendingUp(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}
