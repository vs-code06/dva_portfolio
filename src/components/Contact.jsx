import { Mail, Link as LinkIcon, Code, Send, TerminalSquare, Database } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 relative bg-slate-50 dark:bg-base-950 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 mb-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-6 text-accent-600 dark:text-accent-500 font-mono text-xs uppercase tracking-[0.2em]">
              <Database size={14} /> <span>INGESTION_PROTOCOL.v4</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 dark:text-white uppercase leading-[0.85]">
              Let's <span className="text-accent-600 dark:text-accent-500">Sync</span> <br/>
              Our Data.
            </h2>
          </div>
          <div className="lg:text-right">
             <p className="text-slate-800 dark:text-base-100 font-light text-lg max-w-sm leading-relaxed mb-6">
               Translating complex datasets into strategic roadmaps. Let's start the dialogue.
             </p>
             <div className="flex lg:justify-end gap-4">
                <a href="#" className="p-3 rounded-full border border-slate-200 dark:border-white/10 hover:border-accent-500/50 text-slate-400 hover:text-accent-500 transition-all">
                  <LinkIcon size={20} />
                </a>
                <a href="#" className="p-3 rounded-full border border-slate-200 dark:border-white/10 hover:border-accent-500/50 text-slate-400 hover:text-accent-500 transition-all">
                  <Code size={20} />
                </a>
                <a href="mailto:hello@example.com" className="p-3 rounded-full border border-slate-200 dark:border-white/10 hover:border-accent-500/50 text-slate-400 hover:text-accent-500 transition-all">
                  <Mail size={20} />
                </a>
             </div>
          </div>
        </div>

        {/* Unique Grid Datasheet Layout */}
        <div className="relative border-t border-l border-slate-200 dark:border-white/10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          
          {/* Grid Cell: Name */}
          <div className="group relative border-r border-b border-slate-200 dark:border-white/10 p-10 focus-within:bg-accent-500/[0.02] transition-colors">
            <span className="absolute top-4 left-6 font-mono text-[10px] text-slate-400 dark:text-base-400 uppercase tracking-widest">01.IDENTIFIER</span>
            <input 
              type="text" 
              placeholder="Your name..."
              className="w-full h-full bg-transparent text-2xl font-bold text-slate-900 dark:text-white outline-none placeholder:text-slate-400 dark:placeholder:text-slate-600 pt-4"
            />
          </div>

          {/* Grid Cell: Email */}
          <div className="group relative border-r border-b border-slate-200 dark:border-white/10 p-10 focus-within:bg-accent-500/[0.02] transition-colors">
            <span className="absolute top-4 left-6 font-mono text-[10px] text-slate-500 dark:text-base-400 uppercase tracking-widest">02.RESPONSE_NODE</span>
            <input 
              type="email" 
              placeholder="Your email..."
              className="w-full h-full bg-transparent text-2xl font-bold text-slate-900 dark:text-white outline-none placeholder:text-slate-400 dark:placeholder:text-slate-600 pt-4"
            />
          </div>

          {/* Grid Cell: Objective */}
          <div className="group relative border-r border-b border-slate-200 dark:border-white/10 p-10 focus-within:bg-accent-500/[0.02] transition-colors md:col-span-2 lg:col-span-1">
            <span className="absolute top-4 left-6 font-mono text-[10px] text-slate-400 dark:text-base-400 uppercase tracking-widest">03.OBJECTIVE</span>
            <select className="w-full h-full bg-transparent text-2xl font-bold text-slate-900 dark:text-white outline-none pt-4 cursor-pointer appearance-none">
              <option className="bg-slate-50 dark:bg-base-950">Data Analysis</option>
              <option className="bg-slate-50 dark:bg-base-950">Visualization</option>
              <option className="bg-slate-50 dark:bg-base-950">Consultation</option>
            </select>
          </div>

          {/* Grid Cell: Message (Large) */}
          <div className="group relative border-r border-b border-slate-200 dark:border-white/10 p-10 lg:col-span-2 focus-within:bg-accent-500/[0.02] transition-colors">
            <span className="absolute top-4 left-6 font-mono text-[10px] text-slate-400 dark:text-base-400 uppercase tracking-widest">04.PAYLOAD_ID</span>
            <textarea 
              rows={4}
              placeholder="Tell me about your project or data challenge..."
              className="w-full h-full bg-transparent text-2xl font-bold text-slate-900 dark:text-white outline-none placeholder:text-slate-400 dark:placeholder:text-slate-600 pt-4 resize-none"
            ></textarea>
          </div>

          {/* Grid Cell: Submit (Call to Action) */}
          <button className="group relative border-r border-b border-slate-200 dark:border-white/10 p-10 flex items-center justify-center bg-slate-900 dark:bg-accent-500 transition-all hover:bg-slate-800 dark:hover:bg-accent-400 overflow-hidden min-h-[160px]">
            <div className="flex flex-col items-center gap-2 relative z-10 text-white dark:text-slate-950 font-black text-3xl uppercase tracking-tighter leading-none">
               INIT_SYNC()
               <Send size={24} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500 mt-2" />
            </div>
            {/* Background Text Effect - Now Hidden until Hover */}
            <div className="absolute inset-0 flex items-center justify-center font-mono text-[100px] opacity-0 group-hover:opacity-10 text-white dark:text-slate-950 font-black select-none pointer-events-none group-hover:scale-110 transition-all duration-700">
               SEND
            </div>
          </button>

        </div>

        {/* Bottom Ticker */}
        <div className="mt-12 py-4 border-y border-slate-200 dark:border-white/5 overflow-hidden whitespace-nowrap bg-white dark:bg-transparent">
           <div className="flex gap-12 animate-infinite-scroll">
              {[1,2,3,4,5,6].map((i) => (
                <div key={i} className="flex items-center gap-4 text-xs font-mono text-slate-400 uppercase tracking-widest">
                  <span className="w-2 h-2 rounded-full bg-accent-500" />
                  WAITING_FOR_DATA_STREAM
                  <span className="opacity-20">// SYNC_REQUIRED</span>
                </div>
              ))}
           </div>
        </div>

      </div>
    </section>
  );
}
