
import React from 'react';
import { VerseAnalysis, GrammarWord } from '../types';
import { BookOpen, Check, Target, MousePointer2, Sparkles, Star } from 'lucide-react';

interface AnalysisViewProps {
  analysis: VerseAnalysis;
  isLoading: boolean;
  onExplainWord: (word: string) => void;
  discoveredNouns?: string[];
  onToggleNoun?: (word: string) => void;
  isChallengeMode?: boolean;
  timeOver?: boolean;
  hideCards?: boolean;
  activeTask?: string | null;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ 
  analysis, 
  isLoading, 
  onExplainWord,
  discoveredNouns = [],
  onToggleNoun,
  isChallengeMode = false,
  timeOver = false,
  hideCards = false,
  activeTask = null
}) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl p-12 flex flex-col items-center justify-center animate-pulse border border-slate-100">
        <Sparkles className="text-emerald-500 mb-4 animate-bounce" size={48} />
        <p className="text-slate-500 font-medium">Linguistic engine analyzing verse morphology...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Interactive Whole Verse Card */}
      <div className="bg-white rounded-[2.5rem] p-12 shadow-sm border border-slate-100 overflow-hidden relative">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3 px-5 py-2 bg-emerald-50 text-emerald-700 rounded-2xl text-sm font-black border border-emerald-100">
            <BookOpen size={18} />
            {analysis.surah} : {analysis.ayah}
          </div>
          <div className="flex items-center gap-4 text-slate-400 text-xs font-bold uppercase tracking-widest">
            <MousePointer2 size={14} className="text-emerald-500" />
            Click words to categorize them
          </div>
        </div>
        
        <div className="text-center">
          {/* Full Arabic Text Display */}
          <p className="arabic-font text-5xl md:text-7xl mb-16 text-slate-900 leading-relaxed font-bold" dir="rtl">
            {analysis.arabicText}
          </p>

          <div className="h-px w-full bg-slate-100 mb-12"></div>
          
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-12 mb-12" dir="rtl">
            {analysis.words.map((word, i) => {
              const isSelected = discoveredNouns.includes(word.arabic);
              
              // Apply User Specified Color Scheme
              let highlightClass = 'text-slate-800 hover:bg-slate-50 hover:text-emerald-600 border border-transparent hover:border-emerald-100';
              
              if (isSelected) {
                if (word.detailedType === 'Ism (Noun)' || word.detailedType === 'Pronoun') {
                  highlightClass = 'bg-[#dcfce7] text-[#166534] shadow-md ring-4 ring-emerald-500/10 scale-105'; // Green
                } else if (word.detailedType === "Fi'l (Verb)" || word.detailedType.includes('Tense')) {
                  highlightClass = 'bg-[#e0f2fe] text-[#0369a1] shadow-md ring-4 ring-blue-500/10 scale-105'; // Light Blue
                } else if (word.detailedType === 'Harf (Particle)') {
                  highlightClass = 'bg-[#1e3a8a] text-white shadow-md ring-4 ring-blue-900/10 scale-105'; // Dark Blue
                }
              }

              return (
                <button
                  key={i}
                  onClick={() => {
                    if (timeOver && isChallengeMode) return;
                    onToggleNoun?.(word.arabic);
                  }}
                  className={`arabic-font text-5xl leading-relaxed px-5 py-2 rounded-[2rem] transition-all duration-300 transform active:scale-95 select-none ${highlightClass}`}
                >
                  {word.arabic}
                </button>
              );
            })}
          </div>
          <div className="h-1 w-32 bg-emerald-100 mx-auto mb-10 rounded-full"></div>
          <div className="space-y-2">
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">اردو ترجمہ (Urdu Translation)</span>
            <p className="arabic-font text-3xl text-slate-600 max-w-5xl mx-auto leading-relaxed font-bold" dir="rtl">
              {analysis.translation}
            </p>
          </div>
        </div>
      </div>

      {!hideCards && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {analysis.words.map((word, idx) => (
            <WordCard 
              key={idx} 
              word={word} 
              isDiscovered={discoveredNouns.includes(word.arabic)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const WordCard: React.FC<{ 
  word: GrammarWord, 
  isDiscovered?: boolean 
}> = ({ word, isDiscovered = false }) => {
  
  const getStyle = (type: string) => {
    const s: { [key: string]: { bg: string, text: string, stars?: { color: string, count: number }, border?: string } } = {
      'Ism (Noun)': { bg: 'bg-[#dcfce7]', text: 'text-[#166534]' },
      "Fi'l (Verb)": { bg: 'bg-[#e0f2fe]', text: 'text-[#0369a1]' },
      'Harf (Particle)': { bg: 'bg-[#1e3a8a] text-white', text: 'text-white' },
      'Pronoun': { bg: 'bg-red-500 text-white', text: 'text-white' },
      'Adjective': { bg: 'bg-orange-500 text-white', text: 'text-white' },
      'Adverb': { bg: 'bg-[#9d174d] text-white', text: 'text-white' },
      'Question': { bg: 'bg-purple-600 text-white', text: 'text-white' },
      'Negative': { bg: 'bg-[#064e3b] text-white', text: 'text-white' },
      'Past Tense': { bg: 'bg-[#e0f2fe]', text: 'text-[#0369a1]', stars: { color: 'text-[#9d174d]', count: 1 } },
      'Present Tense': { bg: 'bg-[#e0f2fe]', text: 'text-[#0369a1]', stars: { color: 'text-red-500', count: 1 } },
      'Future Tense': { bg: 'bg-[#e0f2fe]', text: 'text-[#0369a1]', stars: { color: 'text-yellow-400', count: 1 } },
      'Past Present Continuous': { bg: 'bg-[#e0f2fe]', text: 'text-[#0369a1]' },
      'Past Continuous': { bg: 'bg-yellow-400', text: 'text-yellow-900' },
      'Past Perfect': { bg: 'bg-[#e0f2fe]', text: 'text-[#0369a1]', stars: { color: 'text-[#9d174d]', count: 2 } },
      'Order': { bg: 'bg-[#e0f2fe]', text: 'text-[#0369a1]', stars: { color: 'text-red-500', count: 2 } },
      'Present Perfect': { bg: 'bg-[#e0f2fe]', text: 'text-[#0369a1]', stars: { color: 'text-red-500', count: 3 } },
      'Request': { bg: 'bg-[#ccfbf1]', text: 'text-[#0f766e]', border: 'ring-4 ring-[#20b2aa] rounded-full' },
      'Pray': { bg: 'bg-[#fefcbf]', text: 'text-yellow-900' }
    };
    return s[type] || s['Ism (Noun)'];
  };

  const style = getStyle(word.detailedType);

  return (
    <div className={`bg-white rounded-[2.5rem] p-8 border-2 transition-all flex flex-col relative overflow-hidden group ${isDiscovered ? 'border-emerald-500 bg-emerald-50/20 shadow-lg' : 'border-slate-100 hover:shadow-xl hover:border-emerald-100'}`}>
      <div className="flex justify-between items-start mb-6">
        <div className={`flex items-center gap-1.5 px-4 py-2 text-[9px] font-black uppercase tracking-widest shadow-sm ${style.bg} ${style.text} ${style.border || 'rounded-xl'}`}>
          {word.detailedType}
          {style.stars && (
            <div className="flex -space-x-1 ml-1">
              {Array.from({ length: style.stars.count }).map((_, i) => (
                <Star key={i} size={10} className={`${style.stars?.color} fill-current`} />
              ))}
            </div>
          )}
        </div>
        {isDiscovered && <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center text-white"><Check size={14} /></div>}
      </div>

      <div className="text-center mb-6">
        <h3 className="arabic-font text-5xl text-slate-800 mb-2 leading-tight" dir="rtl">{word.arabic}</h3>
        <p className="text-xs text-slate-400 font-black uppercase tracking-widest">{word.transliteration}</p>
      </div>

      <div className="space-y-4 pt-4 border-t border-slate-50 flex-1">
        <div>
          <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest block mb-1 text-right" dir="rtl">اردو معنی</span>
          <p className="arabic-font text-2xl font-bold text-slate-700 leading-tight text-right" dir="rtl">{word.translation}</p>
        </div>

        {word.root && (
          <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Root (مادہ)</span>
            <span className="arabic-font text-emerald-600 font-black text-2xl" dir="rtl">{word.root}</span>
          </div>
        )}

        <div className="text-[11px] font-medium leading-relaxed text-slate-600 bg-slate-50/30 p-4 rounded-2xl border border-slate-50 text-right" dir="rtl">
           {word.morphology}
        </div>
      </div>
      
      {style.stars && (
        <div className="absolute -bottom-6 -right-6 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
          <Star size={100} className={`${style.stars.color} fill-current`} />
        </div>
      )}
    </div>
  );
};

export default AnalysisView;
