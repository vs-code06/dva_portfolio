import React, { useState } from "react";
import { ExternalLink, Code, Database, ArrowRight, BarChart3, CheckCircle2, AlertCircle, TrendingUp, Layers } from "lucide-react";
import Dashboard1 from "../assets/Dashboard_1.jpeg";
import Dashboard2 from "../assets/Dashboard_2.jpeg";
import TBDashboard1 from "../assets/TB_Dashboard_1.png";
import TBDashboard2 from "../assets/TB_Dashboard_2.png";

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
    images: [Dashboard1, Dashboard2]
  },
  {
    id: "CASE_02",
    title: "WHO Global TB Burden: Predictive Estimates & Epidemic Analytics",
    client: "World Health Organization (WHO) Data Initiative",
    problem: "Transforming complex, fragmented WHO TB estimates (50+ cryptic columns, missing data across years/nations) into a clean, 100% complete analytical format.",
    scope: "24 Years (2000-2024) | 200+ Countries | 13 Essential Cleaned Metrics",
    datasetLink: "https://www.who.int/teams/global-programme-on-tuberculosis-and-lung-health/data",
    pipeline: [
      { step: "Extraction", detail: "Filtering and renaming 50+ cryptic columns from raw WHO CSV datasets." },
      { step: "Transformation", detail: "Statistical imputation using Region-Year Median to handle missing data without skewing averages." },
      { step: "Validation", detail: "Achieving 100% data completeness across 13 key metrics for 24 years." }
    ],
    insights: [
      "Achieved a 73.1% reduction in global mortality rate since 2000.",
      "Identified South-East Asia (SEA) as the highest burden region despite global progress.",
      "Discovered critical data reporting gaps in the European (EUR) region's latest detection rates.",
      "Pinpointed extreme outliers like Kiribati (>900 cases/100k) requiring hyper-local intervention."
    ],
    kpis: ["Incidence_Rate", "Mortality_Rate", "Lethality_Percent", "Case_Detection_Rate"],
    tableauLink: "https://docs.google.com/spreadsheets/d/1R3yu5JeesylHFQHVl3gxzKUuvqf2MojTBwp5pXWzUgQ/edit?gid=4728412#gid=4728412",
    repoLink: "https://github.com/alpha-sml/SectionD_Group5_TB-Burden-Estimates",
    images: [TBDashboard1, TBDashboard2]
  }
];

export function Projects() {
  const [activeTab, setActiveTab] = useState(caseStudies[0].id);
  const activeCase = caseStudies.find(c => c.id === activeTab) || caseStudies[0];

  return (
    <section id="projects" className="py-24 relative bg-base-950 overflow-hidden">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-accent-500/5 rounded-full blur-[160px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="mb-16 relative">
          <div className="flex items-center gap-2 mb-6 text-accent-500 font-mono text-xs uppercase tracking-[0.4em] animate-pulse">
            <Database size={14} /> <span>CORE_WORK_MANIFEST // HIGH_IMPACT_ANALYSIS</span>
          </div>
          <div className="flex flex-col md:flex-row items-end justify-between gap-8">
            <div>
              <h2 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none mb-4">
                Case <span className="text-accent-500 glow-text">Studies.</span>
              </h2>
              <p className="text-base-200 max-w-xl text-lg font-light leading-relaxed">
                Engineering end-to-end data narratives: From raw ingestion to executive intelligence.
              </p>
            </div>
            
            {/* Project Switcher */}
            <div className="flex bg-white/5 border border-white/10 p-1 rounded-2xl backdrop-blur-xl">
               {caseStudies.map(study => (
                 <button
                   key={study.id}
                   onClick={() => setActiveTab(study.id)}
                   className={`px-6 py-3 rounded-xl font-mono text-[10px] uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${
                     activeTab === study.id 
                     ? "bg-accent-500 text-black font-bold shadow-lg shadow-accent-500/20" 
                     : "text-white/60 hover:text-white hover:bg-white/5"
                   }`}
                 >
                   <Layers size={14} /> {study.id}
                 </button>
               ))}
            </div>
          </div>
        </div>

        <div className="relative">
          {/* Active Project View */}
          <div key={activeCase.id} className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              
              {/* Left: Case Study Visuals */}
              <div className="lg:col-span-4 space-y-6">
                <div className="flex gap-4 overflow-x-auto pb-2 snap-x scrollbar-hide">
                  {activeCase.images.map((img, i) => (
                    <div key={i} className="min-w-[100%] snap-center bento-surface rounded-3xl overflow-hidden border border-white/5 bg-base-900/40 p-1 group/img relative">
                      <img src={img} alt={`${activeCase.title} ${i+1}`} className="w-full aspect-[4/3] object-cover rounded-2xl opacity-80 group-hover/img:opacity-100 transition-opacity duration-700" />
                      <div className="absolute bottom-4 left-4 bg-base-950/80 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 text-[10px] font-mono text-accent-500 uppercase">
                         SLIDE_0{i+1}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-accent-500 font-mono text-[10px] uppercase tracking-widest">
                     <BarChart3 size={14} /> <span>KPI_FRAMEWORK</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                     {activeCase.kpis.map(kpi => (
                       <span key={kpi} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-mono text-white uppercase tracking-wider">
                         {kpi}
                       </span>
                     ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                   <a href={activeCase.tableauLink} className="flex items-center justify-center gap-2 p-4 rounded-2xl bg-accent-500 text-black font-bold text-[11px] hover:bg-accent-400 transition-colors shadow-lg shadow-accent-500/20 uppercase tracking-tighter">
                      DASHBOARD <ExternalLink size={14} />
                   </a>
                   <a href={activeCase.repoLink} className="flex items-center justify-center gap-2 p-4 bento-surface rounded-2xl border border-white/10 text-white text-[11px] hover:bg-white/5 transition-colors uppercase tracking-tighter">
                      REPO <Code size={14} />
                   </a>
                </div>
              </div>

              {/* Right: Technical Deep Dive */}
              <div className="lg:col-span-8 space-y-8">
                
                {/* Header */}
                <div>
                  <h3 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-3 leading-tight">
                    {activeCase.title}
                  </h3>
                  <div className="inline-block px-3 py-1 bg-accent-500/10 border border-accent-500/20 rounded-md font-mono text-[10px] text-accent-500 uppercase">
                     CLIENT: {activeCase.client}
                  </div>
                </div>

                {/* Problem & Scope */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6 border-y border-white/5">
                  <div>
                     <span className="font-mono text-[10px] text-accent-500 uppercase tracking-widest block mb-2">01. Problem Statement</span>
                     <p className="text-sm text-base-200 leading-relaxed font-light">{activeCase.problem}</p>
                  </div>
                  <div>
                     <span className="font-mono text-[10px] text-accent-500 uppercase tracking-widest block mb-2">02. Dataset Scope</span>
                     <p className="text-sm text-base-200 leading-relaxed font-light">
                        {activeCase.scope} 
                        <a href={activeCase.datasetLink} className="text-accent-500 hover:underline ml-1 inline-flex items-center gap-1">
                           [SOURCE <ExternalLink size={10} />]
                        </a>
                     </p>
                  </div>
                </div>

                {/* Pipeline */}
                <div className="space-y-4">
                  <span className="font-mono text-[10px] text-accent-500 uppercase tracking-widest block">03. Transformation Pipeline</span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                     {activeCase.pipeline.map((p, i) => (
                       <div key={i} className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                          <div className="flex items-center gap-2 mb-2 text-white font-bold text-[10px] uppercase">
                             <CheckCircle2 size={12} className="text-accent-500" /> {p.step}
                          </div>
                          <p className="text-[10px] text-base-400 leading-normal">{p.detail}</p>
                       </div>
                     ))}
                  </div>
                </div>

                {/* Key Insights */}
                <div className="space-y-4">
                  <span className="font-mono text-[10px] text-accent-500 uppercase tracking-widest block">04. Strategic Insights</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                     {activeCase.insights.map((insight, i) => (
                       <div key={i} className="flex gap-3 items-start p-4 bento-surface rounded-2xl bg-base-900/20 border border-white/5 transition-all">
                          <div className="mt-0.5 text-accent-500 shrink-0">
                             <AlertCircle size={14} />
                          </div>
                          <p className="text-[11px] text-base-200 leading-tight">{insight}</p>
                       </div>
                     ))}
                  </div>
                </div>

              </div>

            </div>
            
            {/* Watermark */}
            <div className="absolute -right-8 -top-8 text-[120px] font-black text-white/[0.02] select-none pointer-events-none uppercase">
               {activeCase.id}
            </div>

          </div>
        </div>

        {/* Global CTA - More Compact */}
        <div className="mt-20 p-8 rounded-[32px] bg-accent-500 text-base-950 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
           <div className="absolute inset-0 bg-white/10 opacity-50 pointer-events-none" />
           
           <div className="relative z-10 max-w-xl text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter mb-1 text-base-950">Ready to ingest your data?</h3>
              <p className="font-bold text-sm text-base-950/80 uppercase tracking-tight">Let's build a custom pipeline and dashboard system.</p>
           </div>
           <a href="#contact" className="relative z-10 px-8 py-4 bg-base-950 text-white rounded-full font-bold text-xs flex items-center gap-3 hover:scale-105 transition-transform shadow-2xl">
              INIT_CONSULTATION <ArrowRight size={18} />
           </a>
        </div>

      </div>
    </section>
  );
}

