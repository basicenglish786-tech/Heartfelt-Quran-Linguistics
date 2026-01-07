
import React from 'react';
import { Award, Calendar, FileText, ChevronRight, Clock, Trash2, History, CheckCircle2, ShieldCheck, User } from 'lucide-react';

interface ProgressItem {
  id: string;
  title: string;
  date: string;
  day: string;
  itemCount: number;
}

interface MyProgressProps {
  history: ProgressItem[];
  onReview: (id: string) => void;
  onClear: () => void;
  isTeacherMode?: boolean;
  studentData?: {
    nouns: any[];
    sarf: any[];
    notes: string;
    status: string;
  };
}

const MyProgress: React.FC<MyProgressProps> = ({ history, onReview, onClear, isTeacherMode = false, studentData }) => {
  if (isTeacherMode && studentData) {
    const totalCount = studentData.nouns.length + studentData.sarf.length;
    
    return (
      <div className="space-y-12 animate-in fade-in duration-700">
        <div className="p-12 bg-emerald-600 rounded-[3.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-[100px] opacity-40"></div>
           <div className="relative z-10 flex items-center gap-6">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/20">
                 <ShieldCheck size={40} />
              </div>
              <div>
                 <h2 className="text-3xl font-black tracking-tight">Assignment Review Portal</h2>
                 <p className="text-emerald-100 font-bold uppercase tracking-widest text-xs mt-2">Student: Malik Maryum (0202)</p>
              </div>
           </div>
           <div className="relative z-10 text-center md:text-right">
              <span className="px-4 py-2 bg-white text-emerald-700 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg">
                 Status: {studentData.status}
              </span>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                 <h3 className="text-lg font-black text-slate-800 uppercase tracking-widest mb-8 flex items-center gap-3">
                    <FileText className="text-emerald-500" /> Research Notes & Reflections
                 </h3>
                 <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 italic text-slate-600 leading-relaxed font-medium">
                    {studentData.notes || "No additional notes provided by student."}
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <SummaryCard 
                   title="Al-Baqarah Mission" 
                   count={studentData.nouns.length} 
                   target={10} 
                   items={studentData.nouns.map(n => n.arabic)} 
                   color="emerald"
                 />
                 <SummaryCard 
                   title="Sarf & Nahw Mission" 
                   count={studentData.sarf.length} 
                   target={6} 
                   items={studentData.sarf.map(n => n.arabic)} 
                   color="blue"
                 />
              </div>
           </div>

           <div className="space-y-6">
              <div className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-xl">
                 <div className="flex items-center gap-4 mb-8">
                    <Award className="text-amber-400" size={32} />
                    <h4 className="font-black text-sm uppercase tracking-widest">Mastery Report</h4>
                 </div>
                 <div className="space-y-6">
                    <div>
                       <div className="flex justify-between mb-2">
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Completion</span>
                          <span className="text-xs font-black">{(totalCount / 16 * 100).toFixed(0)}%</span>
                       </div>
                       <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${totalCount / 16 * 100}%` }}></div>
                       </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-center">
                          <p className="text-2xl font-black">{totalCount}</p>
                          <p className="text-[8px] font-bold uppercase text-slate-500">Items Found</p>
                       </div>
                       <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-center">
                          <p className="text-2xl font-black">{16 - totalCount}</p>
                          <p className="text-[8px] font-bold uppercase text-slate-500">Remaining</p>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="p-6 bg-white rounded-3xl border border-slate-100 text-center">
                 <User className="mx-auto text-slate-300 mb-3" size={32} />
                 <h5 className="font-black text-xs text-slate-800 uppercase tracking-widest">Malik Maryum</h5>
                 <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase">Registration: 0202</p>
              </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-4">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-amber-500 rounded-[2rem] flex items-center justify-center text-white shadow-2xl shadow-amber-200">
            <History size={32} />
          </div>
          <div>
            <h2 className="text-4xl font-black text-slate-800 tracking-tight">Academic Transcript</h2>
            <p className="text-sm text-slate-400 font-bold uppercase tracking-[0.3em] mt-3">Verified Submission History • Malik Maryum</p>
          </div>
        </div>
        {history.length > 0 && (
          <button 
            onClick={onClear}
            className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-100 transition-all border border-red-100"
          >
            <Trash2 size={14} /> Clear History
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="bg-white rounded-[3.5rem] p-24 text-center border-2 border-dashed border-slate-100 flex flex-col items-center">
          <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 mb-8">
            <Award size={48} />
          </div>
          <h3 className="text-2xl font-black text-slate-300 uppercase tracking-widest">No Submissions Recorded</h3>
          <p className="text-slate-400 mt-4 max-w-sm font-medium">Complete a mission and generate a PDF report to start your academic transcript.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {history.map((item) => (
            <div 
              key={item.id}
              className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all group flex flex-col md:flex-row items-center justify-between gap-8"
            >
              <div className="flex items-center gap-6 flex-1">
                <div className="w-20 h-20 bg-emerald-50 rounded-[1.5rem] flex flex-col items-center justify-center text-emerald-600 border border-emerald-100 shrink-0">
                  <span className="text-[10px] font-black uppercase opacity-60 mb-1">{item.day.slice(0, 3)}</span>
                  <FileText size={24} />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h4 className="text-xl font-black text-slate-800 tracking-tight">{item.title}</h4>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[9px] font-black rounded-lg uppercase border border-emerald-200">
                      Verified
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-6 text-slate-400 text-xs font-bold uppercase tracking-widest pt-2">
                    <span className="flex items-center gap-2">
                      <Calendar size={14} className="text-emerald-500" /> {item.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock size={14} className="text-blue-500" /> {item.day}
                    </span>
                    <span className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="text-amber-500" /> {item.itemCount} Items Analyzed
                    </span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => onReview(item.id)}
                className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-lg hover:bg-slate-800 transition-all flex items-center gap-3 group-hover:scale-105"
              >
                Re-generate Report <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const SummaryCard = ({ title, count, target, items, color }: { title: string, count: number, target: number, items: string[], color: string }) => (
  <div className={`p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm`}>
    <div className="flex justify-between items-center mb-6">
       <h4 className="font-black text-xs uppercase tracking-widest text-slate-800">{title}</h4>
       <span className={`text-[10px] font-black px-3 py-1 bg-${color}-50 text-${color}-600 rounded-lg`}>{count}/{target}</span>
    </div>
    <div className="flex flex-wrap gap-2">
       {items.length > 0 ? items.map((item, idx) => (
         <span key={idx} className="arabic-font text-xl px-4 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-slate-700 shadow-sm">{item}</span>
       )) : (
         <p className="text-[10px] text-slate-400 font-bold uppercase italic">No items identified yet.</p>
       )}
    </div>
  </div>
);

export default MyProgress;
