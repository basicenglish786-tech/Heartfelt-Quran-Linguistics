
import React, { useState, useRef } from 'react';
import { Sparkles, Calendar, X, Activity, Edit2, CheckCircle2, Lock, FileText, MessageCircle } from 'lucide-react';

interface AssignmentBannerProps {
  notes: string;
  onNotesChange: (val: string) => void;
  status: string;
  onStatusChange: (val: string) => void;
  allTasksComplete?: boolean;
  onFinalize?: () => void;
}

const AssignmentBanner: React.FC<AssignmentBannerProps> = ({ 
  notes, 
  onNotesChange, 
  status, 
  onStatusChange, 
  allTasksComplete = false,
  onFinalize 
}) => {
  const [assignmentDate] = useState<string>('Oct 2023');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const statusOptions = [
    { label: 'Submitted', color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Delayed', color: 'text-amber-600 bg-amber-50' },
    { label: 'Not Submitted', color: 'text-red-600 bg-red-50' },
    { label: 'Pending Review', color: 'text-blue-600 bg-blue-50' },
  ];

  const currentStatusColor = statusOptions.find(opt => opt.label === status)?.color || 'bg-slate-50 text-slate-600';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Basic file logic preserved for UI completeness
    const files = e.target.files;
    if (files) {
      console.log(`${files.length} images added locally`);
    }
  };

  return (
    <div className="mb-10 space-y-8 animate-in fade-in duration-700">
      {/* 1. COVER SECTION */}
      <div className="relative w-full h-[400px] lg:h-[450px] rounded-[3.5rem] overflow-hidden shadow-2xl border-4 border-white group">
        <img 
          src="https://images.unsplash.com/photo-1542816417-0983c9c9ad53?q=80&w=2000&auto=format&fit=crop" 
          alt="Assignment Manuscript"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 to-transparent flex flex-col justify-end p-12">
          <div className="space-y-4">
             <div className="flex items-center gap-3">
               <span className="px-4 py-1.5 bg-amber-400 text-amber-950 text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg">Assignment 01</span>
               {allTasksComplete && (
                 <span className="px-4 py-1.5 bg-emerald-500 text-white text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg flex items-center gap-2">
                   <CheckCircle2 size={12} /> Requirement Met
                 </span>
               )}
             </div>
             <h3 className="text-5xl font-black text-white tracking-tighter">Sarf, Nahw & Baqarah Consolidation</h3>
             <div className="flex items-center gap-4">
                <span className="flex items-center gap-2 text-xs font-black bg-white/20 px-4 py-1.5 rounded-full backdrop-blur-md border border-white/20 text-white">
                   <Calendar size={14} /> {assignmentDate}
                </span>
                <span className="text-xs font-black bg-white/20 px-4 py-1.5 rounded-full backdrop-blur-md border border-white/20 text-white">Malik Maryum (0202)</span>
             </div>
          </div>
        </div>
      </div>

      {/* 2. RESEARCH & NOTES SECTION */}
      <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <label className="text-[11px] font-black text-emerald-600 uppercase tracking-[0.3em] flex items-center gap-2">
              <Sparkles size={14} /> Academic Focus: 2+2+2 Mastery
            </label>
            <h4 className="text-3xl font-black text-slate-800 leading-tight">Foundation Analysis Goals</h4>
            <div className="space-y-2">
               <p className="text-slate-500 text-base font-medium leading-relaxed">
                 Task 1: Correctly identify **2 Ism**, **2 Fi'l**, and **2 Harf** from any selected verse to master classification.
               </p>
               <p className="text-slate-500 text-base font-medium leading-relaxed">
                 Task 2: Extract **10 distinct Nouns (Asmaa)** from the opening of Surah Al-Baqarah to analyze morphological states.
               </p>
            </div>
          </div>

          <div className="p-8 bg-amber-50/50 rounded-[2.5rem] border border-amber-100/50 space-y-4 relative group">
            <div className="absolute -top-3 left-8 bg-amber-100 text-amber-800 px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-amber-200">Personal Research Notes</div>
            <textarea 
              value={notes}
              onChange={(e) => onNotesChange(e.target.value)}
              placeholder="Instructor Review Field: Write your observations, challenges, or specific linguistic discoveries here. These will be permanently saved in your PDF report..."
              className="w-full bg-white/60 border-2 border-slate-100 rounded-2xl p-6 text-sm text-slate-700 font-medium focus:ring-8 focus:ring-amber-500/5 focus:border-amber-400 outline-none transition-all resize-none h-40 shadow-inner"
            />
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col space-y-8">
          <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex flex-col justify-between">
             <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center justify-between">
                   Submission State {!allTasksComplete && <span className="text-red-500 flex items-center gap-1"><Lock size={10} /> Requirements Pending</span>}
                </label>
                <div className="relative">
                   <select 
                    value={status}
                    onChange={(e) => onStatusChange(e.target.value)}
                    className={`w-full appearance-none px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest border-2 outline-none transition-all cursor-pointer ${currentStatusColor} ${!allTasksComplete && status === 'Submitted' ? 'opacity-50' : ''}`}
                   >
                     {statusOptions.map(opt => (
                       <option key={opt.label} value={opt.label} disabled={opt.label === 'Submitted' && !allTasksComplete}>{opt.label}</option>
                     ))}
                   </select>
                </div>
             </div>

             <div className="mt-8 space-y-4">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Instructor: Abdullah Barkat</label>
               <button 
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border-2 border-dashed border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 transition-all group"
               >
                 <span className="text-[10px] font-black text-slate-500 group-hover:text-emerald-700">Add Manuscript Images</span>
                 <Activity size={16} className="text-slate-300 group-hover:text-emerald-500" />
               </button>
             </div>
          </div>

          <div className="flex flex-col gap-3">
             <button 
               onClick={onFinalize}
               className={`w-full py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-[0.3em] shadow-xl flex items-center justify-center gap-3 transition-all ${
                 allTasksComplete 
                   ? 'bg-slate-900 text-white hover:bg-slate-800 scale-100 hover:scale-[1.02]' 
                   : 'bg-slate-100 text-slate-400 cursor-not-allowed'
               }`}
             >
                <FileText size={18} /> Finalize & Export PDF
             </button>
             <button 
               onClick={() => allTasksComplete && onFinalize?.()}
               className={`w-full py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-[0.3em] shadow-xl flex items-center justify-center gap-3 transition-all ${
                 allTasksComplete 
                   ? 'bg-[#25D366] text-white hover:bg-[#1da851] scale-100 hover:scale-[1.02]' 
                   : 'bg-slate-50 text-slate-200 cursor-not-allowed border border-slate-100'
               }`}
             >
                <MessageCircle size={18} /> Share via WhatsApp
             </button>
          </div>
        </div>
      </div>
      <input type="file" ref={fileInputRef} onChange={handleFileChange} multiple className="hidden" accept="image/*" />
    </div>
  );
};

export default AssignmentBanner;
