
import React from 'react';
import { Target, Sparkles, BookOpen, ChevronRight, Layers, FileText, MessageCircle, Trophy } from 'lucide-react';

interface BaqarahTaskProps {
  onBeginAnalysis?: () => void;
  foundCount?: number;
  onSharePdf?: (shouldShare?: boolean) => void;
}

const BaqarahTask: React.FC<BaqarahTaskProps> = ({ onBeginAnalysis, foundCount = 0, onSharePdf }) => {
  const targetCount = 10;
  const percentage = Math.min((foundCount / targetCount) * 100, 100);
  const isComplete = foundCount >= targetCount;

  return (
    <div className="mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Target className="text-amber-500" size={20} />
            Surah Al-Baqarah Focus Section
          </h2>
          <div className="h-px w-24 bg-slate-200"></div>
        </div>
        
        <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border transition-colors duration-500 ${
          isComplete 
            ? 'bg-amber-100 text-amber-700 border-amber-200 shadow-sm' 
            : foundCount > 0 
              ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
              : 'bg-slate-100 text-slate-400 border-slate-200'
        }`}>
          {isComplete ? (
            <><Trophy size={12} /> Status: Goals Met</>
          ) : foundCount > 0 ? (
            <><Sparkles size={12} /> Status: In Progress</>
          ) : (
            'Status: Not Started'
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Task Visual Card */}
        <div className="lg:col-span-2 relative h-[350px] rounded-[2.5rem] overflow-hidden group shadow-md hover:shadow-xl transition-all duration-500 border border-slate-100">
          <img 
            src="https://images.unsplash.com/photo-1590076214667-cda497ada6e9?q=80&w=2000&auto=format&fit=crop" 
            alt="Surah Al-Baqarah Task"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-transparent flex flex-col justify-center p-10">
            <div className="space-y-4 max-w-md">
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 backdrop-blur-md text-amber-300 rounded-full text-[10px] font-black uppercase tracking-widest border border-amber-500/30">
                  <Sparkles size={12} /> Priority Task
                </div>
                {isComplete && (
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 backdrop-blur-md text-emerald-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-500/30 animate-pulse">
                    <Trophy size={12} /> A+ Completed
                  </div>
                )}
              </div>
              <h3 className="text-4xl font-black text-white leading-tight">Mastering the Syntax of <span className="text-amber-400 italic">Al-Baqarah</span></h3>
              <p className="text-slate-200 text-sm font-medium leading-relaxed">
                Identify ten nouns (Asmaa) in Surah Al-Baqarah and analyze their morphological states.
              </p>
              <div className="pt-2 flex items-center gap-4">
                <button 
                  onClick={() => isComplete ? onSharePdf?.(false) : onBeginAnalysis?.()}
                  className={`${
                    isComplete ? 'bg-amber-500 text-white shadow-amber-500/20' : 'bg-white text-slate-900 shadow-white/10'
                  } px-8 py-3.5 rounded-2xl font-black text-[12px] uppercase tracking-widest flex items-center gap-2 hover:bg-amber-400 hover:text-white transition-all shadow-xl active:scale-95`}
                >
                  {isComplete ? (
                    <><FileText size={16} /> Review Manuscript</>
                  ) : (
                    <><ChevronRight size={16} /> Begin Analysis</>
                  )}
                </button>
                {isComplete && (
                  <span className="text-amber-400 font-black text-[10px] uppercase tracking-widest bg-slate-900/50 backdrop-blur-sm px-5 py-3 rounded-2xl border border-amber-400/20">
                    Status: Goals Met
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <div className="absolute top-8 right-8 text-right hidden md:block">
            <p className="text-white/40 font-['Amiri'] text-4xl leading-none" dir="rtl">سورة البقرة</p>
            <p className="text-amber-400/60 text-[10px] font-bold uppercase tracking-tighter mt-1">Nouns Discovery Lab</p>
          </div>
        </div>

        {/* Task Details / Progress Sidebar */}
        <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
                <Layers size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800">Task Details</h4>
                <p className="text-xs text-slate-400">Module: Advanced Nouns (Asmaa)</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Nouns Found</span>
                  <span className="text-[10px] font-bold text-amber-600">{foundCount} / {targetCount}</span>
                </div>
                <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${isComplete ? 'bg-amber-500' : 'bg-emerald-500'} rounded-full transition-all duration-500`} 
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                 <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    <span className="text-[10px] font-bold text-emerald-700">{foundCount} Identified</span>
                 </div>
                 <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-[10px] font-bold text-blue-700">{Math.max(0, targetCount - foundCount)} Remaining</span>
                 </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-dashed border-slate-200">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase mb-2 flex items-center gap-1">
                <BookOpen size={10} /> Learning Objective
              </h5>
              <p className="text-[11px] text-slate-600 leading-relaxed italic">
                Extract ten distinct Asmaa (Nouns/Pronouns) from the opening verses.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-6">
            <button 
              disabled={!isComplete}
              onClick={() => onSharePdf?.(true)}
              className={`w-full py-4 rounded-xl border-2 text-xs font-black transition-all uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg ${
                isComplete 
                ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700' 
                : 'border-slate-100 text-slate-400 cursor-not-allowed bg-slate-50'
              }`}
            >
              {isComplete ? (
                <>
                  <MessageCircle size={16} /> Generate & Share PDF
                </>
              ) : (
                `Find ${targetCount - foundCount} more nouns`
              )}
            </button>
            
            {isComplete && (
               <p className="text-[9px] text-slate-400 text-center font-bold uppercase tracking-widest">
                  Verify your manuscript before sharing with instructor
               </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BaqarahTask;
