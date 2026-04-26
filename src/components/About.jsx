import { User, MapPin, Briefcase, GraduationCap, Terminal, Activity, Zap, Search } from "lucide-react";
import IdentityImage from "../assets/about_identity.png";

export function About() {
  return (
    <section id="about" className="py-24 relative bg-base-950 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header - Technical Style */}
        <div className="mb-16 border-b border-white/5 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
             <div className="flex items-center gap-2 mb-2 text-accent-500 font-mono text-[10px] uppercase tracking-[0.3em]">
               <Search size={12} /> <span>QUERYING_ENTITY_DATA...</span>
             </div>
             <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">
               Identity <span className="text-accent-500">Trace.</span>
             </h2>
          </div>
          <div className="font-mono text-[10px] text-base-400 text-right leading-relaxed">
             ENTITY_TYPE: HUMAN_ANALYST <br/>
             SERIAL_NO: DVA_882_X <br/>
             STATUS: <span className="text-accent-500">ACTIVE_REASONING</span>
          </div>
        </div>

        {/* DVA Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Visual Diagnostic */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bento-surface rounded-3xl p-8 border border-white/5 bg-base-900/40 relative h-full flex flex-col items-center justify-center overflow-hidden group">
               {/* Animated CSS Visualization instead of image */}
               <div className="relative w-48 h-48 mb-8">
                  <div className="absolute inset-0 rounded-full border-2 border-accent-500/20 animate-[spin_10s_linear_infinite]" />
                  <div className="absolute inset-2 rounded-full border border-accent-500/40 border-t-transparent animate-[spin_6s_linear_infinite_reverse]" />
                  <div className="absolute inset-8 rounded-full border-2 border-accent-500/10 animate-[pulse_3s_ease-in-out_infinite]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                     <Terminal size={48} className="text-accent-500 group-hover:scale-110 transition-transform" />
                  </div>
                  {/* Floating Data Nodes */}
                  <div className="absolute top-0 left-1/2 w-1 h-1 bg-accent-500 rounded-full animate-ping" />
                  <div className="absolute bottom-4 right-4 w-1.5 h-1.5 bg-accent-500/50 rounded-full" />
               </div>
               
               <div className="text-center">
                  <div className="font-mono text-xs text-accent-500 mb-1 tracking-widest uppercase">Signal_Strength</div>
                  <div className="flex gap-1 justify-center mb-4">
                     {[1,2,3,4,5,6,7,8].map(i => (
                       <div key={i} className={`w-1 h-3 rounded-full ${i <= 6 ? 'bg-accent-500' : 'bg-white/10'}`} />
                     ))}
                  </div>
                  <p className="font-mono text-[10px] text-base-400 uppercase tracking-widest leading-tight">
                    DATA_EXTRACTION: STABLE <br/>
                    COGNITIVE_LOAD: OPTIMAL
                  </p>
               </div>

               {/* Background Grid Pattern */}
               <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:20px_20px]" />
            </div>
          </div>

          {/* Right Column: Information Ledger */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Bio Block */}
            <div className="bento-surface rounded-3xl p-8 md:p-10 border border-white/5 bg-base-900/40">
               <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-accent-500/10 rounded-lg text-accent-500">
                    <Activity size={20} />
                  </div>
                  <span className="font-bold text-white uppercase tracking-tight">Core_Logic_Processing</span>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                     <span className="font-mono text-[10px] text-accent-500 uppercase tracking-widest">01. OBJECTIVE</span>
                     <p className="text-base-200 font-light leading-relaxed">
                        To translate massive, unstructured data streams into precision-engineered strategic roadmaps that drive enterprise-level decision making.
                     </p>
                  </div>
                  <div className="space-y-4">
                     <span className="font-mono text-[10px] text-accent-500 uppercase tracking-widest">02. METHODOLOGY</span>
                     <p className="text-base-200 font-light leading-relaxed">
                        Leveraging advanced Python orchestration, SQL optimization, and high-fidelity visual storytelling to reveal the "Why" behind the "What."
                     </p>
                  </div>
               </div>
            </div>

            {/* Fact Grid - DVA Style */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               
               <div className="bento-surface rounded-2xl p-6 border border-white/5 bg-base-900/40 flex items-center gap-4">
                  <div className="p-3 bg-white/5 rounded-xl text-accent-500">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-base-400 uppercase tracking-widest mb-1">Geographic_Node</p>
                    <p className="text-white font-bold tracking-tight">DELHI NCR, INDIA</p>
                  </div>
               </div>

               <div className="bento-surface rounded-2xl p-6 border border-white/5 bg-base-900/40 flex items-center gap-4">
                  <div className="p-3 bg-white/5 rounded-xl text-accent-500">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-base-400 uppercase tracking-widest mb-1">Entity_Phase</p>
                    <p className="text-white font-bold tracking-tight">ACADEMIC EXCELLENCE</p>
                  </div>
               </div>

               <div className="bento-surface rounded-2xl p-6 border border-white/5 bg-base-900/40 flex items-center gap-4">
                  <div className="p-3 bg-white/5 rounded-xl text-accent-500">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-base-400 uppercase tracking-widest mb-1">Structural_Base</p>
                    <p className="text-white font-bold tracking-tight">DATA ENGINEERING</p>
                  </div>
               </div>

               <div className="bento-surface rounded-2xl p-6 border border-white/5 bg-base-900/40 flex items-center gap-4">
                  <div className="p-3 bg-white/5 rounded-xl text-accent-500">
                    <Zap size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-base-400 uppercase tracking-widest mb-1">Current_Focus</p>
                    <p className="text-white font-bold tracking-tight">PREDICTIVE_ANALYTICS</p>
                  </div>
               </div>

            </div>

          </div>

        </div>

        {/* Bottom Ticker/Status */}
        <div className="mt-12 py-4 border-y border-white/5 overflow-hidden whitespace-nowrap opacity-30">
           <div className="flex gap-12 animate-infinite-scroll">
              {[1,2,3,4,5].map((i) => (
                <div key={i} className="flex items-center gap-4 text-[9px] font-mono text-base-400 uppercase tracking-[0.2em]">
                  SCANNING_FOR_INSIGHTS... [ENTITY_ID: DVA_REDACTED] ... SYNC_STATUS: NOMINAL ... LOAD_AVERAGE: 0.42
                </div>
              ))}
           </div>
        </div>

      </div>
    </section>
  );
}
