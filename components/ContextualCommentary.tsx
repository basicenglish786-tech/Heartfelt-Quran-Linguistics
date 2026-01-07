
import React, { useState, useEffect, useRef } from 'react';
import { BookMarked, Sparkles, Loader2, Save, Star, GraduationCap, ChevronDown, AlertCircle, BookOpen, Quote, LayoutGrid, Palette, Check, X, MousePointer2, Info, Edit3, Wand2 } from 'lucide-react';
import { analyzeSurahContext } from '../services/geminiService';
import { SurahCommentary } from '../types';

const SURAHS = [
  "1. Al-Fatihah", "2. Al-Baqarah", "3. Al'imran", "4. An-Nisa'", "5. Al-Ma'idah", "6. Al-An'am", "7. Al-A'raf", "8. Al-Anfal", "9. At-Tawbah", "10. Yunus", "11. Hud", "12. Yusuf", "13. Ar-Ra'd", "14. Ibrahim", "15. Al-Hijr", "16. An-Nahl", "17. Al-Isra'", "18. Al-Kahf", "19. Maryam", "20. Ta-Ha", "21. Al-Anbiya'", "22. Al-Hajj", "23. Al-Mu'minun", "24. An-Nur", "25. Al-Furqan", "26. Ash-Shu'ara'", "27. An-Naml"
];

const GRAMMAR_COLORS: { [key: string]: string } = {
  'Ism (Noun)': 'bg-[#dcfce7] text-[#166534] border-[#bbf7d0]',
  "Fi'l (Verb)": 'bg-[#dbeafe] text-[#1e40af] border-[#bfdbfe]',
  'Harf (Particle)': 'bg-[#1e3a8a] text-white border-[#1e3a8a]',
  'Pronoun': 'bg-red-500 text-white border-red-600',
  'Adjective': 'bg-orange-500 text-white border-orange-600',
  'Adverb': 'bg-[#9d174d] text-white border-[#83103f]',
  'Question': 'bg-purple-600 text-white border-purple-700',
  'Negative': 'bg-[#064e3b] text-white border-[#064e3b]',
  'Past Tense': 'bg-[#dbeafe] text-[#1e40af] border-[#bfdbfe]',
  'Present Tense': 'bg-[#dbeafe] text-[#1e40af] border-[#bfdbfe]',
  'Order': 'bg-[#dbeafe] text-[#1e40af] border-[#bfdbfe]',
  'Pray': 'bg-[#fefcbf] text-yellow-900 border-[#fef08a]',
  'Future Tense': 'bg-[#dbeafe] text-[#1e40af] border-[#bfdbfe]',
  'Request': 'bg-[#ccfbf1] text-[#0f766e] border-[#20b2aa]',
  'Past Perfect': 'bg-[#dbeafe] text-[#1e40af] border-[#bfdbfe]',
  'Past Continuous': 'bg-yellow-400 text-yellow-900 border-yellow-500',
};

const STAR_CONFIG: { [key: string]: { color: string, count: number } } = {
  'Past Tense': { color: 'text-[#9d174d]', count: 1 },
  'Present Tense': { color: 'text-red-500', count: 1 },
  'Future Tense': { color: 'text-yellow-400', count: 1 },
  'Past Perfect': { color: 'text-[#9d174d]', count: 2 },
  'Order': { color: 'text-red-500', count: 2 },
};

interface WordBreakdown {
  text: string;
  type: string;
}

interface VerseData {
  ayahNumber: number;
  words: WordBreakdown[];
}

const LECTURE_STORE: { [surah: string]: { id: string, title: string, content: string, urduSummary?: string, ayahs: VerseData[] }[] } = {
  "Al'imran": [
    { 
      id: "alimran-01", 
      title: "Lecture - 1: Syntax of Righteousness (Ayah 92-95)", 
      ayahs: [
        {
          ayahNumber: 92,
          words: [
            { text: "لَنْ", type: "Harf (Particle)" },
            { text: "تَنَالُوا", type: "Fi'l (Verb)" },
            { text: "الْبِرَّ", type: "Ism (Noun)" },
            { text: "حَتَّىٰ", type: "Harf (Particle)" },
            { text: "تُنْفِقُوا", type: "Fi'l (Verb)" },
            { text: "مِمَّا", type: "Harf (Particle)" },
            { text: "تُحِبُّونَ", type: "Fi'l (Verb)" },
            { text: "ۚ", type: "Harf (Particle)" },
            { text: "وَمَا", type: "Harf (Particle)" },
            { text: "تُنْفِقُوا", type: "Fi'l (Verb)" },
            { text: "مِنْ", type: "Harf (Particle)" },
            { text: "شَيْءٍ", type: "Ism (Noun)" },
            { text: "فَإِنَّ", type: "Harf (Particle)" },
            { text: "اللَّهَ", type: "Ism (Noun)" },
            { text: "بِهِ", type: "Harf (Particle)" },
            { text: "عَلِيمٌ", type: "Ism (Noun)" }
          ]
        },
        {
          ayahNumber: 93,
          words: [
            { text: "كُلُّ", type: "Ism (Noun)" },
            { text: "الطَّعَامِ", type: "Ism (Noun)" },
            { text: "كَانَ", type: "Fi'l (Verb)" },
            { text: "حِلًّا", type: "Ism (Noun)" },
            { text: "لِبَنِي", type: "Harf (Particle)" },
            { text: "إِسْرَائِيلَ", type: "Ism (Noun)" },
            { text: "إِلَّا", type: "Harf (Particle)" },
            { text: "مَا", type: "Harf (Particle)" },
            { text: "حَرَّمَ", type: "Fi'l (Verb)" },
            { text: "إِسْرَائِيلُ", type: "Ism (Noun)" },
            { text: "عَلَىٰ", type: "Harf (Particle)" },
            { text: "نَفْسِهِ", type: "Ism (Noun)" },
            { text: "مِنْ", type: "Harf (Particle)" },
            { text: "قَبْلِ", type: "Ism (Noun)" },
            { text: "أَنْ", type: "Harf (Particle)" },
            { text: "تُنَزَّلَ", type: "Fi'l (Verb)" },
            { text: "التَّوْرَاةُ", type: "Ism (Noun)" },
            { text: "ۗ", type: "Harf (Particle)" },
            { text: "قُلْ", type: "Order" },
            { text: "فَأْتُوا", type: "Order" },
            { text: "بِالتَّوْرَاةِ", type: "Ism (Noun)" },
            { text: "فَاتْلُوهَا", type: "Order" },
            { text: "إِنْ", type: "Harf (Particle)" },
            { text: "كُنْتُمْ", type: "Fi'l (Verb)" },
            { text: "صَادِقِينَ", type: "Ism (Noun)" }
          ]
        },
        {
          ayahNumber: 94,
          words: [
            { text: "فَمَنِ", type: "Harf (Particle)" },
            { text: "افْتَرَىٰ", type: "Fi'l (Verb)" },
            { text: "عَلَى", type: "Harf (Particle)" },
            { text: "اللَّهِ", type: "Ism (Noun)" },
            { text: "الْكَذِبَ", type: "Ism (Noun)" },
            { text: "مِنْ", type: "Harf (Particle)" },
            { text: "بَعْدِ", type: "Ism (Noun)" },
            { text: "ذَٰلِكَ", type: "Pronoun" },
            { text: "فَأُولَٰئِكَ", type: "Pronoun" },
            { text: "هُمُ", type: "Pronoun" },
            { text: "الظَّالِمُونَ", type: "Ism (Noun)" }
          ]
        },
        {
          ayahNumber: 95,
          words: [
            { text: "قُلْ", type: "Order" },
            { text: "صَدَقَ", type: "Fi'l (Verb)" },
            { text: "اللَّهُ", type: "Ism (Noun)" },
            { text: "ۗ", type: "Harf (Particle)" },
            { text: "فَاتَّبِعُوا", type: "Order" },
            { text: "مِلَّةَ", type: "Ism (Noun)" },
            { text: "إِبْرَاهِيمَ", type: "Ism (Noun)" },
            { text: "حَنِيفًا", type: "Ism (Noun)" },
            { text: "وَمَا", type: "Harf (Particle)" },
            { text: "كَانَ", type: "Fi'l (Verb)" },
            { text: "مِنَ", type: "Harf (Particle)" },
            { text: "الْمُشْرِكِينَ", type: "Ism (Noun)" }
          ]
        }
      ],
      content: "Complete morphological deep-dive into the challenge of 'Birr' and the dietary laws. This specific segment (Ayahs 92-95) addresses the historical context of the Torah and the concept of true righteousness being linked to sacrifice and faith.",
      urduSummary: "اس تفصیلی مطالعہ میں سورہ آل عمران کی آیات 92 تا 95 کا مکمل نحوی اور صرفی جائزہ لیا گیا ہے، جس میں نیکی کی اصل روح اور بنی اسرائیل کے لیے جوابات شامل ہیں۔"
    }
  ],
  "Al-Fatihah": [
    { 
      id: "fatiha-01", 
      title: "The Linguistic Miracle of Opening", 
      ayahs: [
        {
          ayahNumber: 1,
          words: [
            { text: "الْحَمْدُ", type: "Ism (Noun)" },
            { text: "لِلَّهِ", type: "Harf (Particle)" },
            { text: "رَبِّ", type: "Ism (Noun)" },
            { text: "الْعَالَمِينَ", type: "Ism (Noun)" }
          ]
        }
      ],
      content: "The selection of 'Hamd' over 'Shukr' or 'Madah'. Hamd signifies absolute praise which is deserved naturally.",
      urduSummary: "الحمد اور شکر کے درمیان دقیق فرق اور اللہ تعالی کی صفاتِ کمال کا بیان۔"
    }
  ]
};

interface ContextualCommentaryProps {
  onSaveToLibrary: (entry: any) => void;
}

const ContextualCommentary: React.FC<ContextualCommentaryProps> = ({ onSaveToLibrary }) => {
  const [selectedSurah, setSelectedSurah] = useState(SURAHS[2]); 
  const [selectedLectureId, setSelectedLectureId] = useState<string>("ai-analysis");
  const [commentary, setCommentary] = useState<SurahCommentary | null>(null);
  const [displayLecture, setDisplayLecture] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // MANUAL COLORING STATES
  const [coloringMode, setColoringMode] = useState(false);
  const [activePalette, setActivePalette] = useState<{ ayahIdx: number, wordIdx: number } | null>(null);
  const [userWordTypes, setUserWordTypes] = useState<Record<string, string>>({});

  const surahNameOnly = selectedSurah.split('. ')[1] || selectedSurah;
  const availableLectures = LECTURE_STORE[surahNameOnly] || [];

  useEffect(() => {
    setSelectedLectureId("ai-analysis");
    setActivePalette(null);
  }, [selectedSurah]);

  const handleAction = async () => {
    setLoading(true);
    setError(null);
    setCommentary(null);
    setDisplayLecture(null);
    setUserWordTypes({});

    try {
      if (selectedLectureId === "ai-analysis") {
        const result = await analyzeSurahContext(surahNameOnly);
        setCommentary(result);
      } else {
        const lecture = availableLectures.find(l => l.id === selectedLectureId);
        if (lecture) {
          setDisplayLecture(lecture);
        }
      }
    } catch (err: any) {
      setError("Unable to analyze context. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const applyColor = (ayahIdx: number, wordIdx: number, type: string) => {
    setUserWordTypes(prev => ({
      ...prev,
      [`${ayahIdx}-${wordIdx}`]: type
    }));
    setActivePalette(null);
  };

  const handleSave = () => {
    const title = commentary ? commentary.surahName : (displayLecture ? displayLecture.title : 'Research');
    
    // EXTRACT ALL WORDS FOR THE REPOSITORY
    const wordsToMaster: { arabic: string, type: string }[] = [];
    
    if (displayLecture) {
      displayLecture.ayahs.forEach((ayah: any, aIdx: number) => {
        ayah.words.forEach((word: any, wIdx: number) => {
          wordsToMaster.push({
            arabic: word.text,
            type: userWordTypes[`${aIdx}-${wIdx}`] || word.type
          });
        });
      });
    } else if (commentary) {
      commentary.grammarHighlights.forEach((h: any) => {
        wordsToMaster.push({ arabic: h.word, type: h.type });
      });
    }

    onSaveToLibrary({
      id: Date.now(),
      date: new Date().toLocaleString(),
      surah: surahNameOnly,
      verse: title,
      type: selectedLectureId === 'ai-analysis' ? 'AI Commentary' : 'Lecture Note',
      status: 'Preserved',
      wordsMastered: wordsToMaster, // THIS POPULATES THE CATEGORIZED REPOSITORIES
      manualColors: userWordTypes,
      thumbnail: null
    });
    alert(`Linguistic work for ${surahNameOnly} has been preserved in your repository.`);
  };

  return (
    <div className="bg-white rounded-[3.5rem] p-8 md:p-14 border border-slate-100 shadow-2xl shadow-emerald-500/5 relative overflow-hidden transition-all duration-500 mb-10">
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-50 rounded-full blur-[120px] opacity-40 -mr-40 -mt-40"></div>

      {/* FLOATING ACTION BUTTON FOR COLORING (Only shown when context is analyzed) */}
      {(displayLecture || commentary) && !loading && (
        <button 
          onClick={() => setColoringMode(!coloringMode)}
          className={`fixed bottom-10 right-10 z-[200] w-20 h-20 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-90 ${
            coloringMode 
              ? 'bg-amber-500 text-white ring-8 ring-amber-500/20' 
              : 'bg-emerald-600 text-white animate-bounce hover:animate-none'
          }`}
          title={coloringMode ? "Disable Coloring Mode" : "Start Manual Analysis"}
        >
          {coloringMode ? <X size={32} /> : <Palette size={32} />}
          {!coloringMode && (
            <span className="absolute -top-12 right-0 bg-emerald-950 text-white text-[10px] font-black px-4 py-2 rounded-xl whitespace-nowrap uppercase tracking-widest shadow-xl pointer-events-none opacity-0 hover:opacity-100 transition-opacity">
               Assign Manual Colors
            </span>
          )}
        </button>
      )}

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-16">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-emerald-600 rounded-[2rem] flex items-center justify-center text-white shadow-2xl shadow-emerald-200">
            <BookMarked size={40} />
          </div>
          <div>
            <h2 className="text-4xl font-black text-slate-800 tracking-tight leading-none">Contextual Commentary</h2>
            <p className="text-xs text-emerald-600 font-bold uppercase tracking-[0.3em] mt-3">Advanced Morphological Analysis</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button 
            onClick={() => setColoringMode(!coloringMode)}
            className={`flex items-center gap-3 px-8 py-4 rounded-[1.5rem] font-black text-sm uppercase tracking-widest transition-all shadow-lg ${
              coloringMode 
                ? 'bg-amber-500 text-white ring-8 ring-amber-500/10' 
                : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-emerald-600'
            }`}
          >
            <Palette size={20} className={coloringMode ? 'animate-spin' : ''} />
            {coloringMode ? 'Coloring Mode Active' : 'Manual Palette'}
          </button>

          <div className="relative group">
            <select 
              value={selectedSurah}
              onChange={(e) => setSelectedSurah(e.target.value)}
              className="appearance-none bg-slate-50 border-2 border-slate-100 rounded-[1.5rem] px-10 py-4 pr-16 text-sm font-black text-slate-700 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all cursor-pointer shadow-sm group-hover:border-emerald-200"
            >
              {SURAHS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-emerald-600 pointer-events-none" size={20} />
          </div>

          <div className="relative group">
            <select 
              value={selectedLectureId}
              onChange={(e) => setSelectedLectureId(e.target.value)}
              className="appearance-none bg-emerald-50 border-2 border-emerald-100 rounded-[1.5rem] px-10 py-4 pr-16 text-sm font-black text-emerald-800 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all cursor-pointer shadow-sm group-hover:border-emerald-200"
            >
              <option value="ai-analysis">✨ AI Linguistic Deep-Dive</option>
              {availableLectures.length > 0 ? (
                <optgroup label="Your Manuscripts">
                  {availableLectures.map(l => (
                    <option key={l.id} value={l.id}>📖 {l.title}</option>
                  ))}
                </optgroup>
              ) : (
                <option disabled>No assignments found</option>
              )}
            </select>
            <BookOpen className="absolute right-6 top-1/2 -translate-y-1/2 text-emerald-600 pointer-events-none" size={20} />
          </div>

          <button 
            onClick={handleAction}
            disabled={loading}
            className="bg-emerald-600 text-white px-12 py-4 rounded-[1.5rem] font-black text-sm uppercase tracking-widest shadow-xl shadow-emerald-100 hover:bg-emerald-700 hover:scale-[1.05] transition-all active:scale-95 disabled:opacity-50 flex items-center gap-3"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
            Analyze Context
          </button>
        </div>
      </div>

      {coloringMode && (
        <div className="mb-12 p-8 bg-amber-50 rounded-[2.5rem] border-4 border-dashed border-amber-200 flex flex-col md:flex-row items-center gap-8 animate-in fade-in slide-in-from-top-6 duration-500">
          <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center text-white shrink-0 shadow-lg shadow-amber-200">
             <Wand2 size={32} />
          </div>
          <div>
            <h4 className="text-xl font-black text-amber-900 mb-2 uppercase tracking-tighter">Manual Analysis Active</h4>
            <p className="text-sm text-amber-800/80 font-bold leading-relaxed">
              Define the morphology yourself. <span className="text-amber-600 underline decoration-2">Click on any Arabic word below</span> to assign its category based on your analysis.
            </p>
          </div>
          <div className="ml-auto">
             <button onClick={() => setColoringMode(false)} className="px-6 py-2 bg-white text-amber-700 font-black text-[10px] uppercase rounded-xl border border-amber-200 hover:bg-amber-100 transition-all">
                Exit Mode
             </button>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-10 p-8 bg-red-50 border border-red-100 rounded-[2.5rem] flex items-start gap-5">
          <AlertCircle className="text-red-500 shrink-0 mt-1" size={24} />
          <div className="text-sm text-red-800 font-bold leading-relaxed">{error}</div>
        </div>
      )}

      {loading && (
        <div className="py-56 flex flex-col items-center justify-center text-center animate-pulse">
          <div className="w-28 h-28 border-[8px] border-emerald-100 border-t-emerald-600 rounded-full animate-spin mb-10 shadow-inner"></div>
          <h4 className="text-3xl font-black text-slate-800 tracking-tight">Analyzing Sacred Context...</h4>
        </div>
      )}

      {/* FULL WRAPPED MANUSCRIPT VIEW */}
      {displayLecture && !loading && (
        <div className="space-y-16 animate-in fade-in zoom-in-95 duration-1000">
           <div className="bg-[#fcfdfa] p-10 md:p-16 rounded-[4rem] border-2 border-emerald-100 relative overflow-hidden shadow-2xl">
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-16 pb-8 border-b border-emerald-50">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                      <LayoutGrid size={32} />
                    </div>
                    <div>
                      <h3 className="text-4xl font-black text-slate-900 tracking-tight">{displayLecture.title}</h3>
                      <p className="text-emerald-600 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">Morphological Canvas, Surah Al'imran</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                     <span className={`px-5 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-widest border shadow-sm transition-all ${coloringMode ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-emerald-50 text-emerald-800 border-emerald-100'}`}>
                        {coloringMode ? '🎨 Manual Coloring Active' : `${displayLecture.ayahs.length} Verses Mapped`}
                     </span>
                  </div>
                </div>

                <div className="space-y-16">
                  {displayLecture.ayahs.map((ayah: VerseData, ayahIdx: number) => (
                    <div key={ayahIdx} className="relative">
                      <div className="flex items-center gap-4 mb-8 px-4">
                         <div className="w-16 h-1 bg-emerald-100 rounded-full"></div>
                         <span className="text-[12px] font-black text-slate-400 uppercase tracking-widest">Verse {ayah.ayahNumber} Analyzed Sequence</span>
                      </div>
                      
                      <div className="bg-white p-10 md:p-14 rounded-[3.5rem] border border-emerald-50 shadow-inner relative">
                        <div className="flex flex-row-reverse flex-wrap items-center justify-start gap-x-6 gap-y-12 w-full" dir="rtl">
                          {ayah.words.map((word: WordBreakdown, i: number) => {
                            const currentType = userWordTypes[`${ayahIdx}-${i}`] || word.type;
                            const isUserColored = !!userWordTypes[`${ayahIdx}-${i}`];
                            const isPaletteOpen = activePalette?.ayahIdx === ayahIdx && activePalette?.wordIdx === i;
                            const stars = STAR_CONFIG[currentType];

                            return (
                              <div key={i} className="relative">
                                <button 
                                  onClick={() => coloringMode && setActivePalette(isPaletteOpen ? null : { ayahIdx, wordIdx: i })}
                                  className={`flex flex-col items-center group/word transition-all duration-300 transform outline-none select-none relative ${coloringMode ? 'cursor-pointer hover:scale-110 active:scale-95' : 'cursor-default'}`}
                                >
                                  <span className={`arabic-font text-[32px] md:text-[42px] lg:text-[48px] px-6 py-4 rounded-[1.5rem] border-2 shadow-sm transition-all leading-none ${GRAMMAR_COLORS[currentType] || 'bg-slate-50 text-slate-800 border-slate-200'} ${isUserColored ? 'border-amber-400 ring-8 ring-amber-400/20' : coloringMode ? 'hover:border-amber-400' : ''}`}>
                                    {word.text}
                                    {stars && (
                                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-0.5 bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded-full border border-slate-100 shadow-sm">
                                        {Array.from({ length: stars.count }).map((_, si) => (
                                          <Star key={si} size={10} className={`${stars.color} fill-current`} />
                                        ))}
                                      </div>
                                    )}
                                  </span>
                                </button>

                                {isPaletteOpen && coloringMode && (
                                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-8 z-[250] bg-white rounded-[2.5rem] p-8 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border-2 border-emerald-100 w-96 grid grid-cols-2 gap-3 animate-in fade-in zoom-in-95 slide-in-from-top-4 duration-200">
                                    <div className="col-span-2 flex items-center justify-between mb-6 border-b-2 border-slate-50 pb-4 px-2">
                                       <span className="text-xs font-black text-slate-900 uppercase tracking-[0.2em] flex items-center gap-2">
                                          <Edit3 size={16} className="text-emerald-500" /> Assign Category
                                       </span>
                                       <button onClick={() => setActivePalette(null)} className="p-2 bg-slate-50 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"><X size={20}/></button>
                                    </div>
                                    {Object.keys(GRAMMAR_COLORS).map(typeKey => {
                                      const pStars = STAR_CONFIG[typeKey];
                                      return (
                                        <button 
                                          key={typeKey}
                                          onClick={() => applyColor(ayahIdx, i, typeKey)}
                                          className={`px-4 py-3 rounded-2xl text-[11px] font-black text-left flex items-center justify-between transition-all hover:scale-105 shadow-sm border ${GRAMMAR_COLORS[typeKey]} ${currentType === typeKey ? 'ring-4 ring-offset-2 ring-emerald-500' : ''}`}
                                        >
                                          <div className="flex flex-col gap-0.5 truncate">
                                            <span className="truncate">{typeKey.split(' (')[0]}</span>
                                            {pStars && (
                                              <div className="flex gap-0.5">
                                                {Array.from({ length: pStars.count }).map((_, pi) => (
                                                  <Star key={pi} size={8} className={`${pStars.color} fill-current`} />
                                                ))}
                                              </div>
                                            )}
                                          </div>
                                          {currentType === typeKey && <Check size={14} />}
                                        </button>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                          
                          <div className="flex items-center justify-center p-6 shrink-0">
                             <div className="w-16 h-16 rounded-full border-[6px] border-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-xl font-['Amiri'] bg-emerald-50 shadow-inner">
                                {ayah.ayahNumber}
                             </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16 border-t border-emerald-50 mt-16">
                   <div className="lg:col-span-5 space-y-10">
                      <div className="p-12 bg-white rounded-[3.5rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-700 group relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-[6rem] opacity-40 group-hover:scale-125 transition-transform duration-1000"></div>
                        <h4 className="text-[13px] font-black text-emerald-600 uppercase tracking-[0.4em] mb-8 flex items-center gap-4">
                          <Quote size={24} className="fill-current" /> Scholar's Analysis
                        </h4>
                        <p className="text-lg text-slate-700 leading-relaxed font-medium italic relative z-10">
                          {displayLecture.content}
                        </p>
                      </div>
                   </div>

                   <div className="lg:col-span-7 space-y-10">
                      {displayLecture.urduSummary && (
                        <div className="p-14 bg-emerald-950 rounded-[4rem] shadow-2xl relative group overflow-hidden border-b-[16px] border-emerald-600">
                          <div className="absolute top-1/2 left-0 -translate-y-1/2 p-10 opacity-[0.03] group-hover:scale-110 transition-transform duration-1000">
                             <GraduationCap size={280} className="text-white" />
                          </div>
                          <div className="relative z-10 flex flex-col items-end">
                            <h4 className="text-[12px] font-black text-emerald-400 uppercase tracking-[0.6em] mb-12 text-right" dir="rtl">خلاصہ تدریس (Context Summary)</h4>
                            <p className="arabic-font text-[28px] md:text-[36px] text-white font-bold leading-[1.8] text-right" dir="rtl">
                              {displayLecture.urduSummary}
                            </p>
                          </div>
                        </div>
                      )}
                   </div>
                </div>
              </div>
           </div>

           <div className="flex justify-center pt-8">
             <button 
                onClick={handleSave}
                className="group flex items-center gap-4 bg-slate-900 text-white px-12 py-5 rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl hover:bg-slate-800 transition-all active:scale-95 transform hover:-translate-y-1"
              >
                <Save size={20} className="group-hover:animate-bounce" />
                Preserve Analysis
              </button>
           </div>
        </div>
      )}

      {/* AI COMMENTARY VIEW */}
      {commentary && !loading && (
        <div className="space-y-20 animate-in fade-in zoom-in-95 duration-1000">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-10">
              <div className="bg-emerald-50/50 p-14 rounded-[4rem] border border-emerald-100 relative group overflow-hidden shadow-sm hover:shadow-xl transition-all">
                <div className="absolute -top-10 -left-10 w-56 h-56 bg-emerald-100/30 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-[2s]"></div>
                <h4 className="text-[14px] font-black text-emerald-600 uppercase tracking-[0.5em] mb-10 flex items-center gap-4 relative z-10">
                  <Star size={20} className="fill-current" /> AI Scholarly Analysis
                </h4>
                <p className="text-slate-800 leading-relaxed font-bold text-4xl relative z-10">{commentary.context}</p>
              </div>

              <div className="bg-amber-50/50 p-14 rounded-[4rem] border border-amber-100 relative shadow-sm hover:shadow-xl transition-all">
                <h4 className="text-[13px] font-black text-amber-600 uppercase tracking-[0.5em] mb-10 text-right" dir="rtl">مرکزی موضوع (Contextual Themes)</h4>
                <p className="arabic-font text-[32px] text-slate-900 leading-[1.8] font-bold text-right" dir="rtl">{commentary.thematicAnalysis}</p>
              </div>
            </div>

            <div className="space-y-10">
              <h4 className="text-[13px] font-black text-slate-400 uppercase tracking-[0.6em] mb-10 px-8">Context Highlights</h4>
              <div className="space-y-8">
                {commentary.grammarHighlights.map((highlight, idx) => (
                  <div key={idx} className="flex gap-10 p-10 bg-white rounded-[3.5rem] border border-slate-100 hover:shadow-2xl hover:border-emerald-200 transition-all duration-700 group">
                    <div className={`w-36 h-36 shrink-0 rounded-[3rem] flex flex-col items-center justify-center shadow-inner ${GRAMMAR_COLORS[highlight.type] || 'bg-slate-100 text-slate-800 border-slate-200'} border`}>
                      <span className="arabic-font text-[48px] font-black leading-none">{highlight.word}</span>
                      <span className="text-[11px] font-black uppercase mt-5 opacity-90 text-center leading-tight px-3">
                        {highlight.type.split(' (')[0]}
                      </span>
                    </div>
                    <div className="flex-1 pt-6">
                      <p className="text-xl text-slate-600 leading-relaxed font-bold italic">{highlight.explanation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-24 border-t border-slate-100 flex justify-center">
            <button 
              onClick={handleSave}
              className="group flex items-center gap-4 bg-emerald-600 text-white px-12 py-5 rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl hover:bg-emerald-700 transition-all active:scale-95 shadow-emerald-200"
            >
              <Save size={20} className="group-hover:scale-125 transition-transform" />
              Preserve AI Analysis
            </button>
          </div>
        </div>
      )}

      {!commentary && !displayLecture && !loading && (
        <div className="py-72 flex flex-col items-center text-center">
          <div className="w-40 h-40 bg-emerald-50 rounded-[3.5rem] flex items-center justify-center mb-14 text-emerald-600 shadow-inner group transition-all hover:bg-emerald-100">
            <GraduationCap size={80} className="group-hover:scale-125 transition-transform duration-700" />
          </div>
          <h3 className="text-4xl font-black text-slate-400 uppercase tracking-[0.5em]">Linguistic Analysis Lab</h3>
          <p className="text-xl text-slate-300 mt-8 max-w-xl font-bold leading-relaxed">Choose a surah and click "Analyze Context" to reveal detailed manuscripts or request an AI morphological deep-dive.</p>
        </div>
      )}
    </div>
  );
};

export default ContextualCommentary;
