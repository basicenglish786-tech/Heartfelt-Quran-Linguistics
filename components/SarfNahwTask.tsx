
import React from 'react';
import { Target, Sparkles, BookOpen, ChevronRight, Layers, FileText, MessageCircle, Trophy, Zap, Link } from 'lucide-react';

interface SarfNahwTaskProps {
  onBeginAnalysis?: () => void;
  foundCount?: number;
  onSharePdf?: () => void;
}

const SarfNahwTask: React.FC<SarfNahwTaskProps> = ({ onBeginAnalysis, foundCount = 0, onSharePdf }) => {
  const targetCount = 6; // 2 each of Ism, Fi'l, Harf
  const percentage = Math.min((foundCount / targetCount) * 100, 100);
  const isComplete = foundCount >= targetCount;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shadow-sm border border-blue-50">
             <Layers size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Sarf & Nahw Basics</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em] mt-1">Foundation Module Identification</p>
          </div>
        </div>
        
        {isComplete && (
          <div className="bg-emerald-50 text-emerald-600 px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-emerald-100 flex items-center gap-2">
            <Trophy size={14} /> Mission Accomplished
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Visual Cover */}
        <div className="lg:col-span-8 relative h-[450px] rounded-[4rem] overflow-hidden group border-4 border-white shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1590076214667-cda497ada6e9?q=80&w=2000&auto=format&fit=crop" 
            alt="Sarf & Nahw Basics"
            className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-900/40 to-transparent flex flex-col justify-end p-12">
            <div className="max-w-xl space-y-6">
              <div className="flex gap-4">
                 <Badge icon={<BookOpen size={14}/>} label="ISM" />
                 <Badge icon={<Zap size={14}/>} label="FI'L" />
                 <Badge icon={<Link size={14}/>} label="HARF" />
              </div>
              <h3 className="text-5xl font-black text-white leading-tight">Introduction to <br/><span className="text-blue-400 italic font-['Amiri']">Sarf & Nahw Basics</span></h3>
              <p className="text-blue-100/80 text-lg font-medium leading-relaxed">
                Objective: Correct identification of the Arabic triad. Find and classify **2 Ism (Nouns)**, **2 Fi'l (Verbs)**, and **2 Harf (Particles)** across any selected verses to master fundamental categorization.
              </p>
              
              <div className="pt-4 flex items-center gap-6">
                <button 
                  onClick={onBeginAnalysis}
                  className="bg-white text-blue-900 px-10 py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all active:scale-95 shadow-2xl flex items-center gap-3"
                >
                  <ChevronRight size={18} />
                  {isComplete ? 'Continue Mastery' : 'Begin Basics Mission'}
                </button>
                {isComplete && (
                   <button 
                    onClick={onSharePdf}
                    className="bg-blue-600 text-white px-10 py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all active:scale-95 shadow-2xl flex items-center gap-3"
                   >
                     <FileText size={18} />
                     Review Manuscript
                   </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Requirements Card */}
        <div className="lg:col-span-4 bg-white rounded-[4rem] p-10 border border-slate-100 shadow-xl flex flex-col justify-between">
           <div className="space-y-8">
              <div className="pb-6 border-b border-slate-50">
                <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4">Discovery Metrics</h4>
                <div className="flex items-center justify-between mb-3 px-1">
                   <span className="text-[10px] font-black text-slate-400 uppercase">Mastery Progress</span>
                   <span className="text-xs font-black text-blue-600">{percentage.toFixed(0)}%</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
                   <div className="h-full bg-blue-500 rounded-full transition-all duration-1000" style={{ width: `${percentage}%` }}></div>
                </div>
              </div>

              <div className="space-y-4">
                 <RequirementItem label="Ism (Noun)" count={Math.min(2, foundCount)} color="bg-blue-500" />
                 <RequirementItem label="Fi'l (Verb)" count={Math.min(2, Math.max(0, foundCount - 2))} color="bg-orange-500" />
                 <RequirementItem label="Harf (Particle)" count={Math.min(2, Math.max(0, foundCount - 4))} color="bg-purple-500" />
              </div>
           </div>

           <div className="mt-10 p-6 bg-slate-50 rounded-3xl border border-slate-100 italic">
              <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                "Finding these examples confirms your ability to distinguish the three pillars of the Arabic language."
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

const Badge = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
  <div className="flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white text-[9px] font-black uppercase tracking-widest">
    {icon} {label}
  </div>
);

const RequirementItem = ({ label, count, color }: { label: string, count: number, color: string }) => (
  <div className="flex items-center justify-between group">
     <div className="flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full ${count >= 2 ? 'bg-emerald-500 animate-pulse' : color}`}></div>
        <span className="text-xs font-black text-slate-600 group-hover:text-slate-900 transition-colors">{label}</span>
     </div>
     <div className="flex gap-1">
        {[1, 2].map(i => (
           <div key={i} className={`w-5 h-5 rounded-md border transition-all ${i <= count ? 'bg-emerald-500 border-emerald-600 text-white' : 'bg-slate-50 border-slate-100' } flex items-center justify-center`}>
              {i <= count && <Trophy size={10} />}
           </div>
        ))}
     </div>
  </div>
);

export default SarfNahwTask;
