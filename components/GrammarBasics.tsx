
import React from 'react';
import { Book, Zap, Link } from 'lucide-react';

const GrammarBasics: React.FC = () => {
  const definitions = [
    {
      title: 'Ism (Noun - اسم)',
      urduTitle: 'اسم کی تعریف',
      definition: 'وہ کلمہ جو کسی شخص، جگہ، چیز یا صفت (quality) کا نام ہو اور اس میں کوئی زمانہ (tense) نہ پایا جائے۔',
      examples: [
        { arabic: 'اللّٰه', meaning: 'اللہ' },
        { arabic: 'كِتَابٌ', meaning: 'کتاب' }
      ],
      icon: <Book className="text-blue-500" />,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-100'
    },
    {
      title: "Fi'l (Verb - فعل)",
      urduTitle: 'فعل کی تعریف',
      definition: 'وہ کلمہ جس سے کسی کام کا کرنا یا ہونا معلوم ہو اور اس میں کوئی زمانہ (ماضی، حال، یا مستقبل) پایا جائے۔',
      examples: [
        { arabic: 'خَلَقَ', meaning: 'اس نے پیدا کیا' },
        { arabic: 'يَعْلَمُ', meaning: 'وہ جانتا ہے' }
      ],
      icon: <Zap className="text-orange-500" />,
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-100'
    },
    {
      title: 'Harf (Particle - حرف)',
      urduTitle: 'حرف کی تعریف',
      definition: 'وہ کلمہ جو اکیلے کوئی پورا معنی نہ دے، بلکہ اسم اور فعل کو آپس میں ملانے کے لیے استعمال ہوتا ہے۔',
      examples: [
        { arabic: 'فِي', meaning: 'میں (اندر)' },
        { arabic: 'مِنْ', meaning: 'سے' }
      ],
      icon: <Link className="text-purple-500" />,
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-100'
    }
  ];

  return (
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-6">
        <h2 className="text-xl font-bold text-slate-800">Grammar Essentials (بنیادی قواعد)</h2>
        <div className="h-px flex-1 bg-slate-200"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {definitions.map((item, idx) => (
          <div key={idx} className={`p-6 rounded-2xl border ${item.borderColor} ${item.bgColor} shadow-sm hover:shadow-md transition-shadow flex flex-col`}>
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-white rounded-lg shadow-sm">
                {item.icon}
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{item.title.split(' ')[0]}</span>
            </div>
            
            <h3 className="text-lg font-bold text-slate-800 mb-1">{item.title}</h3>
            <p className="text-lg font-bold text-emerald-700 mb-3 text-right font-['Amiri']" dir="rtl">{item.urduTitle}</p>
            
            <p className="text-base text-slate-700 leading-relaxed mb-6 text-right font-['Amiri']" dir="rtl">
              {item.definition}
            </p>
            
            <div className="mt-auto space-y-3">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter text-right">مثالیں (Examples):</p>
              {item.examples.map((ex, i) => (
                <div key={i} className="flex items-center justify-between bg-white/60 p-2 rounded-lg border border-white/80">
                  <span className="arabic-font text-xl text-slate-800 font-bold" dir="rtl">{ex.arabic}</span>
                  <span className="text-sm text-slate-600 font-['Amiri']" dir="rtl">{ex.meaning}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GrammarBasics;
