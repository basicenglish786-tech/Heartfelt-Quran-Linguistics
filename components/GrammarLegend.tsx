
import React from 'react';
import { Star, Info } from 'lucide-react';

const GrammarLegend: React.FC = () => {
  return (
    <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm mb-8">
      <div className="flex items-center gap-2 mb-6 text-slate-800 font-bold border-b border-slate-50 pb-4">
        <Info size={18} className="text-emerald-600" />
        <h3 className="text-base uppercase tracking-wider">Grammar Identification Key (Permanent Guide)</h3>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        <LegendItem label="Ism (Noun)" color="bg-[#dcfce7] text-[#166534]" />
        <LegendItem label="Fi'l (Verb)" color="bg-[#dbeafe] text-[#1e40af]" />
        <LegendItem label="Harf (Part.)" color="bg-[#1e3a8a] text-white" />
        <LegendItem label="Pronoun" color="bg-red-500 text-white" />
        <LegendItem label="Adjective" color="bg-orange-500 text-white" />
        <LegendItem label="Adverb" color="bg-[#9d174d] text-white" />
        <LegendItem label="Question" color="bg-purple-600 text-white" />
        <LegendItem label="Negative" color="bg-[#064e3b] text-white" />
        <LegendItem label="Past Tense" color="bg-[#dbeafe] text-[#1e40af]" starColor="text-[#9d174d]" starCount={1} />
        <LegendItem label="Pres. Tense" color="bg-[#dbeafe] text-[#1e40af]" starColor="text-red-500" starCount={1} />
        <LegendItem label="Fut. Tense" color="bg-[#dbeafe] text-[#1e40af]" starColor="text-yellow-400" starCount={1} />
        <LegendItem label="Past Cont." color="bg-yellow-400 text-yellow-900" />
        <LegendItem label="Past Perfect" color="bg-[#dbeafe]" starColor="text-[#9d174d]" starCount={2} />
        <LegendItem label="Order" color="bg-[#dbeafe] text-[#1e40af]" starColor="text-red-500" starCount={2} />
        <LegendItem label="Pres. Perf" color="bg-[#dbeafe] text-[#1e40af]" starColor="text-red-500" starCount={3} />
        <LegendItem label="Request" color="bg-[#ccfbf1] text-[#0f766e] ring-2 ring-[#20b2aa] rounded-full" />
        <LegendItem label="Pray" color="bg-[#fefcbf] text-yellow-900" />
        <LegendItem label="P-P Cont." color="bg-[#dbeafe] text-[#1e40af]" />
      </div>
    </div>
  );
};

const LegendItem = ({ label, color, starColor, starCount = 0 }: { label: string, color: string, starColor?: string, starCount?: number }) => (
  <div className={`px-3 py-2.5 rounded-xl text-[10px] font-black flex items-center justify-center gap-1 shadow-sm border border-slate-100/10 ${color}`}>
    <span className="truncate">{label}</span>
    {starCount > 0 && (
      <div className="flex -space-x-1">
        {Array.from({ length: starCount }).map((_, i) => (
          <Star key={i} size={8} className={`${starColor} fill-current`} />
        ))}
      </div>
    )}
  </div>
);

export default GrammarLegend;
